import { Outlet, Link, useLocation } from "react-router-dom";
import { BrainCircuit, Github } from "lucide-react";

export default function AppShell() {
  const location = useLocation();

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/60 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-cyan-300/15 text-cyan-200">
              <BrainCircuit size={22} />
            </span>
            <span className="font-semibold tracking-wide">AI Interview Simulator</span>
          </Link>
          <nav className="flex items-center gap-2 text-sm text-slate-300">
            <Link className={`rounded-lg px-3 py-2 ${location.pathname === "/setup" ? "bg-white/10 text-white" : ""}`} to="/setup">
              Practice
            </Link>
            <a className="rounded-lg p-2 hover:bg-white/10" href="https://github.com" aria-label="GitHub">
              <Github size={18} />
            </a>
          </nav>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
