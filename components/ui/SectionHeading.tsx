import type { SplitTitle } from "@/types/templates.types";

/*
  Sizes from 1024px up are set on a 1920px canvas: 1 canvas pixel = 0.0625rem
  (the root font is 100vw / 120 there, at most 16px, so 1920px, 1440px and 1024px screens show the same layout,
  only scaled).
*/

/** Size of every section title on phones and tablets; from 1024px up the canvas size */
export const titleSize =
  "text-[length:min(2.25rem,calc((100vw-2rem)/10.5))] leading-[1.15] sm:text-[2.8rem] lg:text-[4.4rem] lg:leading-[5rem]";

/** Size of the text under a title */
export const introSize = "text-base leading-[1.7] sm:text-[1.05rem] lg:text-[1.4rem] lg:leading-[2.3rem]";

type EyebrowProps = {
  label: string;
  /** "light" on dark backgrounds */
  tone?: "light" | "dark";
  /** centred headings get a line on both sides */
  centered?: boolean;
  className?: string;
};

/** Small spaced label (warm taupe on light backgrounds, light bronze on dark) with a thin bronze line after it: "ABOUT US ——" (and before it when centred) */
export const Eyebrow = ({ label, tone = "dark", centered = false, className = "" }: EyebrowProps) => {
  const line = <span aria-hidden="true" className="h-0.5 w-8 shrink-0 bg-[var(--color-brass)] lg:h-[0.15rem] lg:w-[3.2rem]" />;
  return (
    <p
      className={`flex items-center gap-3 font-sans text-[0.75rem] font-semibold uppercase leading-none tracking-[0.28em] sm:text-[0.8rem] lg:gap-[1.2rem] lg:text-[1.15rem] ${
        tone === "light" ? "text-[var(--color-brass-light)]" : "text-[var(--color-taupe)]"
      } ${centered ? "justify-center" : ""} ${className}`}
    >
      {centered && line}
      <span className="-mr-[0.28em]">{label}</span>
      {line}
    </p>
  );
};

/**
 * The title's words with the highlighted words on a line of their own ("Spaces we’ve shaped / for modern living"),
 * and any closing words after them on the next line. The highlight is bronze on light backgrounds and light bronze
 * on dark ones (`tone="light"`).
 */
export const TitleWords = ({ data, tone = "dark", inline = false }: { data: SplitTitle; tone?: "light" | "dark"; inline?: boolean }) => {
  const part = inline ? "inline" : "block";
  const gap = inline ? " " : null;
  return (
    <>
      <span className={part}>{data.titleTop}</span>
      {gap}
      <span className={`${part} ${tone === "light" ? "text-[var(--color-brass-light)]" : "text-[var(--color-brass)]"}`}>{data.titleAccent}</span>
      {data.titleEnd ? (
        <>
          {gap}
          <span className={part}>{data.titleEnd}</span>
        </>
      ) : null}
    </>
  );
};

type SectionTitleProps = {
  data: SplitTitle & { label: string; description?: string };
  align?: "center" | "left";
  tone?: "light" | "dark";
  /** leave the intro text out (when the section places it elsewhere) */
  hideDescription?: boolean;
  /** keep title parts on one line instead of stacking each part */
  inline?: boolean;
  className?: string;
};

/** A section's label, title and intro text, centred or on the left */
export const SectionTitle = ({ data, align = "center", tone = "dark", hideDescription = false, inline = false, className = "" }: SectionTitleProps) => {
  const center = align === "center";
  return (
    <div data-reveal className={`${center ? "mx-auto max-w-[46rem] text-center lg:max-w-[80rem]" : ""} ${className}`}>
      <Eyebrow label={data.label} tone={tone} centered={center} />
      <h2
        className={`mt-4 font-display font-normal tracking-[-0.01em] ${titleSize} lg:mt-[1.6rem] ${tone === "light" ? "text-[var(--color-white)]" : "text-[var(--color-ink)]"}`}
      >
        <TitleWords data={data} tone={tone} inline={inline} />
      </h2>
      {!hideDescription && data.description && (
        <p
          className={`mt-4 font-sans ${introSize} lg:mt-[1.4rem] ${center ? "mx-auto max-w-[40rem] lg:max-w-[62rem]" : "max-w-[40rem] lg:max-w-[56rem]"} ${
            tone === "light" ? "text-[var(--color-white-70)]" : "text-[var(--color-text-soft)]"
          }`}
        >
          {data.description}
        </p>
      )}
    </div>
  );
};
