
from fastapi import FastAPI

from packages_service.app.database.connection import Base, engine
from packages_service.app.models import package,destination,hotel,vehicle,location,meal_plan
from packages_service.app.routes.package_routes import router as package_router

from packages_service.app.routes.destination_routes import (
    router as destination_router
)
from packages_service.app.routes.hotel_routes import router as hotel_router
from packages_service.app.routes.vehicle_routes import router as vehicle_router
from packages_service.app.routes.location_routes import router as location_router
from packages_service.app.routes.meal_plan_routes import router as meal_plan_router
app = FastAPI(
    title="TravelHub Packages Service",
    description="API for managing tourism packages",
    version="1.0.0"
)

Base.metadata.create_all(bind=engine)

app.include_router(package_router)
app.include_router(destination_router)
app.include_router(hotel_router)
app.include_router(vehicle_router)
app.include_router(location_router)
app.include_router(meal_plan_router)
@app.get("/")
def home():
    return {
        "message": "TravelHub Packages Service is running"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "packages-service"
    }
