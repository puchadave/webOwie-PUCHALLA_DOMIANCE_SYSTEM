import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

class MailPredatorEngine:
    def __init__(self, pne_interface, ara_interface):
        self.pne = pne_interface
        self.ara = ara_interface

    def execute_campaign(self, lead_profile, objective):
        # 1. PNE bestimmt Tonalität
        strategy = self.pne.get_persona_strategy(lead_profile['psych_score'])
        
        # 2. Content Generierung (via LLM)
        subject, body = self._generate_copy(strategy, objective)

        # 3. IP-Rotation via ARA (um Reputation zu schützen)
        smtp_server = self.ara.get_clean_smtp_node()

        # 4. Versand
        self._send_mail(
            to=lead_profile['email'],
            subject=subject,
            body=body,
            server_config=smtp_server
        )

    def _generate_copy(self, strategy, objective):
        if strategy['persona'] == "The_Analyst":
            return "Effizienz-Analyse: Ihre IT-Infrastruktur", "Sehr geehrter Herr..., basierend auf..."
        elif strategy['persona'] == "The_Protector":
            return "Haftungsrisiko minimieren", "Wussten Sie, dass nach HGB §..."
        return "News", "Hallo..."

    def _send_mail(self, to, subject, body, server_config):
        msg = MIMEMultipart()
        msg['From'] = "David Puchalla <contact@puchalla.pro>"
        msg['To'] = to
        msg['Subject'] = subject
        msg.attach(MIMEText(body, 'plain'))

        # Versand über den gewählten SMTP-Node
        # server = smtplib.SMTP(server_config['ip'], 587)
        # server.send_message(msg)
        print(f"[PREDATOR] E-Mail an {to} gesendet. Strategie: {subject}")
