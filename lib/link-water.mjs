/** @typedef {{ x: number, y: number }} Point */
/** @typedef {{ left: number, top: number, right: number, bottom: number }} Bounds */

/** Nearest point on the perimeter, including when the target is inside it.
 * @param {Bounds} box
 * @param {Point} point
 * @returns {Point}
 */
function perimeter(box, point) {
  const x = Math.max(box.left, Math.min(box.right, point.x));
  const y = Math.max(box.top, Math.min(box.bottom, point.y));
  if (x !== point.x || y !== point.y) return { x, y };
  const edges = [
    { x: box.left, y },
    { x: box.right, y },
    { x, y: box.top },
    { x, y: box.bottom },
  ];
  return edges.reduce((nearest, edge) =>
    Math.hypot(edge.x - x, edge.y - y) <
    Math.hypot(nearest.x - x, nearest.y - y)
      ? edge
      : nearest,
  );
}

/** A sliding attachment and soft water waves outside the label's bounds.
 * @param {Bounds} label
 * @param {Point} end
 * @param {number} time Animation time in milliseconds.
 * @param {number} radius Link corner radius in pixels.
 */
export function waterTether(label, end, time, radius = 0) {
  const clear = {
    left: label.left - 10,
    right: label.right + 10,
    top: label.top - 10,
    bottom: label.bottom + 10,
  };
  const lead = perimeter(clear, end);
  const r = Math.min(
    radius,
    (label.right - label.left) / 2,
    (label.bottom - label.top) / 2,
  );
  const core = {
    x: Math.max(label.left + r, Math.min(label.right - r, end.x)),
    y: Math.max(label.top + r, Math.min(label.bottom - r, end.y)),
  };
  const span = Math.hypot(end.x - core.x, end.y - core.y);
  const start =
    r && span
      ? {
          x: core.x + ((end.x - core.x) / span) * r,
          y: core.y + ((end.y - core.y) / span) * r,
        }
      : perimeter(label, end);
  const dx = end.x - lead.x;
  const dy = end.y - lead.y;
  const length = Math.hypot(dx, dy);
  const amplitude = Math.min(5, length / 9);
  const points = Array.from({ length: 17 }, (_, index) => {
    const t = index / 16;
    const wave =
      Math.sin(Math.PI * t) *
      (Math.sin(t * Math.PI * 4 - time / 230) +
        Math.sin(t * Math.PI * 2 + time / 370) / 2) *
      amplitude;
    const point = {
      x: lead.x + dx * t - (dy / (length || 1)) * wave,
      y: lead.y + dy * t + (dx / (length || 1)) * wave,
    };
    // Push waves off the label before smoothing them into a continuous stream.
    if (
      point.x > clear.left &&
      point.x < clear.right &&
      point.y > clear.top &&
      point.y < clear.bottom
    )
      return perimeter(clear, point);
    return point;
  });
  const pair = (/** @type {Point} */ point) =>
    `${point.x.toFixed(2)} ${point.y.toFixed(2)}`;
  // The short lead joins the visible outline; only the waves use extra clearance.
  let path = `M${pair(start)}L${pair(lead)}`;
  for (let i = 1; i < points.length - 1; i += 1) {
    const point = points[i];
    const next = points[i + 1];
    path += `Q${pair(point)} ${pair({ x: (point.x + next.x) / 2, y: (point.y + next.y) / 2 })}`;
  }
  path += `L${pair(end)}`;
  return { start, points: [start, ...points], path };
}
