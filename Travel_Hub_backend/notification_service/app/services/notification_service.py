
from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from notification_service.app.models.notification import (
    NotificationType as ModelNotificationType,
    NotificationChannel as ModelNotificationChannel,
)

from notification_service.app.repositories.notification_repository import (
    notification_repository,
)


class NotificationService:

    def __init__(self):
        self.notification_repository = notification_repository

    # Create notification
    def create_notification(self, db: Session, data):

        notification_data = data.model_dump()

        # Convert schema enums to SQLAlchemy model enums
        notification_data["notification_type"] = (
            ModelNotificationType(
                data.notification_type.value
            )
        )

        notification_data["channel"] = (
            ModelNotificationChannel(
                data.channel.value
            )
        )

        try:
            return self.notification_repository.create(
                db,
                notification_data
            )
        except Exception:
            db.rollback()
            raise

    # Get single notification
    def get_notification(
        self,
        db: Session,
        notification_id: int,
        user_id: int
    ):

        notification = self.notification_repository.get_by_id(
            db,
            notification_id
        )

        if not notification:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Notification not found"
            )

        if notification.user_id != user_id:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="You cannot access this notification"
            )

        return notification

    # Get all customer notifications
    def get_user_notifications(
        self,
        db: Session,
        user_id: int,
        page: int = 1,
        page_size: int = 10
    ):

        return self.notification_repository.get_by_user_id(
            db,
            user_id,
            page,
            page_size
        )

    # Get unread notifications
    def get_unread_notifications(
        self,
        db: Session,
        user_id: int,
        page: int = 1,
        page_size: int = 10
    ):

        return self.notification_repository.get_unread_by_user_id(
            db,
            user_id,
            page,
            page_size
        )

    # Get unread notification count
    def get_unread_count(
        self,
        db: Session,
        user_id: int
    ):

        count = self.notification_repository.count_unread(
            db,
            user_id
        )

        return {
            "unreadCount": count
        }

    # Mark notification as read or unread
    def update_read_status(
        self,
        db: Session,
        notification_id: int,
        user_id: int,
        is_read: bool
    ):

        notification = self.get_notification(
            db,
            notification_id,
            user_id
        )

        return self.notification_repository.mark_as_read(
            db,
            notification,
            is_read
        )

    # Get scheduled notifications that are due
    def get_due_notifications(self, db: Session):

        return self.notification_repository.get_due_notifications(
            db
        )


notification_service = NotificationService()
