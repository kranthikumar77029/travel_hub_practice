
from sqlalchemy.orm import Session

from packages_service.app.models.hotel import Hotel


class HotelRepository:

    # CREATE HOTEL
    def create(self, db: Session, data: dict):
        hotel = Hotel(**data)

        db.add(hotel)
        db.commit()
        db.refresh(hotel)

        return hotel

    # GET ALL HOTELS
    def get_all(self, db: Session):
        return db.query(Hotel).all()

    # COUNT HOTELS
    def count(self, db: Session):
        return db.query(Hotel).count()

    # GET HOTEL BY ID
    def get_by_id(self, db: Session, hotel_id: int):
        return (
            db.query(Hotel)
            .filter(Hotel.id == hotel_id)
            .first()
        )

    # UPDATE HOTEL
    def update(self, db: Session, hotel, data: dict):
        for field, value in data.items():
            setattr(hotel, field, value)

        db.commit()
        db.refresh(hotel)

        return hotel

    # DELETE HOTEL
    def delete(self, db: Session, hotel):
        db.delete(hotel)
        db.commit()
