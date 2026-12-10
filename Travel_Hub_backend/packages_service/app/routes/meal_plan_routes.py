from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from packages_service.app.database.connection import get_db

from packages_service.app.models.meal_plan import MealPlan

from packages_service.app.schemas.meal_plan import (
    MealPlanCreate,
    MealPlanResponse,
    MealPlanListResponse,
)

router = APIRouter(
    prefix="/meal-plans",
    tags=["Meal Plans"],
)


# CREATE MEAL PLAN
@router.post(
    "/",
    response_model=MealPlanResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_meal_plan(
    meal_plan_data: MealPlanCreate,
    db: Session = Depends(get_db),
):
    existing_meal_plan = db.query(MealPlan).filter(
        MealPlan.name == meal_plan_data.name
    ).first()

    if existing_meal_plan:
        raise HTTPException(
            status_code=409,
            detail="Meal plan already exists",
        )

    meal_plan = MealPlan(
        **meal_plan_data.model_dump()
    )

    db.add(meal_plan)
    db.commit()
    db.refresh(meal_plan)

    return meal_plan


# GET ALL MEAL PLANS
@router.get("/", response_model=MealPlanListResponse)
def get_meal_plans(
    db: Session = Depends(get_db),
):
    total_meal_plans = db.query(MealPlan).count()

    meal_plans = db.query(MealPlan).all()

    return {
        "totalMealPlans": total_meal_plans,
        "mealPlans": meal_plans,
    }


# GET MEAL PLAN BY ID
@router.get(
    "/{meal_plan_id}",
    response_model=MealPlanResponse,
)
def get_meal_plan(
    meal_plan_id: int,
    db: Session = Depends(get_db),
):
    meal_plan = db.query(MealPlan).filter(
        MealPlan.id == meal_plan_id
    ).first()

    if not meal_plan:
        raise HTTPException(
            status_code=404,
            detail="Meal plan not found",
        )

    return meal_plan


# UPDATE MEAL PLAN
@router.put(
    "/{meal_plan_id}",
    response_model=MealPlanResponse,
)
def update_meal_plan(
    meal_plan_id: int,
    meal_plan_data: MealPlanCreate,
    db: Session = Depends(get_db),
):
    meal_plan = db.query(MealPlan).filter(
        MealPlan.id == meal_plan_id
    ).first()

    if not meal_plan:
        raise HTTPException(
            status_code=404,
            detail="Meal plan not found",
        )

    duplicate = db.query(MealPlan).filter(
        MealPlan.name == meal_plan_data.name,
        MealPlan.id != meal_plan_id,
    ).first()

    if duplicate:
        raise HTTPException(
            status_code=409,
            detail="Another meal plan uses this name",
        )

    for key, value in meal_plan_data.model_dump().items():
        setattr(meal_plan, key, value)

    db.commit()
    db.refresh(meal_plan)

    return meal_plan


# DELETE MEAL PLAN
@router.delete("/{meal_plan_id}")
def delete_meal_plan(
    meal_plan_id: int,
    db: Session = Depends(get_db),
):
    meal_plan = db.query(MealPlan).filter(
        MealPlan.id == meal_plan_id
    ).first()

    if not meal_plan:
        raise HTTPException(
            status_code=404,
            detail="Meal plan not found",
        )

    db.delete(meal_plan)
    db.commit()

    return {
        "message": "Meal plan deleted successfully",
        "mealPlanId": meal_plan_id,
    }