import type { Metadata } from "next";
import localFont from "next/font/local";
import Image from "next/image";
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
      <body className="bg-mist text-navy-900 min-h-screen flex flex-col antialiased">
        <header className="border-b border-primary-100 bg-white/80 backdrop-blur sticky top-0 z-10">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
            <Link href="/" className="flex items-center gap-2.5">
              <Image
                src="/logo.jpg"
                alt="Streetzgeeks Learn Lab logo"
                width={40}
                height={40}
                className="rounded-lg"
                priority
              />
              <span className="text-lg font-extrabold tracking-tight">
                Streetzgeeks{" "}
                <span className="text-primary-600">Learn Lab</span>
              </span>
            </Link>
            <nav className="flex items-center gap-4 text-sm font-medium text-navy-700">
              <Link href="/courses" className="hover:text-primary-600">
                Courses
              </Link>
              <Link href="/trends" className="hover:text-primary-600">
                Trends
              </Link>
              <Link href="/community" className="hover:text-primary-600">
                Community
              </Link>
              <AuthButton />
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="border-t border-primary-100 bg-white py-6 text-center text-xs text-navy-700/70">
          Built by Streetzgeeks · Free forever · Curated from the best open resources on the internet
        </footer>
      </body>
    </html>
  );
}
