from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    Boolean,
    DateTime,
    ForeignKey,
)
from sqlalchemy.sql import func

from packages_service.app.database.connection import Base


class Location(Base):
    __tablename__ = "locations"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String(200), nullable=False)

    destination_id = Column(
        Integer,
        ForeignKey("destinations.id"),
        nullable=False,
    )

    category = Column(String(100), nullable=True)

    address = Column(String(300), nullable=True)

    image = Column(String(500), nullable=True)

    description = Column(Text, nullable=True)

    is_active = Column(Boolean, default=True)

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )