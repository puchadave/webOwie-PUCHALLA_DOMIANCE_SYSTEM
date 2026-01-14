# Copilot Instructions for webOwie-refiine

## Project Overview
- **webOwie-refiine** is a modular platform with a Python backend (FastAPI, custom modules) and a frontend (likely JS/TS, see frontend/).
- Backend modules (see `backend/app/modules/`) provide domain-specific services (e.g., DMS, Mail, AI Marketing) and are integrated into the main backend app.
- Data migrations and seeds are managed via SQL files in `backend/migrations/` and `seed/`.

## Key Architectural Patterns
- **Modular Backend:** Each module (e.g., DMS, Mail) has its own README and entrypoints (e.g., `__main__.py`, `archiver.py`).
- **Integration:** Modules are designed for integration into the main backend. See module READMEs for integration details.
- **Frontend/Backend Split:** The `frontend/` and `backend/` directories are clearly separated, each with its own Dockerfile.

## Developer Workflows
- **Build/Run Backend:** Use the `backend/Dockerfile` or run `main.py` directly for development.
- **Migrations:** Apply SQL files in `backend/migrations/` for DB schema changes.
- **Seeding:** Use SQL in `seed/` to populate initial data.
- **Frontend:** Managed separately in `frontend/` (see `package.json`).
- **Mail Integration:** See `backend/app/modules/mail/README.md` and `docker-compose.yml` (if present) for mail server stack setup.

## Project-Specific Conventions
- **Module Structure:** Each backend module has a README describing its entrypoints, integration, and special features (e.g., BSIArchiver, SecureMailJournal, AI Marketing Engine).
- **Legal/Compliance:** Some modules (e.g., Mail Vault) implement legal requirements (BSI TR-ESOR, GoBD, HGB § 257).
- **Hash-Chains:** Used for evidence preservation in mail archiving (see module README).

## Integration & External Dependencies
- **Mail:** Integrates with external mail servers and AI marketing engines (see module README and docker-compose references).
- **DMS:** Document management with retention and secure delete features.
- **AI/ML:** Some modules (e.g., Mail Predator) use AI for marketing automation.

## Examples & References
- See `backend/app/modules/dms/README.md` and `backend/app/modules/mail/README.md` for module-specific patterns and integration notes.
- For legal/compliance archiving, review `archiver.py` in relevant modules.
- For frontend build/test, see `frontend/package.json` and `frontend/Dockerfile`.

---

**Update this file as new modules or workflows are added.**
