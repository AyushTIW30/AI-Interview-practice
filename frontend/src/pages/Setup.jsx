import { useState } from "react";
import { useNavigate } from "react-router-dom";
import LoadingButton from "../components/LoadingButton";
import { startInterview } from "../lib/api";
import { saveSession } from "../lib/storage";

const roles = ["Python Developer", "Backend Developer", "Data Analyst", "AI Engineer", "Full Stack Developer"];
const difficulties = ["Fresher", "Intern", "Entry Level"];
const types = ["HR", "Technical", "Project-based", "Mixed"];

function OptionGroup({ label, options, value, onChange }) {
  return (
    <fieldset>
      <legend className="font-semibold">{label}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={value === option}
            onClick={() => onChange(option)}
            className={`chip ${value === option ? "chip-active" : ""}`}
          >
            {option}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export default function Setup() {
  const navigate = useNavigate();
  const [role, setRole] = useState(roles[0]);
  const [difficulty, setDifficulty] = useState(difficulties[0]);
  const [interviewType, setInterviewType] = useState(types[3]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleStart(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await startInterview({ role, difficulty, interview_type: interviewType });
      saveSession(data.interview_id, {
        ...data,
        currentQuestion: data.question,
        evaluations: [],
      });
      navigate(`/interview/${data.interview_id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-3xl font-bold tracking-tight">Set up your interview</h1>
      <p className="mt-3 text-muted">Choose what you want to practice. You will get five questions.</p>

      <form onSubmit={handleStart} className="mt-10 space-y-8">
        <OptionGroup label="Role" options={roles} value={role} onChange={setRole} />
        <OptionGroup label="Experience level" options={difficulties} value={difficulty} onChange={setDifficulty} />
        <OptionGroup label="Interview type" options={types} value={interviewType} onChange={setInterviewType} />

        {error ? (
          <div className="notice-error flex flex-wrap items-center justify-between gap-3" role="alert">
            <span>{error}</span>
            <button type="button" onClick={handleStart} disabled={loading} className="btn-secondary !px-4 !py-2">
              Retry
            </button>
          </div>
        ) : null}

        <LoadingButton loading={loading} type="submit">
          Start interview
        </LoadingButton>
      </form>
    </div>
  );
}