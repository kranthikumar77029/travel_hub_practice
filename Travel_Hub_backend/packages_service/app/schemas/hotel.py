from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class HotelCreate(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    name: str
    destination_id: int = Field(alias="destinationId")

    stars: int = 3
    location: str | None = None

    room_types: list[str] = Field(
        default_factory=list,
        alias="roomTypes",
    )

    facilities: list[str] = Field(
        default_factory=list,
    )

    image: str | None = None
    description: str | None = None


class HotelResponse(HotelCreate):
    model_config = ConfigDict(
        from_attributes=True,
        populate_by_name=True,
    )

    id: int
    is_active: bool = Field(alias="isActive")
    created_at: datetime = Field(alias="createdAt")


class HotelListResponse(BaseModel):
    total_hotels: int = Field(alias="totalHotels")
    hotels: list[HotelResponse]

    model_config = ConfigDict(populate_by_name=True)