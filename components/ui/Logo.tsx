import Image from "next/image";
import type { CompanyData } from "@/types/templates.types";

type LogoProps = {
  company: CompanyData;
  /** "light" on the dark hero and footer, "dark" on white */
  tone?: "light" | "dark";
  className?: string;
};

/**
 * The Arcvana logo image (templates.json → company.logo, company.logoLight for dark backgrounds): the arch mark beside
 * the word ARCVANA and the small spaced line ARCHITECTURE & INTERIORS. It is sized in em, so its size follows the font
 * size set by `className`.
 */
export const Logo = ({ company, tone = "dark", className = "" }: LogoProps) => (
  <Image
    src={tone === "light" ? company.logoLight : company.logo}
    alt={company.logoAlt}
    width={company.logoWidth}
    height={company.logoHeight}
    quality={90}
    className={`inline h-[2.2em] w-auto align-baseline ${className}`}
  />
);
