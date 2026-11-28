import Image from "next/image";
import type { HeroData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { Eyebrow, TitleWords } from "@/components/ui/SectionHeading";
import { sectionSpaceBottom, sidePadding } from "@/components/ui/sectionSpace";
import { buttonArrow, buttonClass, buttonSize, outlineButtonClass } from "@/components/ui/buttonStyles";

/**
 * Soft linen under a faint drafting grid, with the transparent header on top. On the left the label, the three-line
 * title (the middle line in bronze), the text and two buttons; on the right the warm open-plan living room photo,
 * starting below the header and running to the right edge and the bottom, with a large rounded top-left corner and a
 * thin bronze outline peeking out behind it. Along the bottom a white bar with four numbers lies across both halves.
 * Phones and tablets: text, then the photo (rounded), then the numbers in a
 * two-by-two card (four in a row from 768px).
 */
export const HeroSection = ({ data }: { data?: HeroData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className="relative isolate overflow-hidden bg-[var(--color-bg-linen)]">
      {/* faint drafting grid, strongest at the top left */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-70 [background-image:linear-gradient(var(--color-border)_1px,transparent_1px),linear-gradient(90deg,var(--color-border)_1px,transparent_1px)] [background-size:3rem_3rem] [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)] lg:[background-size:6rem_6rem]"
      />
      {/* a large faint bronze circle, like a compass mark on a drawing */}
      <span
        aria-hidden="true"
        className="absolute -left-40 top-1/3 -z-10 size-[26rem] rounded-full border border-[var(--color-brass-light)] opacity-50 lg:-left-[14rem] lg:top-[20rem] lg:size-[48rem] lg:border-[0.125rem]"
      />

      <div className={`pt-[5.75rem] sm:pt-[7.5rem] lg:pt-[10.4rem] ${sectionSpaceBottom} ${sidePadding}`}>
        <div data-reveal className="relative z-10 max-w-[40rem] lg:max-w-[52rem]">
          {/* phones: tighter spacing and no line after the label, so the long label stays on one line */}
          <Eyebrow label={data.label} className="max-sm:tracking-[0.18em] max-sm:[&>span:last-child]:hidden" />
          <h1 className="mt-3.5 font-display text-[length:min(2.3rem,calc((100vw-2rem)/7.8))] sm:mt-5 font-light leading-[1.08] tracking-[-0.015em] text-[var(--color-ink)] sm:text-[3.6rem] lg:mt-[1.8rem] lg:text-[5.4rem] lg:leading-[6rem]">
            <TitleWords data={data} />
          </h1>
          <p className="mt-3 max-w-[36rem] font-sans text-[0.95rem] leading-[1.6] sm:mt-4 sm:text-base sm:leading-[1.7] text-[var(--color-text-soft)] sm:text-[1.08rem] lg:mt-[1.8rem] lg:max-w-[50rem] lg:text-[1.5rem] lg:leading-[2.5rem]">
            {data.description}
          </p>
          <div className="mt-5 flex flex-wrap gap-3 sm:mt-6 lg:mt-[2.4rem] lg:gap-[1.2rem]">
            <a href={data.primaryButton.url} className={`${buttonClass} ${buttonSize}`}>
              {data.primaryButton.text}
              <Icon name="TbArrowRight" className={`${buttonArrow} size-5 lg:size-[1.5rem]`} strokeWidth={2} />
            </a>
            <a href={data.secondaryButton.url} className={`${outlineButtonClass} ${buttonSize}`}>
              {data.secondaryButton.text}
            </a>
          </div>
        </div>

        {/* the photo: in the flow on phones and tablets, from 1024px up the right side of the hero below the header */}
        <div className="relative mt-6 sm:mt-10 lg:absolute lg:bottom-0 lg:right-0 lg:top-[9rem] lg:mt-0 lg:w-[58rem]">
          <span
            aria-hidden="true"
            className="absolute -left-3 -top-3 hidden h-[40%] w-[45%] rounded-tl-[2.4rem] border-l-2 border-t-2 border-[var(--color-brass-light)] lg:-left-[2rem] lg:-top-[2rem] lg:block lg:rounded-tl-[4.8rem] lg:border-l-[0.125rem] lg:border-t-[0.125rem]"
          />
          <div className="relative aspect-[16/9] overflow-hidden sm:aspect-[16/11] rounded-lg lg:aspect-auto lg:h-full lg:rounded-none lg:rounded-tl-[4rem]">
            <Image src={data.image} alt={data.imageAlt} fill preload quality={80} sizes="(min-width: 1024px) 49vw, 100vw" className="object-cover" />
          </div>

        </div>

        <dl
          data-reveal
          className="relative z-10 mt-4 grid grid-cols-2 sm:mt-5 overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-white)] shadow-[0_2.4rem_4rem_-2.6rem_var(--color-shadow-strong)] md:grid-cols-4 lg:mt-[3.6rem] lg:rounded-[0.8rem] lg:border-[0.0625rem]"
        >
          {data.stats.map((stat, index) => (
            <div
              key={stat.id}
              className={`flex flex-col-reverse gap-1 px-4 py-3 sm:px-7 sm:py-4 lg:gap-[0.5rem] lg:px-[3rem] lg:py-[2rem] ${
                index % 2 === 1 ? "border-l border-[var(--color-border)]" : ""
              } ${index > 1 ? "border-t border-[var(--color-border)] md:border-t-0" : ""} ${index === 2 ? "md:border-l" : ""} lg:border-[var(--color-border)]`}
            >
              <dt className="font-sans text-[0.82rem] font-medium text-[var(--color-text-soft)] lg:text-[1.25rem]">{stat.label}</dt>
              <dd className="flex items-baseline gap-2 font-display text-[1.7rem] font-light leading-none text-[var(--color-ink)] sm:text-[2.4rem] lg:gap-[0.8rem] lg:text-[3.6rem]">
                {stat.value}
                <span aria-hidden="true" className="h-0.5 w-5 bg-[var(--color-brass-light)] lg:h-[0.2rem] lg:w-[2.4rem]" />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
