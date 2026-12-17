
import os

import httpx

from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from dotenv import load_dotenv

from payment_service.app.repositories.payment_repository import (
    payment_repository
)

load_dotenv()

BOOKING_SERVICE_URL = os.getenv("BOOKING_SERVICE_URL")

if not BOOKING_SERVICE_URL:
    raise ValueError("BOOKING_SERVICE_URL is missing from .env")


class PaymentService:

    def __init__(self):
        self.payment_repository = payment_repository

    # Create payment
    def create_payment(
        self,
        db: Session,
        data,
        customer_id: int
    ):

        # 1. Get booking details from Booking Service
        try:
            response = httpx.get(
                f"{BOOKING_SERVICE_URL}/bookings/{data.booking_id}",
                timeout=10.0
            )

        except httpx.RequestError:
            raise HTTPException(
                status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
                detail="Booking Service is unavailable"
            )

        if response.status_code == 404:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Booking not found"
            )

        if response.status_code != 200:
            raise HTTPException(
                status_code=status.HTTP_502_BAD_GATEWAY,
                detail="Unable to retrieve booking details"
            )

        booking = response.json()

        # 2. Verify booking ownership
        if booking.get("customer_id") != customer_id:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="You cannot pay for another customer's booking"
            )

        # 3. Check booking status
        if booking.get("booking_status") != "confirmed":
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Payment is allowed only for confirmed bookings"
            )

        # 4. Check payment status
        if booking.get("payment_status") == "paid":
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="This booking has already been paid"
            )

        # 5. Get booking amount
        amount = booking.get("total_amount")

        if amount is None or float(amount) <= 0:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Invalid booking amount"
            )

        # 6. Create payment record
        payment_data = {
            "booking_id": data.booking_id,
            "customer_id": customer_id,
            "amount": amount,
            "currency": "INR",
            "payment_method": data.payment_method,
            "payment_status": "pending"
        }

        try:
            return self.payment_repository.create(
                db,
                payment_data
            )

        except Exception:
            db.rollback()
            raise

    # Get payment by ID
    def get_payment(
        self,
        db: Session,
        payment_id: int,
        customer_id: int
    ):

        payment = self.payment_repository.get_by_id(
            db,
            payment_id
        )

        if not payment:
            raise HTTPException(
                status_code=404,
                detail="Payment not found"
            )

        if payment.customer_id != customer_id:
            raise HTTPException(
                status_code=403,
                detail="You cannot access this payment"
            )

        return payment

    # Get customer payment history
    def get_customer_payments(
        self,
        db: Session,
        customer_id: int,
        page: int = 1,
        page_size: int = 10
    ):

        result = self.payment_repository.get_by_customer_id(
            db,
            customer_id,
            page,
            page_size
        )

        return {
            "totalPayments": result["total"],
            "page": result["page"],
            "pageSize": result["pageSize"],
            "totalPages": result["totalPages"],
            "payments": result["records"]
        }


    # Update payment status
def update_payment_status(self, db: Session, payment_id: int, data):
    payment = self.payment_repository.get_by_id(db, payment_id)

    if not payment:
        raise HTTPException(
            status_code=404,
            detail="Payment not found"
        )

    if payment.payment_status in ("successful", "refunded"):
        raise HTTPException(
            status_code=400,
            detail=f"Payment is already {payment.payment_status}"
        )

    if data.payment_status == "successful":
        try:
            response = httpx.patch(
                f"{BOOKING_SERVICE_URL}/bookings/internal/"
                f"{payment.booking_id}/payment-status",
                json={"payment_status": "paid"},
                headers={
                    "X-Internal-API-Key": os.getenv(
                        "INTERNAL_SERVICE_API_KEY"
                    )
                },
                timeout=10.0
            )
            response.raise_for_status()

        except httpx.RequestError:
            raise HTTPException(
                status_code=503,
                detail="Unable to connect to Booking Service"
            )

        except httpx.HTTPStatusError:
            raise HTTPException(
                status_code=502,
                detail="Booking Service could not update payment status"
            )

    update_data = {
        "payment_status": data.payment_status,
        "provider_payment_id": data.provider_payment_id,
        "failure_reason": data.failure_reason
    }

    return self.payment_repository.update(
        db,
        payment,
        update_data
    )

payment_service = PaymentService()
