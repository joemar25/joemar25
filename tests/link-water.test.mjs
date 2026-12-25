import assert from "node:assert/strict";
import { test } from "node:test";
import { waterTether } from "../lib/link-water.mjs";

const label = { left: 100, top: 100, right: 220, bottom: 150 };

test("water source slides to the nearest edge or corner as the icon moves", () => {
  for (const [end, expected] of [
    [
      { x: 160, y: 40 },
      { x: 160, y: 90 },
    ],
    [
      { x: 160, y: 220 },
      { x: 160, y: 160 },
    ],
    [
      { x: 30, y: 120 },
      { x: 90, y: 120 },
    ],
    [
      { x: 300, y: 120 },
      { x: 230, y: 120 },
    ],
    [
      { x: 300, y: 220 },
      { x: 230, y: 160 },
    ],
  ]) {
    const { start, points } = waterTether(label, end, 0);
    assert.deepEqual(start, expected);
    assert.deepEqual(points[0], start);
    assert.deepEqual(points.at(-1), end);
  }
});

test("the smoothed water stream clears the label throughout a full orbit", () => {
  function outside(point) {
    assert.ok(
      point.x <= label.left - 4 ||
        point.x >= label.right + 4 ||
        point.y <= label.top - 4 ||
        point.y >= label.bottom + 4,
      `Stream entered the label clearance: ${JSON.stringify(point)}`,
    );
  }
  for (let angle = 0; angle < 360; angle += 5) {
    const end = {
      x: 160 + Math.cos((angle * Math.PI) / 180) * 110,
      y: 125 + Math.sin((angle * Math.PI) / 180) * 85,
    };
    for (const time of [0, 230, 700, 1400]) {
      const { path } = waterTether(label, end, time);
      assert.doesNotMatch(path, /NaN|Infinity/);
      let previous;
      for (const command of path.matchAll(/([MQL])([^MQL]+)/g)) {
        const values = command[2].trim().split(/\s+/).map(Number);
        const next = { x: values.at(-2), y: values.at(-1) };
        if (previous) {
          for (let step = 0; step <= 20; step += 1) {
            const t = step / 20;
            const u = 1 - t;
            outside(
              command[1] === "Q"
                ? {
                    x:
                      u * u * previous.x +
                      2 * u * t * values[0] +
                      t * t * next.x,
                    y:
                      u * u * previous.y +
                      2 * u * t * values[1] +
                      t * t * next.y,
                  }
                : {
                    x: u * previous.x + t * next.x,
                    y: u * previous.y + t * next.y,
                  },
            );
          }
        }
        previous = next;
      }
    }
  }
});

test("water ripples change over time, with finite geometry at zero length", () => {
  const end = { x: 300, y: 200 };
  assert.notEqual(
    waterTether(label, end, 0).path,
    waterTether(label, end, 500).path,
  );
  const still = waterTether(label, { x: 230, y: 120 }, 500);
  assert.doesNotMatch(still.path, /NaN|Infinity/);
  assert.ok(still.points.every((point) => point.x === 230 && point.y === 120));
});
