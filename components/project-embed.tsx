"use client";

import { ResourceLink } from "@/components/resource-link";

import { useState } from "react";

export function ProjectEmbed({ src, title }: { src: string; title: string }) {
  const [loaded, setLoaded] = useState(false);
  return loaded ? (
    <iframe
      src={src}
      title={title}
      loading="lazy"
      allow="fullscreen; picture-in-picture"
      allowFullScreen
      sandbox="allow-scripts allow-same-origin allow-presentation"
      referrerPolicy="no-referrer"
    />
  ) : (
    <div className="embed-prompt">
      <p>
        Load this video from{" "}
        {new URL(src).hostname.includes("vimeo") ? "Vimeo" : "YouTube"}.
      </p>
      <button className="button" type="button" onClick={() => setLoaded(true)}>
        Load {title}
      </button>
      <ResourceLink className="text-link" href={src}>
        Open video directly ↗
      </ResourceLink>
    </div>
  );
}
