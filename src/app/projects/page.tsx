import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description:
    "Projects by Marnus du Toit, read live from Supabase: this portfolio (the capstone case study), the Cura Health clinic dashboard and earlier web work.",
  path: "/projects",
});

const CAPSTONE_PATH = "/projects/capstone";

const linkClass = "text-emerald-400 hover:text-emerald-300";

export default function Projects() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Projects</h1>
        <p className="mt-2 text-neutral-400">
          Real work, read live from my Supabase database — each with a
          screenshot and links to the live app or the repo where there is one.
        </p>
      </div>

      <Suspense fallback={<p className="text-neutral-400">Loading projects…</p>}>
        <ProjectList />
      </Suspense>
    </div>
  );
}

/** Shown only until the capstone row exists in Supabase (seed 0004). */
function CapstoneCard() {
  return (
    <Link
      href={CAPSTONE_PATH}
      className="block rounded-lg border border-emerald-900/50 bg-neutral-950 p-6 hover:border-emerald-700"
    >
      <p className="font-mono text-xs uppercase tracking-wide text-emerald-400">
        Capstone · case study
      </p>
      <h2 className="mt-2 text-xl font-semibold">
        This site — built to be picked apart
      </h2>
      <p className="mt-2 text-neutral-400">
        The full case study: the problem, my role, the stack, screenshots,
        the security proof, and what I would do next.
      </p>
    </Link>
  );
}

async function ProjectList() {
  const supabase = await createClient();
  // Explicit columns: anonymous visitors are not granted owner_id (0003).
  const { data, error } = await supabase
    .from("projects")
    .select(
      "id, title, summary, live_url, repo_url, image_url, case_study_url, sort_order",
    )
    .order("sort_order")
    .order("created_at");

  if (error) {
    return (
      <>
        <CapstoneCard />
        <p className="text-neutral-400">
          The project list is unavailable right now — please try again
          shortly.
        </p>
      </>
    );
  }

  const hasCapstoneRow = data.some((p) => p.case_study_url === CAPSTONE_PATH);

  return (
    <div className="space-y-6">
      {!hasCapstoneRow && <CapstoneCard />}
      {data.length === 0 && (
        <p className="text-neutral-400">
          No other projects published yet.
        </p>
      )}
      {data.map((p) => {
        const featured = p.case_study_url === CAPSTONE_PATH;
        return (
          <article
            key={p.id}
            className={`overflow-hidden rounded-lg border bg-neutral-950 ${
              featured ? "border-emerald-900/50" : "border-neutral-800"
            }`}
          >
            {p.image_url && (
              <Image
                src={p.image_url}
                alt={`Screenshot of ${p.title}`}
                width={1440}
                height={900}
                sizes="(min-width: 768px) 736px, 100vw"
                // Local screenshots are optimised; remote ones are shown as-is
                // so no image host has to be allow-listed.
                unoptimized={!p.image_url.startsWith("/")}
                className="aspect-[16/10] w-full border-b border-neutral-800 object-cover object-top"
              />
            )}
            <div className="p-6">
              {featured && (
                <p className="mb-2 font-mono text-xs uppercase tracking-wide text-emerald-400">
                  Capstone · case study
                </p>
              )}
              <h2 className="text-xl font-semibold">{p.title}</h2>
              <p className="mt-2 text-neutral-400">{p.summary}</p>
              {(p.case_study_url || p.live_url || p.repo_url) && (
                <div className="mt-4 flex flex-wrap gap-4 text-sm">
                  {p.case_study_url && (
                    <Link href={p.case_study_url} className={linkClass}>
                      Read the case study →
                    </Link>
                  )}
                  {p.live_url && (
                    <a
                      href={p.live_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      Live ↗
                    </a>
                  )}
                  {p.repo_url && (
                    <a
                      href={p.repo_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      Repo ↗
                    </a>
                  )}
                </div>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
