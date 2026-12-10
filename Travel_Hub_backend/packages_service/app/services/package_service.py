
from fastapi import HTTPException

from packages_service.app.repositories.package_repository import (
    PackageRepository,
)


class PackageService:

    def __init__(self):
        self.repository = PackageRepository()

    # Convert date objects to strings for JSONB
    def prepare_package_data(self, package_data):
        data = package_data.model_dump()

        data["available_dates"] = [
            item.isoformat()
            for item in package_data.available_dates
        ]

        return data

    # CREATE PACKAGE
    def create_package(self, db, package_data):
        data = self.prepare_package_data(package_data)

        return self.repository.create(db, data)

    # GET ALL PACKAGES
    def get_packages(self, db):
        total_packages = self.repository.count(db)

        packages = self.repository.get_all(db)

        return {
            "totalPackages": total_packages,
            "packages": packages,
        }

    # GET PACKAGE BY ID
    def get_package(self, db, package_id):
        package = self.repository.get_by_id(
            db,
            package_id,
        )

        if package is None:
            raise HTTPException(
                status_code=404,
                detail="Package not found",
            )

        return package

    # UPDATE PACKAGE
    def update_package(self, db, package_id, package_data):
        package = self.get_package(db, package_id)

        data = self.prepare_package_data(package_data)

        return self.repository.update(
            db,
            package,
            data,
        )

    # DELETE PACKAGE
    def delete_package(self, db, package_id):
        package = self.get_package(db, package_id)

        self.repository.delete(db, package)

        return {
            "message": "Package deleted successfully",
            "package_id": package_id,
        }


package_service = PackageService()
