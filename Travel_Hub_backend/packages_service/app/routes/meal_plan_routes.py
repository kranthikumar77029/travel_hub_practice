
from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from packages_service.app.database.connection import get_db

from packages_service.app.schemas.meal_plan import (
    MealPlanCreate,
    MealPlanResponse,
    MealPlanListResponse,
)

from packages_service.app.services.meal_plan_service import (
    meal_plan_service,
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
    return meal_plan_service.create_meal_plan(
        db,
        meal_plan_data,
    )


# GET ALL MEAL PLANS
@router.get("/", response_model=MealPlanListResponse)
def get_meal_plans(
    db: Session = Depends(get_db),
):
    return meal_plan_service.get_meal_plans(db)


# GET MEAL PLAN BY ID
@router.get(
    "/{meal_plan_id}",
    response_model=MealPlanResponse,
)
def get_meal_plan(
    meal_plan_id: int,
    db: Session = Depends(get_db),
):
    return meal_plan_service.get_meal_plan(
        db,
        meal_plan_id,
    )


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
    return meal_plan_service.update_meal_plan(
        db,
        meal_plan_id,
        meal_plan_data,
    )


# DELETE MEAL PLAN
@router.delete("/{meal_plan_id}")
def delete_meal_plan(
    meal_plan_id: int,
    db: Session = Depends(get_db),
):
    return meal_plan_service.delete_meal_plan(
        db,
        meal_plan_id,
    )
