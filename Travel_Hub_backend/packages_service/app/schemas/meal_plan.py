from datetime import datetime
from decimal import Decimal

from pydantic import BaseModel, ConfigDict, Field


class MealPlanCreate(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    name: str

    meals: list[str] = Field(
        default_factory=list
    )

    price_per_person: Decimal = Field(
        default=Decimal("0"),
        alias="pricePerPerson",
        ge=0,
    )

    description: str | None = None


class MealPlanResponse(MealPlanCreate):
    model_config = ConfigDict(
        from_attributes=True,
        populate_by_name=True,
    )

    id: int

    is_active: bool = Field(alias="isActive")

    created_at: datetime = Field(alias="createdAt")


class MealPlanListResponse(BaseModel):
    total_meal_plans: int = Field(
        alias="totalMealPlans"
    )

    meal_plans: list[MealPlanResponse] = Field(
        alias="mealPlans"
    )

    model_config = ConfigDict(
        populate_by_name=True
    )