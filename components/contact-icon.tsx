export type IconKind = "mail" | "github" | "linkedin" | "resume";

export function ContactIcon({ kind }: { kind: IconKind }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {kind === "mail" ? (
        <>
          <rect x="3" y="5" width="18" height="14" rx="3" />
          <path className="glyph-flap" d="m4 7 8 6 8-6" />
        </>
      ) : kind === "github" ? (
        <>
          <path className="glyph-tail" d="M9 19c-4 1-4-2-6-2" />
          <path d="M15 21v-3.4c0-1 .1-1.5-.5-2 3.4-.4 6.5-1.6 6.5-6A4.7 4.7 0 0 0 19.7 6c.1-.4.6-2-.2-3.5 0 0-1.3-.4-4.3 1.6a15 15 0 0 0-7 0C5.2 2.1 4 2.5 4 2.5 3.2 4 3.7 5.6 3.8 6A4.7 4.7 0 0 0 2.5 9.6c0 4.4 3.1 5.6 6.5 6-.5.4-.5 1-.5 2V21" />
        </>
      ) : kind === "linkedin" ? (
        <>
          <rect x="3" y="3" width="18" height="18" rx="4" />
          <path d="M7.5 10v7M11 17v-7" />
          <path className="glyph-dot" d="M7.5 7v.1" />
          <path
            className="glyph-draw"
            pathLength="1"
            d="M11 13a3 3 0 0 1 6 0v4"
          />
        </>
      ) : (
        <>
          <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
          <path d="M14 3v6h6" />
          <path className="glyph-draw" pathLength="1" d="M8 13h8" />
          <path className="glyph-draw" pathLength="1" d="M8 17h5" />
        </>
      )}
    </svg>
  );
}
