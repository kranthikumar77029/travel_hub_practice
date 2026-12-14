
from datetime import datetime, timezone

from fastapi import HTTPException, status
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from auth_service.app.core.security import (
    hash_password,
    verify_password,
    create_access_token,
    create_refresh_token,
    verify_token,
    hash_refresh_token,
    ACCESS_TOKEN_EXPIRE_MINUTES,
)

from auth_service.app.repositories.user_repository import user_repository
from auth_service.app.repositories.refresh_token_repository import (
    refresh_token_repository,
)


class AuthService:

    def __init__(self):
        self.user_repository = user_repository
        self.refresh_repository = refresh_token_repository

    # -----------------------------------
    # GENERATE ACCESS + REFRESH TOKENS
    # -----------------------------------

    def generate_tokens(self, db: Session, user):

        access = create_access_token(
            user_id=user.id,
            role=user.role,
        )

        refresh = create_refresh_token(
            user_id=user.id,
        )

        # Store only the hashed refresh token
        refresh_data = {
            "user_id": user.id,
            "token_hash": hash_refresh_token(refresh["token"]),
            "jti": refresh["jti"],
            "expires_at": refresh["expires_at"],
        }

        self.refresh_repository.create(db, refresh_data)

        return {
            "access_token": access["token"],
            "refresh_token": refresh["token"],
            "token_type": "bearer",
            "expires_in": ACCESS_TOKEN_EXPIRE_MINUTES * 60,
        }

    # -----------------------------------
    # REGISTER CUSTOMER
    # -----------------------------------

    def register_user(self, db: Session, data):

        email = data.email.lower()

        if self.user_repository.email_exists(db, email):
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="Email is already registered",
            )

        user_data = {
            "name": data.name,
            "email": email,
            "phone": data.phone,
            "password_hash": hash_password(data.password),
            "role": "customer",
            "is_active": True,
            "is_verified": False,
        }

        try:
            user = self.user_repository.create(db, user_data)
            return user

        except IntegrityError:
            db.rollback()

            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="Email or phone number is already registered",
            )

    # -----------------------------------
    # LOGIN
    # -----------------------------------

    def login(self, db: Session, data):

        user = self.user_repository.get_by_email(
            db,
            data.email.lower(),
        )

        # Generic error prevents revealing whether email exists
        if not user:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password",
            )

        if not verify_password(data.password, user.password_hash):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password",
            )

        if not user.is_active:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Your account is inactive",
            )

        return self.generate_tokens(db, user)

    # -----------------------------------
    # REFRESH ACCESS + REFRESH TOKENS
    # -----------------------------------

    def refresh_tokens(self, db: Session, refresh_token: str):

        payload = verify_token(refresh_token)

        if not payload or payload.get("type") != "refresh":
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid or expired refresh token",
            )

        try:
            user_id = int(payload.get("sub"))
        except (TypeError, ValueError):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid refresh token",
            )

        token_hash = hash_refresh_token(refresh_token)

        stored_token = self.refresh_repository.get_by_hash(
            db,
            token_hash,
        )

        if not stored_token:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Refresh token not found",
            )

        # Detect reuse of an already revoked refresh token
        if stored_token.revoked_at is not None:

            self.refresh_repository.revoke_all_for_user(
                db,
                user_id,
            )

            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Refresh token reuse detected. Please log in again.",
            )

        # Validate stored token details
        if (
            stored_token.user_id != user_id
            or stored_token.jti != payload.get("jti")
            or stored_token.expires_at <= datetime.now(timezone.utc)
        ):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid or expired refresh token",
            )

        user = self.user_repository.get_by_id(
            db,
            user_id,
        )

        if not user or not user.is_active:

            self.refresh_repository.revoke_all_for_user(
                db,
                user_id,
            )

            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="User account is unavailable",
            )

        # Revoke the previous refresh token
        self.refresh_repository.revoke(
            db,
            stored_token,
        )

        # Generate a new token pair
        return self.generate_tokens(db, user)

    # -----------------------------------
    # LOGOUT
    # -----------------------------------

    def logout(self, db: Session, refresh_token: str):

        payload = verify_token(refresh_token)

        if not payload or payload.get("type") != "refresh":
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid or expired refresh token",
            )

        token_hash = hash_refresh_token(refresh_token)

        stored_token = self.refresh_repository.get_by_hash(
            db,
            token_hash,
        )

        if stored_token and stored_token.revoked_at is None:

            self.refresh_repository.revoke(
                db,
                stored_token,
            )

        return {
            "message": "Logged out successfully"
        }


auth_service = AuthService()
