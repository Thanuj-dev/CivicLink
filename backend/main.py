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

# Enable CORS for React Web Portal & Mobile App
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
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
            "database_name": "civiclink_db"
        }
    except SQLAlchemyError:
        return {
            "status": "unhealthy",
            "database": "disconnected"
        }