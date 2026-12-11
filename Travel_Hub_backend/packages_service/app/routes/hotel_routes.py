
from fastapi import APIRouter, Depends, status,Query
from sqlalchemy.orm import Session

from packages_service.app.database.connection import get_db

from packages_service.app.schemas.hotel import (
    HotelCreate,
    HotelResponse,
    HotelListResponse,
)

from packages_service.app.services.hotel_service import hotel_service


router = APIRouter(
    prefix="/hotels",
    tags=["Hotels"],
)


# CREATE HOTEL
@router.post(
    "/",
    response_model=HotelResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_hotel(
    hotel_data: HotelCreate,
    db: Session = Depends(get_db),
):
    return hotel_service.create_hotel(db, hotel_data)


# GET ALL HOTELS

@router.get("/", response_model=HotelListResponse)
def get_hotels(
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=10, ge=1, le=100),
    search: str | None = Query(default=None),
    db: Session = Depends(get_db),
):
    return hotel_service.get_hotels(
        db=db,
        page=page,
        page_size=page_size,
        search=search,
    )

# GET HOTEL BY ID
@router.get("/{hotel_id}", response_model=HotelResponse)
def get_hotel(
    hotel_id: int,
    db: Session = Depends(get_db),
):
    return hotel_service.get_hotel(db, hotel_id)


# UPDATE HOTEL
@router.put("/{hotel_id}", response_model=HotelResponse)
def update_hotel(
    hotel_id: int,
    hotel_data: HotelCreate,
    db: Session = Depends(get_db),
):
    return hotel_service.update_hotel(
        db,
        hotel_id,
        hotel_data,
    )


# DELETE HOTEL
@router.delete("/{hotel_id}")
def delete_hotel(
    hotel_id: int,
    db: Session = Depends(get_db),
):
    return hotel_service.delete_hotel(db, hotel_id)
