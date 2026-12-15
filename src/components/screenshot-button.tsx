"use client";

import { X } from "lucide-react";
import { useRef } from "react";
import { ProductImage } from "./product-image";

/** Thumbnail of a customer's screenshot that opens full size in a native dialog. */
export function ScreenshotButton({ src, label, closeLabel, className = "" }: { src: string; label: string; closeLabel: string; className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" onClick={() => dialog.current?.showModal()} className={`relative block aspect-[4/5] w-full overflow-hidden rounded-xl bg-subtle ${className}`} aria-label={label}>
        <ProductImage src={src} alt={label} fill sizes="(min-width: 1024px) 25vw, 80vw" className="object-cover object-top" />
      </button>
      <dialog
        ref={dialog}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        className="m-auto max-h-[90dvh] w-[min(92vw,480px)] overflow-hidden rounded-2xl bg-card p-0 backdrop:bg-black/70"
      >
        <button type="button" onClick={() => dialog.current?.close()} className="absolute end-2 top-2 z-10 grid size-11 place-items-center rounded-full bg-black/50 text-white" aria-label={closeLabel}>
          <X className="size-5" aria-hidden />
        </button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={label} className="max-h-[90dvh] w-full object-contain" loading="lazy" />
      </dialog>
    </>
  );
}
