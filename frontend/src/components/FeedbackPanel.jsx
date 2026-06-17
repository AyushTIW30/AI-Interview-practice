import { AlertTriangle, CheckCircle2, Lightbulb } from "lucide-react";
import ScoreRing from "./ScoreRing";

export default function FeedbackPanel({ evaluation }) {
  if (!evaluation) {
    return (
      <section className="glass rounded-xl p-6">
        <p className="text-sm uppercase tracking-[0.28em] text-cyan-200/80">Feedback</p>
        <h2 className="mt-2 text-2xl font-semibold">Answer feedback will appear here.</h2>
        <p className="mt-3 text-slate-400">Submit your response and the interviewer will score it, identify gaps, and ask the next follow-up.</p>
      </section>
    );
  }

  return (
    <section className="glass rounded-xl p-6">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-cyan-200/80">Latest Feedback</p>
          <h2 className="mt-2 text-2xl font-semibold">Turn {evaluation.turn_number} evaluation</h2>
        </div>
        <ScoreRing score={evaluation.score} />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="rounded-lg border border-emerald-300/15 bg-emerald-300/8 p-4">
          <div className="flex items-center gap-2 text-emerald-200">
            <CheckCircle2 size={18} />
            <h3 className="font-semibold">Strengths</h3>
          </div>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            {evaluation.strengths.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
        <div className="rounded-lg border border-amber-300/15 bg-amber-300/8 p-4">
          <div className="flex items-center gap-2 text-amber-200">
            <AlertTriangle size={18} />
            <h3 className="font-semibold">Mistakes</h3>
          </div>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            {evaluation.mistakes.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </div>

      <div className="mt-4 rounded-lg border border-cyan-300/15 bg-cyan-300/8 p-4">
        <div className="flex items-center gap-2 text-cyan-200">
          <Lightbulb size={18} />
          <h3 className="font-semibold">Improved answer</h3>
        </div>
        <p className="mt-3 text-sm leading-6 text-slate-300">{evaluation.improved_answer}</p>
      </div>
    </section>
  );
}
