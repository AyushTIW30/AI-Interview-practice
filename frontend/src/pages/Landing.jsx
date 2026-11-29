import { Link } from "react-router-dom";

const points = [
  { title: "Questions for your role", text: "Pick Python, backend, data, AI or full stack. Questions match the role and your level." },
  { title: "A score on every answer", text: "See what worked, what to fix, and a stronger version of your own answer." },
  { title: "Type or speak", text: "Write your answers, or dictate them if your browser supports speech recognition." },
];

export default function Landing() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <section className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h1 className="max-w-xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Practice the interview before the real one.
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-8 text-muted">
            Answer five questions from an AI interviewer. After each answer you get a score, the mistakes to fix, and a better version to learn from.
          </p>
          <Link to="/setup" className="btn-primary mt-8">
            Start practice
          </Link>
        </div>

        <figure className="rounded-md border border-line bg-white p-6 sm:p-8">
          <p className="text-sm text-muted">Question 2 of 5, Backend Developer</p>
          <p className="mt-3 font-serif text-2xl leading-snug">
            How would you design an API endpoint that handles validation and errors cleanly?
          </p>
          <div className="mt-6 border-t border-line pt-5">
            <p className="text-sm text-muted">Sample feedback</p>
            <p className="mt-1 text-4xl font-semibold tabular-nums">
              7.5<span className="ml-1 text-base font-normal text-muted">/ 10</span>
            </p>
            <p className="mt-3 text-sm leading-6">
              <span className="font-semibold">Worked:</span> You validated the input before touching the database.
            </p>
            <p className="mt-1 text-sm leading-6">
              <span className="font-semibold">Fix:</span> You did not name the status codes you would return.
            </p>
            <p className="mt-4 bg-mark px-3 py-2 text-sm leading-6">
              Return 422 with field-level errors for bad input, and 500 only for unexpected failures.
            </p>
          </div>
        </figure>
      </section>

      <section className="mt-16 grid gap-8 border-t border-line pt-10 md:grid-cols-3">
        {points.map(({ title, text }) => (
          <div key={title}>
            <h2 className="font-semibold">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
          </div>
        ))}
      </section>
    </div>
  );
}