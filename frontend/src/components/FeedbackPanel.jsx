import ScoreRing from "./ScoreRing";

export default function FeedbackPanel({ evaluation }) {
  if (!evaluation) {
    return (
      <section>
        <h2 className="text-xl font-semibold">Feedback appears here</h2>
        <p className="mt-3 max-w-md leading-7 text-muted">
          After you submit an answer, you will see a score, what worked, what to fix, and a stronger version of your answer.
        </p>
      </section>
    );
  }

  return (
    <section aria-live="polite">
      <p className="text-sm text-muted">Feedback on answer {evaluation.turn_number}</p>
      <div className="mt-3">
        <ScoreRing score={evaluation.score} />
      </div>

      <div className="mt-8">
        <h3 className="font-semibold">What worked</h3>
        <ul className="mt-2 space-y-2 border-l-2 border-emerald-600 pl-4 text-sm leading-6">
          {evaluation.strengths.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>

      <div className="mt-6">
        <h3 className="font-semibold">What to fix</h3>
        <ul className="mt-2 space-y-2 border-l-2 border-amber-600 pl-4 text-sm leading-6">
          {evaluation.mistakes.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>

      <div className="mt-6">
        <h3 className="font-semibold">Stronger answer</h3>
        <p className="mt-2 bg-mark px-4 py-3 text-sm leading-6">{evaluation.improved_answer}</p>
      </div>
    </section>
  );
}