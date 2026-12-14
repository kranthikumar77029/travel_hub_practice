
from fastapi import FastAPI

from auth_service.app.database.connection import Base, engine

# Import models to register their tables
from auth_service.app.models.user import User
from auth_service.app.models.refresh_token import RefreshToken

from auth_service.app.routes.auth import router as auth_router


app = FastAPI(
    title="TravelHub Auth Service",
    description="Manages customer and admin authentication",
    version="1.0.0",
)


# Create database tables
Base.metadata.create_all(bind=engine)


# Register authentication routes
app.include_router(auth_router)


@app.get("/")
def home():

    return {
        "message": "TravelHub Auth Service is running"
    }
