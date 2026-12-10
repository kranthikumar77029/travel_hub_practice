
from sqlalchemy.orm import Session

from packages_service.app.models.package import Package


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
