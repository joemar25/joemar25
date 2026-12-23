import type { Metadata } from "next";
import { GamePage } from "@/components/game-page";
import { SnakeGame } from "@/components/snake-game";
import { findGame } from "@/lib/games";

const game = findGame("snake");
export const metadata: Metadata = { title: game.name, description: game.line };

export default function Page() {
  return (
    <GamePage slug="snake">
      <SnakeGame />
    </GamePage>
  );
}
