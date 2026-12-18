
from fastapi import FastAPI
from .routes import router

app = FastAPI(
    title="NiyuktiSetu AI - Government Jobs API",
    description="Government job notification and search module",
    version="1.0.0"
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
