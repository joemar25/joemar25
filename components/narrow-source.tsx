import { getImageProps, type ImageProps } from "next/image";
import type { ProjectMedia } from "@/lib/project-details.mjs";

/** Phones get the larger-text version of a picture, when one exists. */
export function NarrowSource({
  narrow,
  sizes,
}: {
  narrow: ProjectMedia["narrow"];
  sizes: ImageProps["sizes"];
}) {
  if (!narrow) return null;
  const { props } = getImageProps({ ...narrow, alt: "", sizes });
  return (
    <source
      media="(max-width: 600px)"
      srcSet={props.srcSet ?? props.src}
      sizes={props.sizes}
      width={props.width}
      height={props.height}
    />
  );
}
