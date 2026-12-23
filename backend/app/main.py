from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.api.auth import router as auth_router
from app.api.health import router as health_router
from app.core.errors import ApiError, api_error_handler
from app.db.session import engine, init_db


@asynccontextmanager
async def lifespan(_app: FastAPI):
    init_db()
    with engine.connect() as connection:
        connection.exec_driver_sql("SELECT 1")
    yield


app = FastAPI(title="The Techies Stats Calc", version="0.1.0-accounts", lifespan=lifespan)
app.add_exception_handler(ApiError, api_error_handler)


@app.exception_handler(RequestValidationError)
async def validation_error_handler(_request, exc: RequestValidationError) -> JSONResponse:
    return JSONResponse(
        status_code=400,
        content={
            "error": {
                "code": "invalid_request",
                "message": "The request was not valid.",
                "details": exc.errors(),
            }
        },
    )


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:5173", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)
app.include_router(health_router, prefix="/api/v1")
app.include_router(auth_router, prefix="/api/v1")
