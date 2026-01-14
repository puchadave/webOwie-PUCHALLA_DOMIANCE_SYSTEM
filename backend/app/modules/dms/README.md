# DMS (Document Management System) Modul

Dieses Modul implementiert BSI TR-ESOR-konforme, WORM-gesicherte, revisionssichere Archivierung für das webOwie-System.

## Hauptkomponenten
- **archiver.py**: BSIArchiver-Klasse für XAIP, WORM, Retention, Secure Delete
- **router.py**: FastAPI-Endpoints (z.B. /api/v1/dms/stats)
- **__main__.py**: Startet FastAPI-App für das DMS-Modul

## API
- `GET /api/v1/dms/stats` – Echtzeit-Integritätsdaten für Dashboard

## Compliance
- BSI TR-ESOR, GoBD, DSGVO, WORM

## Integration
- MinIO/S3 für Storage
- PostgreSQL/Neo4j für Index/Audit

---
**Hinweis:** Dieses Modul ist für die Integration in das webOwie-Backend vorgesehen. Siehe archiver.py für Details zur BSIArchiver-Implementierung.
