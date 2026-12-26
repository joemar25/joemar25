---
title: "Field Inspection App"
summary: "A phone app for farm inspectors. Walk around a field to measure it, complete the form, collect signatures and send everything together."
category: Mobile application
classification: Professional
disclosureApproved: true
published: true
order: 5
role: "Built most of the location, sync and file export features."
stack:
  - "Flutter"
  - "Dart"
  - "Firebase"
  - "Mapbox"
capabilities:
  - "Location tracking and area measurement"
  - "File exchange with an office server"
  - "Digital forms and signatures"
brief:
  purpose: "Let an inspector measure a field and finish the report on one phone."
  approach: "The inspector walks the field edge. The app records the path, works out the area and packs it with the signed form."
  outcome: "Assignment, map, form, signatures and submission in one place."
cover: &cover
  type: diagram
  approved: true
  title: "Walk the field, get the area"
  description: "The path becomes a measured shape, then part of the report."
  src: /projects/company-work/field-inspection.svg
  narrow:
    src: /projects/company-work/field-inspection-phone.svg
    width: 800
    height: 500
  alt: "A walked field boundary beside three steps: measure, complete the form and send one package."
  width: 1600
  height: 1000
  caption: "Simplified illustration. Client and system details are left out."
media:
  - *cover
  - type: diagram
    approved: true
    title: "Under the hood: from assignment to submission"
    description: "Each inspection moves through three stages."
    src: /projects/company-work/field-inspection-detail.svg
    narrow:
      src: /projects/company-work/field-inspection-detail-phone.svg
      width: 720
      height: 1600
    alt: "Three rows: getting assignments, measuring the field from a walk, then checking, packing and sending the result."
    width: 1600
    height: 924
    caption: "Simplified from the real design. Client and system details are left out."
---

## About this case study

Professional work shared in general terms. Names, client information and technical details that could identify the client are left out.
