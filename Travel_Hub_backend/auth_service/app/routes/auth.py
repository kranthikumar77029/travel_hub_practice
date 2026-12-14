
from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from auth_service.app.database.connection import get_db

from auth_service.app.schemas.user import (
    UserRegister,
    UserResponse,
)

from auth_service.app.schemas.auth import (
    LoginRequest,
    TokenResponse,
    RefreshTokenRequest,
    LogoutResponse,
)

from auth_service.app.services.auth_service import auth_service


router = APIRouter(
    prefix="/auth",
    tags=["Authentication"],
)


# -----------------------------------
# REGISTER
# -----------------------------------

@router.post(
    "/register",
    response_model=UserResponse,
    status_code=status.HTTP_201_CREATED,
)
def register(
    data: UserRegister,
    db: Session = Depends(get_db),
):

    return auth_service.register_user(db, data)


# -----------------------------------
# LOGIN
# -----------------------------------

@router.post(
    "/login",
    response_model=TokenResponse,
)
def login(
    data: LoginRequest,
    db: Session = Depends(get_db),
):

    return auth_service.login(db, data)


# -----------------------------------
# REFRESH TOKEN
# -----------------------------------

@router.post(
    "/refresh",
    response_model=TokenResponse,
)
def refresh(
    data: RefreshTokenRequest,
    db: Session = Depends(get_db),
):

    return auth_service.refresh_tokens(
        db,
        data.refresh_token,
    )


# -----------------------------------
# LOGOUT
# -----------------------------------

@router.post(
    "/logout",
    response_model=LogoutResponse,
)
def logout(
    data: RefreshTokenRequest,
    db: Session = Depends(get_db),
):

    return auth_service.logout(
        db,
        data.refresh_token,
    )
