
from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from packages_service.app.database.connection import get_db

from packages_service.app.schemas.package import (
    PackageCreate,
    PackageResponse,
    PackageListResponse,
)

from packages_service.app.services.package_service import (
    package_service,
)


router = APIRouter(
    prefix="/packages",
    tags=["Packages"],
)


# CREATE PACKAGE
@router.post(
    "/",
    response_model=PackageResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_package(
    package_data: PackageCreate,
    db: Session = Depends(get_db),
):
    return package_service.create_package(
        db,
        package_data,
    )


# GET ALL PACKAGES
@router.get("/", response_model=PackageListResponse)
def get_packages(
    db: Session = Depends(get_db),
):
    return package_service.get_packages(db)


# GET PACKAGE BY ID
@router.get("/{package_id}", response_model=PackageResponse)
def get_package(
    package_id: int,
    db: Session = Depends(get_db),
):
    return package_service.get_package(
        db,
        package_id,
    )


# UPDATE PACKAGE
@router.put(
    "/{package_id}",
    response_model=PackageResponse,
)
def update_package(
    package_id: int,
    package_data: PackageCreate,
    db: Session = Depends(get_db),
):
    return package_service.update_package(
        db,
        package_id,
        package_data,
    )


# DELETE PACKAGE
@router.delete("/{package_id}")
def delete_package(
    package_id: int,
    db: Session = Depends(get_db),
):
    return package_service.delete_package(
        db,
        package_id,
    )
