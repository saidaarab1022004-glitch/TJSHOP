"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n/client";

/** One message at a time, rotating every 4.5s; pauses on hover/focus. Calmer than a marquee and readable on phones. */
export function AnnouncementBar() {
  const { t } = useI18n();
  const msgs = t.announcement;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setI((n) => (n + 1) % msgs.length), 4500);
    return () => clearInterval(id);
  }, [paused, msgs.length]);
  const go = (d: number) => setI((n) => (n + d + msgs.length) % msgs.length);
  return (
    <div
      className="zellige bg-night text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="mx-auto flex h-10 max-w-7xl items-center justify-between gap-2 px-2 sm:px-6">
        <button onClick={() => go(-1)} className="grid size-10 place-items-center rounded-full text-white/70 hover:text-white" aria-label="previous">
          <ChevronLeft className="size-4 rtl:rotate-180" aria-hidden />
        </button>
        <p key={i} className="animate-fade-in truncate text-center text-[13px] font-medium" aria-live="polite">
          <span className="me-2 text-star" aria-hidden>✦</span>
          {msgs[i]}
        </p>
        <button onClick={() => go(1)} className="grid size-10 place-items-center rounded-full text-white/70 hover:text-white" aria-label="next">
          <ChevronRight className="size-4 rtl:rotate-180" aria-hidden />
        </button>
      </div>
    </div>
  );
}
