import type { ReactNode } from "react";
import Link from "next/link";
import { GameArt } from "@/components/game-art";
import { findGame, games, type GameSlug } from "@/lib/games";

export function GameList({ except }: { except?: GameSlug }) {
  return (
    <ul className="game-list">
      {games
        .filter((game) => game.slug !== except)
        .map((game) => (
          <li key={game.slug}>
            <Link className="game-card" href={`/play/${game.slug}`}>
              <GameArt slug={game.slug} />
              <span>
                <strong>{game.name}</strong>
                <span>{game.line}</span>
              </span>
            </Link>
          </li>
        ))}
    </ul>
  );
}

export function GamePage({
  slug,
  children,
}: {
  slug: GameSlug;
  children: ReactNode;
}) {
  const game = findGame(slug);
  return (
    <div className="game-page">
      <div className="game-main">
        <Link className="back-link text-link" href="/play">
          ← All games
        </Link>
        <h1>{game.name}</h1>
        {children}
        {game.help && <p className="game-help">{game.help}</p>}
      </div>
      <aside className="game-more" aria-labelledby="more-games">
        <h2 id="more-games">Play something else</h2>
        <GameList except={slug} />
      </aside>
    </div>
  );
}
