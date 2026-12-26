import assert from "node:assert/strict";
import test from "node:test";
import {
  puzzleGoal,
  puzzleStarts,
  sampleJobs,
  schedule,
  solvePuzzle,
  sortFrames,
} from "../lib/algorithm-lab.mjs";

// Expected values come from compiling and running the published C and C++ files.
// The C program needed spare memory: it writes just past its process array.
test("schedules match the original C program", () => {
  const expected = {
    fcfs: [[0, 8, 12, 21], 10.25, 16.75],
    sjf: [[9, 0, 17, 4], 7.5, 14],
    priority: [[9, 22, 0, 17], 12, 18.5],
    rr: [[15, 12, 17, 16], 15, 21.5],
  };
  for (const [policy, [waits, wait, turnaround]] of Object.entries(expected)) {
    const plan = schedule(policy, sampleJobs);
    assert.deepEqual(Object.values(plan.waits), waits, policy);
    assert.equal(plan.averageWait, wait, policy);
    assert.equal(plan.averageTurnaround, turnaround, policy);
    let time = 0;
    for (const segment of plan.segments) {
      assert.equal(segment.start, time, `${policy}: no gaps or overlaps`);
      time = segment.end;
    }
    assert.equal(time, 26);
  }
  assert.throws(() => schedule("rr", sampleJobs, 0), /time slice/);
});

test("every sorting method ends sorted without losing a number", () => {
  const inputs = [
    [],
    [1],
    [2, 1],
    [3, 3, 1, 3],
    [1, 2, 3, 4, 5],
    [9, 7, 5, 3, 1],
    [15, 4, 21, 9, 1, 18, 12, 24, 6, 20, 3, 14],
  ];
  for (const method of ["insertion", "merge", "quick", "heap"])
    for (const input of inputs) {
      const before = [...input];
      const frames = sortFrames(method, input, () => 0.4);
      assert.deepEqual(
        frames.at(-1).values,
        [...input].sort((a, b) => a - b),
        `${method} ${input}`,
      );
      assert.deepEqual(input, before, "input is left alone");
    }
  const ordered = Array.from({ length: 24 }, (_, index) => index);
  const steps = (method) => sortFrames(method, ordered, () => 0.4).length;
  for (const method of ["merge", "quick", "heap"])
    assert.ok(steps("insertion") < steps(method), method);
});

test("puzzle searches match the original C++ program", () => {
  const expected = {
    easy: [5, 5, 107],
    medium: [9, 15, 993],
    hard: [12, 22, 9638],
  };
  for (const [level, [moves, astar, ids]] of Object.entries(expected)) {
    const a = solvePuzzle("astar", puzzleStarts[level]);
    const b = solvePuzzle("ids", puzzleStarts[level]);
    assert.deepEqual([a.moves.length, a.expanded], [moves, astar], level);
    assert.deepEqual([b.moves.length, b.expanded], [moves, ids], level);
    assert.deepEqual(a.boards.at(-1), puzzleGoal);
    a.boards.slice(1).forEach((board, index) => {
      const changed = board.filter((tile, at) => tile !== a.boards[index][at]);
      assert.equal(changed.length, 2, "one tile slides at a time");
      assert.ok(changed.includes(0));
    });
  }
  assert.throws(() => solvePuzzle("astar", [1, 2, 3]), /tiles 0 to 8/);
});
