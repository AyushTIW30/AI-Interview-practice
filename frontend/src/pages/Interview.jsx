import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Mic, MicOff } from "lucide-react";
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
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:gap-0">
      <section className="lg:pr-10">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="text-lg font-semibold">{session.role}</h1>
          <p className="text-sm text-muted">Question {progress} of 5</p>
        </div>

        <div className="mt-3 flex gap-1.5" aria-hidden="true">
          {[1, 2, 3, 4, 5].map((n) => (
            <span key={n} className={`h-1.5 flex-1 rounded-full ${n <= progress ? "bg-ink" : "bg-line"}`} />
          ))}
        </div>

        <p className="mt-8 font-serif text-2xl leading-snug sm:text-3xl">{session.currentQuestion}</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div>
            <label htmlFor="answer" className="font-semibold">Your answer</label>
            <textarea
              id="answer"
              className="input mt-2 min-h-44 resize-y"
              value={answer}
              onChange={(event) => setAnswer(event.target.value)}
              placeholder="Write your answer the way you would say it in the interview."
            />
          </div>
          {error ? (
            <div className="notice-error flex flex-wrap items-center justify-between gap-3" role="alert">
              <span>{error}</span>
              <button type="button" onClick={handleSubmit} disabled={loading} className="btn-secondary !px-4 !py-2">
                Retry
              </button>
            </div>
          ) : null}
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
            <button type="button" onClick={toggleListening} className="btn-secondary">
              {listening ? <MicOff size={18} /> : <Mic size={18} />}
              {listening ? "Stop voice" : "Voice answer"}
            </button>
            <LoadingButton loading={loading} type="submit" disabled={!answer.trim()}>
              Submit answer
            </LoadingButton>
          </div>
        </form>

        {session.evaluations.length > 0 ? (
          <Link to={`/report/${id}`} className="mt-6 inline-block text-sm font-medium text-accent underline underline-offset-4">
            Finish and view report
          </Link>
        ) : null}
      </section>

      <div className="border-t border-line pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
        <FeedbackPanel evaluation={latestEvaluation} />
      </div>
    </div>
  );
}