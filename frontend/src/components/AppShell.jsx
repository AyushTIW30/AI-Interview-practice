import { Outlet, Link, useLocation } from "react-router-dom";

export default function AppShell() {
  const location = useLocation();
  const onSetup = location.pathname === "/setup";

  return (
    <div className="min-h-screen">
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <Link to="/" className="text-lg font-semibold tracking-tight">
            AI Interview Simulator
          </Link>
          <nav className="text-sm font-medium">
            <Link
              to="/setup"
              className={`border-b-2 pb-1 ${onSetup ? "border-ink text-ink" : "border-transparent text-muted hover:text-ink"}`}
            >
              Practice
            </Link>
          </nav>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}