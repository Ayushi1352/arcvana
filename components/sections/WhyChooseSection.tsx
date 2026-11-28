import type { WhyChooseData } from "@/types/templates.types";
import { scrollMargin, sectionSpace, sidePadding } from "@/components/ui/sectionSpace";
import { WhyChooseExplorer } from "@/components/sections/WhyChooseExplorer";

/**
 * On white under a faint blueprint grid: the house photo and beside it the heading and the same reasons as a list that opens one reason at a time (WhyChooseExplorer), with the
 * "Book a Site Visit" button under it and an bronze "10 yrs warranty" card on the photo's bottom edge.
 */
export const WhyChooseSection = ({ data }: { data?: WhyChooseData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`relative isolate overflow-hidden bg-[var(--color-bg-main)] ${scrollMargin} ${sectionSpace}`}>
      {/* faint blueprint grid, fading out from the top left */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-[0.6] [background-image:linear-gradient(var(--color-border)_1px,transparent_1px),linear-gradient(90deg,var(--color-border)_1px,transparent_1px)] [background-size:3rem_3rem] [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_65%)] lg:[background-size:6rem_6rem]"
      />
      <div className={sidePadding}>
        <WhyChooseExplorer data={data} />
      </div>
    </section>
  );
};
