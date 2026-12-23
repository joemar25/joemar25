import type { Metadata } from "next";
import Link from "next/link";
import { ResourceLink } from "@/components/resource-link";
import { CopyButton } from "@/components/copy-button";
import { ContactIcon } from "@/components/contact-icon";
import { profile } from "@/lib/profile.mjs";
import { resumeDownloadEnabled } from "@/lib/resume-server";
import "./styles.css";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <div className="contact-page">
      <section className="contact-hero" aria-labelledby="contact-title">
        <div>
          <p className="eyebrow">SAY HELLO / START SOMETHING</p>
          <h1 id="contact-title">
            Good things
            <br />
            start with <em>hello.</em>
          </h1>
          <p className="contact-lead">
            Have an engineering opportunity or a project in mind? Let’s talk
            about what we can build.
          </p>
          <span className="contact-location">
            <span aria-hidden="true">◉</span> From {profile.location}. One
            message away.
          </span>
        </div>
        <div className="contact-art" aria-hidden="true">
          <div className="contact-art-grid" />
          <span className="contact-art-caption">
            IDEAS / CONVERSATIONS / POSSIBILITIES
          </span>
          <div className="contact-orbit" />
          <div className="contact-monogram">
            j<span>.</span>
          </div>
          <span className="contact-art-note">Let’s connect the dots.</span>
          <span className="contact-art-envelope">
            <ContactIcon kind="mail" />
          </span>
        </div>
      </section>
      <section
        className="contact-methods"
        aria-labelledby="contact-methods-title"
      >
        <div className="contact-section-heading">
          <h2 id="contact-methods-title">Pick your starting point.</h2>
          <span>01 — GET IN TOUCH</span>
        </div>
        <div className="contact-emails">
          {profile.emails.map((email, index) => (
            <div className="contact-email-card" key={email}>
              <div className="contact-card-top">
                <span className="contact-icon">
                  <ContactIcon kind="mail" />
                </span>
                <span>{index === 0 ? "PRIMARY EMAIL" : "BACKUP EMAIL"}</span>
              </div>
              <div className="contact-email-action">
                <ResourceLink href={`mailto:${email}`}>{email}</ResourceLink>
                <CopyButton value={email} label={email} />
              </div>
              <span className="contact-card-hint">Opens your email app</span>
            </div>
          ))}
        </div>
        <div className="contact-socials">
          <div className="contact-social-card">
            <ResourceLink href={profile.linkedin}>
              <span className="contact-icon">
                <ContactIcon kind="linkedin" />
              </span>
              <span>
                <small>THE PROFESSIONAL SIDE</small>
                <strong>
                  Connect on LinkedIn <span aria-hidden="true">↗</span>
                </strong>
              </span>
            </ResourceLink>
            <CopyButton value={profile.linkedin} label="LinkedIn URL" />
          </div>
          <div className="contact-social-card">
            <ResourceLink href={profile.github}>
              <span className="contact-icon">
                <ContactIcon kind="github" />
              </span>
              <span>
                <small>THE BUILDING SIDE</small>
                <strong>
                  View my GitHub <span aria-hidden="true">↗</span>
                </strong>
              </span>
            </ResourceLink>
            <CopyButton value={profile.github} label="GitHub URL" />
          </div>
          {resumeDownloadEnabled() && (
            <Link className="contact-social-card contact-resume" href="/resume">
              <span className="contact-icon">
                <ContactIcon kind="resume" />
              </span>
              <span>
                <small>PROFESSIONAL BACKGROUND</small>
                <strong>
                  Download my resume <span aria-hidden="true">↓</span>
                </strong>
              </span>
            </Link>
          )}
        </div>
      </section>
      <p className="contact-closing">
        An idea, a question, a new challenge.<span>I’d like to hear it.</span>
      </p>
    </div>
  );
}
