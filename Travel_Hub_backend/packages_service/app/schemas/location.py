from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class LocationCreate(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    name: str

    destination_id: int = Field(alias="destinationId")

    category: str | None = None
    address: str | None = None
    image: str | None = None
    description: str | None = None


class LocationResponse(LocationCreate):
    model_config = ConfigDict(
        from_attributes=True,
        populate_by_name=True,
    )

    id: int
    is_active: bool = Field(alias="isActive")
    created_at: datetime = Field(alias="createdAt")



class LocationListResponse(BaseModel):
    totalLocations: int
    page: int
    pageSize: int
    totalPages: int
    locations: list[LocationResponse]
