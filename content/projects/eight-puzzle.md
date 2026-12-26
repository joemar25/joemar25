---
title: 8-Puzzle Search Algorithms
summary: An academic C++ comparison of A* and iterative deepening search.
category: Algorithms
classification: Academic
stack:
  - C++
role: Co-author of a three-person academic project; credited in the source header.
capabilities:
  - State-space modeling
  - Heuristic search
  - Path reconstruction
repository: "https://github.com/joemar25/8-Puzzle"
published: true
brief:
  purpose: "Find out how much a good hint helps a computer solve a sliding puzzle."
  approach: "A* tries the most promising board first. Iterative deepening tries every path, a little deeper each round."
  outcome: "Both find the same 12-move answer on the hard board. A* explores 22 boards; the other explores 9,638."
cover:
  type: diagram
  approved: true
  title: "Hard board, solved"
  description: "The hard starting board and its solution."
  src: /projects/eight-puzzle/overview.svg
  alt: "Two sliding-puzzle boards joined by an arrow labeled 12 moves, A* search."
  width: 1600
  height: 1000
---

## Problem and implementation

Explore paths from a starting tile arrangement to a goal state. The source contains puzzle-state classes, parent links, A* and iterative deepening routines, preset boards, and solution-path output.

## Engineering focus

The project provides a concrete basis for discussing state representation, search order, heuristics, and reconstructing a result. It also includes timing output for experiments.

## Verification and limits

Reviewed source and its three-author attribution. Individual algorithm ownership has not been established. The program was not compiled or run in this review; completeness, optimality, memory behavior, and timing comparisons remain unverified. No benchmark result is published.

## Source evidence

[Reviewed implementation](https://github.com/joemar25/8-Puzzle/blob/5df33bb333a1f7012da047f9d6e939ed506e7def/main.cpp). Source reviewed December 8, 2026.
