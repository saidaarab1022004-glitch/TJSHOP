"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useI18n } from "@/lib/i18n/client";

/** Horizontal, swipeable row with scroll-snap and arrow buttons on larger screens. Works in RTL and LTR. */
export function Rail({ children, label }: { children: ReactNode; label: string }) {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const [progress, setProgress] = useState({ size: 1, at: 0 });
  const rtl = t.dir === "rtl";

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const pos = Math.abs(el.scrollLeft); // scrollLeft is negative in RTL
    setEdges({ start: pos < 8, end: pos + el.clientWidth >= el.scrollWidth - 8 });
    const size = Math.min(1, el.clientWidth / el.scrollWidth);
    setProgress({ size, at: el.scrollWidth > el.clientWidth ? (pos / (el.scrollWidth - el.clientWidth)) * (1 - size) : 0 });
  }, []);
  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const scroll = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * (rtl ? -1 : 1) * el.clientWidth * 0.85, behavior: "smooth" });
  };
  const btn = "absolute top-[38%] z-10 hidden size-11 -translate-y-1/2 place-items-center rounded-full border border-line bg-card shadow-lg transition hover:border-brand disabled:opacity-0 md:grid";

  return (
    <div className="relative" role="region" aria-label={label}>
      <div ref={ref} onScroll={update} className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:scroll-px-6 sm:gap-5 sm:px-6">
        {children}
      </div>
      <button onClick={() => scroll(-1)} disabled={edges.start} className={`${btn} -start-3`} aria-label="previous">
        <ChevronLeft className="size-5 rtl:rotate-180" aria-hidden />
      </button>
      <button onClick={() => scroll(1)} disabled={edges.end} className={`${btn} -end-3`} aria-label="next">
        <ChevronRight className="size-5 rtl:rotate-180" aria-hidden />
      </button>
      {progress.size < 1 && (
        <div className="mx-auto mt-3 h-1 w-24 overflow-hidden rounded-full bg-line md:hidden" aria-hidden>
          <div className="h-full rounded-full bg-brand transition-[margin] duration-150" style={{ width: `${progress.size * 100}%`, marginInlineStart: `${progress.at * 100}%` }} />
        </div>
      )}
    </div>
  );
}

export function RailItem({ children }: { children: ReactNode }) {
  return <div className="w-[46%] shrink-0 snap-start sm:w-[31%] lg:w-[23%]">{children}</div>;
}
