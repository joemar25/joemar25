// Small ports of the published academic programs, used to draw them step by step.
// tests/algorithm-lab.test.mjs pins results from the compiled originals.

/** @typedef {{ id: number, burst: number, priority: number }} Job */
/** @typedef {{ id: number, start: number, end: number }} Segment */
/** @typedef {{ segments: Segment[], waits: Record<number, number>, turnarounds: Record<number, number>, averageWait: number, averageTurnaround: number }} Schedule */
/** @typedef {{ values: number[], active: number[] }} SortFrame */
/** @typedef {{ boards: number[][], moves: string[], expanded: number }} PuzzleResult */

/** @type {Job[]} */
export const sampleJobs = [
  { id: 1, burst: 8, priority: 2 },
  { id: 2, burst: 4, priority: 4 },
  { id: 3, burst: 9, priority: 1 },
  { id: 4, burst: 5, priority: 3 },
];
export const sampleQuantum = 3;

/**
 * Every job arrives at time 0, the case all four original routines handle alike.
 * @param {"fcfs" | "sjf" | "priority" | "rr"} policy
 * @param {Job[]} jobs
 * @param {number} quantum
 * @returns {Schedule}
 */
export function schedule(policy, jobs, quantum = sampleQuantum) {
  if (policy === "rr" && !(quantum > 0))
    throw new Error("Round Robin needs a positive time slice");
  const queue = [...jobs].sort((a, b) => a.id - b.id);
  if (policy === "sjf") queue.sort((a, b) => a.burst - b.burst);
  if (policy === "priority") queue.sort((a, b) => a.priority - b.priority);
  const left = queue.map((job) => job.burst);
  /** @type {Segment[]} */
  const segments = [];
  let time = 0;
  while (left.some((value) => value > 0)) {
    queue.forEach((job, index) => {
      if (left[index] <= 0) return;
      const run =
        policy === "rr" ? Math.min(quantum, left[index]) : left[index];
      const last = segments.at(-1);
      if (last?.id === job.id) last.end += run;
      else segments.push({ id: job.id, start: time, end: time + run });
      left[index] -= run;
      time += run;
    });
  }
  /** @type {Record<number, number>} */
  const waits = {};
  /** @type {Record<number, number>} */
  const turnarounds = {};
  for (const job of jobs) {
    const end = segments.findLast((segment) => segment.id === job.id)?.end ?? 0;
    turnarounds[job.id] = end;
    waits[job.id] = end - job.burst;
  }
  /** @param {Record<number, number>} record */
  const mean = (record) =>
    Object.values(record).reduce((sum, value) => sum + value, 0) / jobs.length;
  return {
    segments,
    waits,
    turnarounds,
    averageWait: mean(waits),
    averageTurnaround: mean(turnarounds),
  };
}

/**
 * One frame per comparison or write, so the four methods can be raced fairly.
 * @param {"insertion" | "merge" | "quick" | "heap"} method
 * @param {number[]} input
 * @param {() => number} random picks quick sort's pivot
 * @returns {SortFrame[]}
 */
export function sortFrames(method, input, random = Math.random) {
  const a = [...input];
  /** @type {SortFrame[]} */
  const frames = [{ values: [...a], active: [] }];
  /** @param {number[]} active */
  const mark = (...active) => frames.push({ values: [...a], active });
  /** @param {number} i @param {number} j */
  const swap = (i, j) => {
    if (i === j) return;
    [a[i], a[j]] = [a[j], a[i]];
    mark(i, j);
  };

  function insertion() {
    for (let i = 1; i < a.length; i++) {
      const key = a[i];
      let j = i;
      while (j > 0) {
        mark(j - 1, j);
        if (a[j - 1] <= key) break;
        a[j] = a[j - 1];
        a[j - 1] = key;
        mark(j - 1);
        j--;
      }
    }
  }
  /** @param {number} low @param {number} high */
  function merge(low, high) {
    if (low >= high) return;
    const middle = Math.floor((low + high) / 2);
    merge(low, middle);
    merge(middle + 1, high);
    const left = a.slice(low, middle + 1);
    const right = a.slice(middle + 1, high + 1);
    let i = 0;
    let j = 0;
    /** @type {number[]} */
    const merged = [];
    while (i < left.length && j < right.length) {
      mark(low + i, middle + 1 + j);
      merged.push(left[i] <= right[j] ? left[i++] : right[j++]);
    }
    merged.push(...left.slice(i), ...right.slice(j));
    merged.forEach((value, offset) => {
      a[low + offset] = value;
      mark(low + offset);
    });
  }
  /** @param {number} low @param {number} high */
  function quick(low, high) {
    if (low >= high) return;
    swap(high, low + Math.floor(random() * (high - low + 1)));
    let index = low;
    for (let i = low; i < high; i++) {
      mark(i, high);
      if (a[i] < a[high]) swap(i, index++);
    }
    swap(high, index);
    quick(low, index - 1);
    quick(index + 1, high);
  }
  /** @param {number} length @param {number} index */
  function heapify(length, index) {
    let largest = index;
    for (const child of [2 * index + 1, 2 * index + 2]) {
      if (child >= length) continue;
      mark(largest, child);
      if (a[child] > a[largest]) largest = child;
    }
    if (largest !== index) {
      swap(index, largest);
      heapify(length, largest);
    }
  }
  if (method === "insertion") insertion();
  else if (method === "merge") merge(0, a.length - 1);
  else if (method === "quick") quick(0, a.length - 1);
  else {
    for (let i = Math.floor(a.length / 2) - 1; i >= 0; i--)
      heapify(a.length, i);
    for (let i = a.length - 1; i > 0; i--) {
      swap(0, i);
      heapify(i, 0);
    }
  }
  frames.push({ values: [...a], active: [] });
  return frames;
}

