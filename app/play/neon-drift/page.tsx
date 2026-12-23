import type { Metadata } from "next";
import { GamePage } from "@/components/game-page";
import { NeonDrift } from "@/components/neon-drift";
import { findGame } from "@/lib/games";

const game = findGame("neon-drift");
export const metadata: Metadata = { title: game.name, description: game.line };

export default function Page() {
  return (
    <GamePage slug="neon-drift">
      <NeonDrift />
    </GamePage>
  );
}
