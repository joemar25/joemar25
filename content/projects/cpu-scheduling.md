---
title: CPU Scheduling Simulator
summary: A C academic implementation exploring scheduling and process wait times.
category: Operating systems
classification: Academic
stack:
  - C
role: Implementation author named in the public source header.
capabilities:
  - Process and queue modeling
  - Scheduling trade-offs
  - Wait-time calculations
repository: >-
  https://github.com/joemar25/Operating-System-CPU-Scheduling-Implementation-in-C
published: true
brief:
  purpose: "Show how an operating system decides which program gets the processor next."
  approach: "The same jobs run through four classic rules, then each job's wait and finish time is worked out."
  outcome: "A from-scratch C program that compares all four rules side by side."
cover:
  type: diagram
  approved: true
  title: "Four schedules compared"
  description: "The same four jobs under four scheduling rules."
  src: /projects/cpu-scheduling/overview.svg
  alt: "Timeline of four numbered jobs under first come, shortest first, priority and Round Robin scheduling."
  width: 1600
  height: 1000
---

## Problem and implementation

Compare how scheduling policies affect processes. The source defines process/queue structures and routines for first-come-first-served, non-preemptive shortest-job-first, priority scheduling, and Round Robin.

## Engineering focus

The implementation provides material for explaining arrivals, burst times, completion times, and waiting/turnaround calculations. These are academic simulations, not operating-system scheduler changes.

## Verification and limits

Source reviewed; no compiler or runtime validation was performed. Boundary inputs, allocation behavior, scheduling correctness, and output calculations still need a reproducible test suite. No performance or correctness guarantee is claimed.

## Source evidence

[Reviewed implementation](https://github.com/joemar25/Operating-System-CPU-Scheduling-Implementation-in-C/blob/a7df4e3738493c788f2b957a0de80997cc8f91d1/CPU%20Scheduling/main.c). Source reviewed December 8, 2026.
