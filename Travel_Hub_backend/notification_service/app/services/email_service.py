
import os
import smtplib
import logging

from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

from dotenv import load_dotenv

load_dotenv()

logger = logging.getLogger(__name__)

SMTP_HOST = os.getenv("SMTP_HOST")
SMTP_PORT = int(os.getenv("SMTP_PORT", "587"))
SMTP_USERNAME = os.getenv("SMTP_USERNAME")
SMTP_PASSWORD = os.getenv("SMTP_PASSWORD")
SMTP_FROM_EMAIL = os.getenv("SMTP_FROM_EMAIL")
SMTP_FROM_NAME = os.getenv("SMTP_FROM_NAME", "TravelHub")


def send_email(
    recipient_email: str,
    subject: str,
    message: str
):

    required_settings = [
        SMTP_HOST,
        SMTP_USERNAME,
        SMTP_PASSWORD,
        SMTP_FROM_EMAIL,
    ]

    if not all(required_settings):
        raise ValueError("SMTP configuration is incomplete")

    email_message = MIMEMultipart("alternative")

    email_message["Subject"] = subject
    email_message["From"] = (
        f"{SMTP_FROM_NAME} <{SMTP_FROM_EMAIL}>"
    )
    email_message["To"] = recipient_email

    html_message = f"""
    <html>
        <body>
            <h2>{subject}</h2>
            <p>{message}</p>
            <br>
            <p>Thank you for choosing TravelHub!</p>
            <p>Team TravelHub</p>
        </body>
    </html>
    """

    email_message.attach(
        MIMEText(message, "plain", "utf-8")
    )

    email_message.attach(
        MIMEText(html_message, "html", "utf-8")
    )

    try:
        with smtplib.SMTP(SMTP_HOST, SMTP_PORT) as server:
            server.starttls()
            server.login(SMTP_USERNAME, SMTP_PASSWORD)

            server.sendmail(
                SMTP_FROM_EMAIL,
                recipient_email,
                email_message.as_string()
            )

        logger.info("Email sent to %s", recipient_email)

        return True

    except Exception:
        logger.exception("Failed to send email")
        raise
