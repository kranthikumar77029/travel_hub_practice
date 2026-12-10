
from sqlalchemy.orm import Session

from packages_service.app.models.vehicle import Vehicle


class VehicleRepository:

    # CREATE VEHICLE
    def create(self, db: Session, data: dict):
        vehicle = Vehicle(**data)

        db.add(vehicle)
        db.commit()
        db.refresh(vehicle)

        return vehicle

    # GET ALL VEHICLES
    def get_all(self, db: Session):
        return db.query(Vehicle).all()

    # COUNT VEHICLES
    def count(self, db: Session):
        return db.query(Vehicle).count()

    # GET VEHICLE BY ID
    def get_by_id(self, db: Session, vehicle_id: int):
        return (
            db.query(Vehicle)
            .filter(Vehicle.id == vehicle_id)
            .first()
        )

    # UPDATE VEHICLE
    def update(self, db: Session, vehicle, data: dict):
        for field, value in data.items():
            setattr(vehicle, field, value)

        db.commit()
        db.refresh(vehicle)

        return vehicle

    # DELETE VEHICLE
    def delete(self, db: Session, vehicle):
        db.delete(vehicle)
        db.commit()
