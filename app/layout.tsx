import { ResourceLink } from "@/components/resource-link";
import { LinkPeek } from "@/components/link-peek";
import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { profile } from "@/lib/profile.mjs";
import "./globals.css";
import { ThemeSelector } from "@/components/theme-selector";
import { HeaderContact, SiteNavigation } from "@/components/site-navigation";
import { themeBootstrap } from "@/lib/theme.mjs";
import { Wordmark } from "@/components/wordmark";
import { SiteFrame } from "@/components/site-frame";
import { DragScroll } from "@/components/drag-scroll";
import { ContentGuard } from "@/components/content-guard";
import { resumeDownloadEnabled } from "@/lib/resume-server";

export const metadata: Metadata = {
  title: {
    default: `${profile.name} — ${profile.role}`,
    template: `%s | ${profile.name}`,
  },
  description: `${profile.role} | ${profile.specialization}. ${profile.statement}`,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: profile.name,
    title: `${profile.name} — ${profile.role}`,
    description: `${profile.specialization}. ${profile.statement}`,
  },
  twitter: { card: "summary_large_image" },
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // Reading the nonce also renders every page per request, as the CSP requires.
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  return (
    <html
      lang="en"
      data-theme="vice"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script
          nonce={nonce}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: themeBootstrap }}
        />
      </head>
      <body>
        <ContentGuard />
        <DragScroll />
        <ResourceLink className="skip-link" href="#main">
          Skip to content
        </ResourceLink>
        <SiteFrame
          header={
            <header className="site-header">
              <Wordmark />
              <SiteNavigation />
              <div className="header-actions">
                <HeaderContact />
                <ThemeSelector />
              </div>
            </header>
          }
          footer={
            <footer className="site-footer">
              <div>
                <Wordmark />
                <p>Thoughtful software. Real-world purpose.</p>
              </div>
              <div className="footer-links">
                <ResourceLink href={profile.github}>
                  <LinkPeek kind="github" />
                  GitHub ↗
                </ResourceLink>
                <ResourceLink href={profile.linkedin}>
                  <LinkPeek kind="linkedin" />
                  LinkedIn ↗
                </ResourceLink>
                <Link href="/plain">Plain view →</Link>
                <Link href="/contact">
                  <LinkPeek kind="mail" />
                  Contact →
                </Link>
                {resumeDownloadEnabled() && (
                  <Link href="/resume">
                    <LinkPeek kind="resume" />
                    Resume ↓
                  </Link>
                )}
              </div>
              <p className="copyright">
                © {new Date().getFullYear()} {profile.name}
              </p>
            </footer>
          }
        >
          {children}
        </SiteFrame>
      </body>
    </html>
  );
}
