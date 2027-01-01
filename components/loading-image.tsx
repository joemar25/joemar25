"use client";

import Image, { type ImageProps } from "next/image";
import { useCallback, useState } from "react";

/** An image whose surrounding <picture> shows a placeholder until it loads. */
export function LoadingImage({ alt, ...props }: ImageProps) {
  const [loading, setLoading] = useState(true);
  // A cached image can finish before React attaches the load handler.
  const ref = useCallback((image: HTMLImageElement | null) => {
    if (image?.complete) setLoading(false);
  }, []);
  return (
    <Image
      {...props}
      ref={ref}
      alt={alt}
      data-loading={loading || undefined}
      onLoad={() => setLoading(false)}
      onError={() => setLoading(false)}
    />
  );
}
