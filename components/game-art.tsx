import type { GameSlug } from "@/lib/games";

/** Small still of each game for the picker. Decorative. */
export function GameArt({ slug }: { slug: GameSlug }) {
  return (
    <svg className="game-art" viewBox="0 0 160 100" aria-hidden="true">
      {slug === "snake" ? (
        <>
          <path
            className="art-line"
            d="M30 72h36V46h40V28"
            strokeWidth="13"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle className="art-ink" cx="106" cy="28" r="8" />
          <circle className="art-accent" cx="132" cy="28" r="6" />
        </>
      ) : slug === "2048" ? (
        [
          [46, 16, "2"],
          [82, 16, "4"],
          [46, 52, "8"],
          [82, 52, "16"],
        ].map(([x, y, label], index) => (
          <g key={label}>
            <rect
              className="art-fill"
              x={x}
              y={y}
              width="32"
              height="32"
              rx="5"
              opacity={0.2 + index * 0.12}
            />
            <text
              className="art-ink"
              x={Number(x) + 16}
              y={Number(y) + 21}
              textAnchor="middle"
              fontSize="14"
              fontWeight="700"
            >
              {label}
            </text>
          </g>
        ))
      ) : slug === "neon-drift" ? (
        <>
          <circle className="art-fill" cx="80" cy="36" r="17" />
          <path
            className="art-line"
            d="M0 46h160M74 46 22 100M86 46l52 54M80 46v54M46 62h68M28 82h104"
            strokeWidth="1.5"
          />
          <path className="art-ink" d="m80 68 11 18H69z" />
        </>
      ) : (
        <>
          <path
            className="art-line"
            d="M68 16v68M92 16v68M46 38h68M46 62h68"
            strokeWidth="2"
          />
          <path
            className="art-stroke"
            d="m51 21 12 12m0-12L51 33M74 44l12 12m0-12L74 56"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle
            className="art-stroke"
            cx="103"
            cy="27"
            r="7"
            strokeWidth="3"
          />
        </>
      )}
    </svg>
  );
}
