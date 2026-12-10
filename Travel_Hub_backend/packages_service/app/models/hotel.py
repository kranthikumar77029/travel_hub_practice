from sqlalchemy import (
    Column,
    Integer,
    String,
    Boolean,
    DateTime,
    ForeignKey,
)
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.sql import func

from packages_service.app.database.connection import Base


class Hotel(Base):
    __tablename__ = "hotels"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String(200), nullable=False)

    destination_id = Column(
        Integer,
        ForeignKey("destinations.id"),
        nullable=False,
    )

    stars = Column(Integer, nullable=False, default=3)

    location = Column(String(300), nullable=True)

    room_types = Column(JSONB, nullable=False, default=list)

    facilities = Column(JSONB, nullable=False, default=list)

    image = Column(String(500), nullable=True)

    description = Column(String, nullable=True)

    is_active = Column(Boolean, default=True)

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )