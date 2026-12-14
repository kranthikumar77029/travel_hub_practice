
from fastapi import FastAPI

from booking_service.app.database.connection import Base, engine

# Import models before creating tables
from booking_service.app.models.booking import Booking
from booking_service.app.routes.booking import router


app = FastAPI(
    title="TravelHub Booking Service",
    description="Manages customer bookings for TravelHub packages",
    version="1.0.0",
)


# Create database tables
Base.metadata.create_all(bind=engine)

app.include_router(router)
@app.get("/")
def home():
    return {
        "message": "TravelHub Booking Service is running"
    }
