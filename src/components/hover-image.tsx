"use client";

import { useEffect, useRef, useState } from "react";
import { ProductImage } from "./product-image";

/**
 * Second product photo shown on hover (desktop). It is only requested after the card is first hovered
 * with a mouse, so product grids don't download two photos per card on page load.
 * Listens on the closest `.group` (the whole card), since the card's link overlay covers this element.
 */
export function HoverImage({ src }: { src: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    const card = ref.current?.closest(".group");
    if (!card || armed) return;
    const arm = (e: Event) => (e as PointerEvent).pointerType === "mouse" && setArmed(true);
    card.addEventListener("pointerenter", arm);
    return () => card.removeEventListener("pointerenter", arm);
  }, [armed]);
  return (
    <span ref={ref} className="absolute inset-0 hidden opacity-0 transition duration-500 md:block md:group-hover:opacity-100" aria-hidden>
      {armed && <ProductImage src={src} alt="" fill sizes="(min-width: 1024px) 23vw, 33vw" className="object-cover" />}
    </span>
  );
}
