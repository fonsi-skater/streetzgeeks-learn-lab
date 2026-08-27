import Link from "next/link";

type Thread = {
  title: string;
  author: string;
  course: string;
  courseSlug: string;
  replies: number;
  excerpt: string;
};

const threads: Thread[] = [
  {
    title: "How long did Big-O intuition take to click for you?",
    author: "dev_maria",
    course: "Computer Science Fundamentals",
    courseSlug: "cs-fundamentals",
    replies: 14,
    excerpt:
      "I can memorize the complexities but 'why is nested loop O(n²)' only clicked after tracing a 10-element array by hand. What worked for you?",
  },
  {
    title: "Portfolio project ideas after the Software Engineering track?",
    author: "koech_k",
    course: "Software Engineering",
    courseSlug: "software-engineering",
    replies: 21,
    excerpt:
      "Finished the React/APIs units. Looking for one project that's small enough to finish but real enough to show recruiters. Current idea: a booking system for a local barber shop.",
  },
  {
    title: "Postgres practice environment — Docker or cloud free tier?",
    author: "aisha.j",
    course: "Databases & DBA",
    courseSlug: "databases-dba",
    replies: 9,
    excerpt:
      "For the backup/restore drills, is local Docker the way to go, or should I practice on a small cloud instance to feel the real thing?",
  },
  {
    title: "Subnetting finally makes sense — my 3-step method",
    author: "netwksam",
    course: "Networking & Security",
    courseSlug: "networking-security",
    replies: 32,
    excerpt:
      "Sharing the trick that fixed subnetting for me: (1) powers of 2 table, (2) count host bits, (3) block size = magic number. Worked examples inside.",
  },
  {
    title: "Window functions vs subqueries — when do you reach for each?",
    author: "sql_sara",
    course: "Databases & DBA",
    courseSlug: "databases-dba",
    replies: 7,
    excerpt:
      "I default to window functions now, but a colleague insists subqueries are clearer for the team. How do you decide?",
  },
  {
    title: "First analyst interview — what SQL questions came up",
    author: "daniel_otieno",
    course: "Data Analytics",
    courseSlug: "data-analytics",
    replies: 18,
    excerpt:
      "Had a live SQL screen today. Two GROUP BY + HAVING questions, one join with a date filter, and a 'find duplicate rows' classic. Practicing pgexercises was 90% of the prep.",
  },
];

export const metadata = {
  title: "Community",
};

export default function CommunityPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-black tracking-tight">
          Learn <span className="text-primary-600">together</span>.
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-lg text-navy-700">
          Discussions from learners on every path — questions answered, methods
          shared, and interview experiences reported back.
        </p>
      </header>

      <div className="grid gap-4 lg:grid-cols-2">
        {threads.map((t) => (
          <Link
            key={t.title}
            href={`/courses/${t.courseSlug}`}
            className="flex flex-col rounded-xl border border-primary-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-primary-300 hover:shadow-md"
          >
            <div className="flex items-center justify-between text-xs">
              <span className="rounded-full bg-mist px-2.5 py-0.5 font-semibold text-primary-700">
                {t.course}
              </span>
              <span className="font-medium text-navy-700/60">
                💬 {t.replies} replies
              </span>
            </div>
            <h2 className="mt-3 font-bold text-navy-900">{t.title}</h2>
            <p className="mt-2 flex-1 text-sm text-navy-700">
              {t.excerpt}
            </p>
            <p className="mt-3 text-xs text-navy-700/60">
              started by {t.author}
            </p>
          </Link>
        ))}
      </div>

      <div className="mt-12 rounded-xl border border-dashed border-primary-200 bg-mist p-6 text-center">
        <h2 className="font-bold text-navy-900">Want to post your own thread?</h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-navy-700">
          Community accounts are coming soon. Until then, sign in with GitHub
          to sync your progress — and bring your questions to the discussions
          once posting opens up.
        </p>
      </div>
    </div>
  );
}