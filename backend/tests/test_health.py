from fastapi.testclient import TestClient
from sqlalchemy import text

from app.db.session import engine, init_db
from app.main import app

init_db()
client = TestClient(app)


def test_health_returns_ok() -> None:
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok", "engineVersion": "0.1.0-accounts"}


def test_sqlite_engine_connects() -> None:
    with engine.connect() as connection:
        value = connection.execute(text("SELECT 1")).scalar_one()
    assert value == 1
