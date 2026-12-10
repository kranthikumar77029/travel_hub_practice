
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from packages_service.app.database.connection import get_db
from packages_service.app.models.package import Package
from packages_service.app.schemas.package import (
    PackageCreate,
    PackageResponse,
    PackageListResponse,
)

router = APIRouter(
    prefix="/packages",
    tags=["Packages"]
)


@router.post(
    "/",
    response_model=PackageResponse,
    status_code=status.HTTP_201_CREATED
)
def create_package(
    package_data: PackageCreate,
    db: Session = Depends(get_db)
):

    data = package_data.model_dump()

    # JSONB cannot directly store Python date objects
    data["available_dates"] = [
        item.isoformat()
        for item in package_data.available_dates
    ]

    package = Package(**data)

    db.add(package)
    db.commit()
    db.refresh(package)

    return package



@router.get("/", response_model=PackageListResponse)
def get_packages(db: Session = Depends(get_db)):

    total_packages = db.query(Package).count()

    packages = db.query(Package).all()

    return {
        "totalPackages": total_packages,
        "packages": packages
    }


@router.get("/{package_id}", response_model=PackageResponse)
def get_package(
    package_id: int,
    db: Session = Depends(get_db)
):

    package = db.query(Package).filter(
        Package.id == package_id
    ).first()

    if package is None:
        raise HTTPException(
            status_code=404,
            detail="Package not found"
        )

    return package

@router.put("/{package_id}", response_model=PackageResponse)
def update_package(
    package_id: int,
    package_data: PackageCreate,
    db: Session = Depends(get_db)
):
    # Find the existing package
    package = (
        db.query(Package)
        .filter(Package.id == package_id)
        .first()
    )

    # Check whether package exists
    if package is None:
        raise HTTPException(
            status_code=404,
            detail="Package not found"
        )

    # Convert request data into a dictionary
    update_data = package_data.model_dump()

    # Convert dates into strings for PostgreSQL JSONB
    update_data["available_dates"] = [
        item.isoformat()
        for item in package_data.available_dates
    ]

    # Update package fields
    for field, value in update_data.items():
        setattr(package, field, value)

    # Save changes
    db.commit()
    db.refresh(package)

    return package

@router.delete("/{package_id}")
def delete_package(
    package_id: int,
    db: Session = Depends(get_db)
):
    # Find the package
    package = (
        db.query(Package)
        .filter(Package.id == package_id)
        .first()
    )

    # Check whether package exists
    if package is None:
        raise HTTPException(
            status_code=404,
            detail="Package not found"
        )

    # Delete package
    db.delete(package)

    # Save changes
    db.commit()

    return {
        "message": "Package deleted successfully",
        "package_id": package_id
    }
