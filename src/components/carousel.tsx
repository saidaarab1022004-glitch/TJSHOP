"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useI18n } from "@/lib/i18n/client";

type Props = {
  children: ReactNode;
  label: string;
  /** Width classes for each slide, e.g. "w-[88%] lg:w-full". */
  slideClass?: string;
  /** Classes for the scrolling track (gap, padding). */
  trackClass?: string;
  /** Auto-advance interval in ms. Desktop with a mouse only, never on touch (Baymard), and never with reduced motion. */
  autoplay?: number;
  /** "overlay" puts the controls on top of the slides (hero); "below" puts them under the track. */
  controls?: "overlay" | "below";
};

/**
 * Swipeable carousel built on native scroll-snap: the slide follows the finger, works in RTL,
 * and costs almost no JavaScript. Slide content can be server-rendered and passed as children.
 */
export function Carousel({ children, label, slideClass = "w-full", trackClass = "", autoplay, controls = "below" }: Props) {
  const { t } = useI18n();
  const slides = Children.toArray(children);
  const track = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);
  const rtl = t.dir === "rtl";
  const count = slides.length;

  // The slide that is most visible is the active one.
  useEffect(() => {
    const root = track.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && e.intersectionRatio >= 0.6) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { root, threshold: [0.6] },
    );
    items.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [count]);

  const goTo = useCallback(
    (i: number) => {
      const root = track.current;
      const el = items.current[(i + count) % count];
      if (!root || !el) return;
      const style = getComputedStyle(root);
      const pad = parseFloat(rtl ? style.scrollPaddingRight : style.scrollPaddingLeft) || 0;
      const r = root.getBoundingClientRect();
      const e = el.getBoundingClientRect();
      const delta = rtl ? e.right - r.right + pad : e.left - r.left - pad;
      root.scrollBy({ left: delta, behavior: "smooth" });
    },
    [count, rtl],
  );

  useEffect(() => {
    if (!autoplay) return;
    const desktop = window.matchMedia("(min-width: 1024px) and (hover: hover)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setPlaying(desktop && !calm);
  }, [autoplay]);
  useEffect(() => {
    if (!autoplay || !playing || paused || count < 2) return;
    const id = setInterval(() => goTo(active + 1), autoplay);
    return () => clearInterval(id);
  }, [autoplay, playing, paused, active, goTo, count]);

  if (count === 0) return null;
  const overlay = controls === "overlay";
  const arrow = overlay
    ? "grid size-11 place-items-center rounded-full bg-black/35 text-white backdrop-blur-md transition hover:bg-black/55"
    : "grid size-11 place-items-center rounded-full border border-line bg-card text-fg shadow-sm transition hover:border-brand disabled:opacity-40";

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div ref={track} className={`no-scrollbar flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain ${trackClass}`}>
        {slides.map((slide, i) => (
          <div
            key={i}
            ref={(el) => { items.current[i] = el; }}
            data-index={i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${count}`}
            className={`shrink-0 snap-start ${slideClass}`}
          >
            {slide}
          </div>
        ))}
      </div>

      {count > 1 && (
        <div className={overlay ? "pointer-events-none absolute inset-x-0 bottom-3 mx-auto flex max-w-7xl items-center justify-between px-6 lg:bottom-5" : "mt-3 flex items-center justify-between gap-3"}>
          <div className={`pointer-events-auto flex items-center ${overlay ? "rounded-full bg-black/30 px-1 backdrop-blur-md" : ""}`}>
            {slides.map((_, i) => (
              <button key={i} type="button" onClick={() => goTo(i)} aria-label={`${i + 1} / ${count}`} aria-current={i === active} className="grid h-11 w-7 place-items-center">
                <span className={`block h-2 rounded-full transition-all duration-300 ${i === active ? `w-6 ${overlay ? "bg-white" : "bg-brand"}` : `w-2 ${overlay ? "bg-white/50" : "bg-line"}`}`} />
              </button>
            ))}
          </div>
          <div className="pointer-events-auto flex items-center gap-2">
            {autoplay && (
              <button type="button" onClick={() => setPlaying((p) => !p)} className={`${arrow} hidden lg:grid`} aria-label={playing ? "pause" : "play"}>
                {playing ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
              </button>
            )}
            <button type="button" onClick={() => goTo(active - 1)} className={`${arrow} ${overlay ? "max-lg:hidden" : ""}`} aria-label="previous">
              <ChevronLeft className="size-5 rtl:rotate-180" aria-hidden />
            </button>
            <button type="button" onClick={() => goTo(active + 1)} className={`${arrow} ${overlay ? "max-lg:hidden" : ""}`} aria-label="next">
              <ChevronRight className="size-5 rtl:rotate-180" aria-hidden />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
