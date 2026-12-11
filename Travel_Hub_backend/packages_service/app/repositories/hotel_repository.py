
from sqlalchemy.orm import Session

from packages_service.app.models.hotel import Hotel
from packages_service.app.core.pagination import paginate_query


class HotelRepository:

    # CREATE HOTEL
    def create(self, db: Session, data: dict):
        hotel = Hotel(**data)
        db.add(hotel)
        db.commit()
        db.refresh(hotel)
        return hotel

    # GET HOTELS WITH SEARCH AND PAGINATION
    def get_filtered_hotels(
        self,
        db: Session,
        page: int = 1,
        page_size: int = 10,
        search: str | None = None,
    ):
        query = db.query(Hotel)

        # SEARCH BY HOTEL NAME
        if search:
            query = query.filter(
                Hotel.name.ilike(f"%{search.strip()}%")
            )

        # LATEST HOTELS FIRST
        query = query.order_by(Hotel.id.desc())

        return paginate_query(
            query,
            page=page,
            page_size=page_size,
        )

    # GET ALL HOTELS
    def get_all(self, db: Session):
        return db.query(Hotel).all()

    # GET TOTAL COUNT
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
