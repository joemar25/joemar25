// Rules for Neon Drift. No drawing or browser APIs, so tests can play it.
export const track = { half: 5, columns: 6, spawn: 95 };
export const column = (track.half * 2) / track.columns;
export const blockHalf = 0.78;
export const shipHalf = 0.5;
const reach = 1.5;
const sideSpeed = 16;
export const gemValue = 50;

const paces = {
  full: { start: 22, top: 48, gain: 0.7 },
  calm: { start: 13, top: 22, gain: 0.25 },
};

export const columnX = (index) => (index + 0.5) * column - track.half;

export function createRun(calm = false) {
  const pace = calm ? paces.calm : paces.full;
  return {
    pace,
    x: 0,
    velocity: 0,
    speed: pace.start,
    distance: 0,
    gems: 0,
    score: 0,
    over: false,
    // Negative: the first rows start already partway down the track.
    nextRow: -50,
    gap: 2,
    items: /** @type {{kind: "block" | "gem", x: number, z: number}[]} */ ([]),
  };
}

function addRow(run, random) {
  const z = track.spawn + run.nextRow;
  const width = run.distance < 500 ? 3 : 2;
  // The opening drifts at most two columns a row, so it is always reachable.
  const shift = Math.floor(random() * 5) - 2;
  run.gap = Math.max(0, Math.min(track.columns - width, run.gap + shift));
  for (let index = 0; index < track.columns; index++) {
    const open = index >= run.gap && index < run.gap + width;
    if (!open && random() < 0.75)
      run.items.push({ kind: "block", x: columnX(index), z });
  }
  if (random() < 0.45)
    run.items.push({
      kind: "gem",
      x: columnX(run.gap + Math.floor(random() * width)),
      z,
    });
}

/**
 * Advances a run in place. `steer` is -1 to 1; `aim` is a track position.
 * @param {ReturnType<typeof createRun>} run
 * @param {number} seconds
 * @param {{ steer?: number, aim?: number | null }} input
 * @param {() => number} random
 */
export function advance(run, seconds, { steer = 0, aim = null }, random) {
  if (run.over) return run;
  // A long frame must not carry the ship through a block.
  const step = Math.max(0, Math.min(seconds, 0.05));
  const edge = track.half - shipHalf;
  let wanted = steer * sideSpeed;
  if (!steer && aim !== null)
    wanted = Math.max(-sideSpeed, Math.min(sideSpeed, (aim - run.x) * 14));
  run.velocity += (wanted - run.velocity) * (1 - Math.exp(-step * 18));
  run.x = Math.max(-edge, Math.min(edge, run.x + run.velocity * step));

  run.speed = Math.min(run.pace.top, run.speed + run.pace.gain * step);
  const travel = run.speed * step;
  run.distance += travel;
  run.nextRow -= travel;
  while (run.nextRow <= 0) {
    addRow(run, random);
    run.nextRow += Math.max(18, run.speed * 0.6);
  }

  run.items = run.items.filter((item) => {
    const before = item.z;
    item.z -= travel;
    const touching =
      item.z <= reach &&
      before >= -reach &&
      Math.abs(item.x - run.x) < blockHalf + shipHalf - 0.08;
    if (touching && item.kind === "block") run.over = true;
    if (touching && item.kind === "gem") {
      run.gems += 1;
      return false;
    }
    return item.z > -8;
  });
  run.score = Math.floor(run.distance) + run.gems * gemValue;
  return run;
}

export const bestKey = (calm) =>
  calm ? "neon-drift-best-calm" : "neon-drift-best";
