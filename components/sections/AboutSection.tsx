import Image from "next/image";
import type { AboutData } from "@/types/templates.types";
import { SectionTitle } from "@/components/ui/SectionHeading";
import { scrollMargin, sectionSpace, sidePadding } from "@/components/ui/sectionSpace";
import { Icon } from "@/components/ui/Icon";

/**
 * A wide photo of a finished residence on the left with a bronze "12+ Years" block in its bottom-left corner (top-left on
 * phones and tablets, where the card covers the bottom of the photo), and a
 * white card overlapping its right part from a little lower down: the label, the title, the text and "Who we are" /
 * "Our goal" with bronze icons, over a faint dot grid.
 * From 1024px up the photo and the card share one grid cell (the photo on the left, the card on the right, overlapping);
 * phones and tablets: the photo, then the card pulled up over its bottom edge.
 */
export const AboutSection = ({ data }: { data?: AboutData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`bg-[var(--color-bg-main)] ${scrollMargin} ${sectionSpace}`}>
      <div className={`mx-auto grid max-w-[44rem] lg:max-w-none ${sidePadding}`}>
        <div
          data-reveal
          className="relative aspect-[4/3] overflow-hidden rounded-lg lg:col-start-1 lg:row-start-1 lg:mb-[5rem] lg:aspect-auto lg:min-h-[38rem] lg:w-[66rem] lg:rounded-[0.8rem]"
        >
          <Image src={data.image} alt={data.imageAlt} fill quality={85} sizes="(min-width: 1024px) 55vw, (min-width: 640px) 44rem, 92vw" className="object-cover" />
          <p className="absolute left-0 top-0 flex flex-col rounded-br-lg bg-[var(--color-brass)] px-5 py-4 text-[var(--color-white)] sm:px-7 sm:py-5 lg:bottom-0 lg:top-auto lg:rounded-br-none lg:rounded-tr-[0.8rem] lg:px-[3rem] lg:py-[2.6rem]">
            <span className="font-display text-[2.2rem] font-light leading-none sm:text-[2.8rem] lg:text-[5.2rem]">{data.experience.value}</span>
            <span className="mt-1.5 whitespace-pre-line font-sans text-[0.8rem] font-semibold leading-snug sm:text-[0.9rem] lg:mt-[0.8rem] lg:text-[1.25rem]">{data.experience.label}</span>
          </p>
        </div>

        <div
          data-reveal
          className="relative isolate z-10 mx-4 -mt-8 overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-white)] p-6 shadow-[0_2.6rem_4.6rem_-2.6rem_var(--color-shadow-strong)] lg:border-[0.0625rem] sm:mx-8 sm:-mt-16 sm:p-9 lg:col-start-1 lg:row-start-1 lg:mx-0 lg:mt-[5rem] lg:w-[52rem] lg:justify-self-end lg:self-start lg:rounded-[0.8rem] lg:px-[3.6rem] lg:py-[3.2rem]"
        >
          {/* faint blueprint dots */}
          <span
            aria-hidden="true"
            className="absolute inset-0 -z-10 opacity-60 [background-image:radial-gradient(var(--color-brass-light)_1px,transparent_1px)] [background-size:16px_16px] [mask-image:linear-gradient(to_bottom_left,black,transparent_60%)] lg:[background-size:1.4rem_1.4rem]"
          />
          <SectionTitle data={data} align="left" />

          <ul className="mt-8 grid gap-6 border-t border-[var(--color-border)] pt-7 sm:grid-cols-2 lg:mt-[2.4rem] lg:gap-[2.6rem] lg:border-t-[0.0625rem] lg:pt-[2.2rem]">
            {data.pillars.map((pillar) => (
              <li key={pillar.id}>
                <span className="flex items-center gap-3 lg:gap-[1rem]">
                  <span className="grid size-10 shrink-0 place-items-center rounded-md bg-[var(--color-brass-soft)] text-[var(--color-brass)] lg:size-[3.6rem] lg:rounded-[0.5rem]">
                    <Icon name={pillar.icon} className="size-5 lg:size-[1.8rem]" strokeWidth={1.5} />
                  </span>
                  <span className="font-display text-[1.15rem] font-medium text-[var(--color-ink)] lg:text-[1.7rem]">{pillar.title}</span>
                </span>
                <p className="mt-3 font-sans text-[0.92rem] leading-[1.65] text-[var(--color-text-soft)] lg:mt-[1rem] lg:text-[1.25rem] lg:leading-[2rem]">{pillar.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
