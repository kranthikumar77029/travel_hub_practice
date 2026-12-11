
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

    # GET FILTERED AND PAGINATED PACKAGES
    def get_packages(
        self,
        db,
        page=1,
        page_size=10,
        search=None,
        category=None,
        status=None,
        featured=None,
        best_seller=None,
        min_price=None,
        max_price=None,
    ):
        result = self.repository.get_filtered_packages(
            db=db,
            page=page,
            page_size=page_size,
            search=search,
            category=category,
            status=status,
            featured=featured,
            best_seller=best_seller,
            min_price=min_price,
            max_price=max_price,
        )

        return {
            "totalPackages": result["total"],
            "page": result["page"],
            "pageSize": result["pageSize"],
            "totalPages": result["totalPages"],
            "packages": result["records"],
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
