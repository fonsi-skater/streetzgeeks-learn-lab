import Image from "next/image";
import Link from "next/link";
import { courses, disciplines } from "@/lib/curriculum";

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      {/* Hero */}
      <section className="mb-14 text-center">
        <Image
          src="/logo.jpg"
          alt="Streetzgeeks Learn Lab logo"
          width={140}
          height={140}
          className="mx-auto mb-6 rounded-2xl shadow-sm"
          priority
        />
        <h1 className="text-4xl font-black tracking-tight sm:text-5xl">
          Learn tech the <span className="text-primary-600">street</span> way.
          <br />
          Structured like <span className="text-calm-green">university</span>.
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-navy-700">
          We curate the best free learning resources on the planet into
          university-standard paths — from your very first line of code to
          job-market-ready skills.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            href="/courses"
            className="rounded-lg bg-primary-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-primary-700"
          >
            Start learning free →
          </Link>
        </div>
      </section>

      {/* Disciplines */}
      <h2 className="mb-6 text-2xl font-bold text-navy-900">Disciplines</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {disciplines.map((d) => {
          const live = d.status === "live";
          const inner = (
            <>
              <div className="text-3xl">{d.icon}</div>
              <h3 className="mt-2 font-bold text-navy-900">{d.name}</h3>
              <p className="mt-1 text-sm text-navy-700">{d.blurb}</p>
              {!live && (
                <span className="mt-3 inline-block rounded-full border border-calm-sandline bg-calm-sandbg px-2 py-0.5 text-xs font-semibold text-calm-sand">
                  Coming soon
                </span>
              )}
            </>
          );
          return live ? (
            <Link
              key={d.slug}
              href={`/courses/${d.slug}`}
              className="rounded-xl border border-primary-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-primary-300 hover:shadow-md"
            >
              {inner}
            </Link>
          ) : (
            <div
              key={d.slug}
              aria-disabled
              className="cursor-not-allowed rounded-xl border border-dashed border-primary-100 bg-mist p-5 opacity-60"
            >
              {inner}
            </div>
          );
        })}
      </div>

      {/* How it works */}
      <h2 className="mb-6 mt-16 text-2xl font-bold text-navy-900">How every unit works</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["📚", "Curated resources", "Links to the best free books, lectures & docs — never copied."],
          ["💡", "Our explainer", "A plain-language deep dive that glues the concepts together."],
          ["🛠️", "Hands-on practice", "Exercises you actually do, runnable in free browser tools."],
          ["💼", "Job-market callout", "How this concept shows up in real work and interviews."],
        ].map(([icon, title, desc]) => (
          <div key={title} className="rounded-xl border border-primary-100 bg-white p-5">
            <div className="text-2xl">{icon}</div>
            <h3 className="mt-2 font-semibold text-navy-900">{title}</h3>
            <p className="mt-1 text-sm text-navy-700">{desc}</p>
          </div>
        ))}
      </div>

      <p className="mt-10 text-center text-sm text-navy-700/60">
        Currently seeded:{" "}
        {courses.map((c) => `${c.title} (${c.modules.length} modules)`).join(" · ")}.
        More tracks landing soon.
      </p>
    </div>
  );
}
