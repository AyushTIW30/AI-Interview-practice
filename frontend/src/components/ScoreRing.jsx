export default function ScoreRing({ score = 0, label = "Score" }) {
  const normalized = Math.max(0, Math.min(10, Number(score) || 0));
  return (
    <div>
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-1 text-4xl font-semibold tabular-nums">
        {normalized.toFixed(1)}
        <span className="ml-1 text-base font-normal text-muted">/ 10</span>
      </p>
      <div
        className="mt-2 h-1 w-full max-w-[8rem] bg-line"
        role="img"
        aria-label={`${label}: ${normalized.toFixed(1)} out of 10`}
      >
        <div className="h-full bg-ink" style={{ width: `${normalized * 10}%` }} />
      </div>
    </div>
  );
}