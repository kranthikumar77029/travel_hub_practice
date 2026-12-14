
from sqlalchemy.orm import Session

from auth_service.app.models.user import User


class UserRepository:

    # CREATE USER
    def create(self, db: Session, data: dict):

        user = User(**data)

        db.add(user)
        db.commit()
        db.refresh(user)

        return user

    # GET USER BY ID
    def get_by_id(self, db: Session, user_id: int):

        return (
            db.query(User)
            .filter(User.id == user_id)
            .first()
        )

    # GET USER BY EMAIL
    def get_by_email(self, db: Session, email: str):

        return (
            db.query(User)
            .filter(User.email == email)
            .first()
        )

    # CHECK EMAIL EXISTS
    def email_exists(self, db: Session, email: str):

        return (
            db.query(User.id)
            .filter(User.email == email)
            .first()
            is not None
        )

    # UPDATE USER
    def update(self, db: Session, user, data: dict):

        for key, value in data.items():
            setattr(user, key, value)

        db.commit()
        db.refresh(user)

        return user


user_repository = UserRepository()
