from datetime import UTC, datetime, timedelta
from uuid import uuid4

from sqlalchemy import select
from sqlalchemy.orm import Session as DbSession

from app.core.errors import ApiError
from app.core.hashing import (
    hash_secret,
    hash_session_token,
    new_recovery_code,
    new_session_token,
    verify_secret,
)
from app.core.settings import SESSION_DAYS
from app.db.models import Session, User
from app.schemas.auth import PublicUser


def utcnow() -> datetime:
    return datetime.now(UTC)


def public_user(user: User) -> PublicUser:
    return PublicUser(id=user.id, username=user.username)


def normalize_username(username: str) -> str:
    cleaned = username.strip()
    if not cleaned:
        raise ApiError(400, "invalid_username", "Enter a username.")
    return cleaned


def register_user(db: DbSession, username: str, password: str) -> tuple[User, str, str]:
    username = normalize_username(username)
    existing = db.scalar(select(User).where(User.username == username))
    if existing is not None:
        raise ApiError(409, "username_taken", "That username is already registered on this computer.")

    recovery_code = new_recovery_code()
    now = utcnow()
    user = User(
        id=str(uuid4()),
        username=username,
        password_hash=hash_secret(password),
        recovery_code_hash=hash_secret(recovery_code),
        recovery_code_used_at=None,
        created_at=now,
        updated_at=now,
        disabled=False,
    )
    db.add(user)
    db.flush()
    token = create_session(db, user)
    db.commit()
    db.refresh(user)
    return user, recovery_code, token


def authenticate(db: DbSession, username: str, password: str) -> tuple[User, str]:
    username = normalize_username(username)
    user = db.scalar(select(User).where(User.username == username))
    if user is None or user.disabled or not verify_secret(user.password_hash, password):
        raise ApiError(401, "invalid_credentials", "Username or password is incorrect.")
    token = create_session(db, user)
    db.commit()
    return user, token


def recover_password(db: DbSession, username: str, recovery_code: str, new_password: str) -> None:
    username = normalize_username(username)
    user = db.scalar(select(User).where(User.username == username))
    generic = ApiError(401, "recovery_failed", "Recovery failed. Check the username and recovery code.")
    if (
        user is None
        or user.disabled
        or user.recovery_code_used_at is not None
        or not verify_secret(user.recovery_code_hash, recovery_code.strip())
    ):
        raise generic

    now = utcnow()
    user.password_hash = hash_secret(new_password)
    user.recovery_code_used_at = now
    user.updated_at = now
    db.query(Session).filter(Session.user_id == user.id).delete()
    db.commit()


def create_session(db: DbSession, user: User) -> str:
    token = new_session_token()
    now = utcnow()
    db.add(
        Session(
            id=str(uuid4()),
            user_id=user.id,
            token_hash=hash_session_token(token),
            created_at=now,
            expires_at=now + timedelta(days=SESSION_DAYS),
            last_seen_at=now,
        )
    )
    return token


def user_for_token(db: DbSession, token: str | None) -> User:
    if not token:
        raise ApiError(401, "unauthenticated", "Sign in is required.")
    session = db.scalar(select(Session).where(Session.token_hash == hash_session_token(token)))
    now = utcnow()
    expires_at = session.expires_at if session is not None else None
    if expires_at is not None and expires_at.tzinfo is None:
        expires_at = expires_at.replace(tzinfo=UTC)
    if session is None or expires_at is None or expires_at <= now or session.user.disabled:
        raise ApiError(401, "unauthenticated", "Sign in is required.")
    session.last_seen_at = now
    db.commit()
    return session.user


def end_session(db: DbSession, token: str | None) -> None:
    if not token:
        return
    session = db.scalar(select(Session).where(Session.token_hash == hash_session_token(token)))
    if session is not None:
        db.delete(session)
        db.commit()
