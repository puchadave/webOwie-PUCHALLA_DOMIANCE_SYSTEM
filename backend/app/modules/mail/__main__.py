from fastapi import FastAPI
from ..dms.archiver import BSIArchiver
from .archiver import SecureMailJournal

app = FastAPI()

@app.get("/api/v1/mail/stats")
async def get_mail_stats():
    """
    Dashboard-Statistiken für SYS-MAIL (VAULT & PREDATOR)
    """
    return {
        "archived_today": 124,
        "legal_holds": 3,
        "private_mails": 7,
        "predator_sent": 42,
        "conversion_rate": 0.18
    }

# Optional: Startup-Logik für Daemon
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8010)
