
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import engine, Base
from app.models.user import User
from app.auth.router import router as auth_router
from app.jobs.routes import router as jobs_router


# ==========================================
# Create database tables
# ==========================================
Base.metadata.create_all(bind=engine)


# ==========================================
# Initialize FastAPI application
# ==========================================
app = FastAPI(
    title="NiyuktiSetu AI API",
    description=(
        "AI-powered Government Recruitment "
        "Notification, Eligibility and Job Recommendation Platform"
    ),
    version="1.0.0"
)


# ==========================================
# Configure CORS
# ==========================================
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ==========================================
# Register Authentication Router (Member 1)
# ==========================================
app.include_router(
    auth_router
)


# ==========================================
# Register Jobs and AI Router (Member 2)
# ==========================================
app.include_router(
    jobs_router,
    prefix="/jobs",
    tags=["Government Jobs and AI"]
)


# ==========================================
# Home Endpoint
# ==========================================
@app.get("/")
def home():
    return {
        "message": "Welcome to NiyuktiSetu AI",
        "status": "running",
        "platform": "AI-powered Government Recruitment Assistant"
    }


# ==========================================
# Health Check Endpoint
# ==========================================
@app.get("/health")
def health():
    return {
        "status": "healthy",
        "database": "connected"
    }


# ==========================================
# API Information
# ==========================================
@app.get("/api-info")
def api_info():
    return {
        "application": "NiyuktiSetu AI",
        "version": "1.0.0",
        "modules": [
            "Authentication and User Profile",
            "Government Job Notifications",
            "PDF Notification Extraction",
            "AI Notification Analysis",
            "Job Eligibility Checking",
            "Personalized Job Recommendations"
        ],
        "documentation": "/docs"
    }
