import Link from "next/link";
import { notFound } from "next/navigation";
import { courses, getUnit } from "@/lib/curriculum";
import { CompleteButton } from "@/components/Progress";

export function generateStaticParams() {
  const params: { slug: string; unitSlug: string }[] = [];
  for (const c of courses) {
    for (const m of c.modules) {
      for (const u of m.units) {
        params.push({ slug: c.slug, unitSlug: u.slug });
      }
    }
  }
  return params;
}

// Legacy progress IDs used "csf" as the course prefix — keep old IDs working.
function unitIdFor(courseSlug: string, modSlug: string, unitSlug: string) {
  const prefix = courseSlug === "cs-fundamentals" ? "csf" : courseSlug;
  return `${prefix}/${modSlug}/${unitSlug}`;
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string; unitSlug: string };
}) {
  const found = getUnit(params.slug, params.unitSlug);
  return { title: found ? found.unit.title : "Unit" };
}

export default function UnitPage({
  params,
}: {
  params: { slug: string; unitSlug: string };
}) {
  const found = getUnit(params.slug, params.unitSlug);
  if (!found) notFound();
  const { course, module: mod, unit } = found;
  const unitId = unitIdFor(course.slug, mod.slug, unit.slug);

  const flat = course.modules.flatMap((m) => m.units);
  const idx = flat.findIndex((u) => u.slug === unit.slug);
  const prev = idx > 0 ? flat[idx - 1] : null;
  const next = idx < flat.length - 1 ? flat[idx + 1] : null;

  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <nav className="mb-6 text-sm text-navy-700">
        <Link href="/courses" className="hover:text-primary-600">
          Courses
        </Link>
        {" / "}
        <Link href={`/courses/${course.slug}`} className="hover:text-primary-600">
          {course.title}
        </Link>
        {" / "}
        <span>
          Module {mod.number}: {mod.title}
        </span>
      </nav>

      <h1 className="text-3xl font-black tracking-tight text-navy-900">{unit.title}</h1>
      <p className="mt-2 text-lg text-navy-700">{unit.summary}</p>

      {/* Layer 2: our explainer */}
      <section className="mt-8 space-y-4 leading-relaxed">
        {unit.explainer.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </section>

      {/* Layer 1: curated resources */}
      <section className="mt-10 rounded-xl border border-calm-greenline bg-calm-greenbg p-5">
        <h2 className="font-bold text-calm-green">📚 Go deeper (curated free resources)</h2>
        <ul className="mt-3 space-y-2">
          {unit.resources.map((r) => (
            <li key={r.url}>
              <a
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-calm-green underline underline-offset-2 hover:text-primary-700"
              >
                {r.title}
              </a>{" "}
              <span className="text-xs text-navy-700">— {r.source}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Layer 3: practice */}
      <section className="mt-6 rounded-xl border border-calm-purplebg bg-calm-purplebg/60 p-5">
        <h2 className="font-bold text-calm-purple">🛠️ Practice</h2>
        <p className="mt-2 text-navy-900">{unit.practice}</p>
      </section>

      {/* Layer 4: job market */}
      <section className="mt-6 rounded-xl border border-calm-sandline bg-calm-sandbg p-5">
        <h2 className="font-bold text-calm-sand">💼 In the real job market</h2>
        <p className="mt-2 text-navy-900">{unit.jobMarket}</p>
      </section>

      {/* Progress */}
      <div className="mt-8 flex items-center justify-between">
        <CompleteButton unitId={unitId} />
        <span className="text-xs text-navy-700/60">
          Saved locally · accounts coming soon
        </span>
      </div>

      {/* Discussion stub */}
      <section className="mt-8 rounded-xl border border-dashed border-primary-200 p-5 text-center text-sm text-navy-700/60">
        💬 Discussion threads per unit — coming in Phase 2
      </section>

      {/* Prev / Next */}
      <nav className="mt-10 flex justify-between gap-4 text-sm">
        {prev ? (
          <Link
            href={`/courses/${course.slug}/${prev.slug}`}
            className="rounded-lg border border-primary-100 bg-white px-4 py-3 hover:border-primary-300"
          >
            ← {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/courses/${course.slug}/${next.slug}`}
            className="rounded-lg border border-primary-100 bg-white px-4 py-3 text-right hover:border-primary-300"
          >
            {next.title} →
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}