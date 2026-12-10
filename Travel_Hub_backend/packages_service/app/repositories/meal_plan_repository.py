
from sqlalchemy.orm import Session

from packages_service.app.models.meal_plan import MealPlan


class MealPlanRepository:

    # CREATE MEAL PLAN
    def create(self, db: Session, data: dict):
        meal_plan = MealPlan(**data)

        db.add(meal_plan)
        db.commit()
        db.refresh(meal_plan)

        return meal_plan

    # GET ALL MEAL PLANS
    def get_all(self, db: Session):
        return db.query(MealPlan).all()

    # COUNT MEAL PLANS
    def count(self, db: Session):
        return db.query(MealPlan).count()

    # GET MEAL PLAN BY ID
    def get_by_id(self, db: Session, meal_plan_id: int):
        return (
            db.query(MealPlan)
            .filter(MealPlan.id == meal_plan_id)
            .first()
        )

    # CHECK DUPLICATE NAME
    def get_by_name(self, db: Session, name: str):
        return (
            db.query(MealPlan)
            .filter(MealPlan.name == name)
            .first()
        )

    # CHECK DUPLICATE NAME DURING UPDATE
    def get_duplicate_name(
        self,
        db: Session,
        name: str,
        meal_plan_id: int,
    ):
        return (
            db.query(MealPlan)
            .filter(
                MealPlan.name == name,
                MealPlan.id != meal_plan_id,
            )
            .first()
        )

    # UPDATE MEAL PLAN
    def update(self, db: Session, meal_plan, data: dict):
        for field, value in data.items():
            setattr(meal_plan, field, value)

        db.commit()
        db.refresh(meal_plan)

        return meal_plan

    # DELETE MEAL PLAN
    def delete(self, db: Session, meal_plan):
        db.delete(meal_plan)
        db.commit()