/** Average processor seconds at N = 100,000, from the project README. */
export const recordedSortTimes = {
  shuffled: { insertion: 3.5818, merge: 0.014, quick: 0.0114, heap: 0.0172 },
  sorted: { insertion: 0, merge: 0.0134, quick: 0.0266, heap: 0.0374 },
};

export const puzzleGoal = [1, 2, 3, 8, 0, 4, 7, 6, 5];
/** Starting boards built into the original program; 0 is the gap. */
export const puzzleStarts = {
  easy: [1, 3, 4, 8, 6, 2, 7, 0, 5],
  medium: [2, 8, 1, 0, 4, 3, 7, 6, 5],
  hard: [2, 8, 1, 4, 6, 3, 7, 5, 0],
};

/** @typedef {{ board: number[], move: string, depth: number, parent: PuzzleNode | null, score: number }} PuzzleNode */

/** Total steps each tile is away from home. @param {number[]} board */
export function tileDistance(board) {
  return board.reduce((sum, tile, at) => {
    if (tile === 0) return sum;
    const home = puzzleGoal.indexOf(tile);
    return (
      sum +
      Math.abs(Math.floor(at / 3) - Math.floor(home / 3)) +
      Math.abs((at % 3) - (home % 3))
    );
  }, 0);
}

/** @param {PuzzleNode} node @returns {PuzzleNode[]} in the original order */
function neighbours(node) {
  const gap = node.board.indexOf(0);
  const row = Math.floor(gap / 3);
  const column = gap % 3;
  /** @type {[string, boolean, number][]} */
  const moves = [
    ["Up", row > 0, -3],
    ["Left", column > 0, -1],
    ["Down", row < 2, 3],
    ["Right", column < 2, 1],
  ];
  return moves
    .filter(([, allowed]) => allowed)
    .map(([move, , offset]) => {
      const board = [...node.board];
      board[gap] = board[gap + offset];
      board[gap + offset] = 0;
      const depth = node.depth + 1;
      return {
        board,
        move,
        depth,
        parent: node,
        score: depth + tileDistance(board),
      };
    });
}

/** @param {PuzzleNode} goal @param {number} expanded @returns {PuzzleResult} */
function path(goal, expanded) {
  /** @type {PuzzleNode[]} */
  const nodes = [];
  /** @type {PuzzleNode | null} */
  let node = goal;
  while (node) {
    nodes.unshift(node);
    node = node.parent;
  }
  return {
    boards: nodes.map((step) => step.board),
    moves: nodes.slice(1).map((step) => step.move),
    expanded,
  };
}

const isGoal = (/** @type {number[]} */ board) =>
  board.every((tile, at) => tile === puzzleGoal[at]);

/**
 * @param {"astar" | "ids"} method
 * @param {number[]} start
 * @returns {PuzzleResult}
 */
export function solvePuzzle(method, start) {
  if (![0, 1, 2, 3, 4, 5, 6, 7, 8].every((tile) => start.includes(tile)))
    throw new Error("A puzzle needs tiles 0 to 8");
  /** @type {PuzzleNode} */
  const root = {
    board: start,
    move: "",
    depth: 0,
    parent: null,
    score: tileDistance(start),
  };
  let expanded = 0;
  for (let limit = 0; limit <= 31; limit++) {
    const open = [root];
    const closed = new Set();
    while (open.length) {
      // The original list grows at the front; ties go to the newest board.
      let pick = open.length - 1;
      if (method === "astar")
        for (let i = pick - 1; i >= 0; i--)
          if (open[i].score < open[pick].score) pick = i;
      const [node] = open.splice(pick, 1);
      if (method === "ids" && node.depth > limit) continue;
      closed.add(node.board.join(""));
      if (isGoal(node.board)) return path(node, expanded);
      expanded++;
      for (const next of neighbours(node))
        if (!closed.has(next.board.join(""))) open.push(next);
    }
    if (method === "astar") break;
  }
  throw new Error("No solution found");
}
