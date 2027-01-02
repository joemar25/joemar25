---
title: GitHub Followers Checker
summary: See who does not follow you back on GitHub, and unfollow them from the same page.
category: Web application
repository: "https://github.com/joemar25/github-followers-checker"
demo: "https://github-followers-checker.vercel.app/"
demoStatus: reachable
checked: "2027-01-02"
demoNote: "I signed in with my own account and unfollowing worked. It needs a GitHub account."
published: true
classification: Personal
stack:
  - TypeScript
  - Next.js
  - React
  - NextAuth
  - SWR
  - Tailwind CSS
  - GitHub API
capabilities:
  - Sign-in with GitHub, without a separate password
  - Totals for followers, following, not following back and mutual follows
  - Two lists with ten people per page and links to their GitHub profiles
  - Unfollow with progress, confirmation and error messages
  - Lists that refresh every minute while the page is open
  - Retries when GitHub does not answer, with longer waits each time
  - Light and dark themes, a loading layout and a built-in guide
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
    title: "Unfollow without leaving the page"
    description: "The button shows the work in progress. When GitHub confirms, the person leaves the list and the totals change."
    src: /projects/github-followers-checker/unfollow.webp
    narrow:
      src: /projects/github-followers-checker/unfollow-phone.webp
      width: 780
      height: 1240
    alt: "Light dashboard with one Unfollow button showing a spinner and the word Unfollowing."
    width: 1600
    height: 1000
    caption: "Captured on January 2, 2027 from a local run with made-up accounts. It also shows the light theme."
  - type: image
    approved: true
    title: "Mutual follows"
    description: "People who follow you back are kept in their own list, ten at a time."
    src: /projects/github-followers-checker/mutual.webp
    narrow:
      src: /projects/github-followers-checker/mutual-phone.webp
      width: 780
      height: 1240
    alt: "Dark dashboard showing the second page of the Mutual Follows list."
    width: 1600
    height: 1000
    caption: "Captured on January 2, 2027 from a local run with made-up accounts."
  - type: image
    approved: true
    title: "Sign in with GitHub"
    description: "There is no separate account or password. On larger screens, a moving network drawn in code follows the pointer."
    src: /projects/github-followers-checker/sign-in.webp
    narrow:
      src: /projects/github-followers-checker/sign-in-phone.webp
      width: 780
      height: 1240
    alt: "GitConnect sign-in page with a Continue with GitHub button beside an animated network."
    width: 1600
    height: 1000
    caption: "Captured on January 2, 2027. No account was connected."
  - type: image
    approved: true
    title: "Built-in guide"
    description: "Explains how to connect, what the lists mean, how to unfollow, and how the GitHub sign-in is kept."
    src: /projects/github-followers-checker/guide.webp
    narrow:
      src: /projects/github-followers-checker/guide-phone.webp
      width: 780
      height: 1240
    alt: "GitConnect Docs page with a table of contents and the Getting Started section."
    width: 1600
    height: 1000
    caption: "Captured on January 2, 2027."
  - type: diagram
    approved: true
    title: "How it works"
    description: "From signing in to unfollowing. The app has no database of its own."
    src: /projects/github-followers-checker/how-it-works.svg
    narrow:
      src: /projects/github-followers-checker/how-it-works-phone.svg
      width: 720
      height: 1812
    alt: "Four steps: sign in with GitHub, read both lists through the app server, compare them, and unfollow with a confirmation."
    width: 1600
    height: 1128
  - type: diagram
    approved: true
    title: "Reading every page"
    description: "GitHub sends at most 100 people at a time, so large accounts need many requests."
    src: /projects/github-followers-checker/reading-pages.svg
    narrow:
      src: /projects/github-followers-checker/reading-pages-phone.svg
      width: 720
      height: 1368
    alt: "The first page tells the app how many pages there are, and the rest are requested together. A failed page is tried again after 1, 2 and 4 seconds."
    width: 1600
    height: 860
brief:
  purpose: "See who does not follow you back on GitHub."
  approach: "Sign in with GitHub and it reads both of your lists page by page, then compares them."
  outcome: "A live web app I use on my own account. The source code can be read on GitHub."
---

## Problem and implementation

GitHub shows who follows you and who you follow, but not who is missing from one list. The app reads both lists and compares them by username.

The pages and the server part are one Next.js app. The browser does not ask GitHub for the lists itself. It asks the app's own server, which calls GitHub with the signed-in person's permission. The app asks for two permissions: reading the profile, and managing follows.

## Engineering judgment

- GitHub returns up to 100 people per request. The first answer says how many pages exist, so the rest are requested together instead of one after another.
- A failed page is tried again up to three times, waiting 1, 2 and then 4 seconds. An expired sign-in or a reached limit is not tried again, because waiting a few seconds would not help.
- A person leaves the list only after GitHub confirms the unfollow. If it fails, a message appears and the list is read again.
- People are removed one at a time. There is no button to unfollow everyone.

## Verification and limits

On January 2, 2027 I used the live app with my own account: sign-in worked, both lists loaded and an unfollow was confirmed. The other screens were captured from a local run with made-up accounts. GitHub rate limits and a security review were not covered, and the project has no automated tests yet. No production impact or performance improvement is claimed.

## Source evidence

[Reviewed API implementation](https://github.com/joemar25/github-followers-checker/blob/64b191dc593bad879ea9c4fc9bd866db9a6f8d94/src/app/api/followers/route.ts). Source reviewed again on January 2, 2027. Individual component attribution is not established by this review.
