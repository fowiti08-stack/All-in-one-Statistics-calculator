from fastapi.testclient import TestClient
from sqlalchemy import select, text

from app.core.hashing import verify_secret
from app.core.settings import SESSION_COOKIE
from app.db.models import User
from app.db.session import SessionLocal, init_db
from app.main import app

init_db()
client = TestClient(app)


def unique_username(prefix: str) -> str:
    from uuid import uuid4

    return f"{prefix}-{uuid4().hex[:8]}"


def test_register_returns_recovery_code_once_and_stores_only_hashes() -> None:
    username = unique_username("amina")
    password = "local-pass"
    response = client.post("/api/v1/auth/register", json={"username": username, "password": password})
    assert response.status_code == 200
    body = response.json()
    assert body["user"]["username"] == username
    assert body["recoveryCode"]
    assert "password" not in body
    assert SESSION_COOKIE in response.cookies

    db = SessionLocal()
    try:
        user = db.scalar(select(User).where(User.username == username))
        assert user is not None
        assert user.password_hash != password
        assert user.recovery_code_hash != body["recoveryCode"]
        assert verify_secret(user.password_hash, password)
        assert verify_secret(user.recovery_code_hash, body["recoveryCode"])
        raw = db.execute(text("SELECT password_hash, recovery_code_hash FROM users WHERE username = :u"), {"u": username}).one()
        assert password not in raw
        assert body["recoveryCode"] not in raw
    finally:
        db.close()

    me = client.get("/api/v1/auth/me")
    assert me.status_code == 200
    assert me.json()["username"] == username
    assert "recoveryCode" not in me.json()


def test_login_succeeds_and_rejects_wrong_password() -> None:
    username = unique_username("login")
    password = "local-pass"
    client.post("/api/v1/auth/register", json={"username": username, "password": password})
    client.post("/api/v1/auth/logout")

    failed = client.post("/api/v1/auth/login", json={"username": username, "password": "wrong-password"})
    assert failed.status_code == 401
    assert failed.json()["error"]["code"] == "invalid_credentials"

    ok = client.post("/api/v1/auth/login", json={"username": username, "password": password})
    assert ok.status_code == 200
    assert ok.json()["user"]["username"] == username
    assert client.get("/api/v1/auth/me").status_code == 200


def test_recovery_replaces_password_and_cannot_be_reused() -> None:
    username = unique_username("recover")
    registered = client.post(
        "/api/v1/auth/register",
        json={"username": username, "password": "local-pass"},
    )
    code = registered.json()["recoveryCode"]
    client.post("/api/v1/auth/logout")

    wrong = client.post(
        "/api/v1/auth/recover",
        json={"username": username, "recoveryCode": "WRONG-CODE", "newPassword": "new-local-pass"},
    )
    assert wrong.status_code == 401
    assert wrong.json()["error"]["code"] == "recovery_failed"

    recovered = client.post(
        "/api/v1/auth/recover",
        json={"username": username, "recoveryCode": code, "newPassword": "new-local-pass"},
    )
    assert recovered.status_code == 200

    reused = client.post(
        "/api/v1/auth/recover",
        json={"username": username, "recoveryCode": code, "newPassword": "another-pass"},
    )
    assert reused.status_code == 401

    old_login = client.post("/api/v1/auth/login", json={"username": username, "password": "local-pass"})
    assert old_login.status_code == 401
    new_login = client.post("/api/v1/auth/login", json={"username": username, "password": "new-local-pass"})
    assert new_login.status_code == 200


def test_logout_ends_the_session_and_me_requires_sign_in() -> None:
    username = unique_username("session")
    client.post("/api/v1/auth/register", json={"username": username, "password": "local-pass"})
    assert client.get("/api/v1/auth/me").status_code == 200
    client.post("/api/v1/auth/logout")
    missing = client.get("/api/v1/auth/me")
    assert missing.status_code == 401
    assert missing.json()["error"]["code"] == "unauthenticated"


def test_short_password_is_rejected() -> None:
    response = client.post(
        "/api/v1/auth/register",
        json={"username": unique_username("short"), "password": "short"},
    )
    assert response.status_code == 400
    assert response.json()["error"]["code"] == "invalid_request"
