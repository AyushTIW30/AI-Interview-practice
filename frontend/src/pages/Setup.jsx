import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, BriefcaseBusiness } from "lucide-react";
import LoadingButton from "../components/LoadingButton";
import { startInterview } from "../lib/api";
import { saveSession } from "../lib/storage";

const roles = ["Python Developer", "Backend Developer", "Data Analyst", "AI Engineer", "Full Stack Developer"];
const difficulties = ["Fresher", "Intern", "Entry Level"];
const types = ["HR", "Technical", "Project-based", "Mixed"];

function OptionGroup({ label, options, value, onChange }) {
  return (
    <div>
      <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">{label}</h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            className={`select-card ${value === option ? "select-card-active" : ""}`}
          >
            <span className="font-semibold text-slate-100">{option}</span>
          </button>
        ))}
      </div>
    </div>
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
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center gap-3">
        <span className="grid h-12 w-12 place-items-center rounded-lg bg-indigo-400/15 text-indigo-200">
          <BriefcaseBusiness />
        </span>
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/80">Interview setup</p>
          <h1 className="text-3xl font-bold">Choose your practice track</h1>
        </div>
      </div>

      <form onSubmit={handleStart} className="glass space-y-9 rounded-xl p-6 sm:p-8">
        <OptionGroup label="Role" options={roles} value={role} onChange={setRole} />
        <OptionGroup label="Difficulty" options={difficulties} value={difficulty} onChange={setDifficulty} />
        <OptionGroup label="Interview type" options={types} value={interviewType} onChange={setInterviewType} />

        {error ? <div className="rounded-lg border border-red-300/20 bg-red-400/10 p-4 text-sm text-red-100">{error}</div> : null}

        <div className="flex justify-end">
          <LoadingButton loading={loading} type="submit">
            Generate first question <ArrowRight size={18} />
          </LoadingButton>
        </div>
      </form>
    </div>
  );
}
