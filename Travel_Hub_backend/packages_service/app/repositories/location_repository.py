
from sqlalchemy.orm import Session

from packages_service.app.models.location import Location


class LocationRepository:

    # CREATE LOCATION
    def create(self, db: Session, data: dict):
        location = Location(**data)

        db.add(location)
        db.commit()
        db.refresh(location)

        return location

    # GET ALL LOCATIONS
    def get_all(self, db: Session):
        return db.query(Location).all()

    # COUNT LOCATIONS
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
