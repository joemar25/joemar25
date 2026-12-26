---
title: Sorting Algorithm Experiments
summary: >-
  A C++ academic project timing insertion, merge, quick and heap sort on
  generated inputs.
category: Algorithms
classification: Academic
stack:
  - C++
capabilities:
  - Algorithm implementation
  - Input generation
  - Experimental comparison
role: Co-author of a three-person academic project; credited in the project README.
repository: "https://github.com/joemar25/CS111-Sorting-Algorithms-Mid-Term"
published: true
brief:
  purpose: "Find out how much the choice of sorting method matters."
  approach: "Four methods sort the same numbers, and the program times each one."
  outcome: "On 100,000 shuffled numbers, insertion sort averaged 3.58 seconds. Quick sort averaged 0.011."
cover:
  type: diagram
  approved: true
  title: "Merge sort in three stages"
  description: "Mixed bars become two sorted halves, then one sorted row."
  src: /projects/sorting-algorithms/overview.svg
  alt: "Three bar groups showing mixed numbers, two sorted halves and a fully sorted row."
  width: 1600
  height: 1000
---

## Problem and implementation

Study sorting behavior using insertion, merge, quick and heap sort implementations. The reviewed source includes randomized and ordered input generation, array copying, and output helpers.

## Engineering focus

Keeping an original input while running alternative algorithms is useful when discussing fair comparisons. Experimental claims still need repeatable inputs, compiler settings, correctness checks, and recorded measurements.

## Verification and limits

The timings shown are averages the team recorded in the project README. The computer used was not recorded, so they compare the four methods with each other and are not a benchmark. The animation is a rewrite for this website that follows the same steps.

## Source evidence

[Reviewed implementation](https://github.com/joemar25/CS111-Sorting-Algorithms-Mid-Term/blob/e03df74bfa83a9737779be5fc8dbaf7c51bcb7e1/Project.cpp). Source reviewed December 8, 2026.
