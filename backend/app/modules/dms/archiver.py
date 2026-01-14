import hashlib
import json
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta
from minio import Minio
from minio.retention import Retention, COMPLIANCE

class BSIArchiver:
    """
    BSI TR-ESOR Konformer Archivar.
    Implementiert WORM-Speicherung, XAIP-Containerisierung und HGB-Fristen.
    """
    def __init__(self, minio_client: Minio, db_interface, bucket_name="webowie-vault"):
        self.storage = minio_client
        self.db = db_interface
        self.bucket = bucket_name
        self.retention_map = {
            "INVOICE": 10,       # HGB § 257: 10 Jahre
            "BALANCE_SHEET": 10, # HGB § 257: 10 Jahre
            "CONTRACT": 10,      # Sicherheitshalber 10
            "MAIL": 6,           # HGB § 257: 6 Jahre
            "EVIDENCE": 30       # Zivilrechtliche Verjährung
        }

    def ingest_document(self, file_bytes: bytes, metadata: dict, doc_type: str, user_id: str):
        """
        Hauptfunktion: Erstellt Hash, XAIP und speichert revisionssicher (WORM).
        """
        doc_hash = hashlib.sha256(file_bytes).hexdigest()
        if self.db.check_hash_exists(doc_hash):
            return {"status": "DUPLICATE", "hash": doc_hash}
        years = self.retention_map.get(doc_type, 6)
        retention_date = datetime.now() + timedelta(days=years*365)
        xaip_content = self._create_xaip_manifest(metadata, doc_hash, retention_date)
        self.storage.put_object(
            self.bucket,
            f"{doc_hash}.bin",
            data=file_bytes,
            length=len(file_bytes),
            content_type="application/octet-stream"
        )
        self.storage.set_object_retention(
            self.bucket,
            f"{doc_hash}.bin",
            Retention(COMPLIANCE, retention_date)
        )
        self.storage.put_object(
            self.bucket,
            f"{doc_hash}.xaip",
            data=xaip_content.encode('utf-8'),
            length=len(xaip_content),
            content_type="application/xml"
        )
        self.db.log_transaction(
            doc_hash=doc_hash,
            action="INGEST_SECURE",
            user=user_id,
            retention_until=retention_date
        )
        return {"status": "ARCHIVED", "hash": doc_hash, "locked_until": retention_date.isoformat()}

    def _create_xaip_manifest(self, metadata, doc_hash, retention_date):
        root = ET.Element("XAIP", version="1.2")
        meta_node = ET.SubElement(root, "MetaData")
        for key, val in metadata.items():
            entry = ET.SubElement(meta_node, "Entry", key=key)
            entry.text = str(val)
        integrity_node = ET.SubElement(root, "Integrity")
        hash_node = ET.SubElement(integrity_node, "CheckSum", type="SHA-256")
        hash_node.text = doc_hash
        lifecycle_node = ET.SubElement(root, "Lifecycle")
        retention_node = ET.SubElement(lifecycle_node, "RetentionEnd")
        retention_node.text = retention_date.isoformat()
        return ET.tostring(root, encoding='unicode')

    def secure_delete(self, doc_hash, ald_interface):
        if ald_interface.is_under_legal_hold(doc_hash):
            raise PermissionError(f"LÖSCHUNG VERWEIGERT: Dokument {doc_hash} steht unter Legal Hold.")
        self.storage.remove_object(self.bucket, f"{doc_hash}.bin")
        self.storage.remove_object(self.bucket, f"{doc_hash}.xaip")
        self.db.log_transaction(doc_hash, "DESTRUCTION_GDPR", "SYSTEM", None)
        return True
