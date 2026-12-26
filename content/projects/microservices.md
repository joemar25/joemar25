---
title: Microservices exploration
summary: >-
  A NestJS service scaffold exploring course message handlers and protocol
  contracts.
category: Architecture exploration
repository: "https://github.com/joemar25/Q-MICROSERVICES"
published: true
classification: Proof of concept
stack:
  - TypeScript
  - NestJS
  - Protocol Buffers
capabilities:
  - Service decomposition exploration
  - Message-pattern handlers
featured: false
brief:
  purpose: "Learn how one app can be split into small services."
  approach: "A gateway and a course service live side by side, with a shared contract describing their messages."
  outcome: "The structure and contract are in place. The two services are not connected yet."
cover: &cover
  type: diagram
  approved: true
  title: "What is built so far"
  description: "Two separate services and the contract they are meant to share."
  src: /projects/microservices/overview.svg
  alt: "API gateway and course service boxes with a dotted gap marked not connected yet, above a shared course contract."
  width: 1600
  height: 1000
  caption: "Illustration drawn from the source code."
media:
  - *cover
---

## Scope

A TypeScript/NestJS exploration with separate API-gateway and course application folders, message-pattern decorators, and a Protocol Buffers contract.

## Implemented and unfinished

The reviewed course service returns placeholder strings. The course entry point starts an HTTP application, and the gateway module does not register a downstream transport client. The protocol file and installed gRPC packages therefore do not establish working end-to-end gRPC communication.

## Verification and limits

Reviewed source and dependency metadata only; no services were started and no distributed workflow was tested. This is an architecture learning project, with persistence, transport wiring, validation, and meaningful integration tests still to demonstrate.

## Source evidence

[Reviewed service implementation](https://github.com/joemar25/Q-MICROSERVICES/blob/614685ebaf1cacadc019253a86de5d2e272cb708/apps/course/src/course/course.service.ts). Reviewed December 8, 2026.
