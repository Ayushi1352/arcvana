import type { TestimonialsData } from "@/types/templates.types";
import { SectionTitle } from "@/components/ui/SectionHeading";
import { scrollMargin, sectionSpace } from "@/components/ui/sectionSpace";
import { TestimonialsCarousel } from "@/components/sections/TestimonialsCarousel";

/**
 * On soft linen: the centred heading, then the reviews in a carousel (TestimonialsCarousel): each card has the photo of
 * the finished space with the project's name on it, five stars, the review, and the client's initials, name and role.
 * Arrows and dots under the cards move it; on touch screens the cards can also be swiped.
 * Phones: one card (with a peek of the next); tablets: two; from 1024px up: three.
 */
export const TestimonialsSection = ({ data }: { data?: TestimonialsData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`bg-[var(--color-bg-linen)] ${scrollMargin} ${sectionSpace}`}>
      <SectionTitle data={data} inline className="px-4 sm:px-6 md:px-8 [&_h2]:max-sm:text-[length:min(2.25rem,calc((100vw-2rem)/11.5))]" />
      <TestimonialsCarousel data={data} />
    </section>
  );
};
