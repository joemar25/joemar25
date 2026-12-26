import { CpuLab } from "@/components/cpu-lab";
import { PuzzleLab, type PuzzleRun } from "@/components/puzzle-lab";
import { SortingLab } from "@/components/sorting-lab";
import { puzzleStarts, solvePuzzle } from "@/lib/algorithm-lab.mjs";
import "./project-lab.css";

function solve(start: number[]): PuzzleRun {
  const { boards, moves, expanded } = solvePuzzle("astar", start);
  return {
    boards,
    moves,
    astar: expanded,
    ids: solvePuzzle("ids", start).expanded,
  };
}

const puzzles = {
  easy: solve(puzzleStarts.easy),
  medium: solve(puzzleStarts.medium),
  hard: solve(puzzleStarts.hard),
};

/** Interactive explanation for projects whose output is an algorithm. */
export function ProjectLab({ slug }: { slug: string }) {
  const lab =
    slug === "cpu-scheduling" ? (
      <CpuLab />
    ) : slug === "sorting-algorithms" ? (
      <SortingLab />
    ) : slug === "eight-puzzle" ? (
      <PuzzleLab runs={puzzles} />
    ) : null;
  if (!lab) return null;
  return (
    <section className="lab" aria-labelledby="lab-title">
      <h2 id="lab-title">See it work</h2>
      {lab}
    </section>
  );
}
