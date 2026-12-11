
from fastapi import APIRouter, Depends, status,Query
from sqlalchemy.orm import Session

from packages_service.app.database.connection import get_db

from packages_service.app.schemas.vehicle import (
    VehicleCreate,
    VehicleResponse,
    VehicleListResponse,
)

from packages_service.app.services.vehicle_service import (
    vehicle_service,
)


router = APIRouter(
    prefix="/vehicles",
    tags=["Vehicles"],
)


# CREATE VEHICLE
@router.post(
    "/",
    response_model=VehicleResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_vehicle(
    vehicle_data: VehicleCreate,
    db: Session = Depends(get_db),
):
    return vehicle_service.create_vehicle(db, vehicle_data)


# GET ALL VEHICLES

@router.get("/", response_model=VehicleListResponse)
def get_vehicles(
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=10, ge=1, le=100),
    db: Session = Depends(get_db),
):
    return vehicle_service.get_vehicles(
        db=db,
        page=page,
        page_size=page_size,
    )



# GET VEHICLE BY ID
@router.get("/{vehicle_id}", response_model=VehicleResponse)
def get_vehicle(
    vehicle_id: int,
    db: Session = Depends(get_db),
):
    return vehicle_service.get_vehicle(db, vehicle_id)


# UPDATE VEHICLE
@router.put("/{vehicle_id}", response_model=VehicleResponse)
def update_vehicle(
    vehicle_id: int,
    vehicle_data: VehicleCreate,
    db: Session = Depends(get_db),
):
    return vehicle_service.update_vehicle(
        db,
        vehicle_id,
        vehicle_data,
    )


# DELETE VEHICLE
@router.delete("/{vehicle_id}")
def delete_vehicle(
    vehicle_id: int,
    db: Session = Depends(get_db),
):
    return vehicle_service.delete_vehicle(db, vehicle_id)
