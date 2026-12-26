---
title: "Courier Mobile App"
summary: "A phone app couriers use to accept dispatches, record deliveries and check their earnings. Delivery updates work without signal."
category: Mobile application
classification: Professional
disclosureApproved: true
published: true
featured: true
order: 2
role: "Sole developer."
stack:
  - "Flutter"
  - "Dart"
  - "SQLite"
  - "Riverpod"
  - "Firebase"
capabilities:
  - "Offline-first storage"
  - "Background sync"
  - "Mobile user experience"
brief:
  purpose: "Let couriers finish deliveries in places with weak or no signal."
  approach: "Scans, photos and signatures are saved on the phone first, then sent when it is back online."
  outcome: "One app covers the courier's day, from accepting a dispatch to requesting pay."
cover: &cover
  type: diagram
  approved: true
  title: "Works without signal"
  description: "Proof of delivery is saved on the phone, then sent."
  src: /projects/company-work/courier-mobile.svg
  narrow:
    src: /projects/company-work/courier-mobile-phone.svg
    width: 800
    height: 500
  alt: "Phone screen with scan, photo and signature steps leading to a save on the phone, then a send when there is signal."
  width: 1600
  height: 1000
  caption: "Simplified illustration. Company, client and system details are left out."
media:
  - *cover
  - type: diagram
    approved: true
    title: "Under the hood: how an update survives a lost signal"
    description: "Saved first, sent once, and closed only with proof from the server."
    src: /projects/company-work/courier-mobile-detail.svg
    narrow:
      src: /projects/company-work/courier-mobile-detail-phone.svg
      width: 720
      height: 1856
    alt: "Three rows: capturing a delivery offline, sending it safely, and what happens when something goes wrong."
    width: 1600
    height: 1100
    caption: "Simplified from the real design. Company, client and system details are left out."
  - type: diagram
    approved: true
    title: "How the four systems fit together"
    description: "The mobile app talks to the web system. Data sync carries branch work between the desktop app and the web system."
    src: /projects/company-work/company-systems.svg
    narrow:
      src: /projects/company-work/company-systems-phone.svg
      width: 800
      height: 500
    alt: "Mobile app linked to the web system. The web system and the desktop app exchange branch work through the data sync app."
    width: 1600
    height: 1000
    caption: "Simplified illustration of four systems built for the same company."
---

## About this case study

Built for a logistics company and shared in general terms. Names, client information and technical details that could identify the company or its systems are left out.

## Engineering highlights

- More than 600 automated tests, including offline and large-data cases.
- Local database with a queue for updates that have not been sent.
- Waiting updates send again when the phone reconnects.
- Barcode scanning, compressed photos, signatures and delivery location.
- Earnings and payout requests, available when online.
- Sign-in details kept in the phone's secure storage.
