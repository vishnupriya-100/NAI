
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routes import router

app = FastAPI(
    title="NiyuktiSetu AI - Government Jobs API",
    description="Government job notification and search module",
    version="1.0.0"
)

# Allow the Next.js frontend to communicate with FastAPI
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

app.include_router(
    router,
    prefix="/jobs",
    tags=["Government Jobs"]
)

@app.get("/")
def home():
    return {
        "message": "NiyuktiSetu AI Jobs API is running successfully"
    }
