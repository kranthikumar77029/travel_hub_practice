
from sqlalchemy import (
    Column,
    Integer,
    String,
    Date,
    DateTime,
    Numeric,
    CheckConstraint,
)
from sqlalchemy.sql import func

from booking_service.app.database.connection import Base


class Booking(Base):

    __tablename__ = "bookings"

    id = Column(Integer, primary_key=True, index=True)

    booking_reference = Column(
        String(50),
        unique=True,
        nullable=False,
        index=True,
    )

    # Logical references to other services
    customer_id = Column(Integer, nullable=False, index=True)
    package_id = Column(Integer, nullable=False, index=True)

    # Package snapshot
    package_name = Column(String(200), nullable=False)

    # Travel details
    travel_date = Column(Date, nullable=False)

    adult_count = Column(Integer, nullable=False, default=1)
    child_count = Column(Integer, nullable=False, default=0)

    # Price snapshots
    adult_price = Column(Numeric(10, 2), nullable=False)
    child_price = Column(Numeric(10, 2), nullable=False)

    total_amount = Column(Numeric(12, 2), nullable=False)

    # Booking and payment status
    booking_status = Column(
        String(30),
        nullable=False,
        default="pending",
    )

    payment_status = Column(
        String(30),
        nullable=False,
        default="pending",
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
            "adult_count >= 0 AND child_count >= 0 "
            "AND adult_count + child_count > 0",
            name="check_booking_traveller_count",
        ),
        CheckConstraint(
            "adult_price >= 0 AND child_price >= 0",
            name="check_booking_prices",
        ),
        CheckConstraint(
            "total_amount >= 0",
            name="check_booking_total_amount",
        ),
    )
