import asyncio

class FollowUpProtocol:
    def __init__(self, push_service, mail_service, crm):
        self.push_service = push_service
        self.mail_service = mail_service
        self.crm = crm

    async def trigger_followup(self, call_summary, client_email, admin_id):
        # Push-Nachricht an Handy senden
        await self.push_service.send(
            admin_id,
            "Telefonat beendet. Soll ich Zusammenfassung und Angebot per E-Mail senden? [JA/NEIN]"
        )
        # Warte auf Bestätigung
        response = await self.push_service.await_response(admin_id)
        if response.strip().upper() == "JA":
            # E-Mail mit Zusammenfassung und Angebot senden
            await self.mail_service.send(
                to=client_email,
                subject="Ihr Gespräch mit webOwie – Zusammenfassung & Angebot",
                body=call_summary
            )
            # CRM-Log aktualisieren
            self.crm.log_followup(client_email, call_summary)
            return {"status": "SENT"}
        return {"status": "CANCELLED"}
