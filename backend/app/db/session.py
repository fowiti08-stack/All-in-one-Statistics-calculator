from sqlalchemy import create_engine
from sqlalchemy.engine import Engine

from app.core.settings import DATA_DIR, DATABASE_URL


def make_engine() -> Engine:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    return create_engine(
        DATABASE_URL,
        connect_args={"check_same_thread": False},
    )


engine = make_engine()
