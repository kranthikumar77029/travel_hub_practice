
from datetime import datetime
from enum import Enum

from pydantic import BaseModel, ConfigDict, Field


class NotificationType(str, Enum):
    GENERAL = "general"
    BOOKING = "booking"
    PAYMENT = "payment"
    BOOKING_CANCELLED = "booking_cancelled"
    TRAVEL_REMINDER = "travel_reminder"


class NotificationChannel(str, Enum):
    IN_APP = "in_app"
    EMAIL = "email"


class NotificationCreate(BaseModel):

    user_id: int = Field(gt=0)

    notification_type: NotificationType

    channel: NotificationChannel = NotificationChannel.IN_APP

    title: str = Field(min_length=1, max_length=200)

    message: str = Field(min_length=1)

    reference_id: int | None = Field(default=None, gt=0)

    scheduled_at: datetime | None = None


class NotificationResponse(BaseModel):

    id: int

    user_id: int

    notification_type: NotificationType

    channel: NotificationChannel

    title: str

    message: str

    reference_id: int | None

    is_read: bool

    scheduled_at: datetime | None

    sent_at: datetime | None

    created_at: datetime

    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)


class NotificationListResponse(BaseModel):

    totalNotifications: int

    page: int

    pageSize: int

    totalPages: int

    notifications: list[NotificationResponse]


class NotificationReadUpdate(BaseModel):

    is_read: bool


class UnreadNotificationCountResponse(BaseModel):

    unreadCount: int
