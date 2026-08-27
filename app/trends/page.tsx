import Link from "next/link";

type Trend = {
  title: string;
  description: string;
  url: string;
  source: string;
  tag: string;
  heat: string;
};

const trendGroups: { category: string; icon: string; trends: Trend[] }[] = [
  {
    category: "AI & Developer Tools",
    icon: "🤖",
    trends: [
      {
        title: "AI-assisted coding is now table stakes",
        description:
          "GitHub Copilot, Cursor and Claude-style assistants are standard in junior job listings. Learn the fundamentals deeply — AI amplifies engineers who understand what it generates.",
        url: "https://github.com/features/copilot",
        source: "GitHub",
        tag: "skill shift",
        heat: "🔥🔥🔥",
      },
      {
        title: "Prompting as a documentation skill",
        description:
          "Writing clear specs for AI tools is converging with writing clear specs for humans. Same muscle: precision, context, examples.",
        url: "https://www.promptingguide.ai/",
        source: "Prompting Guide",
        tag: "skill",
        heat: "🔥🔥",
      },
    ],
  },
  {
    category: "Web & Backend",
    icon: "🌐",
    trends: [
      {
        title: "TypeScript is the default",
        description:
          "New backend and frontend roles assume TS, not JS. Types are now part of 'knowing JavaScript' in interview screens.",
        url: "https://www.typescriptlang.org/docs/handbook/intro.html",
        source: "TypeScript",
        tag: "must-have",
        heat: "🔥🔥🔥",
      },
      {
        title: "Server-first frameworks (Next.js, HTMX revival)",
        description:
          "The pendulum swung back toward server rendering — less client JS, faster pages. Next.js App Router and Supabase are a strong free-tier stack.",
        url: "https://nextjs.org/docs",
        source: "Next.js",
        tag: "architecture",
        heat: "🔥🔥",
      },
      {
        title: "Postgres everywhere",
        description:
          "One database now covers relational, JSON, vector search and full-text. 'Learn Postgres deeply' beats 'learn five managed NoSQL services'.",
        url: "https://www.postgresql.org/docs/",
        source: "PostgreSQL",
        tag: "database",
        heat: "🔥🔥🔥",
      },
    ],
  },
  {
    category: "Infrastructure & Security",
    icon: "🛡️",
    trends: [
      {
        title: "Cloud certs still open doors — labs close offers",
        description:
          "AWS/Azure certs get resumes read; hands-on homelab and TryHackMe/HTB profiles get offers. Pair them.",
        url: "https://tryhackme.com/",
        source: "TryHackMe",
        tag: "careers",
        heat: "🔥🔥",
      },
      {
        title: "Docker → containers → orchestration, in that order",
        description:
          "Kubernetes demand is real but junior roles want solid Docker + CI/CD first. Don't skip the boring layer.",
        url: "https://docs.docker.com/get-started/",
        source: "Docker",
        tag: "devops",
        heat: "🔥🔥",
      },
    ],
  },
  {
    category: "Data",
    icon: "📊",
    trends: [
      {
        title: "SQL is the most-asked skill in data interviews",
        description:
          "Window functions and query-plan reading appear in nearly every analyst and data-engineer screen. Practice live, not by reading.",
        url: "https://pgexercises.com/",
        source: "PGExercises",
        tag: "interviews",
        heat: "🔥🔥🔥",
      },
      {
        title: "Analytics engineering (dbt-style) is growing",
        description:
          "The middle role between analyst and data engineer: SQL modeling, testing, documentation. Version-controlled data transforms.",
        url: "https://www.getdbt.com/learn",
        source: "dbt",
        tag: "role",
        heat: "🔥🔥",
      },
    ],
  },
];

export const metadata = {
  title: "Trends",
};

export default function TrendsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-black tracking-tight">
          Tech <span className="text-primary-600">Trends</span>
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-lg text-navy-700">
          What&apos;s actually moving in the job market right now — filtered
          for learners, not hype. Updated as the landscape shifts.
        </p>
      </header>

      <div className="space-y-12">
        {trendGroups.map((group) => (
          <section key={group.category}>
            <h2 className="mb-4 text-2xl font-bold text-navy-900">
              <span className="mr-2">{group.icon}</span>
              {group.category}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {group.trends.map((t) => (
                <a
                  key={t.title}
                  href={t.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col rounded-xl border border-primary-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-primary-300 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-mist px-2.5 py-0.5 text-xs font-semibold text-primary-700">
                      {t.tag}
                    </span>
                    <span className="text-sm" title="market heat">
                      {t.heat}
                    </span>
                  </div>
                  <h3 className="mt-3 font-bold text-navy-900">{t.title}</h3>
                  <p className="mt-2 flex-1 text-sm text-navy-700">
                    {t.description}
                  </p>
                  <p className="mt-3 text-xs font-medium text-primary-600">
                    Source: {t.source} ↗
                  </p>
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>

      <p className="mt-12 text-center text-sm text-navy-700/60">
        Learning something from this list?{" "}
        <Link href="/courses" className="font-semibold text-primary-600 hover:underline">
          Find its path in Courses →
        </Link>
      </p>
    </div>
  );
}