
from sqlalchemy.orm import Session

from packages_service.app.models.vehicle import Vehicle
from packages_service.app.core.pagination import paginate_query


class VehicleRepository:

    # CREATE VEHICLE
    def create(self, db: Session, data: dict):
        vehicle = Vehicle(**data)
        db.add(vehicle)
        db.commit()
        db.refresh(vehicle)
        return vehicle

    # GET VEHICLES WITH PAGINATION
    def get_paginated_vehicles(
        self,
        db: Session,
        page: int = 1,
        page_size: int = 10,
    ):
        query = db.query(Vehicle)

        query = query.order_by(Vehicle.id.desc())

        return paginate_query(
            query,
            page=page,
            page_size=page_size,
        )

    # GET ALL VEHICLES
    def get_all(self, db: Session):
        return db.query(Vehicle).all()

    # GET TOTAL COUNT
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
