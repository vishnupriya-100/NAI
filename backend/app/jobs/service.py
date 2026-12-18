
from typing import Optional

jobs = [
    {
        "id": 1,
        "title": "SSC Combined Graduate Level",
        "organization": "Staff Selection Commission",
        "location": "All India",
        "qualification": "Graduation",
        "last_date": "Demo - verify official notification",
        "description": "Sample recruitment record for API testing.",
        "official_url": None
    },
    {
        "id": 2,
        "title": "IBPS Probationary Officer",
        "organization": "Institute of Banking Personnel Selection",
        "location": "All India",
        "qualification": "Graduation",
        "last_date": "Demo - verify official notification",
        "description": "Sample banking recruitment record.",
        "official_url": None
    },
    {
        "id": 3,
        "title": "RRB Technician",
        "organization": "Railway Recruitment Board",
        "location": "All India",
        "qualification": "ITI / Diploma",
        "last_date": "Demo - verify official notification",
        "description": "Sample railway recruitment record.",
        "official_url": None
    }
]


def get_all_jobs(
    search: Optional[str] = None,
    qualification: Optional[str] = None
):
    result = jobs

    if search:
        result = [
            job for job in result
            if search.lower() in (
                job["title"] + " " + job["organization"]
            ).lower()
        ]

    if qualification:
        result = [
            job for job in result
            if qualification.lower() in job["qualification"].lower()
        ]

    return result


def get_job_by_id(job_id: int):
    for job in jobs:
        if job["id"] == job_id:
            return job

    return None
