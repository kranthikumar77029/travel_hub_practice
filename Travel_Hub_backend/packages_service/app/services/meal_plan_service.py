
from fastapi import HTTPException

from packages_service.app.repositories.meal_plan_repository import (
    MealPlanRepository,
)


class MealPlanService:

    def __init__(self):
        self.repository = MealPlanRepository()

    # GET MEAL PLAN BY ID
    def get_meal_plan(self, db, meal_plan_id: int):
        meal_plan = self.repository.get_by_id(
            db,
            meal_plan_id,
        )

        if not meal_plan:
            raise HTTPException(
                status_code=404,
                detail="Meal plan not found",
            )

        return meal_plan

    # CREATE MEAL PLAN
    def create_meal_plan(self, db, meal_plan_data):
        existing_meal_plan = self.repository.get_by_name(
            db,
            meal_plan_data.name,
        )

        if existing_meal_plan:
            raise HTTPException(
                status_code=409,
                detail="Meal plan already exists",
            )

        data = meal_plan_data.model_dump()

        return self.repository.create(db, data)

    # GET ALL MEAL PLANS
    def get_meal_plans(self, db):
        total_meal_plans = self.repository.count(db)
        meal_plans = self.repository.get_all(db)

        return {
            "totalMealPlans": total_meal_plans,
            "mealPlans": meal_plans,
        }

    # UPDATE MEAL PLAN
    def update_meal_plan(
        self,
        db,
        meal_plan_id: int,
        meal_plan_data,
    ):
        meal_plan = self.get_meal_plan(db, meal_plan_id)

        duplicate = self.repository.get_duplicate_name(
            db,
            meal_plan_data.name,
            meal_plan_id,
        )

        if duplicate:
            raise HTTPException(
                status_code=409,
                detail="Another meal plan uses this name",
            )

        data = meal_plan_data.model_dump()

        return self.repository.update(db, meal_plan, data)

    # DELETE MEAL PLAN
    def delete_meal_plan(self, db, meal_plan_id: int):
        meal_plan = self.get_meal_plan(db, meal_plan_id)

        self.repository.delete(db, meal_plan)

        return {
            "message": "Meal plan deleted successfully",
            "mealPlanId": meal_plan_id,
        }


meal_plan_service = MealPlanService()
