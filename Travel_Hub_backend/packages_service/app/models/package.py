
from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    Numeric,
    Boolean,
    Date,
    DateTime
)
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.sql import func

from packages_service.app.database.connection import Base


class Package(Base):

    __tablename__ = "packages"

    # Basic information
    id = Column(Integer, primary_key=True, index=True)

    name = Column(String(200), nullable=False)
    destination_id = Column(Integer, nullable=True)
    destination = Column(String(100), nullable=False)
    state = Column(String(100), nullable=True)

    duration = Column(String(50), nullable=False)
    days = Column(Integer, nullable=False)
    nights = Column(Integer, nullable=False)

    # Pricing
    adult_price = Column(Numeric(10, 2), nullable=False)
    child_price = Column(Numeric(10, 2), nullable=False)
    max_travellers = Column(Integer, nullable=False)

    # Category and rating
    category = Column(String(100), nullable=False)
    rating = Column(Numeric(3, 2), default=0)
    review_count = Column(Integer, default=0)

    # Publishing
    status = Column(String(30), default="draft")
    featured = Column(Boolean, default=False)
    best_seller = Column(Boolean, default=False)

    # Images
    image = Column(String(500), nullable=True)
    images = Column(JSONB, nullable=True)

    # Descriptions
    short_description = Column(String(500), nullable=True)
    description = Column(Text, nullable=True)

    # Package details stored as JSON
    hotel = Column(JSONB, nullable=True)
    transport = Column(JSONB, nullable=True)
    meals = Column(JSONB, nullable=True)
    sightseeing = Column(JSONB, nullable=True)
    itinerary = Column(JSONB, nullable=True)

    inclusions = Column(JSONB, nullable=True)
    exclusions = Column(JSONB, nullable=True)

    cancellation_policy = Column(Text, nullable=True)

    # Booking dates
    available_dates = Column(JSONB, nullable=True)
    booking_start = Column(Date, nullable=True)
    booking_end = Column(Date, nullable=True)

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )
