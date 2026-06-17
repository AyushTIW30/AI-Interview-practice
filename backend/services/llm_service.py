import json
import os
from typing import Any

from dotenv import load_dotenv
from litellm import completion

from prompts import SYSTEM_PROMPT

load_dotenv()


class LLMService:
    def __init__(self) -> None:
        self.model = os.getenv("LITELLM_MODEL", "groq/llama-3.1-8b-instant")

    def _extract_json(self, content: str) -> dict[str, Any]:
        cleaned = content.strip()
        if cleaned.startswith("```"):
            cleaned = cleaned.strip("`")
            cleaned = cleaned.replace("json", "", 1).strip()
        try:
            return json.loads(cleaned)
        except json.JSONDecodeError:
            start = cleaned.find("{")
            end = cleaned.rfind("}") + 1
            if start >= 0 and end > start:
                return json.loads(cleaned[start:end])
            raise ValueError("The model returned an invalid JSON response.")

    async def generate_json(self, prompt: str) -> dict[str, Any]:
        try:
            response = completion(
                model=self.model,
                messages=[
                    {"role": "system", "content": SYSTEM_PROMPT},
                    {"role": "user", "content": prompt},
                ],
                temperature=0.35,
                response_format={"type": "json_object"},
            )
            content = response["choices"][0]["message"]["content"]
            return self._extract_json(content)
        except Exception as exc:
            raise RuntimeError(f"LLM request failed: {exc}") from exc
