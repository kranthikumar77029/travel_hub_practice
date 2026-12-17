
from fastapi import APIRouter, Depends, Query, status
from sqlalchemy.orm import Session

from booking_service.app.database.connection import get_db

from booking_service.app.schemas.booking import (
    BookingCreate,
    BookingUpdate,
    BookingResponse,
    BookingListResponse,
)

from booking_service.app.services.booking_service import (
    booking_service,
)
from booking_service.app.core.internal_auth import verify_internal_service


router = APIRouter(
    prefix="/bookings",
    tags=["Bookings"],
)


# CREATE BOOKING
@router.post(
    "/",
    response_model=BookingResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_booking(
    data: BookingCreate,
    db: Session = Depends(get_db),
):
    return booking_service.create_booking(db, data)


# GET ALL BOOKINGS
@router.get(
    "/",
    response_model=BookingListResponse,
)
def get_all_bookings(
    page: int = Query(1, ge=1),
    page_size: int = Query(10, ge=1, le=100),
    db: Session = Depends(get_db),
):
    return booking_service.get_all_bookings(
        db,
        page=page,
        page_size=page_size,
    )


# GET CUSTOMER BOOKINGS
@router.get(
    "/customer/{customer_id}",
    response_model=BookingListResponse,
)
def get_customer_bookings(
    customer_id: int,
    page: int = Query(1, ge=1),
    page_size: int = Query(10, ge=1, le=100),
    db: Session = Depends(get_db),
):
    return booking_service.get_customer_bookings(
        db,
        customer_id=customer_id,
        page=page,
        page_size=page_size,
    )


# GET BOOKING BY ID
@router.get(
    "/{booking_id}",
    response_model=BookingResponse,
)
def get_booking(
    booking_id: int,
    db: Session = Depends(get_db),
):
    return booking_service.get_booking(db, booking_id)


# UPDATE BOOKING
@router.put(
    "/{booking_id}",
    response_model=BookingResponse,
)
def update_booking(
    booking_id: int,
    data: BookingUpdate,
    db: Session = Depends(get_db),
):
    return booking_service.update_booking(
        db,
        booking_id,
        data,
    )


# CANCEL BOOKING
@router.patch(
    "/{booking_id}/cancel",
    response_model=BookingResponse,
)
def cancel_booking(
    booking_id: int,
    db: Session = Depends(get_db),
):
    return booking_service.cancel_booking(
        db,
        booking_id,
    )

@router.patch("/internal/{booking_id}/payment-status")
def update_booking_payment_status(
    booking_id: int,
    data: BookingPaymentStatusUpdate,
    db: Session = Depends(get_db),
):
    return booking_service.update_payment_status(
        db,
        booking_id,
        data.payment_status
    )

@router.patch(
    "/internal/{booking_id}/payment-status",
    dependencies=[Depends(verify_internal_service)]
)
def update_booking_payment_status(
    booking_id: int,
    data: BookingPaymentStatusUpdate,
    db: Session = Depends(get_db),
):
    return booking_service.update_payment_status(
        db,
        booking_id,
        data.payment_status
    )