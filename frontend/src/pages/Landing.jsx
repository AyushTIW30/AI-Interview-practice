import { Link } from "react-router-dom";
import { ArrowRight, BarChart3, Mic, Sparkles } from "lucide-react";

const features = [
  { icon: Sparkles, title: "Adaptive AI interviewer", text: "Role-based questions and natural follow-ups based on answer quality." },
  { icon: BarChart3, title: "Scored feedback", text: "Every answer gets a score, strengths, mistakes, and a rewritten version." },
  { icon: Mic, title: "Text or voice", text: "Practice by typing or dictating answers with browser speech recognition." },
];

export default function Landing() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <section className="grid min-h-[calc(100vh-11rem)] items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-200/80">Mock interviews, sharper answers</p>
          <h1 className="mt-5 max-w-4xl text-5xl font-bold leading-tight sm:text-6xl lg:text-7xl">
            AI Interview Simulator
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Practice fresher, intern, and entry-level interviews with a realistic AI interviewer that evaluates your answers and turns the session into a recruiter-ready improvement report.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/setup" className="btn-primary">
              Start practice <ArrowRight size={18} />
            </Link>
            <a href="#features" className="btn-secondary">Explore features</a>
          </div>
        </div>

        <div className="glass relative rounded-xl p-6">
          <div className="absolute -right-2 -top-2 h-28 w-28 rounded-full bg-cyan-300/20 blur-3xl" />
          <div className="rounded-lg border border-white/10 bg-slate-950/70 p-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-sm text-slate-400">Live session</p>
                <h2 className="text-xl font-semibold">Backend Developer</h2>
              </div>
              <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-sm text-emerald-200">Active</span>
            </div>
            <div className="mt-5 space-y-4">
              <div className="rounded-lg bg-white/[0.06] p-4">
                <p className="text-sm text-cyan-200">Interviewer</p>
                <p className="mt-2 text-slate-200">How would you design an API endpoint that handles validation and errors cleanly?</p>
              </div>
              <div className="rounded-lg bg-indigo-400/10 p-4">
                <p className="text-sm text-indigo-200">Feedback preview</p>
                <div className="mt-3 grid grid-cols-3 gap-3">
                  {["Technical", "Communication", "Confidence"].map((item, index) => (
                    <div key={item} className="rounded-lg bg-slate-950/70 p-3">
                      <p className="text-xs text-slate-400">{item}</p>
                      <p className="mt-1 text-2xl font-bold">{[8.2, 7.6, 7.9][index]}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="grid gap-4 py-12 md:grid-cols-3">
        {features.map(({ icon: Icon, title, text }) => (
          <article className="glass rounded-xl p-6" key={title}>
            <div className="grid h-11 w-11 place-items-center rounded-lg bg-cyan-300/12 text-cyan-200">
              <Icon size={21} />
            </div>
            <h3 className="mt-5 text-xl font-semibold">{title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-400">{text}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
