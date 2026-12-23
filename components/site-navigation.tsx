"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/engineering", label: "Writing" },
];

function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function HeaderContact() {
  const pathname = usePathname();
  return (
    <Link
      className="header-contact"
      href="/contact"
      aria-current={isCurrent(pathname, "/contact") ? "page" : undefined}
    >
      Contact <span aria-hidden="true">→</span>
    </Link>
  );
}

export function SiteNavigation() {
  const pathname = usePathname();
  return (
    <nav className="site-nav" aria-label="Main navigation">
      {links.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          aria-current={isCurrent(pathname, href) ? "page" : undefined}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
