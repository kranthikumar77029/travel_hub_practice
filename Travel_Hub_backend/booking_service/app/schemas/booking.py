
from datetime import date, datetime
from decimal import Decimal
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field


# CREATE BOOKING
class BookingCreate(BaseModel):

    customer_id: int = Field(gt=0)
    package_id: int = Field(gt=0)

    travel_date: date

    adult_count: int = Field(default=1, ge=0)
    child_count: int = Field(default=0, ge=0)


# UPDATE BOOKING
class BookingUpdate(BaseModel):

    travel_date: date | None = None

    adult_count: int | None = Field(default=None, ge=0)
    child_count: int | None = Field(default=None, ge=0)


# BOOKING RESPONSE
class BookingResponse(BaseModel):

    id: int
    booking_reference: str

    customer_id: int
    package_id: int
    package_name: str

    travel_date: date

    adult_count: int
    child_count: int

    adult_price: Decimal
    child_price: Decimal

    total_amount: Decimal

    booking_status: str
    payment_status: str

    created_at: datetime
    updated_at: datetime | None = None

    model_config = ConfigDict(from_attributes=True)


# BOOKING LIST RESPONSE
class BookingListResponse(BaseModel):

    totalBookings: int
    page: int
    pageSize: int
    totalPages: int

    bookings: list[BookingResponse]

    model_config = ConfigDict(from_attributes=True)

class BookingPaymentStatusUpdate(BaseModel):
    payment_status: Literal["pending", "paid", "failed", "refunded"]