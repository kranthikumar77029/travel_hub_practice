from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    Boolean,
    DateTime,
    Numeric,
)
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.sql import func

from packages_service.app.database.connection import Base


class MealPlan(Base):
    __tablename__ = "meal_plans"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String(150), nullable=False, unique=True)

    meals = Column(
        JSONB,
        nullable=False,
        default=list,
    )

    price_per_person = Column(
        Numeric(10, 2),
        nullable=False,
        default=0,
    )

    description = Column(Text, nullable=True)

    is_active = Column(Boolean, default=True)

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )