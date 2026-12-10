
from fastapi import HTTPException

from packages_service.app.repositories.destination_repository import (
    DestinationRepository,
)


class DestinationService:

    def __init__(self):
        self.repository = DestinationRepository()

    # CREATE DESTINATION
    def create_destination(self, db, destination_data):

        data = destination_data.model_dump()

        return self.repository.create(db, data)

    # GET ALL DESTINATIONS
    def get_destinations(self, db):

        total_destinations = self.repository.count(db)

        destinations = self.repository.get_all(db)

        return {
            "totalDestinations": total_destinations,
            "destinations": destinations,
        }

    # GET DESTINATION BY ID
    def get_destination(self, db, destination_id):

        destination = self.repository.get_by_id(
            db,
            destination_id,
        )

        if destination is None:
            raise HTTPException(
                status_code=404,
                detail="Destination not found",
            )

        return destination

    # UPDATE DESTINATION
    def update_destination(
        self,
        db,
        destination_id,
        destination_data,
    ):

        # Check whether destination exists
        destination = self.get_destination(
            db,
            destination_id,
        )

        data = destination_data.model_dump()

        return self.repository.update(
            db,
            destination,
            data,
        )

    # DELETE DESTINATION
    def delete_destination(self, db, destination_id):

        # Check whether destination exists
        destination = self.get_destination(
            db,
            destination_id,
        )

        self.repository.delete(db, destination)

        return {
            "message": "Destination deleted successfully",
            "destinationId": destination_id,
        }


destination_service = DestinationService()
