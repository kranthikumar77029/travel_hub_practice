import os

from dotenv import load_dotenv
from fastapi import Header, HTTPException, status

load_dotenv()

INTERNAL_SERVICE_API_KEY = os.getenv("INTERNAL_SERVICE_API_KEY")

if not INTERNAL_SERVICE_API_KEY:
    raise ValueError("INTERNAL_SERVICE_API_KEY is missing from .env")


def verify_internal_service(
    x_internal_api_key: str = Header(...)
):
    if x_internal_api_key != INTERNAL_SERVICE_API_KEY:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid internal service credentials"
        )

    return True