
from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    status,
)

from sqlalchemy.orm import Session

from packages_service.app.database.connection import get_db
from packages_service.app.models.destination import Destination

from packages_service.app.schemas.destination import (
    DestinationCreate,
    DestinationResponse,
    DestinationListResponse,
)


router = APIRouter(
    prefix="/destinations",
    tags=["Destinations"]
)


# ==========================================
# CREATE DESTINATION
# ==========================================

@router.post(
    "/",
    response_model=DestinationResponse,
    status_code=status.HTTP_201_CREATED
)
def create_destination(
    destination_data: DestinationCreate,
    db: Session = Depends(get_db)
):

    destination = Destination(
        **destination_data.model_dump()
    )

    db.add(destination)
    db.commit()
    db.refresh(destination)

    return destination


# ==========================================
# GET ALL DESTINATIONS
# ==========================================

@router.get(
    "/",
    response_model=DestinationListResponse
)
def get_destinations(
    db: Session = Depends(get_db)
):

    total_destinations = (
        db.query(Destination).count()
    )

    destinations = (
        db.query(Destination).all()
    )

    return {
        "totalDestinations": total_destinations,
        "destinations": destinations
    }


# ==========================================
# GET DESTINATION BY ID
# ==========================================

@router.get(
    "/{destination_id}",
    response_model=DestinationResponse
)
def get_destination(
    destination_id: int,
    db: Session = Depends(get_db)
):

    destination = (
        db.query(Destination)
        .filter(Destination.id == destination_id)
        .first()
    )

    if destination is None:
        raise HTTPException(
            status_code=404,
            detail="Destination not found"
        )

    return destination


# ==========================================
# UPDATE DESTINATION
# ==========================================

@router.put(
    "/{destination_id}",
    response_model=DestinationResponse
)
def update_destination(
    destination_id: int,
    destination_data: DestinationCreate,
    db: Session = Depends(get_db)
):

    destination = (
        db.query(Destination)
        .filter(Destination.id == destination_id)
        .first()
    )

    if destination is None:
        raise HTTPException(
            status_code=404,
            detail="Destination not found"
        )

    update_data = destination_data.model_dump()

    for field, value in update_data.items():
        setattr(destination, field, value)

    db.commit()
    db.refresh(destination)

    return destination


# ==========================================
# DELETE DESTINATION
# ==========================================

@router.delete("/{destination_id}")
def delete_destination(
    destination_id: int,
    db: Session = Depends(get_db)
):

    destination = (
        db.query(Destination)
        .filter(Destination.id == destination_id)
        .first()
    )

    if destination is None:
        raise HTTPException(
            status_code=404,
            detail="Destination not found"
        )

    db.delete(destination)
    db.commit()

    return {
        "message": "Destination deleted successfully",
        "destinationId": destination_id
    }
