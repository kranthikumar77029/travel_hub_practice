
from fastapi import APIRouter, Depends, Query, HTTPException, status
from sqlalchemy.orm import Session

from notification_service.app.database.connection import get_db

from notification_service.app.schemas.notification import (
    NotificationCreate,
    NotificationResponse,
    NotificationListResponse,
    NotificationReadUpdate,
    UnreadNotificationCountResponse,
)

from notification_service.app.services.notification_service import (
    notification_service,
   
)
from notification_service.app.services.delivery_service import (
    notification_delivery_service,
)

router = APIRouter(
    prefix="/notifications",
    tags=["Notifications"]
)


# Create notification
@router.post(
    "/",
    response_model=NotificationResponse,
    status_code=status.HTTP_201_CREATED
)
def create_notification(
    data: NotificationCreate,
    db: Session = Depends(get_db)
):
    return notification_service.create_notification(
        db,
        data
    )


# Get all notifications for a customer
@router.get(
    "/",
    response_model=NotificationListResponse
)
def get_user_notifications(
    user_id: int = Query(gt=0),
    page: int = Query(1, ge=1),
    page_size: int = Query(10, ge=1, le=100),
    db: Session = Depends(get_db)
):
    result = notification_service.get_user_notifications(
        db,
        user_id,
        page,
        page_size
    )

    return {
        "totalNotifications": result["total"],
        "page": result["page"],
        "pageSize": result["pageSize"],
        "totalPages": result["totalPages"],
        "notifications": result["records"]
    }


# Get unread notifications
@router.get(
    "/unread",
    response_model=NotificationListResponse
)
def get_unread_notifications(
    user_id: int = Query(gt=0),
    page: int = Query(1, ge=1),
    page_size: int = Query(10, ge=1, le=100),
    db: Session = Depends(get_db)
):
    result = notification_service.get_unread_notifications(
        db,
        user_id,
        page,
        page_size
    )

    return {
        "totalNotifications": result["total"],
        "page": result["page"],
        "pageSize": result["pageSize"],
        "totalPages": result["totalPages"],
        "notifications": result["records"]
    }


# Get unread notification count
@router.get(
    "/unread-count",
    response_model=UnreadNotificationCountResponse
)
def get_unread_count(
    user_id: int = Query(gt=0),
    db: Session = Depends(get_db)
):
    return notification_service.get_unread_count(
        db,
        user_id
    )


# Get notification by ID
@router.get(
    "/{notification_id}",
    response_model=NotificationResponse
)
def get_notification(
    notification_id: int,
    user_id: int = Query(gt=0),
    db: Session = Depends(get_db)
):
    return notification_service.get_notification(
        db,
        notification_id,
        user_id
    )


# Mark notification as read or unread
@router.patch(
    "/{notification_id}/read",
    response_model=NotificationResponse
)
def update_read_status(
    notification_id: int,
    data: NotificationReadUpdate,
    user_id: int = Query(gt=0),
    db: Session = Depends(get_db)
):
    return notification_service.update_read_status(
        db,
        notification_id,
        user_id,
        data.is_read
    )


@router.post("/{notification_id}/send-email")
def send_notification_email(
    notification_id: int,
    db: Session = Depends(get_db),
):
    return notification_delivery_service.deliver_notification(
        db=db,
        notification_id=notification_id,
    )
