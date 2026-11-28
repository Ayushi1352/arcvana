"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import type { WhyChooseData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionTitle } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonClass, buttonSize } from "@/components/ui/buttonStyles";

const pad = (n: number) => String(n).padStart(2, "0");

/** how long each reason stays open before the next one opens on its own */
const STEP_MS = 5500;

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
/** whether the visitor asked for reduced motion (kept up to date if they change it) */
const subscribeMotion = (onChange: () => void) => {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};
const getReducedMotion = () => window.matchMedia(REDUCED_MOTION).matches;

/**
 * The house photo with the reasons as a list beside it. One reason is open at a time and its text slides open.
 * While the section is on screen the reasons open one after another; the open one's top line fills like a progress bar
 * (the next opens when the fill ends). Hovering the section pauses it; choosing a reason stops it.
 * With reduced motion nothing moves on its own.
 *
 * Layout from 1024px up: the heading over the photo on the left, the list and the button on the right, lined up with
 * the bottom of the photo.
 * Phones and tablets: the heading, the photo, then the list.
 */
export const WhyChooseExplorer = ({ data }: { data: WhyChooseData }) => {
  const root = useRef<HTMLDivElement>(null);
  const baseId = useId();
  const [active, setActive] = useState(0);
  const reducedMotion = useSyncExternalStore(subscribeMotion, getReducedMotion, () => false);
  const [chosen, setChosen] = useState(false);
  // plays on its own until a reason is chosen (never with reduced motion)
  const auto = !chosen && !reducedMotion;
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const choose = (index: number) => {
    setActive(index);
    setChosen(true);
  };

  const running = auto && visible && !paused;

  return (
    <div
      ref={root}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="grid gap-10 sm:gap-12 lg:grid-cols-[56rem_1fr] lg:gap-x-[8rem] lg:gap-y-[3.2rem] lg:pb-[3rem]"
    >
      <SectionTitle data={data} align="left" className="lg:col-start-1 lg:row-start-1" />

      {/* the photo, a soft bronze block peeking out behind its bottom-right corner and the warranty card */}
      <div data-reveal className="relative mx-auto w-full max-w-[44rem] lg:col-start-1 lg:row-start-2 lg:max-w-none">
        <span aria-hidden="true" className="absolute -bottom-3 -right-3 h-[60%] w-[55%] rounded-lg bg-[var(--color-brass-soft)] border border-[var(--color-brass-light)] lg:border-[0.0625rem] sm:-bottom-5 sm:-right-5 lg:-bottom-[2.4rem] lg:-right-[2.4rem] lg:rounded-[0.8rem]" />
        <div className="relative aspect-[3/2] overflow-hidden rounded-lg shadow-[0_2.4rem_4rem_-2.6rem_var(--color-shadow-strong)] lg:rounded-[0.8rem]">
          <Image src={data.image} alt={data.imageAlt} fill quality={85} sizes="(min-width: 1024px) 52vw, (min-width: 640px) 44rem, 92vw" className="object-cover" />
        </div>

        <p className="absolute -bottom-6 left-4 flex items-center gap-3 rounded-lg bg-[var(--color-brass)] px-4 py-3 text-[var(--color-white)] shadow-[0_1.4rem_2.6rem_-1.4rem_rgba(143,111,66,0.7)] sm:left-6 lg:-bottom-[3rem] lg:left-[3rem] lg:gap-[1.2rem] lg:rounded-[0.8rem] lg:px-[2rem] lg:py-[1.4rem]">
          <Icon name="TbShieldCheck" className="size-7 shrink-0 lg:size-[2.8rem]" strokeWidth={1.5} />
          <span>
            <span className="block font-display text-[1.3rem] font-medium leading-none lg:text-[2.2rem]">{data.badge.value}</span>
            <span className="mt-0.5 block font-sans text-[0.75rem] font-semibold lg:mt-[0.3rem] lg:text-[1.1rem]">{data.badge.label}</span>
          </span>
        </p>
      </div>

      <div className="mt-4 min-w-0 sm:mt-6 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:self-end lg:pb-[0.4rem]">
        <ul data-reveal className="flex flex-col">
          {data.items.map((item, index) => {
            const open = index === active;
            const buttonId = `${baseId}-${item.id}-reason`;
            const panelId = `${baseId}-${item.id}-text`;
            return (
              <li key={item.id} className="relative border-t border-[var(--color-border-strong)] last:border-b lg:border-t-[0.0625rem] lg:last:border-b-[0.0625rem]">
                {/* the open reason's line: fills over STEP_MS while playing, then the next reason opens */}
                {open && (
                  <span
                    key={`${active}-${auto}`}
                    aria-hidden="true"
                    onAnimationEnd={() => setActive((current) => (current + 1) % data.items.length)}
                    className="absolute -top-px left-0 h-0.5 w-full origin-left bg-[var(--color-brass)] lg:-top-[0.0625rem] lg:h-[0.2rem]"
                    style={
                      auto
                        ? { animation: `why-progress ${STEP_MS}ms linear forwards`, animationPlayState: running ? "running" : "paused" }
                        : undefined
                    }
                  />
                )}
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => choose(index)}
                    className="group flex w-full items-center gap-4 py-4 text-left lg:gap-[1.8rem] lg:py-[1.5rem]"
                  >
                    <span className={`font-sans text-[0.85rem] font-bold transition-colors lg:text-[1.2rem] ${open ? "text-[var(--color-brass-deep)]" : "text-[var(--color-text-muted)]"}`}>
                      {pad(index + 1)}
                    </span>
                    <span
                      className={`grid size-10 shrink-0 place-items-center rounded-md transition-colors duration-300 lg:size-[3.8rem] lg:rounded-[0.5rem] ${
                        open ? "bg-[var(--color-brass)] text-[var(--color-white)]" : "bg-[var(--color-bg-linen)] text-[var(--color-taupe)] group-hover:text-[var(--color-graphite)]"
                      }`}
                    >
                      <Icon name={item.icon} className="size-5 lg:size-[1.8rem]" strokeWidth={1.5} />
                    </span>
                    <span
                      className={`flex-1 font-display text-[1.15rem] font-medium transition-colors lg:text-[1.8rem] ${open ? "text-[var(--color-ink)]" : "text-[var(--color-text)] group-hover:text-[var(--color-ink)]"}`}
                    >
                      {item.title}
                    </span>
                    <Icon
                      name="TbArrowUpRight"
                      className={`size-5 shrink-0 transition-[transform,color] duration-300 lg:size-[1.8rem] ${open ? "rotate-45 text-[var(--color-brass-deep)]" : "text-[var(--color-text-muted)]"}`}
                      strokeWidth={1.8}
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className={`min-h-0 overflow-hidden transition-[visibility] duration-500 ${open ? "visible" : "invisible"}`}>
                    <p className="pb-5 pl-[5.6rem] font-sans text-[0.95rem] leading-[1.7] text-[var(--color-text-soft)] lg:pb-[1.6rem] lg:pl-[8.6rem] lg:pr-[3rem] lg:text-[1.35rem] lg:leading-[2.2rem]">
                      {item.text}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <a href={data.button.url} className={`${buttonClass} ${buttonSize} mt-8 lg:mt-[2.6rem]`}>
          {data.button.text}
          <Icon name="TbArrowRight" className={`${buttonArrow} size-5 lg:size-[1.5rem]`} strokeWidth={2} />
        </a>
      </div>
    </div>
  );
};
