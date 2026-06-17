import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Download, RefreshCcw } from "lucide-react";
import ScoreRing from "../components/ScoreRing";
import { getReport } from "../lib/api";

function ListBlock({ title, items }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.06] p-5">
      <h3 className="font-semibold text-slate-100">{title}</h3>
      <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-300">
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
  }, [id]);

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
        <RefreshCcw className="mx-auto animate-spin text-cyan-200" size={34} />
        <h1 className="mt-5 text-3xl font-bold">Generating your final report</h1>
        <p className="mt-3 text-slate-400">The AI coach is summarizing scores, gaps, and better answers.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <div className="glass rounded-xl p-6">
          <h1 className="text-2xl font-bold">Report unavailable</h1>
          <p className="mt-3 text-slate-300">{error}</p>
          <Link to="/setup" className="btn-primary mt-6">Start a new interview</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-cyan-200/80">Final feedback report</p>
          <h1 className="mt-2 text-4xl font-bold">Interview performance summary</h1>
        </div>
        <div className="flex gap-3">
          <Link to="/setup" className="btn-secondary"><ArrowLeft size={18} /> New practice</Link>
          <button onClick={downloadReport} className="btn-primary"><Download size={18} /> Export JSON</button>
        </div>
      </div>

      <section className="glass rounded-xl p-6">
        <div className="grid gap-5 md:grid-cols-4">
          <ScoreRing score={report.overall_score} label="Overall" />
          <ScoreRing score={report.technical_score} label="Technical" />
          <ScoreRing score={report.communication_score} label="Communication" />
          <ScoreRing score={report.confidence_score} label="Confidence" />
        </div>
        <div className="mt-8 rounded-lg border border-cyan-300/15 bg-cyan-300/8 p-5">
          <h2 className="text-xl font-semibold">Interview summary</h2>
          <p className="mt-3 leading-7 text-slate-300">{report.interview_summary}</p>
        </div>
      </section>

      <section className="mt-6 grid gap-5 lg:grid-cols-3">
        <ListBlock title="Strong areas" items={report.strong_areas} />
        <ListBlock title="Weak areas" items={report.weak_areas} />
        <ListBlock title="Recommended improvements" items={report.recommended_improvements} />
      </section>

      <section className="mt-6 glass rounded-xl p-6">
        <h2 className="text-2xl font-semibold">Best rewritten answers</h2>
        <div className="mt-5 space-y-4">
          {(report.best_rewritten_answers || []).map((item, index) => (
            <article key={`${item.question}-${index}`} className="rounded-lg border border-white/10 bg-slate-950/50 p-5">
              <p className="text-sm font-semibold text-cyan-200">Question</p>
              <p className="mt-2 text-slate-200">{item.question}</p>
              <p className="mt-4 text-sm font-semibold text-indigo-200">Rewritten answer</p>
              <p className="mt-2 leading-7 text-slate-300">{item.rewritten_answer}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
