import Image from "next/image";
import type { ProjectsData } from "@/types/templates.types";
import { SectionTitle } from "@/components/ui/SectionHeading";
import { scrollMargin, sectionSpace, sidePadding } from "@/components/ui/sectionSpace";
import { ProjectCaption } from "@/components/sections/ProjectCaption";
import { ProjectsAccordion } from "@/components/sections/ProjectsAccordion";

/**
 * On soft linen: the heading on the left, the text on the right (from 1024px up). Then the projects:
 * from 1024px up a full-width row of tall panels where the chosen one (hover, focus or click) opens wide and shows its
 * details while the others stay narrow (ProjectsAccordion); phones and tablets: cards that scroll sideways and snap.
 */
export const ProjectsSection = ({ data }: { data?: ProjectsData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`bg-[var(--color-bg-linen)] ${scrollMargin} ${sectionSpace}`}>
      <div className={`flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-[6rem] ${sidePadding}`}>
        <SectionTitle data={data} align="left" hideDescription />
        <p data-reveal className="max-w-[40rem] font-sans text-base leading-[1.7] text-[var(--color-text-soft)] sm:text-[1.05rem] lg:max-w-[44rem] lg:pb-[0.6rem] lg:text-[1.4rem] lg:leading-[2.3rem]">
          {data.description}
        </p>
      </div>

      {/* phones and tablets: a sideways scroller that snaps card by card (the side padding becomes scroll padding) */}
      <ul className={`mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 pb-4 sm:scroll-px-6 md:scroll-px-8 lg:hidden ${sidePadding}`}>
        {data.items.map((item) => (
          <li key={item.id} className="relative aspect-[4/4.6] w-[80%] shrink-0 snap-start overflow-hidden rounded-lg sm:w-[46%] md:w-[40%]">
            <Image src={item.image} alt={item.imageAlt} fill quality={80} sizes="(min-width: 640px) 46vw, 80vw" className="object-cover" />
            <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,var(--color-photo-fade-strong),var(--color-photo-fade-soft)_55%,transparent)]" />
            <ProjectCaption item={item} className="absolute inset-x-0 bottom-0 p-5" />
          </li>
        ))}
      </ul>

      {/* from 1024px up */}
      <ProjectsAccordion data={data} />
    </section>
  );
};
