"use client";

import { useRef, useState } from "react";
import { ProductImage } from "./product-image";

/** Swipeable on touch (scroll-snap), thumbnails on desktop. */
export function ProductGallery({ images, alt }: { images: string[]; alt: string }) {
  const [active, setActive] = useState(0);
  const track = useRef<HTMLDivElement>(null);

  function show(i: number) {
    setActive(i);
    const el = track.current;
    if (el) el.scrollTo({ left: (el.scrollWidth / images.length) * i * (getComputedStyle(el).direction === "rtl" ? -1 : 1), behavior: "smooth" });
  }
  function onScroll() {
    const el = track.current;
    if (!el) return;
    setActive(Math.round(Math.abs(el.scrollLeft) / el.clientWidth));
  }

  return (
    <div className="flex flex-col gap-3 lg:flex-row-reverse rtl:lg:flex-row-reverse">
      <div className="relative flex-1">
        <div ref={track} onScroll={onScroll} className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto rounded-3xl bg-subtle">
          {images.map((src, i) => (
            <div key={src} className="relative aspect-square w-full shrink-0 snap-center">
              <ProductImage src={src} alt={`${alt} ${images.length > 1 ? i + 1 : ""}`} fill priority={i === 0} sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
          ))}
        </div>
        {images.length > 1 && (
          <div className="absolute inset-x-0 bottom-1 flex justify-center lg:hidden">
            {images.map((_, i) => (
              <button key={i} onClick={() => show(i)} aria-label={`${i + 1}`} aria-current={i === active} className="grid h-11 w-6 place-items-center">
                <span className={`block h-2 rounded-full transition-all ${i === active ? "w-6 bg-brand" : "w-2 bg-black/30"}`} />
              </button>
            ))}
          </div>
        )}
      </div>
      {images.length > 1 && (
        <div className="hidden gap-2.5 lg:flex lg:flex-col">
          {images.map((src, i) => (
            <button
              key={src}
              onClick={() => show(i)}
              aria-label={`${alt} ${i + 1}`}
              aria-current={i === active}
              className={`relative size-20 overflow-hidden rounded-xl border-2 transition ${i === active ? "border-brand" : "border-transparent opacity-70 hover:opacity-100"}`}
            >
              <ProductImage src={src} alt="" fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
