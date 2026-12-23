from fastapi import APIRouter

from app.core.settings import ENGINE_VERSION

router = APIRouter()


@router.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok", "engineVersion": ENGINE_VERSION}
