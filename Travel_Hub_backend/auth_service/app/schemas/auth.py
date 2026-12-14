
from pydantic import BaseModel, EmailStr, Field


# Login request
class LoginRequest(BaseModel):

    email: EmailStr

    password: str = Field(min_length=1, max_length=128)


# Access and Refresh Token Response
class TokenResponse(BaseModel):

    access_token: str

    refresh_token: str

    token_type: str = "bearer"

    expires_in: int


# Refresh token request
class RefreshTokenRequest(BaseModel):

    refresh_token: str


# Logout response
class LogoutResponse(BaseModel):

    message: str
