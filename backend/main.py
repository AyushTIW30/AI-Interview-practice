import os

from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import Base, engine
from routes.health import router as health_router
from routes.interview import router as interview_router

load_dotenv()

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AI Interview Simulator API",
    version="1.0.0",
    description="Mock interview API powered by FastAPI, LiteLLM, and Groq.",
)

origins = [
    origin.strip()
    for origin in os.getenv("FRONTEND_ORIGINS", "http://localhost:5173").split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health_router)
app.include_router(interview_router)
