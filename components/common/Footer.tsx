import type { CompanyData, FooterData, LinkItem } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { external } from "@/components/ui/links";
import { fill } from "@/components/ui/text";

/** Fills `{year}` in the copyright line; cached so the footer can still be prerendered. */
async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

/**
 * Warm charcoal with a faint arch outline in the corner: the light logo, a short line about the studio and the social
 * links; two columns of the header menu's links (`links`, split by templates.json → Footer.linkGroups); the contact
 * details; then a thin bronze line and the copyright, centred.
 * Phones: the brand block, the two link columns side by side, then the contact details. Tablets (768px): the brand
 * block across the full width, then the two link columns and the contact details as three equal columns. From 1024px
 * up all four blocks in one row, each as wide as its content, with the leftover width shared equally between them.
 */
export const Footer = async ({ data, company, links = [] }: { data?: FooterData; company: CompanyData; links?: LinkItem[] }) => {
  if (!data) return null;
  const [copyrightStart, copyrightEnd = ""] = fill(data.copyrightText, { year: await currentYear() }).split("{poweredBy}");
  const contactItems = data.contactIds.flatMap((id) => company.contactItems.filter((item) => item.id === id));
  const heading = "font-display text-[1.2rem] font-medium text-[var(--color-white)] lg:text-[1.8rem]";
  const linkClass = "font-sans text-[0.95rem] text-[var(--color-white-70)] transition-colors hover:text-[var(--color-brass-light)] lg:text-[1.3rem]";

  return (
    <footer className="relative isolate overflow-hidden bg-[var(--color-graphite-deep)] text-[var(--color-white)]">
      {/* faint arch outlines, echoing the logo */}
      <svg aria-hidden="true" viewBox="0 0 400 400" fill="none" className="absolute -right-24 -top-10 -z-10 w-[22rem] opacity-[0.07] lg:-right-[6rem] lg:-top-[4rem] lg:w-[40rem]">
        <path d="M60 400V200a140 140 0 0 1 280 0v200" stroke="currentColor" strokeWidth="2" />
        <path d="M120 400V220a80 80 0 0 1 160 0v180" stroke="currentColor" strokeWidth="2" />
        <path d="M175 400V240a25 25 0 0 1 50 0v160" stroke="currentColor" strokeWidth="2" />
      </svg>

      <div className="grid grid-cols-2 gap-x-6 gap-y-7 px-4 pb-7 pt-10 sm:px-6 md:grid-cols-3 md:gap-x-10 md:px-8 lg:flex lg:justify-between lg:gap-x-[6rem] lg:px-[8rem] lg:pb-[2.4rem] lg:pt-[3rem]">
        <div className="col-span-2 md:col-span-3 lg:w-[32rem] lg:shrink-0">
          <a href={data.logoUrl} aria-label={data.homeLabel} className="inline-block transition-opacity hover:opacity-85">
            <Logo company={company} tone="light" className="text-[1.05rem] lg:text-[1.75rem]" />
          </a>
          <p className="mt-4 max-w-[24rem] font-sans text-[0.95rem] leading-[1.7] text-[var(--color-white-70)] lg:mt-[1.4rem] lg:max-w-[34rem] lg:text-[1.3rem] lg:leading-[2rem]">{data.description}</p>
          <ul aria-label={data.socialLabel} className="mt-4 flex gap-3 lg:mt-[1.6rem] lg:gap-[0.9rem]">
            {data.socialLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.url}
                  {...external(link.url)}
                  aria-label={link.label}
                  className="grid size-10 place-items-center rounded-md border border-[var(--color-white-20)] text-[var(--color-white)] transition-[background-color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-[var(--color-brass)] hover:bg-[var(--color-brass)] hover:text-[var(--color-white)] lg:size-[3rem] lg:rounded-[0.5rem] lg:border-[0.0625rem]"
                >
                  <Icon name={link.icon} className="size-4 lg:size-[1.35rem]" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {data.linkGroups.map((group) => (
          <nav key={group.id} aria-label={group.title} className="lg:shrink-0">
            <h2 className={heading}>{group.title}</h2>
            <ul className="mt-3 flex flex-col gap-2 lg:mt-[1.3rem] lg:gap-[0.9rem]">
              {group.linkIds.flatMap((id) => links.filter((link) => link.id === id)).map((link) => (
                <li key={link.id}>
                  <a href={link.url} className={`group inline-flex items-center gap-1.5 lg:gap-[0.5rem] ${linkClass}`}>
                    <Icon name="TbChevronRight" className="size-3.5 text-[var(--color-brass-light)] transition-transform group-hover:translate-x-0.5 lg:size-[1.1rem]" strokeWidth={2.2} />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="col-span-2 md:col-span-1 lg:min-w-0">
          <h2 className={heading}>{data.contactTitle}</h2>
          <ul className="mt-3 flex flex-col gap-2.5 lg:mt-[1.3rem] lg:gap-[0.9rem]">
            {contactItems.map((item) => {
              const value = item.lines.join("\n");
              const content = (
                <>
                  <Icon name={item.icon} className="mt-0.5 size-5 shrink-0 text-[var(--color-brass-light)] lg:mt-[0.15rem] lg:size-[1.6rem]" strokeWidth={1.7} />
                  <span className="whitespace-pre-line">{value}</span>
                </>
              );
              return (
                <li key={item.id}>
                  {item.url ? (
                    <a href={item.url} {...external(item.url)} aria-label={`${item.title}: ${value}`} className={`flex items-start gap-3 lg:gap-[1rem] ${linkClass}`}>
                      {content}
                    </a>
                  ) : (
                    <p className="flex items-start gap-3 font-sans text-[0.95rem] text-[var(--color-white-70)] lg:gap-[1rem] lg:text-[1.3rem]">{content}</p>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="mx-4 border-t border-[var(--color-brass-line)] py-4 sm:mx-6 md:mx-8 lg:mx-[8rem] lg:border-t-[0.0625rem] lg:py-[1.4rem]">
        <p className="text-center font-sans text-[0.85rem] text-[var(--color-white-70)] lg:text-[1.2rem]">
          {copyrightStart}
          <a href={data.poweredBy.url} {...external(data.poweredBy.url)} className="text-[var(--color-white)] underline-offset-4 transition-colors hover:text-[var(--color-brass-light)] hover:underline">
            {data.poweredBy.label}
          </a>
          {copyrightEnd}
        </p>
      </div>
    </footer>
  );
};
