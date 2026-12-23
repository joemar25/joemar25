/** Stored values are untrusted: anything but a sane whole number is zero. */
export function parseBest(value) {
  return /^\d{1,7}$/.test(value ?? "") ? Number(value) : 0;
}

export function readBest(key) {
  try {
    return parseBest(localStorage.getItem(key));
  } catch {
    return 0;
  }
}

/** Keeps the higher score. Blocked storage only means it is not remembered. */
export function saveBest(key, score) {
  const before = readBest(key);
  const record = score > before;
  if (record) {
    try {
      localStorage.setItem(key, String(score));
    } catch {
      // Nothing to do.
    }
  }
  return { best: Math.max(before, score), record };
}
