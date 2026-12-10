
from fastapi import APIRouter, Depends, status

from sqlalchemy.orm import Session

from packages_service.app.database.connection import get_db

from packages_service.app.schemas.destination import (
    DestinationCreate,
    DestinationResponse,
    DestinationListResponse,
)

from packages_service.app.services.destination_service import (
    destination_service,
)


router = APIRouter(
    prefix="/destinations",
    tags=["Destinations"],
)


# ==========================================
# CREATE DESTINATION
# ==========================================

@router.post(
    "/",
    response_model=DestinationResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_destination(
    destination_data: DestinationCreate,
    db: Session = Depends(get_db),
):

    return destination_service.create_destination(
        db,
        destination_data,
    )


# ==========================================
# GET ALL DESTINATIONS
# ==========================================

@router.get(
    "/",
    response_model=DestinationListResponse,
)
def get_destinations(
    db: Session = Depends(get_db),
):

    return destination_service.get_destinations(db)


# ==========================================
# GET DESTINATION BY ID
# ==========================================

@router.get(
    "/{destination_id}",
    response_model=DestinationResponse,
)
def get_destination(
    destination_id: int,
    db: Session = Depends(get_db),
):

    return destination_service.get_destination(
        db,
        destination_id,
    )


# ==========================================
# UPDATE DESTINATION
# ==========================================

@router.put(
    "/{destination_id}",
    response_model=DestinationResponse,
)
def update_destination(
    destination_id: int,
    destination_data: DestinationCreate,
    db: Session = Depends(get_db),
):

    return destination_service.update_destination(
        db,
        destination_id,
        destination_data,
    )


# ==========================================
# DELETE DESTINATION
# ==========================================

@router.delete("/{destination_id}")
def delete_destination(
    destination_id: int,
    db: Session = Depends(get_db),
):

    return destination_service.delete_destination(
        db,
        destination_id,
    )
