
import os

import httpx
from dotenv import load_dotenv
from fastapi import HTTPException, status

load_dotenv()

AUTH_SERVICE_URL = os.getenv(
    "AUTH_SERVICE_URL",
    "http://127.0.0.1:8001"
)

INTERNAL_SERVICE_API_KEY = os.getenv(
    "INTERNAL_SERVICE_API_KEY"
)


def get_user_email(user_id: int) -> str:
    if not INTERNAL_SERVICE_API_KEY:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Internal service API key is not configured"
        )

    url = f"{AUTH_SERVICE_URL}/internal/users/{user_id}/email"

    headers = {
        "X-Internal-API-Key": INTERNAL_SERVICE_API_KEY
    }

    try:
        response = httpx.get(
            url,
            headers=headers,
            timeout=10.0
        )

        response.raise_for_status()

        data = response.json()

        return data["email"]

    except httpx.HTTPStatusError as error:
        if error.response.status_code == 404:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Customer not found"
            )

        if error.response.status_code == 403:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN, 
                detail="Customer is inactive or internal API key is invalid"
            )

        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="Auth Service returned an error"
        )

    except httpx.RequestError:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Auth Service is unavailable"
        )
