from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os

from app.config import settings
from app.core.database import engine, Base

# Import models to register them in metadata before create_all
from app.models.tenant import Organization
from app.models.auth import User
from app.models.agent import Agent
from app.models.call import Call, Lead, Appointment, AuditLog
from app.models.kb import KBDocument

# Create database tables automatically
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title=settings.PROJECT_NAME,
    openapi_url=f"{settings.API_V1_STR}/openapi.json"
)

# CORS Setup
origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://localhost:8000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Import routers
from app.api.auth import router as auth_router
from app.api.agents import router as agents_router
from app.api.calls import router as calls_router
from app.api.kb import router as kb_router
from app.api.dashboard import router as dashboard_router

# Include routers
app.include_router(auth_router, prefix=f"{settings.API_V1_STR}/auth", tags=["auth"])
app.include_router(agents_router, prefix=f"{settings.API_V1_STR}/agents", tags=["agents"])
app.include_router(calls_router, prefix=f"{settings.API_V1_STR}/calls", tags=["calls"])
app.include_router(kb_router, prefix=f"{settings.API_V1_STR}/kb", tags=["kb"])
app.include_router(dashboard_router, prefix=f"{settings.API_V1_STR}/dashboard", tags=["dashboard"])

@app.get("/")
def read_root():
    return {
        "status": "online",
        "service": "Lumivox Core Voice Engine API",
        "version": "1.0.0"
    }
