import type { Metadata } from "next";
import { GamePage } from "@/components/game-page";
import { BreakRoom } from "@/components/break-room";
import { findGame } from "@/lib/games";

const game = findGame("tic-tac-toe");
export const metadata: Metadata = { title: game.name, description: game.line };

export default function Page() {
  return (
    <GamePage slug="tic-tac-toe">
      <BreakRoom />
    </GamePage>
  );
}
