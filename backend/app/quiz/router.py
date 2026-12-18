
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import Column, Integer, JSON
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import List

from app.database import Base, get_db
from app.auth.dependencies import get_current_user
from app.mcqs.router import MCQ

router = APIRouter(
    prefix="/api/quiz",
    tags=["Quiz"]
)


class QuizResult(Base):
    __tablename__ = "quiz_results"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, nullable=False)
    score = Column(Integer, nullable=False)
    total_questions = Column(Integer, nullable=False)
    answers = Column(JSON, nullable=False)


class AnswerItem(BaseModel):
    question_id: int
    selected_answer: str


class QuizSubmission(BaseModel):
    answers: List[AnswerItem]


# Get quiz questions without correct answers
@router.get("/questions")
def get_quiz_questions(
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


# Submit quiz and calculate score
@router.post("/submit")
def submit_quiz(
    data: QuizSubmission,
    db: Session = Depends(get_db),
    user=Depends(get_current_user)
):
    if not data.answers:
        raise HTTPException(400, "No answers submitted")

    score = 0
    submitted_answers = []

    for answer in data.answers:
        question = db.query(MCQ).filter(
            MCQ.id == answer.question_id
        ).first()

        if not question:
            raise HTTPException(
                404,
                f"Question {answer.question_id} not found"
            )

        is_correct = (
            answer.selected_answer.strip().casefold()
            == question.correct_answer.strip().casefold()
        )

        if is_correct:
            score += 1

        submitted_answers.append({
            "question_id": answer.question_id,
            "selected_answer": answer.selected_answer,
            "is_correct": is_correct
        })

    total = len(data.answers)

    result = QuizResult(
        user_id=user.id,
        score=score,
        total_questions=total,
        answers=submitted_answers
    )

    db.add(result)
    db.commit()
    db.refresh(result)

    return {
        "message": "Quiz submitted successfully",
        "result_id": result.id,
        "score": score,
        "total_questions": total,
        "percentage": round(score / total * 100, 2)
    }


# View quiz result (only the owner can access it)
@router.get("/results/{result_id}")
def get_quiz_result(
    result_id: int,
    db: Session = Depends(get_db),
    user=Depends(get_current_user)
):
    result = db.query(QuizResult).filter(
        QuizResult.id == result_id,
        QuizResult.user_id == user.id
    ).first()

    if not result:
        raise HTTPException(404, "Quiz result not found")

    return result
