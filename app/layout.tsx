import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import { AuthButton } from "@/components/Auth";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: {
    default: "Streetzgeeks Learn Lab",
    template: "%s | Streetzgeeks Learn Lab",
  },
  description:
    "Free, curated, university-standard learning paths for software engineers, data analysts, network engineers and DBAs — sequenced easy to advanced with real job-market practice.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={geistSans.className}>
      <body className="bg-slate-50 text-slate-900 min-h-screen flex flex-col">
        <header className="border-b border-slate-200 bg-white sticky top-0 z-10">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
            <Link href="/" className="text-lg font-extrabold tracking-tight">
              🛸 Streetzgeeks{" "}
              <span className="text-indigo-600">Learn Lab</span>
            </Link>
            <nav className="flex items-center gap-4 text-sm font-medium text-slate-600">
              <Link href="/cs-fundamentals" className="hover:text-indigo-600">
                Courses
              </Link>
              <span className="text-slate-300">Trends</span>
              <span className="text-slate-300">Community</span>
              <AuthButton />
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
          Built by Streetzgeeks · Free forever · Curated from the best open resources on the internet
        </footer>
      </body>
    </html>
  );
}
