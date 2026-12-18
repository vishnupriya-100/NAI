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