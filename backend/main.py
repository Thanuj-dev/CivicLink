import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from sqlalchemy import text
from sqlalchemy.exc import SQLAlchemyError

from backend.database import engine, Base
from backend import models
from backend.auth import router as auth_router
from backend.complaints import router as complaints_router

app = FastAPI(
    title="CivicLink 2.0 API",
    description="AI-Powered Community Issue Reporting and Resolution Platform",
    version="2.0.0"
)

# Allowed origins (add your Vercel URL in Render Environment Variable: FRONTEND_URL)
frontend_url = os.getenv("FRONTEND_URL", "")
ALLOWED_ORIGINS = [
    "http://127.0.0.1:5500",
    "http://localhost:5500",
    "http://127.0.0.1:3000",
    "http://localhost:3000",
]
if frontend_url:
    ALLOWED_ORIGINS.append(frontend_url.rstrip("/"))

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create database tables
Base.metadata.create_all(bind=engine)

# Mount uploads directory to serve images
os.makedirs("uploads", exist_ok=True)
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

# Register Routers
app.include_router(auth_router)
app.include_router(complaints_router)


@app.get("/")
def home():
    return {
        "message": "Welcome to CivicLink 2.0",
        "status": "Backend is running"
    }


@app.get("/health")
def health_check():
    return {"status": "healthy"}


@app.get("/health/db")
def database_health_check():
    try:
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))
        return {
            "status": "healthy",
            "database": "connected",
            "database_name": os.getenv("DB_NAME", "civiclink_db")
        }
    except SQLAlchemyError:
        return {
            "status": "unhealthy",
            "database": "disconnected"
        }