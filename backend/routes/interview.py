import logging

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from database import get_db
from models.interview import Interview
from models.schemas import AnswerRequest, EvaluationResponse, ReportResponse, StartInterviewRequest, StartInterviewResponse
from services.interview_service import InterviewService

logger = logging.getLogger(__name__)
RETRY_MESSAGE = "The AI is busy right now. Please retry."

router = APIRouter(prefix="/api/interview", tags=["interview"])
service = InterviewService()


@router.post("/start", response_model=StartInterviewResponse)
async def start_interview(payload: StartInterviewRequest, db: Session = Depends(get_db)):
    try:
        interview = await service.start_interview(db, payload.role, payload.difficulty, payload.interview_type)
        return StartInterviewResponse(
            interview_id=interview.id,
            question=interview.current_question,
            role=interview.role,
            difficulty=interview.difficulty,
            interview_type=interview.interview_type,
        )
    except Exception as exc:
        logger.exception("LLM request failed")
        raise HTTPException(status_code=status.HTTP_502_BAD_GATEWAY, detail=RETRY_MESSAGE) from exc


@router.post("/answer", response_model=EvaluationResponse)
async def answer_question(payload: AnswerRequest, db: Session = Depends(get_db)):
    try:
        interview, turn, is_complete = await service.answer_question(db, payload.interview_id, payload.answer)
        return EvaluationResponse(
            interview_id=interview.id,
            question=turn.question,
            answer=turn.answer,
            score=turn.score,
            strengths=turn.strengths,
            mistakes=turn.mistakes,
            improved_answer=turn.improved_answer,
            follow_up_question=turn.follow_up_question,
            turn_number=turn.turn_number,
            is_complete=is_complete,
        )
    except LookupError as exc:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=str(exc)) from exc
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(exc)) from exc
    except Exception as exc:
        logger.exception("LLM request failed")
        raise HTTPException(status_code=status.HTTP_502_BAD_GATEWAY, detail=RETRY_MESSAGE) from exc


@router.get("/report/{interview_id}", response_model=ReportResponse)
async def get_report(interview_id: int, db: Session = Depends(get_db)):
    interview = db.get(Interview, interview_id)
    if not interview:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Interview not found.")

    try:
        report = await service.get_or_create_report(db, interview_id)
        return ReportResponse(interview_id=interview_id, status="completed", report=report)
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(exc)) from exc
    except Exception as exc:
        logger.exception("LLM request failed")
        raise HTTPException(status_code=status.HTTP_502_BAD_GATEWAY, detail=RETRY_MESSAGE) from exc