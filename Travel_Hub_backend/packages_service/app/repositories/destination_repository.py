
from sqlalchemy.orm import Session

from packages_service.app.models.destination import Destination
from packages_service.app.core.pagination import paginate_query

class DestinationRepository:

    # CREATE DESTINATION
    def create(self, db: Session, data: dict):

        destination = Destination(**data)

        db.add(destination)
        db.commit()
        db.refresh(destination)

        return destination



def get_filtered_destinations(
    self,
    db,
    page=1,
    page_size=10,
    name=None,
    state=None,
):
    query = db.query(Destination)

    # Filter by destination name
    if name:
        query = query.filter(
            Destination.name.ilike(f"%{name.strip()}%")
        )

    # Filter by state
    if state:
        query = query.filter(
            Destination.state.ilike(f"%{state.strip()}%")
        )

    query = query.order_by(Destination.id.desc())

    return paginate_query(
        query,
        page=page,
        page_size=page_size,
    )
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
