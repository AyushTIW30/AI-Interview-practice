from typing import Literal

from pydantic import BaseModel, Field

Role = Literal["Python Developer", "Backend Developer", "Data Analyst", "AI Engineer", "Full Stack Developer"]
Difficulty = Literal["Fresher", "Intern", "Entry Level"]
InterviewType = Literal["HR", "Technical", "Project-based", "Mixed"]


class StartInterviewRequest(BaseModel):
    role: Role
    difficulty: Difficulty
    interview_type: InterviewType


class StartInterviewResponse(BaseModel):
    interview_id: int
    question: str
    role: str
    difficulty: str
    interview_type: str


class AnswerRequest(BaseModel):
    interview_id: int
    answer: str = Field(min_length=1)


class EvaluationResponse(BaseModel):
    interview_id: int
    question: str
    answer: str
    score: float
    strengths: list[str]
    mistakes: list[str]
    improved_answer: str
    follow_up_question: str
    turn_number: int
    is_complete: bool


class ReportResponse(BaseModel):
    interview_id: int
    status: str
    report: dict
