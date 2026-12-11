
from datetime import datetime
from decimal import Decimal

from pydantic import BaseModel, ConfigDict, Field


class DestinationCreate(BaseModel):

    model_config = ConfigDict(
        populate_by_name=True
    )

    name: str
    state: str
    image: str | None = None
    rating: Decimal = Decimal("0")
    description: str | None = None


class DestinationResponse(DestinationCreate):

    model_config = ConfigDict(
        from_attributes=True,
        populate_by_name=True
    )

    id: int

    is_active: bool = Field(
        alias="isActive"
    )

    created_at: datetime = Field(
        alias="createdAt"
    )


class DestinationListResponse(BaseModel):

    totalDestinations: int
    page: int
    pageSize: int
    totalPages: int

    destinations: list[DestinationResponse]

    model_config = ConfigDict(
        from_attributes=True
    )