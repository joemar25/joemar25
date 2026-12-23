"use client";

import { usePathname } from "next/navigation";
import { NeonCursor } from "@/components/neon-cursor";
import { PageMotion } from "@/components/page-motion";

/** Wraps pages in the designed site, except Plain view, which stands alone. */
export function SiteFrame({
  header,
  footer,
  children,
}: Readonly<{
  header: React.ReactNode;
  footer: React.ReactNode;
  children: React.ReactNode;
}>) {
  if (usePathname() === "/plain") return <main id="main">{children}</main>;
  return (
    <>
      <NeonCursor />
      <div className="site-shell">
        {header}
        <main id="main">
          <PageMotion>{children}</PageMotion>
        </main>
        {footer}
      </div>
    </>
  );
}
