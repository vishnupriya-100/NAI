
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Database
from app.database import engine, Base

# Existing authentication
from app.models.user import User
from app.auth.router import router as auth_router

# Member 4 routers
from app.mcqs.router import router as mcq_router
from app.quiz.router import router as quiz_router
from app.notifications.router import router as notification_router

# Import models before creating database tables
from app.mcqs.router import MCQ
from app.quiz.router import QuizResult
from app.notifications.router import Notification


# Create all database tables
Base.metadata.create_all(bind=engine)


# Initialize FastAPI
app = FastAPI(
    title="NiyuktiSetu AI API",
    description="Authentication, MCQ Management, Quiz and Notifications",
    version="1.0.0"
)


# CORS configuration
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


# Register API routers
app.include_router(auth_router)
app.include_router(mcq_router)
app.include_router(quiz_router)
app.include_router(notification_router)


# Home endpoint
@app.get("/")
def home():
    return {
        "message": "Welcome to NiyuktiSetu AI",
        "status": "running"
    }


# Health check
@app.get("/health")
def health():
    return {
        "status": "healthy",
        "database": "connected"
    }


# Application status
@app.get("/api/status")
def application_status():
    return {
        "application": "NiyuktiSetu AI",
        "authentication": "active",
        "mcq_management": "active",
        "quiz": "active",
        "notifications": "active"
    }
