import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FileText, Mic, MicOff, SendHorizonal } from "lucide-react";
import FeedbackPanel from "../components/FeedbackPanel";
import LoadingButton from "../components/LoadingButton";
import { submitAnswer } from "../lib/api";
import { loadSession, saveSession } from "../lib/storage";

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

export default function Interview() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [session, setSession] = useState(() => loadSession(id));
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [listening, setListening] = useState(false);

  const recognition = useMemo(() => {
    if (!SpeechRecognition) return null;
    const instance = new SpeechRecognition();
    instance.continuous = false;
    instance.interimResults = false;
    instance.lang = "en-US";
    return instance;
  }, []);

  useEffect(() => {
    if (!session) {
      navigate("/setup");
    }
  }, [navigate, session]);

  useEffect(() => {
    if (!recognition) return;
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setAnswer((current) => `${current} ${transcript}`.trim());
      setListening(false);
    };
    recognition.onerror = () => setListening(false);
    recognition.onend = () => setListening(false);
  }, [recognition]);

  if (!session) return null;

  const latestEvaluation = session.evaluations.at(-1);
  const progress = Math.min(session.evaluations.length + 1, 5);

  function toggleListening() {
    if (!recognition) {
      setError("Speech recognition is not supported in this browser. Text answers still work.");
      return;
    }
    if (listening) {
      recognition.stop();
      setListening(false);
      return;
    }
    setError("");
    setListening(true);
    recognition.start();
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!answer.trim()) return;
    setError("");
    setLoading(true);
    try {
      const evaluation = await submitAnswer({ interview_id: Number(id), answer: answer.trim() });
      const nextSession = {
        ...session,
        currentQuestion: evaluation.follow_up_question,
        evaluations: [...session.evaluations, evaluation],
      };
      saveSession(id, nextSession);
      setSession(nextSession);
      setAnswer("");
      if (evaluation.is_complete) {
        navigate(`/report/${id}`);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
      <section className="glass rounded-xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-cyan-200/80">Live interview</p>
            <h1 className="mt-2 text-2xl font-bold">{session.role}</h1>
          </div>
          <span className="rounded-full bg-white/[0.08] px-3 py-1 text-sm text-slate-300">
            Question {progress} of 5
          </span>
        </div>

        <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-gradient-to-r from-indigo-400 to-cyan-300" style={{ width: `${(progress / 5) * 100}%` }} />
        </div>

        <div className="mt-8 rounded-lg border border-white/10 bg-white/[0.06] p-5">
          <p className="text-sm font-semibold text-cyan-200">Interviewer asks</p>
          <p className="mt-3 text-xl leading-8 text-slate-100">{session.currentQuestion}</p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <textarea
            className="input min-h-44 resize-y"
            value={answer}
            onChange={(event) => setAnswer(event.target.value)}
            placeholder="Type your answer here. Be specific, structured, and practical."
          />
          {error ? <div className="rounded-lg border border-red-300/20 bg-red-400/10 p-3 text-sm text-red-100">{error}</div> : null}
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
            <button type="button" onClick={toggleListening} className="btn-secondary">
              {listening ? <MicOff size={18} /> : <Mic size={18} />}
              {listening ? "Stop voice" : "Voice answer"}
            </button>
            <LoadingButton loading={loading} type="submit" disabled={!answer.trim()}>
              Submit answer <SendHorizonal size={18} />
            </LoadingButton>
          </div>
        </form>

        {session.evaluations.length > 0 ? (
          <Link to={`/report/${id}`} className="btn-secondary mt-5 w-full">
            <FileText size={18} />
            Finish and view report
          </Link>
        ) : null}
      </section>

      <FeedbackPanel evaluation={latestEvaluation} />
    </div>
  );
}
