import Image from "next/image";
import type { CompanyData, ContactData } from "@/types/templates.types";
import { SectionTitle } from "@/components/ui/SectionHeading";
import { scrollMargin, sectionSpace, sidePadding } from "@/components/ui/sectionSpace";
import { Icon } from "@/components/ui/Icon";
import { EnquiryForm } from "@/components/sections/EnquiryForm";

const external = (url: string) => (url.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

/**
 * On the left a tall photo of an airy beige living room with a warm charcoal card over its lower right edge holding the studio's
 * address, phone, e-mail and hours (bronze icons in outlined squares). On the right the label, title and text, then the
 * message form. Phones and tablets: the heading and form first, then the photo with the card overlapping its bottom.
 */
export const ContactSection = ({ data, company }: { data?: ContactData; company: CompanyData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`bg-[var(--color-bg-main)] ${scrollMargin} ${sectionSpace}`}>
      <div className={`mx-auto grid max-w-[44rem] gap-8 sm:gap-10 lg:max-w-none lg:grid-cols-[54rem_1fr] lg:gap-[9rem] ${sidePadding}`}>
        <div data-reveal className="relative order-2 lg:order-1">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg sm:aspect-[2/1] lg:absolute lg:inset-y-0 lg:left-0 lg:right-[6rem] lg:aspect-auto lg:rounded-[0.8rem]">
            <Image src={data.image} alt={data.imageAlt} fill quality={85} sizes="(min-width: 1024px) 40vw, (min-width: 640px) 42rem, 92vw" className="object-cover" />
          </div>

          <div className="relative mx-4 -mt-8 rounded-lg bg-[var(--color-graphite)] px-4 py-3.5 shadow-[0_2rem_3.6rem_-2rem_var(--color-shadow-strong)] sm:mx-8 sm:-mt-16 sm:p-6 lg:absolute lg:bottom-[1.8rem] lg:right-0 lg:mx-0 lg:mt-0 lg:w-[31rem] lg:rounded-[0.8rem] lg:p-[1.8rem]">
            <h3 className="font-display text-[1.05rem] font-normal text-[var(--color-white)] sm:text-[1.2rem] lg:text-[1.75rem]">{data.infoTitle}</h3>
            <span aria-hidden="true" className="mt-1.5 block h-0.5 w-8 bg-[var(--color-brass-light)] sm:mt-2 sm:w-10 lg:mt-[0.6rem] lg:h-[0.125rem] lg:w-[3.2rem]" />
            <ul className="mt-2.5 flex flex-col gap-2 sm:mt-3 sm:gap-2.5 lg:mt-[1rem] lg:gap-[0.85rem]">
              {company.contactItems.map((item) => {
                const content = (
                  <>
                    <span className="grid size-7 shrink-0 place-items-center rounded-md sm:size-9 border border-[var(--color-white-20)] text-[var(--color-brass-light)] transition-colors duration-300 group-hover:border-[var(--color-brass)] group-hover:bg-[var(--color-brass)] group-hover:text-[var(--color-white)] lg:size-[2.9rem] lg:rounded-[0.5rem] lg:border-[0.0625rem]">
                      <Icon name={item.icon} className="size-3.5 sm:size-4 lg:size-[1.35rem]" strokeWidth={1.6} />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-sans text-[0.62rem] font-medium uppercase tracking-[0.14em] sm:text-[0.72rem] text-[var(--color-white-70)] lg:text-[0.92rem]">{item.title}</span>
                      <span className="block whitespace-pre-line font-sans text-[0.82rem] leading-snug text-[var(--color-white)] sm:mt-0.5 sm:text-[0.9rem] sm:leading-normal lg:mt-[0.2rem] lg:text-[1.18rem] lg:leading-[1.65rem]">{item.value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={item.id}>
                    {item.url ? (
                      <a href={item.url} {...external(item.url)} className="group flex items-start gap-3 sm:gap-4 lg:gap-[1.2rem]">
                        {content}
                      </a>
                    ) : (
                      <p className="group flex items-start gap-3 sm:gap-4 lg:gap-[1.2rem]">{content}</p>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="order-1 min-w-0 lg:order-2">
          <SectionTitle data={data} align="left" className="[&_h2]:mt-2.5 [&_h2]:lg:mt-[1rem] [&_p]:mt-2.5 [&_p]:lg:mt-[0.8rem]" />
          <div data-reveal className="mt-6 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-linen)] p-5 sm:p-8 lg:mt-[2rem] lg:rounded-[0.8rem] lg:border-[0.0625rem] lg:px-[3rem] lg:py-[2.6rem]">
            <h3 className="font-display text-[1.2rem] font-normal text-[var(--color-ink)] lg:text-[1.75rem]">{data.form.title}</h3>
            <EnquiryForm data={data.form} />
          </div>
        </div>
      </div>
    </section>
  );
};
