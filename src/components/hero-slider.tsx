import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Carousel } from "./carousel";

export interface Slide {
  image?: string;
  eyebrow: string;
  title: string;
  text: string;
  cta: string;
  href: string;
  /** Where the photo's subject sits, so the text never covers it. */
  position?: string;
}

/**
 * Homepage hero. Server-rendered slides inside a swipeable carousel:
 * on phones each slide is a rounded card with the next one peeking in, so it is obvious it swipes;
 * on desktop it is full width and auto-advances (with pause), never on touch screens.
 */
export function HeroSlider({ slides, label, dir }: { slides: Slide[]; label: string; dir: string }) {
  const Arrow = dir === "rtl" ? ArrowLeft : ArrowRight;
  return (
    <section className="bg-bg pt-3 lg:bg-night lg:pt-0">
      <Carousel
        label={label}
        autoplay={6500}
        controls="overlay"
        trackClass="gap-3 scroll-px-4 px-4 lg:gap-0 lg:scroll-px-0 lg:px-0"
        slideClass="w-[90%] sm:w-[70%] lg:w-full"
      >
        {slides.map((s, i) => (
          <div key={s.title} className="relative flex min-h-[460px] items-end overflow-hidden rounded-3xl bg-night sm:min-h-[480px] lg:h-[560px] lg:min-h-0 lg:items-center lg:rounded-none">
            {s.image && (
              <Image
                src={s.image}
                alt=""
                fill
                priority={i === 0}
                fetchPriority={i === 0 ? "high" : "auto"}
                sizes="(min-width: 1024px) 100vw, (min-width: 640px) 70vw, 90vw"
                className="object-cover"
                style={{ objectPosition: s.position ?? "center" }}
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/5 lg:bg-gradient-to-l lg:from-transparent lg:via-black/40 lg:to-black/80 rtl:lg:bg-gradient-to-r" />
            <div className="relative mx-auto w-full max-w-7xl px-5 pb-20 pt-10 sm:px-8 lg:px-6 lg:pb-0 lg:pt-0">
              <div className="max-w-xl text-white">
                <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-md">
                  <span className="size-1.5 rounded-full bg-star" aria-hidden />
                  {s.eyebrow}
                </p>
                <h2 className="text-[28px] font-extrabold leading-[1.2] tracking-tight sm:text-4xl lg:text-[54px] lg:leading-[1.12]">{s.title}</h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-white/85 sm:text-base lg:mt-4 lg:text-lg">{s.text}</p>
                <Link
                  href={s.href}
                  className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-accent px-6 text-[15px] font-bold text-accent-fg shadow-lg shadow-black/25 transition hover:brightness-110 active:scale-[0.98] lg:h-13 lg:px-7"
                >
                  {s.cta}
                  <Arrow className="size-4" aria-hidden />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </Carousel>
    </section>
  );
}
