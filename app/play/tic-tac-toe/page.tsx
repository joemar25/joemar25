import type { Metadata } from "next";
import { GamePage } from "@/components/game-page";
import { TicTacToe } from "@/components/tic-tac-toe";
import { findGame } from "@/lib/games";

const game = findGame("tic-tac-toe");
export const metadata: Metadata = { title: game.name, description: game.line };

export default function Page() {
  return (
    <GamePage slug="tic-tac-toe">
      <TicTacToe />
    </GamePage>
  );
}
