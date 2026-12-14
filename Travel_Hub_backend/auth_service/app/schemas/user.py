
from datetime import datetime
from pydantic import BaseModel, ConfigDict, EmailStr, Field


# Customer/Admin Registration
class UserRegister(BaseModel):

    name: str = Field(min_length=2, max_length=150)

    email: EmailStr

    phone: str | None = Field(default=None, max_length=20)

    password: str = Field(min_length=8, max_length=128)


# User response
class UserResponse(BaseModel):

    id: int
    name: str
    email: EmailStr
    phone: str | None
    role: str
    is_active: bool
    is_verified: bool
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
