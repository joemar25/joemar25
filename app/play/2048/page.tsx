import type { Metadata } from "next";
import { GamePage } from "@/components/game-page";
import { MergeGame } from "@/components/merge-game";
import { findGame } from "@/lib/games";

const game = findGame("2048");
export const metadata: Metadata = { title: game.name, description: game.line };

export default function Page() {
  return (
    <GamePage slug="2048">
      <MergeGame />
    </GamePage>
  );
}
