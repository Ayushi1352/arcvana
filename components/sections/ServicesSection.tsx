import Image from "next/image";
import type { ServicesData } from "@/types/templates.types";
import { SectionTitle } from "@/components/ui/SectionHeading";
import { scrollMargin, sectionSpace, sidePadding } from "@/components/ui/sectionSpace";
import { Icon } from "@/components/ui/Icon";
import { buttonArrow, buttonClass, buttonSize } from "@/components/ui/buttonStyles";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * The heading on the left with the text and a button on the right (from 1024px up), then four cards: a tall photo with
 * its number in the corner, and under it a white panel with the bronze icon, the service's name and a short line.
 * On hover the card lifts, the photo zooms in a little and a bronze line grows along the top of the panel.
 * Phones: one card per row with the photo beside the text; tablets: two per row; from 1024px up: four in a row.
 */
export const ServicesSection = ({ data }: { data?: ServicesData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`bg-[var(--color-bg-main)] ${scrollMargin} ${sectionSpace}`}>
      <div className={`flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-[6rem] ${sidePadding}`}>
        <SectionTitle data={data} align="left" hideDescription />
        <div data-reveal className="lg:max-w-[46rem] lg:pb-[0.6rem]">
          <p className="font-sans text-base leading-[1.7] text-[var(--color-text-soft)] sm:text-[1.05rem] lg:text-[1.4rem] lg:leading-[2.3rem]">{data.description}</p>
          <a href={data.button.url} className={`${buttonClass} ${buttonSize} mt-5 lg:mt-[2rem]`}>
            {data.button.text}
            <Icon name="TbArrowRight" className={`${buttonArrow} size-5 lg:size-[1.5rem]`} strokeWidth={2} />
          </a>
        </div>
      </div>

      <ul className={`mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-[4.5rem] lg:grid-cols-4 lg:gap-[2.4rem] ${sidePadding}`}>
        {data.items.map((item, index) => (
          <li
            key={item.id}
            data-reveal
            data-reveal-delay={(index % 4) * 80}
            className="group flex flex-col overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-white)] shadow-[0_1.6rem_3rem_-2.6rem_var(--color-shadow-strong)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_2.4rem_4rem_-2.6rem_var(--color-shadow-strong)] max-sm:flex-row lg:rounded-[0.8rem] lg:border-[0.0625rem]"
          >
            <div className="relative aspect-[4/3] overflow-hidden max-sm:aspect-auto max-sm:w-[38%] max-sm:shrink-0 sm:aspect-[4/3.6] lg:aspect-[4/4.2]">
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                quality={80}
                sizes="(min-width: 1024px) 22vw, (min-width: 640px) 46vw, 92vw"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />
              <span aria-hidden="true" className="absolute left-3 top-3 rounded bg-[rgba(255,255,255,0.88)] px-2 py-1 font-display text-[0.8rem] font-medium text-[var(--color-ink)] backdrop-blur-sm lg:left-[1.2rem] lg:top-[1.2rem] lg:rounded-[0.3rem] lg:px-[0.8rem] lg:py-[0.4rem] lg:text-[1.1rem]">
                {pad(index + 1)}
              </span>
            </div>
            <div className="relative flex flex-1 flex-col p-5 max-sm:p-4 before:absolute before:left-0 before:top-0 before:h-[0.125rem] before:w-0 before:bg-[var(--color-brass)] before:transition-[width] before:duration-500 group-hover:before:w-full lg:p-[2.2rem]">
              <div className="flex items-center gap-3 lg:gap-[1.1rem]">
                <span className="grid size-11 shrink-0 place-items-center rounded-md bg-[var(--color-brass-soft)] text-[var(--color-brass-deep)] transition-colors duration-300 group-hover:bg-[var(--color-brass)] group-hover:text-[var(--color-white)] lg:size-[3.8rem] lg:rounded-[0.5rem]">
                  <Icon name={item.icon} className="size-6 lg:size-[2rem]" strokeWidth={1.5} />
                </span>
                <h3 className="font-display text-[1.2rem] font-medium leading-tight text-[var(--color-ink)] lg:text-[1.75rem]">{item.title}</h3>
              </div>
              <p className="mt-3 font-sans text-[0.92rem] leading-[1.65] text-[var(--color-text-soft)] lg:mt-[1.2rem] lg:text-[1.25rem] lg:leading-[2rem]">{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};
