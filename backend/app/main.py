
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.documents.routes import router as documents_router

app = FastAPI(
    title="NiyuktiSetu AI API",
    description="Backend API for NiyuktiSetu AI Document Vault",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:3001"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(documents_router)


@app.get("/")
def home():
    return {
        "message": "Welcome to NiyuktiSetu AI Backend!",
        "status": "Running"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "NiyuktiSetu AI API"
    }
