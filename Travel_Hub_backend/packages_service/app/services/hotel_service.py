
from fastapi import HTTPException

from packages_service.app.repositories.hotel_repository import (
    HotelRepository,
)

from packages_service.app.models.destination import Destination


class HotelService:

    def __init__(self):
        self.repository = HotelRepository()

    # VALIDATE DESTINATION
    def validate_destination(self, db, destination_id: int):
        destination = (
            db.query(Destination)
            .filter(Destination.id == destination_id)
            .first()
        )

        if not destination:
            raise HTTPException(
                status_code=404,
                detail="Destination not found",
            )

        return destination

    # CREATE HOTEL
    def create_hotel(self, db, hotel_data):
        self.validate_destination(
            db,
            hotel_data.destination_id,
        )

        data = hotel_data.model_dump()

        return self.repository.create(db, data)

    # GET ALL HOTELS
 
def get_hotels(
    self,
    db,
    page=1,
    page_size=10,
    search=None,
):
    result = self.repository.get_filtered_hotels(
        db=db,
        page=page,
        page_size=page_size,
        search=search,
    )

    return {
        "totalHotels": result["total"],
        "page": result["page"],
        "pageSize": result["pageSize"],
        "totalPages": result["totalPages"],
        "hotels": result["records"],
    }


    # GET HOTEL BY ID
    def get_hotel(self, db, hotel_id: int):
        hotel = self.repository.get_by_id(db, hotel_id)

        if not hotel:
            raise HTTPException(
                status_code=404,
                detail="Hotel not found",
            )

        return hotel

    # UPDATE HOTEL
    def update_hotel(self, db, hotel_id: int, hotel_data):
        hotel = self.get_hotel(db, hotel_id)

        self.validate_destination(
            db,
            hotel_data.destination_id,
        )

        data = hotel_data.model_dump()

        return self.repository.update(db, hotel, data)

    # DELETE HOTEL
    def delete_hotel(self, db, hotel_id: int):
        hotel = self.get_hotel(db, hotel_id)

        self.repository.delete(db, hotel)

        return {
            "message": "Hotel deleted successfully",
            "hotelId": hotel_id,
        }


hotel_service = HotelService()
