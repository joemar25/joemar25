---
title: Entropy AirQuant
summary: An exploration of IoT sensor data and air-quality visualization.
category: Data visualization
repository: "https://github.com/joemar25/Entropy"
demo: "https://entropy-airquant.vercel.app/"
demoStatus: reachable
checked: "2026-12-26"
published: true
classification: Personal
stack:
  - TypeScript
  - Next.js
  - React
  - Recharts
capabilities:
  - Sensor-data visualization
  - Device-oriented interfaces
  - Dashboard composition
featured: true
cover: &cover
  type: image
  approved: true
  title: "Device code entry"
  description: "The dashboard starts by asking for an IoT device code."
  src: /projects/entropy-airquant/home.webp
  alt: "AIRQuant home page with its logo, a device code field and an Access Dashboard button."
  width: 1600
  height: 1000
  caption: "Captured from the public demo on December 26, 2026. No device code was submitted."
media:
  - *cover
  - type: image
    approved: true
    title: "Contaminant reference"
    description: "A searchable reference for the measured conditions and pollutants."
    src: /projects/entropy-airquant/contaminants.webp
    alt: "Contaminant Information page with a search field and expandable entries for temperature, humidity, PM25 and VOC."
    width: 1600
    height: 1000
    caption: "Captured from the public demo on December 26, 2026."
brief:
  purpose: "Make air-quality sensor readings easy to understand."
  approach: "Enter a device code to open charts for temperature, humidity, particles and gases."
  outcome: "A dashboard with device charts and a searchable guide to each pollutant."
---

## Problem and implementation

Present device readings through an air-quality dashboard. The reviewed Entropy source includes device-code submission, readings API routes, chart components, metrics, and loading/error views. Its page metadata identifies NAC - Entropy, matching the title observed at the existing demo URL.

## Engineering focus

The project provides code to discuss chart composition, device selection, and the boundary between readings retrieval and presentation. Source inspection establishes those components; it does not validate sensor calibration, live readings, or authorization behavior.

## Verification and limits

The public demo page responded. Hardware connectivity, authenticated workflows, and deployment-to-commit mapping remain unverified. The previously linked entropy-fullstack repository is an Encore starter and is not used as evidence of this dashboard.

## Source evidence

[Reviewed device-selection implementation](https://github.com/joemar25/Entropy/blob/4715221587333242da3a1178b3b0e40546384eab/src/hooks/device/use-device-code-submission.ts). Source review: December 8, 2026.
