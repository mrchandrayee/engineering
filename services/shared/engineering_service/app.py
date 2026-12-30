from __future__ import annotations

import os
import time
import uuid
from collections.abc import Callable
from typing import Any

from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse


def create_service(*, name: str, version: str = "0.1.0") -> FastAPI:
    app = FastAPI(title=name, version=version)
    started_at = time.time()

    @app.middleware("http")
    async def request_context(request: Request, call_next: Callable[..., Any]):
        request_id = request.headers.get("x-request-id") or str(uuid.uuid4())
        request.state.request_id = request_id
        response = await call_next(request)
        response.headers["x-request-id"] = request_id
        return response

    @app.get("/health/live", include_in_schema=False)
    async def liveness():
        return {"status": "ok", "service": name}

    @app.get("/health/ready", include_in_schema=False)
    async def readiness():
        return {"status": "ready", "service": name}

    @app.get("/health", include_in_schema=False)
    async def health():
        return {
            "status": "ok",
            "service": name,
            "version": version,
            "uptime_seconds": round(time.time() - started_at, 2),
            "environment": os.getenv("APP_ENV", "local"),
        }

    @app.exception_handler(Exception)
    async def unhandled_exception_handler(request: Request, exc: Exception):
        request_id = getattr(request.state, "request_id", "unknown")
        # Avoid exposing exception details or secrets to API clients.
        return JSONResponse(
            status_code=500,
            content={"error": {"code": "INTERNAL_ERROR", "message": "An unexpected error occurred.", "request_id": request_id}},
        )

    return app
