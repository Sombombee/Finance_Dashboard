from app.database import get_db
from app.routes.auth import get_current_user
from fastapi import Depends, Header, HTTPException, status
from sqlalchemy.orm import Session


def get_token_from_header(authorization: str = Header(...)) -> str:
    """Extract and validate token from Authorization header"""
    if not authorization.startswith("Bearer "):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authorization header format",
        )
    return authorization.replace("Bearer ", "")


def get_current_user_from_token(
    token: str = Depends(get_token_from_header),
    db: Session = Depends(get_db),
):
    """Get current user from token — use this as the standard auth dependency
    in every route file: current_user = Depends(get_current_user_from_token)"""
    return get_current_user(token, db)