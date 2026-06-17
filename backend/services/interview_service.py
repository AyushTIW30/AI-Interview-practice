from sqlalchemy.orm import Session

from models.interview import Interview, InterviewTurn
from prompts import evaluate_answer_prompt, first_question_prompt, report_prompt
from services.llm_service import LLMService

MAX_TURNS = 5


class InterviewService:
    def __init__(self, llm_service: LLMService | None = None) -> None:
        self.llm = llm_service or LLMService()

    async def start_interview(self, db: Session, role: str, difficulty: str, interview_type: str) -> Interview:
        payload = await self.llm.generate_json(first_question_prompt(role, difficulty, interview_type))
        question = payload.get("question")
        if not question:
            raise ValueError("The model did not return a first question.")

        interview = Interview(
            role=role,
            difficulty=difficulty,
            interview_type=interview_type,
            current_question=question,
        )
        db.add(interview)
        db.commit()
        db.refresh(interview)
        return interview

    async def answer_question(self, db: Session, interview_id: int, answer: str) -> tuple[Interview, InterviewTurn, bool]:
        interview = db.get(Interview, interview_id)
        if not interview:
            raise LookupError("Interview not found.")
        if interview.status == "completed":
            raise ValueError("This interview is already completed.")

        turn_number = len(interview.turns) + 1
        question = interview.current_question
        payload = await self.llm.generate_json(
            evaluate_answer_prompt(
                interview.role,
                interview.difficulty,
                interview.interview_type,
                question,
                answer,
                turn_number,
            )
        )

        score = float(payload.get("score", 0))
        follow_up = payload.get("follow_up_question") or "Can you explain that with a practical example?"
        turn = InterviewTurn(
            interview_id=interview.id,
            turn_number=turn_number,
            question=question,
            answer=answer,
            score=max(0, min(10, score)),
            strengths=payload.get("strengths") or [],
            mistakes=payload.get("mistakes") or [],
            improved_answer=payload.get("improved_answer") or "",
            follow_up_question=follow_up,
        )
        db.add(turn)

        is_complete = turn_number >= MAX_TURNS
        if is_complete:
            interview.status = "completed"
        else:
            interview.current_question = follow_up

        db.commit()
        db.refresh(interview)
        db.refresh(turn)
        return interview, turn, is_complete

    async def get_or_create_report(self, db: Session, interview_id: int) -> dict:
        interview = db.get(Interview, interview_id)
        if not interview:
            raise LookupError("Interview not found.")

        if interview.final_report:
            return interview.final_report

        turns = [
            {
                "question": turn.question,
                "answer": turn.answer,
                "score": turn.score,
                "strengths": turn.strengths,
                "mistakes": turn.mistakes,
                "improved_answer": turn.improved_answer,
            }
            for turn in interview.turns
        ]
        if not turns:
            raise ValueError("Cannot generate a report before answers are submitted.")

        payload = await self.llm.generate_json(
            report_prompt(interview.role, interview.difficulty, interview.interview_type, turns)
        )

        interview.final_report = payload
        interview.overall_score = float(payload.get("overall_score", 0))
        interview.status = "completed"
        db.commit()
        db.refresh(interview)
        return payload
