import email
import hashlib
import mailbox
from datetime import datetime
from ..dms.archiver import BSIArchiver # Importiere DMS-Klasse

class SecureMailJournal:
    """
    Liest E-Mails aus dem Postfix-Journal und archiviert sie BSI-konform.
    """
    def __init__(self, journal_path, dms_archiver: BSIArchiver):
        self.journal_path = journal_path
        self.dms = dms_archiver

    def process_journal(self):
        # Öffne Maildir Format (Dovecot Standard)
        mbox = mailbox.Maildir(self.journal_path)

        for key, msg in mbox.items():
            try:
                # 1. Extrahiere Metadaten für Index
                raw_bytes = msg.as_bytes()
                msg_id = msg.get('Message-ID')
                subject = msg.get('Subject', '')
                
                # 2. DSGVO Check: Private E-Mail?
                if "[PRIVAT]" in subject.upper():
                    self._handle_private_mail(key, raw_bytes)
                    continue

                # 3. Klassifizierung via KI (Rechnung vs. Info)
                doc_type = self._classify_mail_content(msg)

                # 4. Ingest in DMS (WORM-Speicher)
                metadata = {
                    "sender": msg.get('From'),
                    "recipient": msg.get('To'),
                    "subject": subject,
                    "message_id": msg_id
                }
                
                self.dms.ingest_document(
                    file_bytes=raw_bytes,
                    metadata=metadata,
                    doc_type=doc_type, # z.B. "MAIL" oder "INVOICE"
                    user_id="SYSTEM_MAIL_DAEMON"
                )

                # 5. Lösche aus Journal (nur wenn sicher archiviert!)
                mbox.remove(key)

            except Exception as e:
                print(f"[MAIL-ARCHIVE] Fehler bei Mail {key}: {e}")

    def _classify_mail_content(self, msg):
        # Hier würde die KI den Text analysieren
        # Mockup:
        if "Rechnung" in msg.get('Subject', ''):
            return "INVOICE"
        return "MAIL"

    def _handle_private_mail(self, key, raw_bytes):
        # Gesonderte Logik für private Mails (z.B. sofort löschen oder separat speichern)
        pass
