---
title: GitHub Followers Checker
summary: See who does not follow you back on GitHub, and unfollow them from the same page.
category: Web application
repository: "https://github.com/joemar25/github-followers-checker"
demo: "https://github-followers-checker.vercel.app/"
demoStatus: reachable
checked: "2027-01-02"
published: true
classification: Personal
stack:
  - TypeScript
  - Next.js
  - React
  - NextAuth
  - GitHub API
capabilities:
  - OAuth account integration
  - Paginated API retrieval
  - Retry handling
cover:
  type: image
  approved: true
  title: "Dashboard"
  description: "Your totals, who does not follow you back, and who does. You can unfollow someone without leaving the page."
  src: /projects/github-followers-checker/dashboard.webp
  thumbnail: /projects/github-followers-checker/dashboard-card.webp
  alt: "Dashboard with four totals, a Not Following Back list with Unfollow buttons, a Mutual Follows list and a message confirming an unfollow."
  width: 1600
  height: 927
  caption: "My own account on January 2, 2027. Other people's names and photos are blurred."
media:
  - type: image
    approved: true
    title: "Dashboard"
    description: "Your totals, who does not follow you back, and who does. You can unfollow someone without leaving the page."
    src: /projects/github-followers-checker/dashboard.webp
    narrow:
      src: /projects/github-followers-checker/dashboard-phone.webp
      width: 620
      height: 542
    alt: "Dashboard with four totals, a Not Following Back list with Unfollow buttons, a Mutual Follows list and a message confirming an unfollow."
    width: 1600
    height: 927
    caption: "My own account on January 2, 2027. Other people's names and photos are blurred."
  - type: image
    approved: true
    title: "GitConnect sign-in page"
    description: "The public landing page that comes before GitHub sign-in."
    src: /projects/github-followers-checker/home.webp
    alt: "GitConnect landing page reading Find out who unfollowed you on GitHub, beside a Continue with GitHub panel."
    width: 1600
    height: 1000
    caption: "Captured from the public demo on December 26, 2026. No account was connected."
brief:
  purpose: "See who does not follow you back on GitHub."
  approach: "Sign in with GitHub and it reads both of your lists page by page, then compares them."
  outcome: "A live web app, open source, with retries when GitHub is slow to answer."
---

## Problem and implementation

Explore follower relationships without manually comparing GitHub lists. The reviewed source contains GitHub OAuth configuration, server-side session checks, follower/following API routes, and paginated retrieval. A retry helper uses exponential backoff and excludes authentication failures from retries.

## Engineering judgment

Fetching every page matters when an account has more followers than a single API response contains. Authentication, API failures, and rate limits require explicit handling. The presence of these mechanisms is source evidence, not a security or reliability certification.

## Verification and limits

On January 2, 2027 I used the live app with my own account: sign-in worked, both lists loaded and an unfollow was confirmed. Caching, privacy behavior and GitHub rate limits were not tested. No production impact or performance improvement is claimed.

## Source evidence

[Reviewed API implementation](https://github.com/joemar25/github-followers-checker/blob/64b191dc593bad879ea9c4fc9bd866db9a6f8d94/src/app/api/followers/route.ts). Source review: December 8, 2026. Individual component attribution is not established by this review.
