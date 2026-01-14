class ChronosMediaFactory:
    def __init__(self, emti, nci, pve, genesis):
        self.emti = emti
        self.nci = nci
        self.pve = pve
        self.genesis = genesis

    async def generate_daily_bulletin(self, tenant_id):
        trend = await self.emti.get_top_osint_trend(sector="IT-Security")
        blog_content = await self.nci.chat_request(
            f"Schreibe einen Experten-Blogartikel über {trend['title']}. Fokus: Fallstudie und Handlungsempfehlung für KMU."
        )
        vlog_script = await self.nci.chat_request(
            f"Erstelle ein 60-Sekunden Video-Script basierend auf: {blog_content}"
        )
        audio_file = await self.pve.speak(vlog_script, priority="MEDIUM")
        await self.genesis.post_article(
            tenant_id,
            title=f"Update: {trend['title']}",
            body=blog_content,
            audio_ref=audio_file
        )
        return {"status": "CONTENT_PUBLISHED", "trend": trend['title']}
