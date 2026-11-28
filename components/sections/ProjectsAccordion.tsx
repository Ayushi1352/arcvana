"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProjectsData } from "@/types/templates.types";
import { fill } from "@/components/ui/text";
import { ProjectCaption } from "@/components/sections/ProjectCaption";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * From 1024px up: the projects as one full-width row of tall panels, separated by thin gaps. The open panel (the first
 * to start with) takes most of the width (flex-grow 5 against 1) and shows the project's details on a dark fade; the
 * narrow ones show only their number and category, written upwards. Hovering, focusing or clicking a panel opens it.
 */
export const ProjectsAccordion = ({ data }: { data: ProjectsData }) => {
  const [active, setActive] = useState(0);

  return (
    <ul data-reveal className="mt-[3.4rem] hidden h-[40rem] gap-[0.6rem] px-[0.6rem] lg:flex">
      {data.items.map((item, index) => {
        const open = index === active;
        return (
          <li
            key={item.id}
            onMouseEnter={() => setActive(index)}
            className="group relative min-w-0 overflow-hidden rounded-[0.6rem] transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ flex: `${open ? 5 : 1} 1 0%` }}
          >
            <Image
              src={item.image}
              alt={item.imageAlt}
              fill
              quality={85}
              sizes="(min-width: 1024px) 62vw, 1px"
              className={`object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${open ? "scale-100" : "scale-110"}`}
            />
            <div
              aria-hidden="true"
              className={`absolute inset-0 transition-[background-color] duration-700 ${open ? "bg-[rgba(45,40,36,0.05)]" : "bg-[rgba(45,40,36,0.45)] group-hover:bg-[rgba(45,40,36,0.3)]"}`}
            />
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[60%] bg-[linear-gradient(to_top,rgba(45,40,36,0.85),transparent)]" />

            {/* the whole panel is the button; its name says which project it shows */}
            <button
              type="button"
              aria-pressed={open}
              aria-label={`${fill(data.showLabel, { n: index + 1 })}: ${item.title}`}
              onClick={() => setActive(index)}
              onFocus={() => setActive(index)}
              className="absolute inset-0 z-10 rounded-[0.6rem] outline-none focus-visible:ring-[0.2rem] focus-visible:ring-inset focus-visible:ring-[var(--color-brass-light)]"
            />

            {/* narrow panel: the number at the top, the category written upwards at the bottom */}
            <div aria-hidden="true" className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-between py-[2.6rem] transition-opacity duration-500 ${open ? "opacity-0" : "opacity-100 delay-200"}`}>
              <span className="font-display text-[1.6rem] font-light text-[var(--color-white)]">{pad(index + 1)}</span>
              <span className="whitespace-nowrap font-sans text-[1.15rem] font-semibold uppercase tracking-[0.3em] text-[var(--color-white)] [writing-mode:vertical-rl] rotate-180">
                {item.category}
              </span>
            </div>

            {/* open panel: the details, fading in once the panel has widened */}
            <div
              className={`pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-[2rem] p-[3rem] transition-[opacity,transform] duration-500 ${
                open ? "translate-y-0 opacity-100 delay-300" : "invisible translate-y-[1rem] opacity-0"
              }`}
            >
              <ProjectCaption item={item} className="min-w-[30rem]" />
              <span aria-hidden="true" className="font-display text-[5.4rem] font-light leading-none text-[rgba(255,255,255,0.35)]">
                {pad(index + 1)}
              </span>
            </div>
          </li>
        );
      })}
    </ul>
  );
};
