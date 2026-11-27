"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/cv", label: "CV" },
  { href: "/contact", label: "Contact" },
];

/** Header nav; marks the current section for sighted and screen-reader users. */
export default function NavLinks() {
  const pathname = usePathname();

  return (
    <ul className="flex flex-wrap gap-4 text-sm text-neutral-300">
      {navLinks.map((link) => {
        const active =
          pathname === link.href || pathname.startsWith(`${link.href}/`);
        return (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={
                active
                  ? "text-white underline underline-offset-8"
                  : "hover:text-white"
              }
            >
              {link.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
