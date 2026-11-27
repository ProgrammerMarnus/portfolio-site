import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Skills",
  description:
    "The skills Marnus du Toit works with — TypeScript, React, Next.js, Tailwind, Supabase, SQL and Python — each linked to evidence.",
  path: "/skills",
});

const REPO = "https://github.com/ProgrammerMarnus/portfolio-site";

type Evidence = { label: string; href: string };

// Brief rule: no skill without a link. Internal links stay on this site;
// everything else points at public code or a deployed app.
const skills: { name: string; evidence: Evidence[] }[] = [
  {
    name: "TypeScript",
    evidence: [
      { label: "this site's source", href: REPO },
      { label: "Cura Health dashboard repo", href: "https://github.com/ProgrammerMarnus/nextjs-dashboard" },
    ],
  },
  {
    name: "React",
    evidence: [
      { label: "admin CRUD page", href: `${REPO}/blob/main/src/app/admin/page.tsx` },
      { label: "contact form", href: `${REPO}/blob/main/src/app/contact/contact-form.tsx` },
    ],
  },
  {
    name: "Next.js (App Router)",
    evidence: [
      { label: "capstone case study", href: "/projects/capstone" },
      { label: "live Cura Health dashboard", href: "https://nextjs-dashboard-w1hn.vercel.app" },
    ],
  },
  {
    name: "Tailwind CSS",
    evidence: [
      { label: "responsive screenshots", href: "/projects/capstone" },
      { label: "layout source", href: `${REPO}/blob/main/src/app/layout.tsx` },
    ],
  },
  {
    name: "Supabase (Postgres, Auth, RLS)",
    evidence: [
      { label: "RLS test evidence", href: `${REPO}/blob/main/docs/rls-evidence.md` },
      { label: "projects page reading Supabase", href: "/projects" },
    ],
  },
  {
    name: "SQL",
    evidence: [
      { label: "table, policy and trigger migrations", href: `${REPO}/tree/main/supabase` },
    ],
  },
  {
    name: "Python",
    evidence: [
      { label: "Python exercises repo", href: "https://github.com/ProgrammerMarnus/Python" },
      { label: "ML-2 repo", href: "https://github.com/ProgrammerMarnus/ML-2" },
    ],
  },
];

const linkClass =
  "text-emerald-400 underline underline-offset-4 hover:text-emerald-300";

function EvidenceLink({ item }: { item: Evidence }) {
  if (item.href.startsWith("/")) {
    return (
      <Link href={item.href} className={linkClass}>
        {item.label}
      </Link>
    );
  }
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className={linkClass}
    >
      {item.label} ↗
    </a>
  );
}

export default function Skills() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Skills</h1>
        <p className="mt-2 text-neutral-400">
          Every skill below is backed by something I actually built — follow
          the links to the code or the running app.
        </p>
      </div>
      <ul className="divide-y divide-neutral-800 rounded-lg border border-neutral-800 bg-neutral-950">
        {skills.map((skill) => (
          <li
            key={skill.name}
            className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-baseline sm:justify-between"
          >
            <span className="font-medium">{skill.name}</span>
            <span className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
              {skill.evidence.map((item) => (
                <EvidenceLink key={item.href + item.label} item={item} />
              ))}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
