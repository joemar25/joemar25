---
title: Date-Based File Organizer
summary: >-
  A Python utility that groups files by modification date across a directory
  tree.
category: File automation
classification: Personal
stack:
  - Python
  - Standard library
capabilities:
  - Recursive filesystem traversal
  - Metadata-based grouping
  - Automation trade-offs
repository: "https://github.com/joemar25/File-Organizer"
published: true
brief:
  purpose: "Tidy a messy folder without sorting files by hand."
  approach: "It looks through every subfolder, groups files by the day they last changed, then moves each group."
  outcome: "One run turns a mixed folder into folders named by date."
cover: &cover
  type: diagram
  approved: true
  title: "Before and after"
  description: "Files from one mixed folder move into folders named by date."
  src: /projects/file-organizer/overview.svg
  alt: "Mixed files on the left, with an arrow to two folders named 2023-12-13 and 2023-12-14."
  width: 1600
  height: 1000
  caption: "Illustration drawn from the source code, with example file names."
media:
  - *cover
---

## Problem and implementation

Organize files by modification date instead of moving them manually. The source walks a directory tree, groups paths by modification date, creates date-named folders, and moves each file with shutil.

## Engineering decisions

Discovery happens before movement, which keeps the traversal separate from the relocation loop. Flattening files into date folders also creates questions about duplicate filenames and reruns.

## Verification and limits

Source-reviewed without running file moves. Collision handling, dry-run behavior, rollback, and recovery are not demonstrated. This is a small automation example, not a claim of production-safe file migration.

## Source evidence

[Reviewed implementation](https://github.com/joemar25/File-Organizer/blob/2b8a8c8de6fe976e43768bf9a0d87f335f81d628/__init__.py). Source reviewed December 8, 2026.
