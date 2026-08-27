import Link from "next/link";
import { courses } from "@/lib/curriculum";

export const metadata = { title: "All Courses" };

const levelStyles: Record<string, string> = {
  Beginner: "bg-calm-greenbg text-calm-green border border-calm-greenline",
  Intermediate: "bg-calm-sandbg text-calm-sand border border-calm-sandline",
  Advanced: "bg-calm-purplebg text-calm-purple",
};

export default function CoursesIndex() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-black text-navy-900 sm:text-4xl">Courses</h1>
      <p className="mt-2 text-lg text-navy-700">
        University-standard paths built from the best free resources on the
        internet.
      </p>

      <div className="mt-8 space-y-6">
        {courses.map((course) => (
          <section
            key={course.slug}
            className="rounded-xl border border-primary-100 bg-white p-6"
          >
            <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
              {course.discipline}
            </p>
            <h2 className="mt-1 text-xl font-bold text-navy-900">
              {course.title}
            </h2>
            <p className="mt-1 text-navy-700">{course.tagline}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {course.modules.map((mod) => (
                <span
                  key={mod.slug}
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${levelStyles[mod.level]}`}
                >
                  M{mod.number}: {mod.title}
                </span>
              ))}
            </div>
            <Link
              href={`/courses/${course.slug}`}
              className="mt-4 inline-block rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-700"
            >
              Start this track →
            </Link>
          </section>
        ))}
      </div>
    </div>
  );
}