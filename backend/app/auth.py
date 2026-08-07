from fastapi import Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.dependencies import get_db
from app.database import SessionLocal
from app.models import User

from core.security import (
    oauth2_scheme,
    decode_access_token
)


def get_db():

    db = SessionLocal()

    try:

        yield db

    finally:

        db.close()


def get_user_by_username(
    db: Session,
    username: str
):

    return (
        db.query(User)
        .filter(User.username == username)
        .first()
    )


def get_current_user(

    token: str = Depends(oauth2_scheme),

    db: Session = Depends(get_db)

):

    payload = decode_access_token(token)

    if payload is None:

        raise HTTPException(

            status_code=status.HTTP_401_UNAUTHORIZED,

            detail="Invalid Token"

        )

    username = payload.get("sub")

    if username is None:

        raise HTTPException(

            status_code=401,

            detail="Invalid Token"

        )

    user = get_user_by_username(db, username)

    if user is None:

        raise HTTPException(

            status_code=401,

            detail="User not found"

        )

    return user

def get_current_admin(
    current_user = Depends(get_current_user)
):
    if current_user.role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Admin access required"
        )

    return current_user
