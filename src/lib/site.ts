import type { Metadata } from "next";

/** One place for the deployed URL — layout, sitemap and robots all read it. */
export const SITE_URL = "https://portfolio-site-beta-rosy-22.vercel.app";

export const OWNER_NAME = "Marnus du Toit";
export const SITE_TITLE = `${OWNER_NAME} — Full-Stack Developer`;
export const SITE_DESCRIPTION =
  "Portfolio of Marnus du Toit, a junior full-stack developer building web apps with Next.js, TypeScript and Supabase.";

const OG_IMAGE = {
  url: "/case-study/home-viewport.png",
  width: 1440,
  height: 900,
  alt: "The portfolio home page: name, role and links to projects and contact.",
};

/**
 * Per-page metadata. Next.js replaces a nested `openGraph` object whole
 * instead of merging it, so a page that only sets `title` would inherit the
 * home page's og:url and og:title. Every page builds its own here.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title?: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = title ? `${title} · ${OWNER_NAME}` : SITE_TITLE;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: SITE_TITLE,
      type: "website",
      locale: "en_GB",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
