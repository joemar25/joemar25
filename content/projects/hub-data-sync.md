---
title: "Hub Data Sync"
summary: "A desktop app that keeps an office database in step with the cloud. Inspired by AWS Database Migration Service."
category: Data synchronization
classification: Professional
disclosureApproved: true
published: true
featured: true
order: 4
role: "Sole developer."
stack:
  - "Rust"
  - "Tauri"
  - "React"
  - "TypeScript"
  - "MySQL"
capabilities:
  - "Two-way synchronization"
  - "Conflict detection"
  - "Resumable processing"
brief:
  purpose: "Let staff using the desktop app keep working on the office server when the internet is poor or down."
  approach: "It copies only approved tables, remembers where it stopped, and can sync one way or both ways."
  outcome: "If both sides change the same record, the newer change wins. If it cannot tell which is newer, a person decides."
cover: &cover
  type: diagram
  approved: true
  title: "Two databases, kept in step"
  description: "Approved data moves between cloud and office."
  src: /projects/company-work/hub-data-sync.svg
  narrow:
    src: /projects/company-work/hub-data-sync-phone.svg
    width: 800
    height: 500
  alt: "Cloud and office databases joined by a sync app with arrows both ways. When both sides change, the newer one wins and a tie goes to a person."
  width: 1600
  height: 1000
  caption: "Simplified illustration. Company, client and system details are left out."
media:
  - *cover
  - type: diagram
    approved: true
    title: "Under the hood: what happens in one sync"
    description: "Every table is approved, compared, copied and checkpointed."
    src: /projects/company-work/hub-data-sync-detail.svg
    narrow:
      src: /projects/company-work/hub-data-sync-detail-phone.svg
      width: 720
      height: 1856
    alt: "Four rows: approving a table, copying it from a checkpoint, deciding which change wins, and recovering from problems."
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

- More than 350 automated tests, including conflict and recovery cases.
- Tables sync only after a person approves each one and its direction.
- Connects to two database servers, one in the office and one in the cloud.
- Copies in small batches. If a connection drops, it continues from a saved checkpoint.
- Writing back to the cloud is off by default.
- Unresolved ties are logged every cycle until someone chooses a side.
- Text is copied exactly; a value that cannot be stored is reported, not altered.
- Limits on how often it checks the cloud keep running costs down.
