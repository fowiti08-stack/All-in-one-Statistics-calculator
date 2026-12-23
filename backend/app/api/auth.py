from fastapi import APIRouter, Depends, Request, Response
from sqlalchemy.orm import Session as DbSession

from app.core.settings import SESSION_COOKIE, SESSION_DAYS
from app.db.session import get_db
from app.schemas.auth import Credentials, LoginResponse, RecoverRequest, RegisterResponse
from app.services import auth as auth_service

router = APIRouter(prefix="/auth")


def set_session_cookie(response: Response, request: Request, token: str) -> None:
    response.set_cookie(
        key=SESSION_COOKIE,
        value=token,
        httponly=True,
        samesite="lax",
        path="/",
        secure=request.url.scheme == "https",
        max_age=SESSION_DAYS * 24 * 60 * 60,
    )


def clear_session_cookie(response: Response) -> None:
    response.delete_cookie(key=SESSION_COOKIE, path="/")


@router.post("/register", response_model=RegisterResponse)
def register(
    payload: Credentials,
    request: Request,
    response: Response,
    db: DbSession = Depends(get_db),
) -> RegisterResponse:
    user, recovery_code, token = auth_service.register_user(db, payload.username, payload.password)
    set_session_cookie(response, request, token)
    return RegisterResponse(user=auth_service.public_user(user), recoveryCode=recovery_code)


@router.post("/login", response_model=LoginResponse)
def login(
    payload: Credentials,
    request: Request,
    response: Response,
    db: DbSession = Depends(get_db),
) -> LoginResponse:
    user, token = auth_service.authenticate(db, payload.username, payload.password)
    set_session_cookie(response, request, token)
    return LoginResponse(user=auth_service.public_user(user))


@router.post("/logout")
def logout(request: Request, response: Response, db: DbSession = Depends(get_db)) -> dict[str, str]:
    auth_service.end_session(db, request.cookies.get(SESSION_COOKIE))
    clear_session_cookie(response)
    return {"status": "ok"}


@router.get("/me")
def me(request: Request, db: DbSession = Depends(get_db)) -> dict[str, str]:
    user = auth_service.user_for_token(db, request.cookies.get(SESSION_COOKIE))
    public = auth_service.public_user(user)
    return {"id": public.id, "username": public.username}


@router.post("/recover")
def recover(payload: RecoverRequest, db: DbSession = Depends(get_db)) -> dict[str, str]:
    auth_service.recover_password(db, payload.username, payload.recoveryCode, payload.newPassword)
    return {"status": "ok"}
