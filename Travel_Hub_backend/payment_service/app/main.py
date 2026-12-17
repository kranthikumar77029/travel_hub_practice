
from fastapi import FastAPI

from payment_service.app.database.connection import Base, engine
from payment_service.app.models.payment import Payment
from payment_service.app.routes.payment import router as payment_router


# Create database tables
Base.metadata.create_all(bind=engine)


app = FastAPI(
    title="TravelHub Payment Service",
    description="Handles customer payments and payment history",
    version="1.0.0"
)


# Register payment routes
app.include_router(payment_router)


@app.get("/")
def root():
    return {
        "message": "TravelHub Payment Service is running"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "payment_service"
    }
