
import os
import uuid
from decimal import Decimal

import httpx
from dotenv import load_dotenv
from fastapi import HTTPException
from sqlalchemy.orm import Session

from booking_service.app.repositories.booking_repository import (
    booking_repository,
)


load_dotenv()

PACKAGES_SERVICE_URL = os.getenv("PACKAGES_SERVICE_URL")


class BookingService:

    def __init__(self):
        self.repository = booking_repository

    # VALIDATE PACKAGE
    def validate_package(self, package_id: int):

        if not PACKAGES_SERVICE_URL:
            raise HTTPException(
                status_code=500,
                detail="Packages Service URL is not configured",
            )

        url = f"{PACKAGES_SERVICE_URL}/packages/{package_id}"

        try:
            response = httpx.get(url, timeout=5.0)

            if response.status_code == 404:
                raise HTTPException(
                    status_code=404,
                    detail="Package not found",
                )

            response.raise_for_status()

            return response.json()

        except httpx.RequestError:
            raise HTTPException(
                status_code=503,
                detail="Packages Service is unavailable",
            )

        except httpx.HTTPStatusError:
            raise HTTPException(
                status_code=502,
                detail="Error communicating with Packages Service",
            )

    # CREATE BOOKING
    def create_booking(self, db: Session, data):

        # Validate traveller count
        if data.adult_count + data.child_count <= 0:
            raise HTTPException(
                status_code=400,
                detail="At least one traveller is required",
            )

        # Validate package
        package = self.validate_package(data.package_id)

        # Get package details
        package_name = package.get("name")

        adult_price = package.get(
            "adultPrice",
            package.get("adult_price"),
        )

        child_price = package.get(
            "childPrice",
            package.get("child_price"),
        )

        if not package_name or adult_price is None or child_price is None:
            raise HTTPException(
                status_code=502,
                detail="Package response is missing required booking details",
            )

        # Convert prices to Decimal
        adult_price = Decimal(str(adult_price))
        child_price = Decimal(str(child_price))

        # Calculate total amount
        total_amount = (
            data.adult_count * adult_price
            + data.child_count * child_price
        )

        # Generate unique booking reference
        booking_reference = f"TH-{uuid.uuid4().hex[:12].upper()}"

        # Prepare booking data
        booking_data = {
            "booking_reference": booking_reference,
            "customer_id": data.customer_id,
            "package_id": data.package_id,
            "package_name": package_name,
            "travel_date": data.travel_date,
            "adult_count": data.adult_count,
            "child_count": data.child_count,
            "adult_price": adult_price,
            "child_price": child_price,
            "total_amount": total_amount,
            "booking_status": "pending",
            "payment_status": "pending",
        }

        return self.repository.create(db, booking_data)

    # GET BOOKING
    def get_booking(self, db: Session, booking_id: int):

        booking = self.repository.get_by_id(db, booking_id)

        if not booking:
            raise HTTPException(
                status_code=404,
                detail="Booking not found",
            )

        return booking

    # GET ALL BOOKINGS
    def get_all_bookings(self, db: Session, page=1, page_size=10):

        result = self.repository.get_all(
            db,
            page=page,
            page_size=page_size,
        )

        return {
            "totalBookings": result["total"],
            "page": result["page"],
            "pageSize": result["pageSize"],
            "totalPages": result["totalPages"],
            "bookings": result["records"],
        }

    # GET CUSTOMER BOOKINGS
    def get_customer_bookings(
        self,
        db: Session,
        customer_id: int,
        page=1,
        page_size=10,
    ):

        result = self.repository.get_by_customer(
            db,
            customer_id=customer_id,
            page=page,
            page_size=page_size,
        )

        return {
            "totalBookings": result["total"],
            "page": result["page"],
            "pageSize": result["pageSize"],
            "totalPages": result["totalPages"],
            "bookings": result["records"],
        }

    # UPDATE BOOKING
    def update_booking(self, db: Session, booking_id: int, data):

        booking = self.get_booking(db, booking_id)

        if booking.booking_status != "pending":
            raise HTTPException(
                status_code=400,
                detail="Only pending bookings can be updated",
            )

        update_data = data.model_dump(exclude_unset=True)

        if not update_data:
            raise HTTPException(
                status_code=400,
                detail="No fields provided for update",
            )

        if any(value is None for value in update_data.values()):
            raise HTTPException(
                status_code=400,
                detail="Update fields cannot be null",
            )

        adult_count = update_data.get(
            "adult_count",
            booking.adult_count,
        )

        child_count = update_data.get(
            "child_count",
            booking.child_count,
        )

        if adult_count + child_count <= 0:
            raise HTTPException(
                status_code=400,
                detail="At least one traveller is required",
            )

        # Recalculate using the original price snapshots
        update_data["total_amount"] = (
            adult_count * booking.adult_price
            + child_count * booking.child_price
        )

        return self.repository.update(
            db,
            booking,
            update_data,
        )

    # CANCEL BOOKING
    def cancel_booking(self, db: Session, booking_id: int):

        booking = self.get_booking(db, booking_id)

        if booking.booking_status == "cancelled":
            raise HTTPException(
                status_code=400,
                detail="Booking is already cancelled",
            )

        if booking.booking_status == "confirmed":
            raise HTTPException(
                status_code=400,
                detail="Confirmed bookings require cancellation policy validation",
            )

        return self.repository.update(
            db,
            booking,
            {"booking_status": "cancelled"},
        )


def update_payment_status(self, db, booking_id, payment_status):
    booking = self.booking_repository.get_by_id(db, booking_id)

    if not booking:
        raise HTTPException(
            status_code=404,
            detail="Booking not found"
        )

    return self.booking_repository.update_payment_status(
        db,
        booking,
        payment_status
    )
booking_service = BookingService()
