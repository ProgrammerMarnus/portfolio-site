import type { Metadata } from "next";

// The admin page is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: "Admin",
  alternates: { canonical: "/admin" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return children;
}
