
from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    Numeric,
    Boolean,
    DateTime,
)
from sqlalchemy.sql import func

from packages_service.app.database.connection import Base


class Destination(Base):

    __tablename__ = "destinations"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    name = Column(
        String(150),
        nullable=False
    )

    state = Column(
        String(150),
        nullable=False
    )

    image = Column(
        String(500),
        nullable=True
    )

    rating = Column(
        Numeric(3, 2),
        default=0
    )

    description = Column(
        Text,
        nullable=True
    )

    is_active = Column(
        Boolean,
        default=True
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )
