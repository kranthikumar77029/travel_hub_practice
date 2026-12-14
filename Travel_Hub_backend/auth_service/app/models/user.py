
from sqlalchemy import (
    Column,
    Integer,
    String,
    Boolean,
    DateTime,
    CheckConstraint,
)
from sqlalchemy.sql import func

from auth_service.app.database.connection import Base


class User(Base):

    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(
        String(150),
        nullable=False,
    )

    email = Column(
        String(255),
        unique=True,
        nullable=False,
        index=True,
    )

    phone = Column(
        String(20),
        unique=True,
        nullable=True,
    )

    # Store the hashed password, never the original password
    password_hash = Column(
        String(255),
        nullable=False,
    )

    # customer or admin
    role = Column(
        String(20),
        nullable=False,
        default="customer",
    )

    is_active = Column(
        Boolean,
        nullable=False,
        default=True,
    )

    is_verified = Column(
        Boolean,
        nullable=False,
        default=False,
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )

    updated_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
    )

    __table_args__ = (
        CheckConstraint(
            "role IN ('customer', 'admin')",
            name="check_user_role",
        ),
    )
