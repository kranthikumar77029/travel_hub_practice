
from fastapi import APIRouter, Depends, status,Query
from sqlalchemy.orm import Session

from packages_service.app.database.connection import get_db

from packages_service.app.schemas.location import (
    LocationCreate,
    LocationResponse,
    LocationListResponse,
)

from packages_service.app.services.location_service import location_service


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
    return location_service.create_location(db, location_data)


# GET ALL LOCATIONS

@router.get("/", response_model=LocationListResponse)
def get_locations(
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=10, ge=1, le=100),
    search: str | None = Query(default=None),
    db: Session = Depends(get_db),
):
    return location_service.get_locations(
        db=db,
        page=page,
        page_size=page_size,
        search=search,
    )


# GET LOCATIONS BY DESTINATION
@router.get(
    "/destination/{destination_id}",
    response_model=LocationListResponse,
)
def get_locations_by_destination(
    destination_id: int,
    db: Session = Depends(get_db),
):
    return location_service.get_locations_by_destination(
        db,
        destination_id,
    )


# GET LOCATION BY ID
@router.get("/{location_id}", response_model=LocationResponse)
def get_location(
    location_id: int,
    db: Session = Depends(get_db),
):
    return location_service.get_location(db, location_id)


# UPDATE LOCATION
@router.put("/{location_id}", response_model=LocationResponse)
def update_location(
    location_id: int,
    location_data: LocationCreate,
    db: Session = Depends(get_db),
):
    return location_service.update_location(
        db,
        location_id,
        location_data,
    )


# DELETE LOCATION
@router.delete("/{location_id}")
def delete_location(
    location_id: int,
    db: Session = Depends(get_db),
):
    return location_service.delete_location(db, location_id)
