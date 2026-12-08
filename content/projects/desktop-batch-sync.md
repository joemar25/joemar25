---
title: ITMS Desktop App
summary: Unpublished case-study structure; evidence and contribution details required.
category: Case study
classification: Professional
published: false
stack:
  - C#
  - .NET
  - WPF
capabilities:
  - Batch image uploads
  - Persistent upload queues
  - File integrity verification
  - Progress and recovery workflows
---

Unpublished case-study material. Active evidence and publication acceptance: PORT-011; professional disclosure: PORT-001. Selected source was privately reviewed December 9, 2026; disclosure, individual contribution, runtime validation, and media acceptance remain open. Keep confidential evidence outside this repository.

## Owner-described purpose

A C# desktop application for batch image uploads, file synchronization, and operational automation. This case study covers the ITMS Desktop App separately from ITMS DMS (Syncker).

## Source-reviewed engineering

- A WPF application with a separate .NET core library.
- Locally staged image batches and a persistent pending-upload journal.
- Upload progress states and recovery of interrupted work after restart.
- Destination size/hash verification and reuse of a previously verified copy during retry.
- Duplicate filename checks within a batch and locks around concurrent queue changes.
- Audit recording and failure feedback when delivery or tracking does not complete.

These are source observations, not a claim of passing runtime tests, measured processing capacity, or production impact. Test modules exist; they were not executed during this portfolio review.

## Repository review required

The private repository's application manifest, uploader, and local queue were inspected. Full history, access control, complete background/UI behavior, deployment, and broader synchronization claims still need review. No private source link or operational details are intended for publication.

- Establish business context and individual contributions.
- Trace batch selection, image processing, upload progress, status management, and background work.
- Verify error handling, partial failures, cancellation, retry/restart behavior, and duplicate-upload handling where implemented.
- Review credentials, file access, transport security, and data integrity.
- Collect resource/performance evidence and operational benefits without inventing capacity or time savings.
- Prepare approved desktop screenshots and a GIF/video demonstrating batch operations with synthetic files.

## Shared case-study evidence

Use the [case-study contract](../../docs/content/authoring.md) for business context, individual contributions, architecture, decisions, AI assistance where applicable, security, reliability, tests, verified impact, approved media, and permitted links. Omit unsupported claims and empty media. No metrics or company assets are approved here.
