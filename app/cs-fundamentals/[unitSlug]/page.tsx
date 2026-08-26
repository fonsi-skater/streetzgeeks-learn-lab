import Link from "next/link";
import { notFound } from "next/navigation";
import { getUnit, courses } from "@/lib/curriculum";
import { CompleteButton } from "@/components/Progress";

export function generateStaticParams() {
  const params: { unitSlug: string }[] = [];
  for (const c of courses) {
    for (const m of c.modules) {
      for (const u of m.units) {
        params.push({ unitSlug: u.slug });
      }
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: { unitSlug: string };
}) {
  const found = getUnit("cs-fundamentals", params.unitSlug);
  return { title: found ? found.unit.title : "Unit" };
}

export default function UnitPage({
  params,
}: {
  params: { unitSlug: string };
}) {
  const found = getUnit("cs-fundamentals", params.unitSlug);
  if (!found) notFound();
  const { module: mod, unit } = found;
  const unitId = `csf/${mod.slug}/${unit.slug}`;

  const flat = courses[0].modules.flatMap((m) => m.units);
  const idx = flat.findIndex((u) => u.slug === unit.slug);
  const prev = idx > 0 ? flat[idx - 1] : null;
  const next = idx < flat.length - 1 ? flat[idx + 1] : null;

  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <nav className="mb-6 text-sm text-slate-500">
        <Link href="/cs-fundamentals" className="hover:text-indigo-600">
          ← Computer Science Fundamentals
        </Link>
        {" / "}
        <span>
          Module {mod.number}: {mod.title}
        </span>
      </nav>

      <h1 className="text-3xl font-black tracking-tight">{unit.title}</h1>
      <p className="mt-2 text-lg text-slate-600">{unit.summary}</p>

      {/* Layer 2: our explainer */}
      <section className="mt-8 space-y-4 leading-relaxed">
        {unit.explainer.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </section>

      {/* Layer 1: curated resources */}
      <section className="mt-10 rounded-xl border border-indigo-200 bg-indigo-50 p-5">
        <h2 className="font-bold text-indigo-900">📚 Go deeper (curated free resources)</h2>
        <ul className="mt-3 space-y-2">
          {unit.resources.map((r) => (
            <li key={r.url}>
              <a
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-indigo-700 underline underline-offset-2 hover:text-indigo-900"
              >
                {r.title}
              </a>{" "}
              <span className="text-xs text-slate-500">— {r.source}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Layer 3: practice */}
      <section className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5">
        <h2 className="font-bold text-emerald-900">🛠️ Practice</h2>
        <p className="mt-2 text-emerald-950">{unit.practice}</p>
      </section>

      {/* Layer 4: job market */}
      <section className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5">
        <h2 className="font-bold text-amber-900">💼 In the real job market</h2>
        <p className="mt-2 text-amber-950">{unit.jobMarket}</p>
      </section>

      {/* Progress */}
      <div className="mt-8 flex items-center justify-between">
        <CompleteButton unitId={unitId} />
        <span className="text-xs text-slate-400">
          Saved locally · accounts coming soon
        </span>
      </div>

      {/* Discussion stub */}
      <section className="mt-8 rounded-xl border border-dashed border-slate-300 p-5 text-center text-sm text-slate-400">
        💬 Discussion threads per unit — coming in Phase 2
      </section>

      {/* Prev / Next */}
      <nav className="mt-10 flex justify-between gap-4 text-sm">
        {prev ? (
          <Link
            href={`/cs-fundamentals/${prev.slug}`}
            className="rounded-lg border border-slate-200 bg-white px-4 py-3 hover:border-indigo-400"
          >
            ← {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/cs-fundamentals/${next.slug}`}
            className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-right hover:border-indigo-400"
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