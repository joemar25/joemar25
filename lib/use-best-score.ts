import { useSyncExternalStore } from "react";
import { readBest } from "@/lib/best-score.mjs";

function watchStorage(notify: () => void) {
  window.addEventListener("storage", notify);
  return () => window.removeEventListener("storage", notify);
}

/** Reads the stored best on every render; zero while rendering on the server. */
export function useBestScore(key: string) {
  return useSyncExternalStore(
    watchStorage,
    () => readBest(key),
    () => 0,
  );
}
