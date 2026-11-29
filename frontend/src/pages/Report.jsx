import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { RefreshCcw } from "lucide-react";
import ScoreRing from "../components/ScoreRing";
import { getReport } from "../lib/api";

function ListBlock({ title, items }) {
  return (
    <div className="border-t border-line pt-4">
      <h3 className="font-semibold">{title}</h3>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6">
        {(items || []).map((item) => <li key={item}>{item}</li>)}
      </ul>
    </div>
  );
}

export default function Report() {
  const { id } = useParams();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [attempt, setAttempt] = useState(0);

  function retry() {
    setError("");
    setLoading(true);
    setAttempt((n) => n + 1);
  }

  useEffect(() => {
    let active = true;
    getReport(id)
      .then((data) => {
        if (active) setReport(data.report);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id, attempt]);

  function downloadReport() {
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `interview-report-${id}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-24 text-center">
        <RefreshCcw className="mx-auto animate-spin text-muted" size={30} />
        <h1 className="mt-5 text-2xl font-bold">Writing your report</h1>
        <p className="mt-3 text-muted">This takes a few seconds. We are going through your scores and answers.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16">
        <h1 className="text-2xl font-bold">Report unavailable</h1>
        <p className="mt-3 text-muted">{error}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" onClick={retry} className="btn-primary">Retry</button>
          <Link to="/setup" className="btn-secondary">Start a new interview</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <h1 className="text-3xl font-bold tracking-tight">Your interview report</h1>
        <div className="flex gap-3">
          <Link to="/setup" className="btn-secondary">New practice</Link>
          <button onClick={downloadReport} className="btn-primary">Download report</button>
        </div>
      </div>

      <section className="mt-8 grid grid-cols-2 gap-6 border-y border-line py-6 md:grid-cols-4">
        <ScoreRing score={report.overall_score} label="Overall" />
        <ScoreRing score={report.technical_score} label="Technical" />
        <ScoreRing score={report.communication_score} label="Communication" />
        <ScoreRing score={report.confidence_score} label="Confidence" />
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold">Summary</h2>
        <p className="mt-3 max-w-3xl font-serif text-lg leading-8">{report.interview_summary}</p>
      </section>

      <section className="mt-10 grid gap-8 lg:grid-cols-3">
        <ListBlock title="Strong areas" items={report.strong_areas} />
        <ListBlock title="Weak areas" items={report.weak_areas} />
        <ListBlock title="Recommended improvements" items={report.recommended_improvements} />
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold">Stronger versions of your answers</h2>
        <div className="mt-4">
          {(report.best_rewritten_answers || []).map((item, index) => (
            <article key={`${item.question}-${index}`} className="border-t border-line py-6">
              <p className="font-serif text-xl leading-snug">{item.question}</p>
              <p className="mt-4 max-w-3xl bg-mark px-4 py-3 text-sm leading-6">{item.rewritten_answer}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}