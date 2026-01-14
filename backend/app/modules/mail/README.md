# SYS-MAIL Modul (VAULT & PREDATOR)

Dieses Modul implementiert:
- **SYS-MAIL-VAULT**: Rechtssichere E-Mail-Archivierung (BSI TR-ESOR, GoBD, HGB § 257)
- **SYS-MAIL-PREDATOR**: AI Marketing Engine mit PNE/ARA Integration

## Komponenten
- **archiver.py**: SecureMailJournal Daemon für Journaling und DMS-WORM Archivierung
- **predator.py**: MailPredatorEngine für KI-basiertes Targeting und Versand

## Compliance
- Journaling via Postfix BCC
- DSGVO/GoBD/HGB-konforme Speicherung
- Hash-Chains (Merkle Trees) für Beweiswerterhaltung

## Integration
- MinIO Object Lock (WORM)
- PostgreSQL/Neo4j Index
- CRM Legal Hold

## Deployment
- Siehe docker-compose.yml für Mailserver-Stack

---
**Hinweis:** Für gerichtsfeste Archivierung ist eine Verfahrensdokumentation (PDF) erforderlich.
