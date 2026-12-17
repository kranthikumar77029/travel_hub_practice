
import uuid

from datetime import datetime, timezone

from sqlalchemy import (
    Column,
    Integer,
    String,
    Numeric,
    DateTime,
    CheckConstraint,
    Index,
)

from payment_service.app.database.connection import Base


class Payment(Base):

    __tablename__ = "payments"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    payment_reference = Column(
        String(100),
        unique=True,
        nullable=False,
        index=True,
        default=lambda: f"PAY-{uuid.uuid4().hex[:12].upper()}"
    )

    # Logical references to other microservices
    booking_id = Column(
        Integer,
        nullable=False,
        index=True
    )

    customer_id = Column(
        Integer,
        nullable=False,
        index=True
    )

    # Payment amount
    amount = Column(
        Numeric(12, 2),
        nullable=False
    )

    currency = Column(
        String(3),
        nullable=False,
        default="INR"
    )

    # Payment method
    payment_method = Column(
        String(30),
        nullable=False
    )

    # Payment provider information
    payment_provider = Column(
        String(50),
        nullable=True
    )

    provider_payment_id = Column(
        String(150),
        nullable=True,
        unique=True
    )

    # Payment status
    payment_status = Column(
        String(20),
        nullable=False,
        default="pending"
    )

    failure_reason = Column(
        String(500),
        nullable=True
    )

    created_at = Column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        nullable=False
    )

    updated_at = Column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        onupdate=lambda: datetime.now(timezone.utc),
        nullable=False
    )

    __table_args__ = (
        CheckConstraint(
            "amount > 0",
            name="check_payment_amount_positive"
        ),

        CheckConstraint(
            "payment_status IN ('pending', 'processing', 'successful', 'failed', 'refunded')",
            name="check_payment_status"
        ),

        CheckConstraint(
            "payment_method IN ('upi', 'card', 'net_banking', 'wallet')",
            name="check_payment_method"
        ),

        Index(
            "idx_payment_booking_customer",
            "booking_id",
            "customer_id"
        ),
    )
