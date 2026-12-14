
import os
import hashlib
import uuid

from datetime import datetime, timedelta, timezone

from dotenv import load_dotenv
from jose import jwt, JWTError
from pwdlib import PasswordHash


# Load environment variables from root .env
load_dotenv()


# JWT Configuration
SECRET_KEY = os.getenv("SECRET_KEY")
ALGORITHM = os.getenv("ALGORITHM", "HS256")

ACCESS_TOKEN_EXPIRE_MINUTES = int(
    os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "15")
)

REFRESH_TOKEN_EXPIRE_DAYS = int(
    os.getenv("REFRESH_TOKEN_EXPIRE_DAYS", "7")
)

if not SECRET_KEY:
    raise ValueError("SECRET_KEY is missing from .env")


# Password hashing using Argon2
password_hash = PasswordHash.recommended()


# -----------------------------------
# PASSWORD HASHING
# -----------------------------------

def hash_password(password: str) -> str:

    return password_hash.hash(password)


# -----------------------------------
# PASSWORD VERIFICATION
# -----------------------------------

def verify_password(
    plain_password: str,
    hashed_password: str,
) -> bool:

    return password_hash.verify(
        plain_password,
        hashed_password,
    )


# -----------------------------------
# CREATE ACCESS TOKEN
# -----------------------------------

def create_access_token(user_id: int, role: str) -> dict:

    now = datetime.now(timezone.utc)

    expires_at = now + timedelta(
        minutes=ACCESS_TOKEN_EXPIRE_MINUTES
    )

    jti = str(uuid.uuid4())

    payload = {
        "sub": str(user_id),
        "role": role,
        "type": "access",
        "jti": jti,
        "iat": now,
        "exp": expires_at,
    }

    token = jwt.encode(
        payload,
        SECRET_KEY,
        algorithm=ALGORITHM,
    )

    return {
        "token": token,
        "jti": jti,
        "expires_at": expires_at,
    }


# -----------------------------------
# CREATE REFRESH TOKEN
# -----------------------------------

def create_refresh_token(user_id: int) -> dict:

    now = datetime.now(timezone.utc)

    expires_at = now + timedelta(
        days=REFRESH_TOKEN_EXPIRE_DAYS
    )

    jti = str(uuid.uuid4())

    payload = {
        "sub": str(user_id),
        "type": "refresh",
        "jti": jti,
        "iat": now,
        "exp": expires_at,
    }

    token = jwt.encode(
        payload,
        SECRET_KEY,
        algorithm=ALGORITHM,
    )

    return {
        "token": token,
        "jti": jti,
        "expires_at": expires_at,
    }


# -----------------------------------
# VERIFY JWT TOKEN
# -----------------------------------

def verify_token(token: str) -> dict | None:

    try:

        payload = jwt.decode(
            token,
            SECRET_KEY,
            algorithms=[ALGORITHM],
        )

        return payload

    except JWTError:

        return None


# -----------------------------------
# HASH REFRESH TOKEN
# -----------------------------------

def hash_refresh_token(token: str) -> str:

    return hashlib.sha256(
        token.encode("utf-8")
    ).hexdigest()
