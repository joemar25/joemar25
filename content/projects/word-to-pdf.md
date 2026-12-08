---
title: Batch Word-to-PDF Conversion
summary: A Python document-conversion utility that preserves input directory structure.
category: Document automation
classification: Personal
stack:
  - Python
  - docx2pdf
  - Microsoft Word
capabilities:
  - Recursive batch processing
  - Directory structure preservation
  - Desktop automation dependencies
repository: "https://github.com/joemar25/Word-to-PDF-Automation-Using-Python-docx2pdf-"
published: true
---

## Problem and implementation

Convert documents across nested folders without manually reproducing the output layout. The source traverses the input tree, derives relative paths, creates matching output directories, and calls docx2pdf for each file.

## Engineering decisions

The conversion library delegates document rendering to Microsoft Word. Environment dependencies are part of the workflow, rather than an assumption that the Python script runs on every host.

## Verification and limits

Source review only; no Word installation or conversion was exercised. The implementation has hard-coded example folders and sends every file to the converter. It does not yet demonstrate extension filtering, per-file recovery, or automated validation. No time-saving metric is claimed.

## Source evidence

[Reviewed implementation](https://github.com/joemar25/Word-to-PDF-Automation-Using-Python-docx2pdf-/blob/be7c41705c7464d95206c0795393f3e769952855/main.py). Source reviewed December 8, 2026.
