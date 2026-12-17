
import enum

from datetime import datetime, timezone

from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    Boolean,
    DateTime,
    Enum,
    Index,
    UniqueConstraint,
)

from notification_service.app.database.connection import Base


class NotificationType(str, enum.Enum):
    GENERAL = "general"
    BOOKING = "booking"
    PAYMENT = "payment"
    BOOKING_CANCELLED = "booking_cancelled"
    TRAVEL_REMINDER = "travel_reminder"


class NotificationChannel(str, enum.Enum):
    IN_APP = "in_app"
    EMAIL = "email"


class Notification(Base):

    __tablename__ = "notifications"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    user_id = Column(
        Integer,
        nullable=False,
        index=True
    )

    notification_type = Column(
        Enum(NotificationType, name="notification_type"),
        nullable=False
    )

    channel = Column(
        Enum(NotificationChannel, name="notification_channel"),
        nullable=False,
        default=NotificationChannel.IN_APP
    )

    title = Column(
        String(200),
        nullable=False
    )

    message = Column(
        Text,
        nullable=False
    )

    reference_id = Column(
        Integer,
        nullable=True,
        index=True
    )

    is_read = Column(
        Boolean,
        default=False,
        nullable=False
    )

    scheduled_at = Column(
        DateTime(timezone=True),
        nullable=True
    )

    sent_at = Column(
        DateTime(timezone=True),
        nullable=True
    )

    created_at = Column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        nullable=False
    )

    updated_at = Column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        onupdate=lambda: datetime.now(timezone.utc),
        nullable=False
    )

    __table_args__ = (
        UniqueConstraint(
            "user_id",
            "reference_id",
            "notification_type",
            "channel",
            name="uq_user_booking_notification_type_channel"
        ),

        Index(
            "idx_notification_user_created",
            "user_id",
            "created_at"
        ),

        Index(
            "idx_notification_scheduled",
            "scheduled_at",
            "sent_at"
        ),
    )
