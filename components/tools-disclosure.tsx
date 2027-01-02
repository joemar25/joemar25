"use client";

import { useId, useState, type ReactNode } from "react";

export function ToolsDisclosure({
  preview,
  children,
}: {
  preview: ReactNode;
  children: ReactNode;
}) {
  const [expanded, setExpanded] = useState(false);
  const panelId = useId();

  return (
    <div className="tools-disclosure" data-expanded={expanded}>
      <div className="section-heading">
        <h2>Tools I use</h2>
        <button
          type="button"
          className="text-link tools-toggle"
          aria-expanded={expanded}
          aria-controls={panelId}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Show less" : "View all tools"}
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      </div>
      <div className="tools-preview" inert={expanded} aria-hidden={expanded}>
        <div className="tools-preview-content">{preview}</div>
      </div>
      <div
        className="tools-panel"
        id={panelId}
        inert={!expanded}
        aria-hidden={!expanded}
      >
        <div className="tools-panel-content">{children}</div>
      </div>
    </div>
  );
}
