# AI Interview Simulator

AI Interview Simulator is a deployable mock interview platform for early-career candidates. Users choose a role, difficulty, and interview type, then practice with an AI interviewer that asks adaptive questions, scores each answer, and produces a final feedback report.

## Features

- Role tracks: Python Developer, Backend Developer, Data Analyst, AI Engineer, Full Stack Developer
- Difficulty tracks: Fresher, Intern, Entry Level
- Interview types: HR, Technical, Project-based, Mixed
- Text answers plus optional browser Speech Recognition voice input
- Adaptive follow-up questions based on answer strength
- Per-answer evaluation with score, strengths, mistakes, improved answer, and follow-up
- Final report with overall, technical, communication, and confidence scores
- LiteLLM service layer with Groq as the default provider
- SQLite MVP database with PostgreSQL-ready `DATABASE_URL`
- Vercel-ready frontend and Render/Railway-ready backend

## Tech Stack

- Frontend: React, Vite, Tailwind CSS, Lucide icons
- Backend: FastAPI, SQLAlchemy, Pydantic
- LLM layer: LiteLLM
- Default provider: Groq
- Other supported providers: OpenRouter, Hugging Face, OpenAI-compatible APIs
- Database: SQLite locally, PostgreSQL-ready for production

## Project Structure

```text
ai-interview-simulator/
  backend/
    main.py
    database.py
    prompts.py
    models/
    routes/
    services/
    requirements.txt
    .env.example
    render.yaml
  frontend/
    src/
    package.json
    tailwind.config.js
    vercel.json
    .env.example
```

## Backend Setup

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
```

Edit `backend/.env`:

```env
GROQ_API_KEY=your_groq_key
OPENROUTER_API_KEY=
HUGGINGFACE_API_KEY=
OPENAI_API_KEY=
LITELLM_MODEL=groq/llama-3.1-8b-instant
DATABASE_URL=sqlite:///./interviews.db
FRONTEND_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
```

Run the API:

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Health check:

```bash
GET http://localhost:8000/api/health
```

## Frontend Setup

```bash
cd frontend
npm install
copy .env.example .env
```

Edit `frontend/.env` if your backend is not on `http://localhost:8000`:

```env
VITE_API_BASE_URL=http://localhost:8000
```

Run the web app:

```bash
npm run dev
```

Open `http://localhost:5173`.

## API Endpoints

- `GET /api/health`
- `POST /api/interview/start`
- `POST /api/interview/answer`
- `GET /api/interview/report/{interview_id}`

Example start payload:

```json
{
  "role": "Backend Developer",
  "difficulty": "Entry Level",
  "interview_type": "Mixed"
}
```

Example answer payload:

```json
{
  "interview_id": 1,
  "answer": "I would validate the request body, return clear 4xx errors, and log unexpected exceptions."
}
```

## Model Switching

All model/provider switching happens through environment variables. No application code needs to change.

Groq default:

```env
LITELLM_MODEL=groq/llama-3.1-8b-instant
GROQ_API_KEY=your_key
```

OpenRouter example:

```env
LITELLM_MODEL=openrouter/meta-llama/llama-3.1-8b-instruct
OPENROUTER_API_KEY=your_key
```

OpenAI-compatible example:

```env
LITELLM_MODEL=gpt-4o-mini
OPENAI_API_KEY=your_key
```

## Deploy Backend

### Render

1. Push this project to GitHub.
2. Create a new Render Web Service.
3. Set root directory to `ai-interview-simulator/backend` if deploying from a larger repository.
4. Build command: `pip install -r requirements.txt`
5. Start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
6. Add environment variables from `backend/.env.example`.
7. Set `FRONTEND_ORIGINS` to your Vercel URL.

For production persistence, use Render PostgreSQL and set:

```env
DATABASE_URL=postgresql://USER:PASSWORD@HOST:PORT/DB_NAME
```

### Railway

1. Create a Railway project from GitHub.
2. Set service root to `backend`.
3. Add the same environment variables.
4. Use the start command:

```bash
uvicorn main:app --host 0.0.0.0 --port $PORT
```

## Deploy Frontend

### Vercel

1. Import the repository in Vercel.
2. Set root directory to `ai-interview-simulator/frontend` if deploying from a larger repository.
3. Framework preset: Vite.
4. Build command: `npm run build`
5. Output directory: `dist`
6. Add:

```env
VITE_API_BASE_URL=https://your-backend-url.onrender.com
```

After deployment, update backend `FRONTEND_ORIGINS` with the Vercel domain.

## Notes

- API keys are never hardcoded. Use `.env` locally and host environment variables in production.
- Browser voice input depends on Speech Recognition support. Chrome-based browsers generally work best.
- SQLite is convenient for MVPs. Use PostgreSQL in production when you need durable hosted storage.
