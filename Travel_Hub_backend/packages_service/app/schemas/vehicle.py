from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class VehicleCreate(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    type: str
    vehicle: str
    capacity: int = Field(gt=0)

    description: str | None = None


class VehicleResponse(VehicleCreate):
    model_config = ConfigDict(
        from_attributes=True,
        populate_by_name=True,
    )

    id: int
    is_active: bool = Field(alias="isActive")
    created_at: datetime = Field(alias="createdAt")


class VehicleListResponse(BaseModel):
    total_vehicles: int = Field(alias="totalVehicles")
    vehicles: list[VehicleResponse]

    model_config = ConfigDict(populate_by_name=True)