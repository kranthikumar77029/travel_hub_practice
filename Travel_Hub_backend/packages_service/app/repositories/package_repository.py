
from sqlalchemy.orm import Session
from sqlalchemy import or_

from packages_service.app.models.package import Package
from packages_service.app.core.pagination import paginate_query

class PackageRepository:

    def create(self, db: Session, data: dict):
        package = Package(**data)

        db.add(package)
        db.commit()
        db.refresh(package)

        return package

    def get_all(self, db: Session):
        return db.query(Package).all()

    def count(self, db: Session):
        return db.query(Package).count()

    def get_by_id(self, db: Session, package_id: int):
        return (
            db.query(Package)
            .filter(Package.id == package_id)
            .first()
        )

    def update(self, db: Session, package, data: dict):
        for field, value in data.items():
            setattr(package, field, value)

        db.commit()
        db.refresh(package)

        return package

    def delete(self, db: Session, package):
        db.delete(package)
        db.commit()

    # BUILD FILTERED AND PAGINATED PACKAGE LIST
    def get_filtered_packages(
        self,
        db,
        page: int = 1,
        page_size: int = 10,
        search: str | None = None,
        category: str | None = None,
        status: str | None = None,
        featured: bool | None = None,
        best_seller: bool | None = None,
        min_price: float | None = None,
        max_price: float | None = None,
    ):
        query = db.query(Package)

        # SEARCH BY PACKAGE NAME OR DESTINATION
        if search:
            search_term = f"%{search.strip()}%"

            query = query.filter(
                or_(
                    Package.name.ilike(search_term),
                    Package.destination.ilike(search_term),
                )
            )

        # FILTER BY CATEGORY
        if category:
            query = query.filter(
                Package.category.ilike(category)
            )

        # FILTER BY STATUS
        if status:
            query = query.filter(
                Package.status == status
            )

        # FILTER FEATURED PACKAGES
        if featured is not None:
            query = query.filter(
                Package.featured == featured
            )

        # FILTER BEST SELLERS
        if best_seller is not None:
            query = query.filter(
                Package.best_seller == best_seller
            )

        # FILTER MINIMUM PRICE
        if min_price is not None:
            query = query.filter(
                Package.adult_price >= min_price
            )

        # FILTER MAXIMUM PRICE
        if max_price is not None:
            query = query.filter(
                Package.adult_price <= max_price
            )

        # NEWEST FIRST
        query = query.order_by(Package.id.desc())

        return paginate_query(
            query,
            page=page,
            page_size=page_size,
        )
