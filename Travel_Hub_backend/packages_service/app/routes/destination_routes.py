
from fastapi import APIRouter, Depends, status,Query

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

@router.get("/", response_model=DestinationListResponse)
def get_destinations(
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=10, ge=1, le=100),
    name: str | None = Query(default=None),
    state: str | None = Query(default=None),
    db: Session = Depends(get_db),
):
    return destination_service.get_destinations(
        db=db,
        page=page,
        page_size=page_size,
        name=name,
        state=state,
    )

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
