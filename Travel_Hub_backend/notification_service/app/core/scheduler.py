
import os
import logging

import httpx

from datetime import datetime, timedelta
from zoneinfo import ZoneInfo

from dotenv import load_dotenv
from apscheduler.schedulers.background import BackgroundScheduler
from sqlalchemy.exc import IntegrityError

from notification_service.app.database.connection import SessionLocal

from notification_service.app.models.notification import (
    NotificationType,
    NotificationChannel,
)

from notification_service.app.repositories.notification_repository import (
    notification_repository,
)


load_dotenv()

logger = logging.getLogger(__name__)

BOOKING_SERVICE_URL = os.getenv("BOOKING_SERVICE_URL")

if not BOOKING_SERVICE_URL:
    raise ValueError("BOOKING_SERVICE_URL is missing from .env")

TIMEZONE = ZoneInfo("Asia/Kolkata")


def send_three_day_travel_reminders():

    today = datetime.now(TIMEZONE).date()
    reminder_date = today + timedelta(days=3)

    logger.info(
        "Checking bookings for travel date: %s",
        reminder_date
    )

    db = SessionLocal()

    try:
        page = 1
        page_size = 100

        with httpx.Client(timeout=15.0) as client:

            while True:

                response = client.get(
                    f"{BOOKING_SERVICE_URL}/bookings/",
                    params={
                        "page": page,
                        "page_size": page_size
                    }
                )

                response.raise_for_status()

                result = response.json()

                bookings = result.get("bookings", [])

                for booking in bookings:

                    if booking.get("booking_status") != "confirmed":
                        continue

                    travel_date = booking.get("travel_date")

                    if not travel_date:
                        continue

                    travel_date = datetime.fromisoformat(
                        travel_date.replace("Z", "+00:00")
                    ).date() if "T" in travel_date else datetime.strptime(
                        travel_date[:10], "%Y-%m-%d"
                    ).date()

                    if travel_date != reminder_date:
                        continue

                    booking_id = booking.get("id")
                    customer_id = booking.get("customer_id")
                    package_name = booking.get("package_name")

                    if not booking_id or not customer_id:
                        continue

                    now = datetime.now(TIMEZONE)

                    notification_data = {
                        "user_id": customer_id,
                        "notification_type": NotificationType.TRAVEL_REMINDER,
                        "channel": NotificationChannel.IN_APP,
                        "title": "Your trip is coming soon!",
                        "message": (
                            f"Your {package_name} trip is scheduled "
                            "in 3 days. Please prepare for your journey!"
                        ),
                        "reference_id": booking_id,
                        "scheduled_at": now,
                        "sent_at": now,
                    }

                    try:
                        notification_repository.create(
                            db,
                            notification_data
                        )

                        logger.info(
                            "Travel reminder created for booking %s",
                            booking_id
                        )

                    except IntegrityError:
                        db.rollback()

                        logger.info(
                            "Reminder already exists for booking %s",
                            booking_id
                        )

                total_pages = result.get("totalPages", page)

                if page >= total_pages:
                    break

                page += 1

    except httpx.RequestError:
        logger.exception("Booking Service is unavailable")

    except httpx.HTTPStatusError:
        logger.exception("Booking Service returned an error")

    except Exception:
        logger.exception("Travel reminder scheduler failed")

    finally:
        db.close()


scheduler = BackgroundScheduler(timezone=TIMEZONE)

scheduler.add_job(
    send_three_day_travel_reminders,
    trigger="cron",
    hour=9,
    minute=0,
    id="three_day_travel_reminders",
    replace_existing=True,
    max_instances=1,
    coalesce=True,
)
