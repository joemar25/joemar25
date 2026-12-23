import type { Metadata } from "next";
import { GameList } from "@/components/game-page";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = {
  title: "Play",
  description: "Small browser games: Snake, 2048, Neon Drift and tic-tac-toe.",
};

export default function Play() {
  return (
    <>
      <PageIntro label="THE BREAK ROOM" title="Pick a game.">
        <p>Free, quick, and no sign-up. Best scores stay in your browser.</p>
      </PageIntro>
      <div className="game-menu">
        <GameList />
      </div>
    </>
  );
}
