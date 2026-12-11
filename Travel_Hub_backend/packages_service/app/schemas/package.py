
from datetime import date, datetime
from decimal import Decimal
from typing import Any

from pydantic import BaseModel, ConfigDict, Field


class PackageCreate(BaseModel):

    model_config = ConfigDict(populate_by_name=True)

    name: str
    destination_id: int | None = Field(default=None, alias="destinationId")
    destination: str
    state: str | None = None

    duration: str
    days: int
    nights: int

    adult_price: Decimal = Field(alias="adultPrice")
    child_price: Decimal = Field(alias="childPrice")
    max_travellers: int = Field(alias="maxTravellers")

    category: str
    rating: Decimal = Decimal("0")
    review_count: int = Field(default=0, alias="reviewCount")

    status: str = "draft"
    featured: bool = False
    best_seller: bool = Field(default=False, alias="bestSeller")

    image: str | None = None
    images: list[str] = []

    short_description: str | None = Field(
        default=None,
        alias="shortDescription"
    )
    description: str | None = None

    hotel: dict[str, Any] | None = None
    transport: dict[str, Any] | None = None
    meals: dict[str, Any] | None = None
    sightseeing: list[dict[str, Any]] = []
    itinerary: list[dict[str, Any]] = []

    inclusions: list[str] = []
    exclusions: list[str] = []

    cancellation_policy: str | None = Field(
        default=None,
        alias="cancellationPolicy"
    )

    available_dates: list[date] = Field(
        default=[],
        alias="availableDates"
    )

    booking_start: date | None = Field(
        default=None,
        alias="bookingStart"
    )
    booking_end: date | None = Field(
        default=None,
        alias="bookingEnd"
    )


class PackageResponse(PackageCreate):

    model_config = ConfigDict(
        from_attributes=True,
        populate_by_name=True
    )

    id: int
    created_at: datetime = Field(alias="createdAt")


class PackageListResponse(BaseModel):
    totalPackages: int
    page: int
    pageSize: int
    totalPages: int
    packages: list[PackageResponse]

    model_config = ConfigDict(from_attributes=True)
