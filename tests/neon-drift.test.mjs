import assert from "node:assert/strict";
import { test } from "node:test";
import { parseBest } from "../lib/best-score.mjs";
import {
  advance,
  bestKey,
  blockHalf,
  columnX,
  createRun,
  gemValue,
  shipHalf,
  track,
} from "../lib/neon-drift.mjs";

function seeded(seed) {
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 2 ** 32;
  };
}
const columns = Array.from({ length: track.columns }, (_, i) => columnX(i));

/** Steers for the nearest column that the next row leaves open. */
function bot(run) {
  const blocks = run.items.filter((i) => i.kind === "block" && i.z > -1.6);
  if (!blocks.length) return run.x;
  const next = Math.min(...blocks.map((block) => block.z));
  const row = blocks.filter((block) => block.z - next < 1);
  return columns
    .filter((x) => !row.some((block) => Math.abs(block.x - x) < 0.1))
    .sort((a, b) => Math.abs(a - run.x) - Math.abs(b - run.x))[0];
}

test("every run stays winnable at full and calm speed", () => {
  for (const calm of [false, true])
    for (let seed = 1; seed <= 20; seed++) {
      const run = createRun(calm);
      const random = seeded(seed);
      for (let i = 0; i < 60 * 90 && !run.over; i++)
        advance(run, 1 / 60, { aim: bot(run) }, random);
      assert.equal(run.over, false, `calm ${calm}, seed ${seed}`);
      assert.equal(run.speed <= run.pace.top, true);
    }
});

test("blocks end a run, even across a long frame, and an ended run is frozen", () => {
  const run = createRun();
  run.items = [{ kind: "block", x: 0, z: 2.5 }];
  advance(run, 5, {}, () => 1);
  assert.equal(run.over, true);
  const { distance } = run;
  advance(run, 1, {}, () => 1);
  assert.equal(run.distance, distance);

  const near = createRun();
  near.items = [{ kind: "block", x: blockHalf + shipHalf, z: 1 }];
  advance(near, 0.05, {}, () => 1);
  assert.equal(near.over, false);
});

test("diamonds score once and are removed", () => {
  const run = createRun();
  run.items = [{ kind: "gem", x: 0, z: 1 }];
  advance(run, 0.02, {}, () => 1);
  advance(run, 0.02, {}, () => 1);
  assert.equal(run.gems, 1);
  assert.equal(run.score, Math.floor(run.distance) + gemValue);
});

test("steering stays on the track and keys override the pointer", () => {
  const run = createRun();
  for (let i = 0; i < 120; i++) {
    run.items = [];
    advance(run, 1 / 60, { steer: 1, aim: -5 }, () => 1);
  }
  assert.equal(run.x, track.half - shipHalf);
});

test("stored best scores are validated and separate per mode", () => {
  assert.equal(parseBest("120"), 120);
  for (const bad of [null, "", "-1", "1e9", "12.5", "99999999", "<b>"])
    assert.equal(parseBest(bad), 0);
  assert.notEqual(bestKey(true), bestKey(false));
});
