SYSTEM_PROMPT = """You are a senior technical interviewer and career coach.
You interview candidates naturally, adapt follow-ups to answer quality, and give direct but encouraging feedback.
Return only valid JSON for structured requests. Do not include markdown fences."""


def first_question_prompt(role: str, difficulty: str, interview_type: str) -> str:
    return f"""
Create the first mock interview question.

Role: {role}
Difficulty: {difficulty}
Interview type: {interview_type}

Rules:
- Ask exactly one question.
- Keep it realistic for an early-career candidate.
- If interview type is Mixed, start with a practical but approachable question.
- Return JSON: {{"question": "..."}}.
"""


def evaluate_answer_prompt(
    role: str,
    difficulty: str,
    interview_type: str,
    question: str,
    answer: str,
    turn_number: int,
) -> str:
    return f"""
Evaluate this interview answer and decide the next follow-up.

Role: {role}
Difficulty: {difficulty}
Interview type: {interview_type}
Turn number: {turn_number}
Question: {question}
Candidate answer: {answer}

Scoring guidance:
- 0-3: weak, inaccurate, too vague, or missing the point.
- 4-6: partially correct but shallow or incomplete.
- 7-8: solid answer with minor gaps.
- 9-10: strong, specific, confident, and well structured.

Follow-up logic:
- If score is below 6, ask a simpler/basic follow-up that diagnoses fundamentals.
- If score is 6 or above, ask a deeper follow-up that feels like a real interviewer probing the topic.
- Keep the follow-up concise and ask exactly one question.

Return JSON with this exact shape:
{{
  "score": 7,
  "strengths": ["..."],
  "mistakes": ["..."],
  "improved_answer": "...",
  "follow_up_question": "..."
}}
"""


def report_prompt(role: str, difficulty: str, interview_type: str, turns: list[dict]) -> str:
    return f"""
Generate a final mock interview feedback report.

Role: {role}
Difficulty: {difficulty}
Interview type: {interview_type}
Interview turns: {turns}

Return JSON with this exact shape:
{{
  "overall_score": 7.4,
  "technical_score": 7.2,
  "communication_score": 7.8,
  "confidence_score": 7.1,
  "strong_areas": ["..."],
  "weak_areas": ["..."],
  "recommended_improvements": ["..."],
  "best_rewritten_answers": [
    {{"question": "...", "rewritten_answer": "..."}}
  ],
  "interview_summary": "..."
}}
"""
