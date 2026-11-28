import type { ProjectItem } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";

/** The project's category, name, and place and year, for the dark fade at the bottom of its photo */
export const ProjectCaption = ({ item, className = "" }: { item: ProjectItem; className?: string }) => (
  <div className={className}>
    <p className="flex items-center gap-2 font-sans text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-[var(--color-brass-light)] lg:gap-[0.9rem] lg:text-[1rem]">
      {item.category}
      <span aria-hidden="true" className="h-px w-6 bg-current lg:h-[0.0625rem] lg:w-[2.6rem]" />
    </p>
    <h3 className="mt-2 font-display text-[1.35rem] font-normal leading-tight text-[var(--color-white)] lg:mt-[0.9rem] lg:text-[2.4rem]">{item.title}</h3>
    <p className="mt-1 flex items-center gap-1.5 font-sans text-[0.85rem] text-[var(--color-white-85)] lg:mt-[0.6rem] lg:gap-[0.5rem] lg:text-[1.25rem]">
      <Icon name="TbMapPin" className="size-4 lg:size-[1.4rem]" strokeWidth={1.7} />
      {item.location} · {item.year}
    </p>
  </div>
);
