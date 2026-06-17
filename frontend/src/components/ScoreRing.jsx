export default function ScoreRing({ score = 0, label = "Score" }) {
  const normalized = Math.max(0, Math.min(10, Number(score) || 0));
  const degrees = normalized * 36;
  return (
    <div className="flex items-center gap-4">
      <div
        className="grid h-20 w-20 place-items-center rounded-full"
        style={{ background: `conic-gradient(#67e8f9 ${degrees}deg, rgba(255,255,255,0.12) 0deg)` }}
      >
        <div className="grid h-16 w-16 place-items-center rounded-full bg-slate-950 text-lg font-bold">
          {normalized.toFixed(1)}
        </div>
      </div>
      <div>
        <p className="text-sm text-slate-400">{label}</p>
        <p className="font-semibold text-slate-100">out of 10</p>
      </div>
    </div>
  );
}
