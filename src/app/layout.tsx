import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavLinks from "./nav-links";
import {
  OWNER_NAME,
  SITE_DESCRIPTION,
  SITE_TITLE,
  SITE_URL,
  pageMetadata,
} from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata({ description: SITE_DESCRIPTION, path: "/" }),
  title: {
    default: SITE_TITLE,
    template: `%s · ${OWNER_NAME}`,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <a
          href="#main"
          className="sr-only rounded-md bg-emerald-500 px-4 py-2 text-sm font-medium text-black focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50"
        >
          Skip to content
        </a>
        <header className="border-b border-neutral-800">
          <nav className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-3 px-4 py-4">
            <Link href="/" className="font-mono text-sm font-semibold">
              marnus
            </Link>
            <NavLinks />
          </nav>
        </header>
        <main
          id="main"
          tabIndex={-1}
          className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 focus:outline-none"
        >
          {children}
        </main>
        <footer className="border-t border-neutral-800">
          <div className="mx-auto flex max-w-3xl flex-wrap gap-4 px-4 py-6 text-sm text-neutral-400">
            <span>© 2026 {OWNER_NAME}</span>
            <a
              href="https://github.com/ProgrammerMarnus"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/marnus-du-toit-095806362/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              LinkedIn
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}
