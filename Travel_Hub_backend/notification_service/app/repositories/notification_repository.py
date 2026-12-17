
from datetime import datetime, timezone

from sqlalchemy.orm import Session

from notification_service.app.models.notification import Notification


class NotificationRepository:

    def create(self, db: Session, data: dict):

        notification = Notification(**data)

        db.add(notification)
        db.commit()
        db.refresh(notification)

        return notification

    def get_by_id(self, db: Session, notification_id: int):

        return (
            db.query(Notification)
            .filter(Notification.id == notification_id)
            .first()
        )

    def get_by_user_id(
        self,
        db: Session,
        user_id: int,
        page: int = 1,
        page_size: int = 10
    ):

        query = db.query(Notification).filter(
            Notification.user_id == user_id
        )

        total = query.count()

        total_pages = (
            (total + page_size - 1) // page_size
            if total else 0
        )

        notifications = (
            query
            .order_by(Notification.created_at.desc())
            .offset((page - 1) * page_size)
            .limit(page_size)
            .all()
        )

        return {
            "total": total,
            "page": page,
            "pageSize": page_size,
            "totalPages": total_pages,
            "records": notifications
        }

    def get_unread_by_user_id(
        self,
        db: Session,
        user_id: int,
        page: int = 1,
        page_size: int = 10
    ):

        query = db.query(Notification).filter(
            Notification.user_id == user_id,
            Notification.is_read.is_(False)
        )

        total = query.count()

        total_pages = (
            (total + page_size - 1) // page_size
            if total else 0
        )

        notifications = (
            query
            .order_by(Notification.created_at.desc())
            .offset((page - 1) * page_size)
            .limit(page_size)
            .all()
        )

        return {
            "total": total,
            "page": page,
            "pageSize": page_size,
            "totalPages": total_pages,
            "records": notifications
        }

    def count_unread(self, db: Session, user_id: int):

        return (
            db.query(Notification)
            .filter(
                Notification.user_id == user_id,
                Notification.is_read.is_(False)
            )
            .count()
        )

    def mark_as_read(
        self,
        db: Session,
        notification: Notification,
        is_read: bool
    ):

        notification.is_read = is_read

        db.commit()
        db.refresh(notification)

        return notification

    def get_due_notifications(self, db: Session):

        now = datetime.now(timezone.utc)

        return (
            db.query(Notification)
            .filter(
                Notification.scheduled_at <= now,
                Notification.sent_at.is_(None)
            )
            .all()
        )


notification_repository = NotificationRepository()
