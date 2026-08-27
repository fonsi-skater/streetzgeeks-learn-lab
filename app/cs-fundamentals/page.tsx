import Link from "next/link";
import { getCourse } from "@/lib/curriculum";

export const metadata = { title: "Computer Science Fundamentals" };

const levelStyles: Record<string, string> = {
  Beginner: "bg-calm-greenbg text-calm-green border border-calm-greenline",
  Intermediate: "bg-calm-sandbg text-calm-sand border border-calm-sandline",
  Advanced: "bg-calm-purplebg text-calm-purple",
};

export default function TrackPage() {
  const course = getCourse("cs-fundamentals");
  if (!course) return null;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
        {course.discipline}
      </p>
      <h1 className="mt-1 text-3xl font-black sm:text-4xl text-navy-900">{course.title}</h1>
      <p className="mt-2 text-lg text-navy-700">{course.description}</p>

      <div className="mt-4 rounded-xl border border-primary-100 bg-white p-4 text-sm text-navy-700">
        <span className="font-semibold">Maps to university standards: </span>
        {course.standards.join(" · ")}
      </div>

      {/* Curriculum tree */}
      <div className="mt-10 space-y-8">
        {course.modules.map((mod) => (
          <section key={mod.slug} id={mod.slug} className="scroll-mt-20">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-600 font-bold text-white">
                {mod.number}
              </span>
              <h2 className="text-xl font-bold text-navy-900">{mod.title}</h2>
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-semibold ${levelStyles[mod.level]}`}
              >
                {mod.level}
              </span>
            </div>
            <p className="mb-3 mt-1 ml-12 text-sm text-navy-700">{mod.description}</p>

            <ol className="ml-6 space-y-2 border-l-2 border-primary-100 pl-6">
              {mod.units.map((unit) => (
                <li key={unit.slug}>
                  <Link
                    href={`/cs-fundamentals/${unit.slug}`}
                    className="block rounded-lg border border-primary-100 bg-white p-4 transition hover:border-primary-300 hover:shadow-sm"
                  >
                    <span className="font-semibold text-navy-900">{unit.title}</span>
                    <p className="text-sm text-navy-700">{unit.summary}</p>
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>

      <p className="mt-12 rounded-xl border border-dashed border-calm-sandline bg-calm-sandbg p-4 text-center text-sm text-calm-sand">
        Coming next: Heaps &amp; Priority Queues, Graphs (BFS/DFS), Dynamic
        Programming, and a final Interview Patterns capstone module. New modules
        ship every release.
      </p>
    </div>
  );
}