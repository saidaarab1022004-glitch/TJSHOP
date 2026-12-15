import Image, { type ImageProps } from "next/image";

/** next/image that skips optimization for SVG placeholders (real photos still get resized and converted to AVIF/WebP). */
export function ProductImage(props: ImageProps) {
  const isSvg = typeof props.src === "string" && props.src.endsWith(".svg");
  return <Image {...props} unoptimized={isSvg || props.unoptimized} alt={props.alt} />;
}
