
from pydantic import BaseModel
from typing import Optional


class Job(BaseModel):
    id: int
    title: str
    organization: str
    location: str
    qualification: str
    last_date: str
    description: str
    official_url: Optional[str] = None


class EligibilityRequest(BaseModel):
    age: Optional[int] = None
    qualification: Optional[str] = None


class RecommendationRequest(BaseModel):
    age: Optional[int] = None
    qualification: Optional[str] = None
    location: Optional[str] = None
