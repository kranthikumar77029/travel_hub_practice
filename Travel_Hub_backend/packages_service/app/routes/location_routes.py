from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from packages_service.app.database.connection import get_db

from packages_service.app.models.location import Location
from packages_service.app.models.destination import Destination

from packages_service.app.schemas.location import (
    LocationCreate,
    LocationResponse,
    LocationListResponse,
)

router = APIRouter(
    prefix="/locations",
    tags=["Locations"],
)


# CREATE LOCATION
@router.post(
    "/",
    response_model=LocationResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_location(
    location_data: LocationCreate,
    db: Session = Depends(get_db),
):
    destination = db.query(Destination).filter(
        Destination.id == location_data.destination_id
    ).first()

    if not destination:
        raise HTTPException(
            status_code=404,
            detail="Destination not found",
        )

    location = Location(**location_data.model_dump())

    db.add(location)
    db.commit()
    db.refresh(location)

    return location


# GET ALL LOCATIONS
@router.get("/", response_model=LocationListResponse)
def get_locations(db: Session = Depends(get_db)):
    total_locations = db.query(Location).count()

    locations = db.query(Location).all()

    return {
        "totalLocations": total_locations,
        "locations": locations,
    }


# GET LOCATIONS BY DESTINATION
@router.get(
    "/destination/{destination_id}",
    response_model=LocationListResponse,
)
def get_locations_by_destination(
    destination_id: int,
    db: Session = Depends(get_db),
):
    destination = db.query(Destination).filter(
        Destination.id == destination_id
    ).first()

    if not destination:
        raise HTTPException(
            status_code=404,
            detail="Destination not found",
        )

    locations = db.query(Location).filter(
        Location.destination_id == destination_id
    ).all()

    return {
        "totalLocations": len(locations),
        "locations": locations,
    }


# GET LOCATION BY ID
@router.get("/{location_id}", response_model=LocationResponse)
def get_location(
    location_id: int,
    db: Session = Depends(get_db),
):
    location = db.query(Location).filter(
        Location.id == location_id
    ).first()

    if not location:
        raise HTTPException(
            status_code=404,
            detail="Location not found",
        )

    return location


# UPDATE LOCATION
@router.put("/{location_id}", response_model=LocationResponse)
def update_location(
    location_id: int,
    location_data: LocationCreate,
    db: Session = Depends(get_db),
):
    location = db.query(Location).filter(
        Location.id == location_id
    ).first()

    if not location:
        raise HTTPException(
            status_code=404,
            detail="Location not found",
        )

    destination = db.query(Destination).filter(
        Destination.id == location_data.destination_id
    ).first()

    if not destination:
        raise HTTPException(
            status_code=404,
            detail="Destination not found",
        )

    for key, value in location_data.model_dump().items():
        setattr(location, key, value)

    db.commit()
    db.refresh(location)

    return location


# DELETE LOCATION
@router.delete("/{location_id}")
def delete_location(
    location_id: int,
    db: Session = Depends(get_db),
):
    location = db.query(Location).filter(
        Location.id == location_id
    ).first()

    if not location:
        raise HTTPException(
            status_code=404,
            detail="Location not found",
        )

    db.delete(location)
    db.commit()

    return {
        "message": "Location deleted successfully",
        "locationId": location_id,
    }