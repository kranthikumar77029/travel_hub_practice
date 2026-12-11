
from fastapi import HTTPException

from packages_service.app.repositories.vehicle_repository import (
    VehicleRepository,
)


class VehicleService:

    def __init__(self):
        self.repository = VehicleRepository()

    # CREATE VEHICLE
    def create_vehicle(self, db, vehicle_data):
        data = vehicle_data.model_dump()

        return self.repository.create(db, data)

    # GET ALL VEHICLES

def get_vehicles(
    self,
    db,
    page=1,
    page_size=10,
):
    result = self.repository.get_paginated_vehicles(
        db=db,
        page=page,
        page_size=page_size,
    )

    return {
        "totalVehicles": result["total"],
        "page": result["page"],
        "pageSize": result["pageSize"],
        "totalPages": result["totalPages"],
        "vehicles": result["records"],
    }


    # GET VEHICLE BY ID
    def get_vehicle(self, db, vehicle_id: int):
        vehicle = self.repository.get_by_id(db, vehicle_id)

        if not vehicle:
            raise HTTPException(
                status_code=404,
                detail="Vehicle not found",
            )

        return vehicle

    # UPDATE VEHICLE
    def update_vehicle(self, db, vehicle_id: int, vehicle_data):
        vehicle = self.get_vehicle(db, vehicle_id)

        data = vehicle_data.model_dump()

        return self.repository.update(db, vehicle, data)

    # DELETE VEHICLE
    def delete_vehicle(self, db, vehicle_id: int):
        vehicle = self.get_vehicle(db, vehicle_id)

        self.repository.delete(db, vehicle)

        return {
            "message": "Vehicle deleted successfully",
            "vehicleId": vehicle_id,
        }


vehicle_service = VehicleService()
