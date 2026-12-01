"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { TestimonialsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { prefersReducedMotion } from "@/components/ui/reducedMotion";
import { sidePadding } from "@/components/ui/sectionSpace";
import { fill } from "@/components/ui/text";

/** "Neha Kapoor" → "NK" */
const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

const arrowClass =
  "grid size-11 place-items-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-white)] text-[var(--color-graphite)] transition-[background-color,border-color,color,opacity] duration-300 hover:border-[var(--color-brass)] hover:bg-[var(--color-brass)] hover:text-[var(--color-white)] disabled:pointer-events-none disabled:opacity-40 lg:size-[4rem] lg:border-[0.0625rem]";

/**
 * The reviews in a row that scrolls sideways and snaps card by card (so it can be swiped on touch screens); the arrows
 * move it one card, the dots jump to a card. The number of dots is the number of places the row can stop at (5 reviews,
 * 3 on screen → 3 dots), measured from the cards' real width, so it follows the screen size.
 */
export const TestimonialsCarousel = ({ data }: { data: TestimonialsData }) => {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const [stops, setStops] = useState(data.items.length);

  /** width of one card plus the gap after it */
  const step = useCallback(() => {
    const el = track.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return 1;
    return first.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0");
  }, []);

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const style = getComputedStyle(el);
    const gap = parseFloat(style.columnGap || "0");
    const inner = el.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    const perView = Math.max(1, Math.round((inner + gap) / step()));
    const count = Math.max(1, data.items.length - perView + 1);
    const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 2;
    setStops(count);
    setIndex(atEnd ? count - 1 : Math.min(count - 1, Math.round(el.scrollLeft / step())));
  }, [data.items.length, step]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    el.addEventListener("scroll", measure, { passive: true });
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", measure);
    };
  }, [measure]);

  const goTo = (target: number) => {
    track.current?.scrollTo({ left: Math.max(0, target) * step(), behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  return (
    <div data-reveal className="mt-8 lg:mt-[3.4rem]">
      <ul
        ref={track}
        className={`flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 pb-6 [scrollbar-width:none] sm:scroll-px-6 md:scroll-px-8 md:gap-5 lg:scroll-px-[8rem] lg:gap-[2.4rem] lg:pb-[1.6rem] [&::-webkit-scrollbar]:hidden ${sidePadding}`}
      >
        {data.items.map((item) => (
          <li
            key={item.id}
            className="flex w-[86%] shrink-0 snap-start sm:w-[62%] md:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-4.8rem)/3)]"
          >
            <figure className="flex w-full flex-col overflow-hidden rounded-lg bg-[var(--color-white)] shadow-[0_1.4rem_3rem_-2.4rem_var(--color-shadow-strong)] lg:rounded-[0.8rem]">
              <div className="relative aspect-[16/9.5] overflow-hidden lg:aspect-[16/7.8]">
                <Image src={item.image} alt={item.imageAlt} fill quality={80} sizes="(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 86vw" className="object-cover" />
                <span className="absolute bottom-3 left-3 rounded bg-[var(--color-photo-label)] px-2.5 py-1 font-sans text-[0.75rem] font-medium text-[var(--color-white)] backdrop-blur-sm lg:bottom-[1.2rem] lg:left-[1.2rem] lg:rounded-[0.3rem] lg:px-[1rem] lg:py-[0.45rem] lg:text-[1.05rem]">
                  {item.project}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6 lg:px-[2.4rem] lg:py-[2rem]">
                <div className="flex items-center justify-between">
                  <Icon name="TbQuote" className="size-9 -scale-x-100 text-[var(--color-brass-deep)] lg:size-[3rem]" strokeWidth={1.3} />
                  <span className="flex gap-0.5 text-[var(--color-brass)] lg:gap-[0.3rem]" role="img" aria-label={fill(data.ratingLabel, { stars: item.stars })}>
                    {Array.from({ length: item.stars }, (_, n) => (
                      <Icon key={n} name="FaStar" className="size-3.5 lg:size-[1.2rem]" />
                    ))}
                  </span>
                </div>
                <blockquote className="mt-3 flex-1 font-sans text-[0.98rem] leading-[1.7] text-[var(--color-text)] lg:mt-[0.9rem] lg:text-[1.3rem] lg:leading-[2.1rem]">“{item.quote}”</blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-[var(--color-border)] pt-4 lg:mt-[1.4rem] lg:gap-[1.2rem] lg:border-t-[0.0625rem] lg:pt-[1.3rem]">
                  <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-[var(--color-brass-soft)] font-display text-[1rem] font-medium text-[var(--color-brass-deep)] lg:size-[3.8rem] lg:text-[1.4rem]">
                    {initials(item.name)}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-[1.02rem] font-medium text-[var(--color-ink)] lg:text-[1.5rem]">{item.name}</span>
                    <span className="block font-sans text-[0.82rem] text-[var(--color-text-muted)] lg:mt-[0.15rem] lg:text-[1.15rem]">{item.role}</span>
                  </span>
                </figcaption>
              </div>
            </figure>
          </li>
        ))}
      </ul>

      <div className="mt-3 flex items-center justify-center gap-5 lg:mt-[0.8rem] lg:gap-[2rem]">
        <button type="button" onClick={() => goTo(index - 1)} disabled={index === 0} aria-label={data.previousLabel} className={arrowClass}>
          <Icon name="TbArrowLeft" className="size-5 lg:size-[1.6rem]" strokeWidth={1.8} />
        </button>
        <div className="flex items-center gap-2 lg:gap-[0.7rem]">
          {Array.from({ length: stops }, (_, n) => (
            <button
              key={n}
              type="button"
              onClick={() => goTo(n)}
              aria-label={fill(data.showLabel, { n: n + 1 })}
              aria-current={n === index ? "true" : undefined}
              className={`h-2 rounded-full transition-[width,background-color] duration-300 lg:h-[0.6rem] ${
                n === index ? "w-7 bg-[var(--color-brass)] lg:w-[2.6rem]" : "w-2 bg-[var(--color-border-strong)] hover:bg-[var(--color-brass-light)] lg:w-[0.6rem]"
              }`}
            />
          ))}
        </div>
        <button type="button" onClick={() => goTo(index + 1)} disabled={index >= stops - 1} aria-label={data.nextLabel} className={arrowClass}>
          <Icon name="TbArrowRight" className="size-5 lg:size-[1.6rem]" strokeWidth={1.8} />
        </button>
      </div>
    </div>
  );
};
