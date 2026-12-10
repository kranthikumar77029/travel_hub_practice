
from sqlalchemy.orm import Session

from packages_service.app.models.destination import Destination


class DestinationRepository:

    # CREATE DESTINATION
    def create(self, db: Session, data: dict):

        destination = Destination(**data)

        db.add(destination)
        db.commit()
        db.refresh(destination)

        return destination

    # GET ALL DESTINATIONS
    def get_all(self, db: Session):

        return db.query(Destination).all()

    # GET TOTAL COUNT
    def count(self, db: Session):

        return db.query(Destination).count()

    # GET DESTINATION BY ID
    def get_by_id(self, db: Session, destination_id: int):

        return (
            db.query(Destination)
            .filter(Destination.id == destination_id)
            .first()
        )

    # UPDATE DESTINATION
    def update(self, db: Session, destination, data: dict):

        for field, value in data.items():
            setattr(destination, field, value)

        db.commit()
        db.refresh(destination)

        return destination

    # DELETE DESTINATION
    def delete(self, db: Session, destination):

        db.delete(destination)
        db.commit()
