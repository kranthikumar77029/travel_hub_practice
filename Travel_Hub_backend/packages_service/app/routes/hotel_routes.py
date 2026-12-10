from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from packages_service.app.database.connection import get_db
from packages_service.app.models.hotel import Hotel
from packages_service.app.models.destination import Destination

from packages_service.app.schemas.hotel import (
    HotelCreate,
    HotelResponse,
    HotelListResponse,
)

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
    destination = db.query(Destination).filter(
        Destination.id == hotel_data.destination_id
    ).first()

    if not destination:
        raise HTTPException(
            status_code=404,
            detail="Destination not found",
        )

    hotel = Hotel(**hotel_data.model_dump())

    db.add(hotel)
    db.commit()
    db.refresh(hotel)

    return hotel


# GET ALL HOTELS
@router.get("/", response_model=HotelListResponse)
def get_hotels(db: Session = Depends(get_db)):
    total_hotels = db.query(Hotel).count()
    hotels = db.query(Hotel).all()

    return {
        "totalHotels": total_hotels,
        "hotels": hotels,
    }


# GET HOTEL BY ID
@router.get("/{hotel_id}", response_model=HotelResponse)
def get_hotel(
    hotel_id: int,
    db: Session = Depends(get_db),
):
    hotel = db.query(Hotel).filter(
        Hotel.id == hotel_id
    ).first()

    if not hotel:
        raise HTTPException(
            status_code=404,
            detail="Hotel not found",
        )

    return hotel


# UPDATE HOTEL
@router.put("/{hotel_id}", response_model=HotelResponse)
def update_hotel(
    hotel_id: int,
    hotel_data: HotelCreate,
    db: Session = Depends(get_db),
):
    hotel = db.query(Hotel).filter(
        Hotel.id == hotel_id
    ).first()

    if not hotel:
        raise HTTPException(
            status_code=404,
            detail="Hotel not found",
        )

    destination = db.query(Destination).filter(
        Destination.id == hotel_data.destination_id
    ).first()

    if not destination:
        raise HTTPException(
            status_code=404,
            detail="Destination not found",
        )

    for key, value in hotel_data.model_dump().items():
        setattr(hotel, key, value)

    db.commit()
    db.refresh(hotel)

    return hotel


# DELETE HOTEL
@router.delete("/{hotel_id}")
def delete_hotel(
    hotel_id: int,
    db: Session = Depends(get_db),
):
    hotel = db.query(Hotel).filter(
        Hotel.id == hotel_id
    ).first()

    if not hotel:
        raise HTTPException(
            status_code=404,
            detail="Hotel not found",
        )

    db.delete(hotel)
    db.commit()

    return {
        "message": "Hotel deleted successfully",
        "hotelId": hotel_id,
    }