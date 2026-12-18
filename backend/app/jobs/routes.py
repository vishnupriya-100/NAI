
import os
import tempfile
from typing import List, Optional

from fastapi import APIRouter, HTTPException, UploadFile, File

from .schemas import (
    Job,
    EligibilityRequest,
    RecommendationRequest
)

from .service import get_all_jobs, get_job_by_id, jobs
from .pdf_extractor import extract_text_from_pdf
from .ai_analyzer import analyze_notification
from .eligibility import check_eligibility
from .recommendations import recommend_jobs

router = APIRouter()


# 1. Get all government jobs
@router.get("/", response_model=List[Job])
def list_jobs(
    search: Optional[str] = None,
    qualification: Optional[str] = None
):
    return get_all_jobs(search, qualification)


# 2. Get individual job details
@router.get("/{job_id}", response_model=Job)
def job_details(job_id: int):
    job = get_job_by_id(job_id)

    if job is None:
        raise HTTPException(
            status_code=404,
            detail="Job notification not found"
        )

    return job


# 3. Upload and analyze recruitment PDF
@router.post("/upload-pdf")
async def upload_job_pdf(file: UploadFile = File(...)):
    if not file.filename or not file.filename.lower().endswith(".pdf"):
        raise HTTPException(
            status_code=400,
            detail="Only PDF files are allowed"
        )

    content = await file.read(10 * 1024 * 1024 + 1)

    if len(content) > 10 * 1024 * 1024:
        raise HTTPException(
            status_code=413,
            detail="PDF file must be smaller than 10 MB"
        )

    if not content.startswith(b"%PDF-"):
        raise HTTPException(
            status_code=400,
            detail="Invalid PDF file"
        )

    temp_path = None

    try:
        with tempfile.NamedTemporaryFile(
            suffix=".pdf",
            delete=False
        ) as temp_file:
            temp_file.write(content)
            temp_path = temp_file.name

        extracted_text = extract_text_from_pdf(temp_path)

        if extracted_text.startswith("No readable text"):
            raise HTTPException(
                status_code=422,
                detail="No readable text found in this PDF"
            )

        ai_analysis = None
        ai_analysis_status = "pending"
        ai_error = None

        try:
            ai_analysis = analyze_notification(extracted_text)
            ai_analysis_status = "completed"

        except Exception as error:
            ai_analysis_status = "pending"
            ai_error = str(error)
            print("AI analysis temporarily unavailable:", error)

        return {
            "filename": file.filename,
            "status": "success",
            "message": "PDF text extracted successfully",
            "characters_extracted": len(extracted_text),
            "extracted_text": extracted_text,
            "ai_analysis_status": ai_analysis_status,
            "ai_analysis": ai_analysis,
            "ai_error": ai_error
        }

    except HTTPException:
        raise

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=str(error)
        )

    finally:
        if temp_path and os.path.exists(temp_path):
            os.remove(temp_path)


# 4. Check government job eligibility
@router.post("/eligibility/check/{job_id}")
def verify_job_eligibility(
    job_id: int,
    request: EligibilityRequest
):
    job = get_job_by_id(job_id)

    if job is None:
        raise HTTPException(
            status_code=404,
            detail="Job notification not found"
        )

    user = request.model_dump()
    result = check_eligibility(user, job)

    return {
        "job_id": job_id,
        "job_title": job["title"],
        "eligibility_result": result
    }


# 5. Get personalized job recommendations
@router.post("/recommendations")
def get_personalized_recommendations(
    request: RecommendationRequest
):
    user = request.model_dump()

    results = recommend_jobs(user, jobs)

    return {
        "candidate_profile": user,
        "total_recommendations": len(results),
        "recommendations": results
    }
