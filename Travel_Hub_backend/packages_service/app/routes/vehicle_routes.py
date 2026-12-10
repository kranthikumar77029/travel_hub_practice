from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from packages_service.app.database.connection import get_db
from packages_service.app.models.vehicle import Vehicle
from packages_service.app.schemas.vehicle import (
    VehicleCreate,
    VehicleResponse,
    VehicleListResponse,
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
    vehicle = Vehicle(**vehicle_data.model_dump())

    db.add(vehicle)
    db.commit()
    db.refresh(vehicle)

    return vehicle


# GET ALL VEHICLES
@router.get("/", response_model=VehicleListResponse)
def get_vehicles(db: Session = Depends(get_db)):
    total_vehicles = db.query(Vehicle).count()
    vehicles = db.query(Vehicle).all()

    return {
        "totalVehicles": total_vehicles,
        "vehicles": vehicles,
    }


# GET VEHICLE BY ID
@router.get("/{vehicle_id}", response_model=VehicleResponse)
def get_vehicle(
    vehicle_id: int,
    db: Session = Depends(get_db),
):
    vehicle = db.query(Vehicle).filter(
        Vehicle.id == vehicle_id
    ).first()

    if not vehicle:
        raise HTTPException(
            status_code=404,
            detail="Vehicle not found",
        )

    return vehicle


# UPDATE VEHICLE
@router.put("/{vehicle_id}", response_model=VehicleResponse)
def update_vehicle(
    vehicle_id: int,
    vehicle_data: VehicleCreate,
    db: Session = Depends(get_db),
):
    vehicle = db.query(Vehicle).filter(
        Vehicle.id == vehicle_id
    ).first()

    if not vehicle:
        raise HTTPException(
            status_code=404,
            detail="Vehicle not found",
        )

    for key, value in vehicle_data.model_dump().items():
        setattr(vehicle, key, value)

    db.commit()
    db.refresh(vehicle)

    return vehicle


# DELETE VEHICLE
@router.delete("/{vehicle_id}")
def delete_vehicle(
    vehicle_id: int,
    db: Session = Depends(get_db),
):
    vehicle = db.query(Vehicle).filter(
        Vehicle.id == vehicle_id
    ).first()

    if not vehicle:
        raise HTTPException(
            status_code=404,
            detail="Vehicle not found",
        )

    db.delete(vehicle)
    db.commit()

    return {
        "message": "Vehicle deleted successfully",
        "vehicleId": vehicle_id,
    }