
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import Column, Integer, String, JSON
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import List

from app.database import Base, get_db
from app.auth.dependencies import get_current_user

router = APIRouter(
    prefix="/api/mcqs",
    tags=["MCQ Management"]
)


# MCQ database model
class MCQ(Base):
    __tablename__ = "mcqs"

    id = Column(Integer, primary_key=True, index=True)
    question = Column(String, nullable=False)
    options = Column(JSON, nullable=False)
    correct_answer = Column(String, nullable=False)
    category = Column(String, default="General")


# Request schema
class MCQCreate(BaseModel):
    question: str
    options: List[str]
    correct_answer: str
    category: str = "General"


# Add MCQ
@router.post("/")
def add_mcq(
    data: MCQCreate,
    db: Session = Depends(get_db),
    user=Depends(get_current_user)
):
    if data.correct_answer not in data.options:
        raise HTTPException(400, "Correct answer must be one of the options")

    mcq = MCQ(**data.model_dump())
    db.add(mcq)
    db.commit()
    db.refresh(mcq)

    return {"message": "Question added", "id": mcq.id}


# View all MCQs (without correct answers)
@router.get("/")
def get_mcqs(
    db: Session = Depends(get_db),
    user=Depends(get_current_user)
):
    questions = db.query(MCQ).all()

    return [
        {
            "id": q.id,
            "question": q.question,
            "options": q.options,
            "category": q.category
        }
        for q in questions
    ]


# View one MCQ
@router.get("/{mcq_id}")
def get_mcq(
    mcq_id: int,
    db: Session = Depends(get_db),
    user=Depends(get_current_user)
):
    mcq = db.query(MCQ).filter(MCQ.id == mcq_id).first()

    if not mcq:
        raise HTTPException(404, "Question not found")

    return {
        "id": mcq.id,
        "question": mcq.question,
        "options": mcq.options,
        "category": mcq.category
    }


# Update MCQ
@router.put("/{mcq_id}")
def update_mcq(
    mcq_id: int,
    data: MCQCreate,
    db: Session = Depends(get_db),
    user=Depends(get_current_user)
):
    mcq = db.query(MCQ).filter(MCQ.id == mcq_id).first()

    if not mcq:
        raise HTTPException(404, "Question not found")

    if data.correct_answer not in data.options:
        raise HTTPException(400, "Invalid correct answer")

    for key, value in data.model_dump().items():
        setattr(mcq, key, value)

    db.commit()

    return {"message": "Question updated"}


# Delete MCQ
@router.delete("/{mcq_id}")
def delete_mcq(
    mcq_id: int,
    db: Session = Depends(get_db),
    user=Depends(get_current_user)
):
    mcq = db.query(MCQ).filter(MCQ.id == mcq_id).first()

    if not mcq:
        raise HTTPException(404, "Question not found")

    db.delete(mcq)
    db.commit()

    return {"message": "Question deleted"}
