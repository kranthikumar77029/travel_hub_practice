
from datetime import datetime, timezone

from sqlalchemy.orm import Session

from auth_service.app.models.refresh_token import RefreshToken


class RefreshTokenRepository:

    # CREATE REFRESH TOKEN
    def create(self, db: Session, data: dict):

        refresh_token = RefreshToken(**data)

        db.add(refresh_token)
        db.commit()
        db.refresh(refresh_token)

        return refresh_token

    # GET TOKEN BY HASH
    def get_by_hash(self, db: Session, token_hash: str):

        return (
            db.query(RefreshToken)
            .filter(RefreshToken.token_hash == token_hash)
            .first()
        )

    # GET TOKEN BY JTI
    def get_by_jti(self, db: Session, jti: str):

        return (
            db.query(RefreshToken)
            .filter(RefreshToken.jti == jti)
            .first()
        )

    # REVOKE REFRESH TOKEN
    def revoke(self, db: Session, refresh_token):

        refresh_token.revoked_at = datetime.now(timezone.utc)

        db.commit()
        db.refresh(refresh_token)

        return refresh_token

    # REVOKE ALL USER TOKENS
    def revoke_all_for_user(self, db: Session, user_id: int):

        tokens = (
            db.query(RefreshToken)
            .filter(
                RefreshToken.user_id == user_id,
                RefreshToken.revoked_at.is_(None),
            )
            .all()
        )

        now = datetime.now(timezone.utc)

        for token in tokens:
            token.revoked_at = now

        db.commit()

        return len(tokens)


refresh_token_repository = RefreshTokenRepository()
