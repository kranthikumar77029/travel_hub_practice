
from sqlalchemy.orm import Session

from packages_service.app.models.location import Location
from packages_service.app.core.pagination import paginate_query


class LocationRepository:

    # CREATE LOCATION
    def create(self, db: Session, data: dict):
        location = Location(**data)
        db.add(location)
        db.commit()
        db.refresh(location)
        return location

    # GET LOCATIONS WITH SEARCH AND PAGINATION
    def get_filtered_locations(
        self,
        db: Session,
        page: int = 1,
        page_size: int = 10,
        search: str | None = None,
    ):
        query = db.query(Location)

        # SEARCH BY LOCATION NAME
        if search:
            query = query.filter(
                Location.name.ilike(f"%{search.strip()}%")
            )

        query = query.order_by(Location.id.desc())

        return paginate_query(
            query,
            page=page,
            page_size=page_size,
        )

    # GET ALL LOCATIONS
    def get_all(self, db: Session):
        return db.query(Location).all()

    # GET TOTAL COUNT
    def count(self, db: Session):
        return db.query(Location).count()

    # GET LOCATIONS BY DESTINATION
    def get_by_destination(self, db: Session, destination_id: int):
        return (
            db.query(Location)
            .filter(Location.destination_id == destination_id)
            .all()
        )

    # GET LOCATION BY ID
    def get_by_id(self, db: Session, location_id: int):
        return (
            db.query(Location)
            .filter(Location.id == location_id)
            .first()
        )

    # UPDATE LOCATION
    def update(self, db: Session, location, data: dict):
        for field, value in data.items():
            setattr(location, field, value)

        db.commit()
        db.refresh(location)
        return location

    # DELETE LOCATION
    def delete(self, db: Session, location):
        db.delete(location)
        db.commit()
