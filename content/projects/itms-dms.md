---
title: ITMS DMS (Syncker)
summary: Unpublished case-study structure; evidence and contribution details required.
category: Case study
classification: Professional
published: false
stack:
  - Rust
  - Tauri
  - MySQL
capabilities:
  - Bidirectional database synchronization
  - Conflict detection and review
  - Deferred retry workflows
---

Unpublished case-study material. Active evidence and publication acceptance: PORT-011; professional disclosure: PORT-001. Selected source was privately reviewed December 9, 2026; disclosure, individual contribution, runtime validation, and media acceptance remain open. Keep confidential evidence outside this repository.

## Owner-described purpose

A Rust/Tauri desktop database synchronization application inspired by AWS DMS. The source implements reconciliation in both directions within a synchronization cycle. This is a separate flagship from the C# ITMS Desktop App. The owner's phrase “simultaneous bidirectional” does not establish atomic writes across both databases, real-time replication, or a measured latency guarantee.

## Source-reviewed engineering

- A Rust backend and Tauri desktop application boundary.
- MySQL database access and separate pull/push reconciliation paths.
- Detection and recording of conflicting row changes for review instead of silently choosing a winner.
- Directional progress tracking and guards against advancing beyond unresolved conflicts or incomplete fetches.
- Deferred retry processing that checks the current synchronization permissions before attempting work.
- Bounded concurrent table work, cancellation checks, and synchronization status recording.

These are source observations, not a claim of passing integration tests or production guarantees. Tests and failure-path modules exist; they were not executed during this portfolio review.

## Repository review required

The private repository's manifest and selected synchronization, conflict, and retry modules were inspected. Full history, credential handling, deployment configuration, supported-version coverage, and loop prevention still need review before broader claims. No private source link or operational details are intended for publication.

- Establish motivation and permitted hybrid cloud/on-premise use cases.
- Trace synchronization architecture, change detection, supported databases, and consistency guarantees.
- Verify whether conflict resolution, synchronization loop prevention, retries, connection failure recovery, and checkpoints exist; describe actual behavior and known limits.
- Review credential handling, transport security, data integrity, and resource usage without exposing infrastructure identifiers.
- Obtain test evidence for simultaneous writes, conflicts, repeated changes, disconnection/reconnection, and recovery.
- Prepare approved desktop screenshots and a GIF/video showing changes in both directions using synthetic data. Label conceptual diagrams as conceptual.
- Measure throughput/latency only with a recorded workload, method, environment, date, and limitations.

## Shared case-study evidence

Use the [case-study contract](../../docs/content/authoring.md) for business context, individual contributions, architecture, decisions, AI assistance where applicable, security, reliability, tests, verified impact, approved media, and permitted links. Omit unsupported claims and empty media. No metrics or company assets are approved here.
