---
title: "Logistics Operations Platform"
summary: "The main system of a logistics company, from client pickup to courier pay."
category: Enterprise web system
classification: Professional
disclosureApproved: true
published: true
featured: true
order: 1
role: "Sole developer."
stack:
  - "PHP"
  - "Laravel"
  - "React"
  - "Inertia.js"
  - "TypeScript"
  - "Tailwind CSS"
capabilities:
  - "Workflow design"
  - "Role-based access"
  - "Financial controls"
  - "Audit history"
brief:
  purpose: "Run pickups, dispatch, deliveries and courier pay in one place instead of separate steps."
  approach: "Each step unlocks the next. Rates lock at dispatch, and payouts need two approvals."
  outcome: "One system covering the whole chain, with a full history for every package."
cover: &cover
  type: diagram
  approved: true
  title: "Six steps in one system"
  description: "From client pickup to courier pay."
  src: /projects/company-work/courier-operations.svg
  narrow:
    src: /projects/company-work/courier-operations-phone.svg
    width: 800
    height: 500
  alt: "Six steps in order: pickup, check, assign, dispatch with the rate locked, deliver, and pay after two approvals."
  width: 1600
  height: 1000
  caption: "Simplified illustration. Company, client and system details are left out."
media:
  - *cover
  - type: diagram
    approved: true
    title: "Under the hood: many teams, one set of rules"
    description: "Access checks, record locks and approvals protect every number."
    src: /projects/company-work/courier-operations-detail.svg
    narrow:
      src: /projects/company-work/courier-operations-detail-phone.svg
      width: 720
      height: 1856
    alt: "Four layers: the people using the system, the main modules, the rules that protect the data, and the work done in the background."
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

The company's old system was no longer maintained and was failing. This one was built from scratch, following the stories of the people who use it every day. [Read how it was rebuilt](/engineering/rebuilding-a-system-alone).

Staff at the main office assign mail packs to couriers as dispatches. The mail packs then go out to each area for delivery. That is why courier assignment is at the center of the system.

The work is shared in general terms. Names, client information and technical details that could identify the company or its systems are left out.

## Engineering highlights

- 43 modules and more than 1,000 automated test files.
- Role-based access to pages and actions.
- Barcode-friendly screens made for fast, repeated scanning.
- If the connection drops mid-session, assignment scans wait in the browser and sync later.
- Pay rates lock at dispatch. Later rate changes do not affect them, and approved exceptions are logged.
- Reports, exports and payouts are built to agree with each other.
