
from fastapi import HTTPException

from packages_service.app.repositories.location_repository import (
    LocationRepository,
)

from packages_service.app.models.destination import Destination


class LocationService:

    def __init__(self):
        self.repository = LocationRepository()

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

    # CREATE LOCATION
    def create_location(self, db, location_data):
        self.validate_destination(
            db,
            location_data.destination_id,
        )

        data = location_data.model_dump()

        return self.repository.create(db, data)

    # GET ALL LOCATIONS

def get_locations(
    self,
    db,
    page=1,
    page_size=10,
    search=None,
):
    result = self.repository.get_filtered_locations(
        db=db,
        page=page,
        page_size=page_size,
        search=search,
    )

    return {
        "totalLocations": result["total"],
        "page": result["page"],
        "pageSize": result["pageSize"],
        "totalPages": result["totalPages"],
        "locations": result["records"],
    }


    # GET LOCATIONS BY DESTINATION
    def get_locations_by_destination(self, db, destination_id: int):
        self.validate_destination(db, destination_id)

        locations = self.repository.get_by_destination(
            db,
            destination_id,
        )

        return {
            "totalLocations": len(locations),
            "locations": locations,
        }

    # GET LOCATION BY ID
    def get_location(self, db, location_id: int):
        location = self.repository.get_by_id(db, location_id)

        if not location:
            raise HTTPException(
                status_code=404,
                detail="Location not found",
            )

        return location

    # UPDATE LOCATION
    def update_location(self, db, location_id: int, location_data):
        location = self.get_location(db, location_id)

        self.validate_destination(
            db,
            location_data.destination_id,
        )

        data = location_data.model_dump()

        return self.repository.update(db, location, data)

    # DELETE LOCATION
    def delete_location(self, db, location_id: int):
        location = self.get_location(db, location_id)

        self.repository.delete(db, location)

        return {
            "message": "Location deleted successfully",
            "locationId": location_id,
        }


location_service = LocationService()
