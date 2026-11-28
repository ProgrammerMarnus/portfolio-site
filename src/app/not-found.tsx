import type { Metadata } from "next";
import Link from "next/link";

// Without this file Next.js shows its built-in 404, which forces a white
// background (in light-mode browsers) and adds a second <title>. Next.js adds
// the noindex robots tag to 404 responses itself.
export const metadata: Metadata = {
  title: "Page not found",
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <section className="space-y-4">
      <p className="font-mono text-sm text-emerald-400">404</p>
      <h1 className="text-3xl font-bold tracking-tight">Page not found</h1>
      <p className="text-neutral-300">
        That page does not exist — it may have moved, or the link has a typo.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link
          href="/"
          className="rounded-md bg-emerald-500 px-4 py-2 text-sm font-medium text-black hover:bg-emerald-400"
        >
          Back to home
        </Link>
        <Link
          href="/projects"
          className="rounded-md border border-neutral-700 px-4 py-2 text-sm hover:border-neutral-500"
        >
          View projects
        </Link>
      </div>
    </section>
  );
}
