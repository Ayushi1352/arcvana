import Image from "next/image";
import type { CompanyData } from "@/types/templates.types";

type LogoProps = {
  company: CompanyData;
  /** "light" on the dark hero and footer, "dark" on white */
  tone?: "light" | "dark";
  className?: string;
};

/**
 * The Arcvana logo: the arch mark (templates.json → company.logoMark, a light version for dark backgrounds) beside the
 * word ARCVANA and the small spaced line ARCHITECTURE & INTERIORS. The words are live text in the title font, and the
 * whole logo is sized in em, so its size follows the font size set by `className`.
 */
export const Logo = ({ company, tone = "dark", className = "" }: LogoProps) => (
  <span className={`inline-flex items-center gap-[0.5em] leading-none ${className}`}>
    <Image
      src={tone === "light" ? company.logoMarkLight : company.logoMark}
      alt=""
      width={company.logoMarkWidth}
      height={company.logoMarkHeight}
      unoptimized
      className="size-[2.2em] shrink-0"
    />
    <span className={`flex flex-col border-l border-current pl-[0.55em] ${tone === "light" ? "text-[var(--color-white-20)]" : "text-[var(--color-border-strong)]"}`}>
      <span className={`font-display text-[1.3em] font-medium uppercase tracking-[0.16em] ${tone === "light" ? "text-[var(--color-white)]" : "text-[var(--color-ink)]"}`}>
        {company.logoText}
      </span>
      <span className={`mt-[0.35em] font-sans text-[0.46em] font-semibold uppercase tracking-[0.3em] ${tone === "light" ? "text-[var(--color-brass-light)]" : "text-[var(--color-brass-deep)]"}`}>{company.logoSubtext}</span>
    </span>
  </span>
);
