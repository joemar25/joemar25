---
title: "Logistics Desktop App"
summary: "A Windows app for main office staff to assign mail packs to couriers, upload image batches and check records without internet."
category: Desktop application
classification: Professional
disclosureApproved: true
published: true
featured: true
order: 3
role: "Sole developer."
stack:
  - "C#"
  - ".NET"
  - "WPF"
  - "MySQL"
capabilities:
  - "Offline courier assignment"
  - "Batch image uploading"
  - "Image validation"
  - "Durable queues"
brief:
  purpose: "Keep office work moving when the internet is down."
  approach: "The app connects to a server inside the office, so staff can keep working without internet. When the connection is back, the data sync app brings the office and the cloud up to date."
  outcome: "Three daily jobs in one app: courier assignment, batch uploading and validation."
cover: &cover
  type: diagram
  approved: true
  title: "Three jobs, no internet needed"
  description: "Assign, upload and validate without internet."
  src: /projects/company-work/courier-desktop.svg
  narrow:
    src: /projects/company-work/courier-desktop-phone.svg
    width: 800
    height: 500
  alt: "Assign, upload and validate all save at the office. The work goes to the main system when connected."
  width: 1600
  height: 1000
  caption: "Simplified illustration. Company, client and system details are left out."
media:
  - *cover
  - type: diagram
    approved: true
    title: "Under the hood: three jobs, step by step"
    description: "Each job saves safely first, then proves the result."
    src: /projects/company-work/courier-desktop-detail.svg
    narrow:
      src: /projects/company-work/courier-desktop-detail-phone.svg
      width: 720
      height: 1856
    alt: "Three rows showing the steps of courier assignment, batch uploading and validation, then the protections they share."
    width: 1600
    height: 1100
    caption: "Simplified from the real design. Company, client and system details are left out."
  - type: diagram
    approved: true
    title: "How the four systems fit together"
    description: "The mobile app talks to the web system. Data sync carries work between the desktop app and the web system."
    src: /projects/company-work/company-systems.svg
    narrow:
      src: /projects/company-work/company-systems-phone.svg
      width: 800
      height: 500
    alt: "Mobile app linked to the web system. The web system and the desktop app exchange work through the data sync app."
    width: 1600
    height: 1000
    caption: "Simplified illustration of four systems built for the same company."
---

## About this case study

Built for a logistics company and shared in general terms. Names, client information and technical details that could identify the company or its systems are left out.

## Engineering highlights

- More than 250 automated tests, including restart and retry cases.
- Courier assignment: scan or search accounts, with the rate and operator recorded at save.
- Batch uploading: images are saved on the computer, sent with automatic retry, then compared with the original.
- Validation: staff check images against records and flag problems for review.
- Interrupted uploads continue after a restart.
- It connects to a database server on the office's own network, so sign-in works without internet too.
- Each user sees only the tools their role allows.
