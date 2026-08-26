import Link from "next/link";
import { getCourse } from "@/lib/curriculum";

export const metadata = { title: "Computer Science Fundamentals" };

const levelStyles: Record<string, string> = {
  Beginner: "bg-emerald-100 text-emerald-700",
  Intermediate: "bg-amber-100 text-amber-700",
  Advanced: "bg-rose-100 text-rose-700",
};

export default function TrackPage() {
  const course = getCourse("cs-fundamentals");
  if (!course) return null;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">
        {course.discipline}
      </p>
      <h1 className="mt-1 text-3xl font-black sm:text-4xl">{course.title}</h1>
      <p className="mt-2 text-lg text-slate-600">{course.description}</p>

      <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-sm">
        <span className="font-semibold">Maps to university standards: </span>
        {course.standards.join(" · ")}
      </div>

      {/* Curriculum tree */}
      <div className="mt-10 space-y-8">
        {course.modules.map((mod) => (
          <section key={mod.slug} id={mod.slug} className="scroll-mt-20">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-600 font-bold text-white">
                {mod.number}
              </span>
              <h2 className="text-xl font-bold">{mod.title}</h2>
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-semibold ${levelStyles[mod.level]}`}
              >
                {mod.level}
              </span>
            </div>
            <p className="mb-3 mt-1 ml-12 text-sm text-slate-500">{mod.description}</p>

            <ol className="ml-6 space-y-2 border-l-2 border-slate-200 pl-6">
              {mod.units.map((unit) => (
                <li key={unit.slug}>
                  <Link
                    href={`/cs-fundamentals/${unit.slug}`}
                    className="block rounded-lg border border-slate-200 bg-white p-4 transition hover:border-indigo-400 hover:shadow-sm"
                  >
                    <span className="font-semibold">{unit.title}</span>
                    <p className="text-sm text-slate-500">{unit.summary}</p>
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>

      <p className="mt-12 rounded-xl border border-dashed border-slate-300 bg-slate-100 p-4 text-center text-sm text-slate-500">
        Coming next: Heaps &amp; Priority Queues, Graphs (BFS/DFS), Dynamic
        Programming, and a final Interview Patterns capstone module. New modules
        ship every release.
      </p>
    </div>
  );
}