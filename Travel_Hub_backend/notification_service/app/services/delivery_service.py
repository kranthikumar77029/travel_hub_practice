
from sqlalchemy.orm import Session
from fastapi import HTTPException, status

from notification_service.app.models.notification import (
    Notification,
    NotificationChannel,
)

from notification_service.app.core.auth_client import get_user_email
from notification_service.app.services.email_service import send_email


class NotificationDeliveryService:

    def deliver_notification(
        self,
        db: Session,
        notification_id: int,
    ):

        notification = db.query(Notification).filter(
            Notification.id == notification_id
        ).first()

        if not notification:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Notification not found",
            )

        if notification.channel != NotificationChannel.EMAIL:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="This notification is not an email notification",
            )

        if notification.sent_at is not None:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Notification has already been sent",
            )

        recipient_email = get_user_email(notification.user_id)

        try:
            send_email(
                recipient_email=recipient_email,
                subject=notification.title,
                message=notification.message,
            )

            notification.sent_at = notification.created_at

            db.commit()
            db.refresh(notification)

            return notification

        except Exception:
            db.rollback()
            raise


notification_delivery_service = NotificationDeliveryService()
