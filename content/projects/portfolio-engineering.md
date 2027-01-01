---
title: Portfolio Engineering & Private Resume Delivery
summary: >-
  A content-driven Next.js portfolio with publication controls, failure-path
  tests, and an email-first resume workflow.
category: Full-stack engineering
classification: Personal
role: "Scope, implementation review, and maintenance with AI assistance."
stack:
  - TypeScript
  - Next.js
  - React
  - Markdown
  - Cloudflare Turnstile
  - Resend
capabilities:
  - Server/client boundaries
  - Content publication controls
  - Signed downloads
  - Failure-path testing
  - AI-assisted implementation
repository: "https://github.com/joemar25/joemar25"
# Hidden at the owner's request: this is the showcase itself, not a separate project.
# Keep this case study and its implementation for future reference or reuse.
published: false
cover: &cover
  type: image
  approved: true
  title: "Homepage"
  description: "The first thing a visitor sees."
  src: /projects/portfolio/home.webp
  alt: "Portfolio homepage with the headline Software for the real world beside an animated picture of connected technologies."
  width: 1600
  height: 1000
  caption: "Captured on December 26, 2026 from the live website."
media:
  - *cover
  - type: diagram
    approved: true
    title: Content and resume architecture
    description: How reviewed content, build-time checks, and server-side resume delivery fit together in this repository.
    src: /projects/portfolio/content-and-resume.svg
    alt: Reviewed Markdown flows through build-time validation to public Next.js pages. Resume requests pass server-side validation before an expiring download link is emailed; valid tokens access a private PDF.
    width: 1120
    height: 680
    caption: Source-based architecture illustration. Live provider configuration and production delivery remain separate acceptance steps.
brief:
  purpose: "Show real work clearly while keeping private details private."
  approach: "Pages are built from reviewed text files. Checks stop drafts, unsafe links and missing images from being published."
  outcome: "This website, with a private resume request flow and automated checks on every change."
---

## Problem and my contribution

Build a maintainable public portfolio with reviewed content, useful project evidence, and private resume delivery. I direct the scope and maintain the site with AI-assisted implementation and verification.

## Architecture and decisions

Next.js Server Components compose Markdown project content and shared presentation components. Published content is explicitly selected at build time; raw HTML is disabled. Optional media and evidence-backed results use validated content fields. The README and About page share a technology catalog.

## Security and quality

The resume implementation keeps credentials server-side, validates requests and challenges, and uses expiring signed PDF links. Tests cover forged/expired tokens, invalid requests, provider errors, and missing files. Content checks reject unsafe links and unapproved professional publication. Media validation blocks unsafe paths and untrusted embed providers.

## AI-assisted workflow

Requirements and acceptance criteria guide small changes. Generated code is reviewed and checked with lint, tests, a production build, and route checks. Human review remains responsible for release and disclosure decisions.

## Verification and limits

Local automated checks support this implementation. Configured live email delivery, rendered desktop/mobile review, production deployment, and business impact are separate acceptance steps; no completion is asserted for those steps.
