
from fastapi import APIRouter, Depends,Query, status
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

# GET FILTERED AND PAGINATED PACKAGES
@router.get("/", response_model=PackageListResponse)
def get_packages(
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=10, ge=1, le=100),

    search: str | None = Query(default=None),

    category: str | None = Query(default=None),
    status: str | None = Query(default=None),

    featured: bool | None = Query(default=None),
    best_seller: bool | None = Query(default=None),

    min_price: float | None = Query(default=None, ge=0),
    max_price: float | None = Query(default=None, ge=0),

    db: Session = Depends(get_db),
):
    if (
        min_price is not None
        and max_price is not None
        and min_price > max_price
    ):
        from fastapi import HTTPException

        raise HTTPException(
            status_code=422,
            detail="min_price cannot be greater than max_price",
        )

    return package_service.get_packages(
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
