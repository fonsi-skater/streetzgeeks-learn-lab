import Link from "next/link";
import { courses, disciplines } from "@/lib/curriculum";

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      {/* Hero */}
      <section className="mb-14 text-center">
        <h1 className="text-4xl font-black tracking-tight sm:text-5xl">
          Learn tech the <span className="text-indigo-600">street</span> way.
          <br />
          Structured like <span className="text-emerald-600">university</span>.
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
          We curate the best free learning resources on the planet into
          university-standard paths — from your very first line of code to
          job-market-ready skills.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            href="/cs-fundamentals"
            className="rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"
          >
            Start learning free →
          </Link>
        </div>
      </section>

      {/* Disciplines */}
      <h2 className="mb-6 text-2xl font-bold">Disciplines</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {disciplines.map((d) => {
          const live = d.status === "live";
          const inner = (
            <>
              <div className="text-3xl">{d.icon}</div>
              <h3 className="mt-2 font-bold">{d.name}</h3>
              <p className="mt-1 text-sm text-slate-500">{d.blurb}</p>
              {!live && (
                <span className="mt-3 inline-block rounded-full bg-slate-200 px-2 py-0.5 text-xs font-semibold text-slate-500">
                  Coming soon
                </span>
              )}
            </>
          );
          return live ? (
            <Link
              key={d.slug}
              href="/cs-fundamentals"
              className="rounded-xl border border-indigo-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-400 hover:shadow-md"
            >
              {inner}
            </Link>
          ) : (
            <div
              key={d.slug}
              aria-disabled
              className="cursor-not-allowed rounded-xl border border-dashed border-slate-200 bg-slate-100 p-5 opacity-60"
            >
              {inner}
            </div>
          );
        })}
      </div>

      {/* How it works */}
      <h2 className="mb-6 mt-16 text-2xl font-bold">How every unit works</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["📚", "Curated resources", "Links to the best free books, lectures & docs — never copied."],
          ["💡", "Our explainer", "A plain-language deep dive that glues the concepts together."],
          ["🛠️", "Hands-on practice", "Exercises you actually do, runnable in free browser tools."],
          ["💼", "Job-market callout", "How this concept shows up in real work and interviews."],
        ].map(([icon, title, desc]) => (
          <div key={title} className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="text-2xl">{icon}</div>
            <h3 className="mt-2 font-semibold">{title}</h3>
            <p className="mt-1 text-sm text-slate-500">{desc}</p>
          </div>
        ))}
      </div>

      <p className="mt-10 text-center text-sm text-slate-400">
        Currently seeded: {courses[0].title} ({courses[0].modules.length}{" "}
        modules). More tracks landing soon.
      </p>
    </div>
  );
}
