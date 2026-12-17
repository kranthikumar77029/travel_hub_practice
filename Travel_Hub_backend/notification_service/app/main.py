
from contextlib import asynccontextmanager

from fastapi import FastAPI

from notification_service.app.database.connection import Base, engine

from notification_service.app.models.notification import Notification

from notification_service.app.routes.notification import (
    router as notification_router
)

from notification_service.app.core.scheduler import scheduler


@asynccontextmanager
async def lifespan(app: FastAPI):

    scheduler.start()

    yield

    scheduler.shutdown(wait=False)


Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="TravelHub Notification Service",
    description="Manages customer notifications and travel reminders",
    version="1.0.0",
    lifespan=lifespan
)

app.include_router(notification_router)


@app.get("/")
def root():
    return {
        "message": "TravelHub Notification Service is running"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "notification_service"
    }
