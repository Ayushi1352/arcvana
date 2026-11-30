/** Shared shape of the buttons: height, padding and text size on phones, tablets and from 1024px up */
export const buttonSize =
  "h-12 gap-2.5 rounded-md px-6 text-[0.95rem] lg:h-[4.2rem] lg:gap-[0.9rem] lg:rounded-[0.5rem] lg:px-[2.4rem] lg:text-[1.35rem]";

/**
 * Bronze button with white text ("Start Your Project", the header's "Contact Us", the form button): on hover it turns
 * warm charcoal (a fading layer, so the colour changes smoothly)
 */
export const buttonClass =
  "group relative isolate inline-flex items-center justify-center overflow-hidden whitespace-nowrap bg-[var(--color-brass)] font-sans font-semibold tracking-[0.02em] text-[var(--color-white)] shadow-[0_0.8rem_1.6rem_-1rem_var(--color-shadow-brass)] transition-[transform,color] duration-300 before:absolute before:inset-0 before:-z-10 before:bg-[var(--color-graphite)] before:opacity-0 before:transition-opacity before:duration-300 hover:-translate-y-0.5 hover:text-[var(--color-white)] hover:before:opacity-100 disabled:cursor-wait disabled:opacity-80";

/** Outlined charcoal button on a light background ("View Our Work"): fills charcoal on hover */
export const outlineButtonClass =
  "group inline-flex items-center justify-center whitespace-nowrap border border-[var(--color-graphite)] font-sans font-semibold tracking-[0.02em] text-[var(--color-graphite)] transition-[background-color,color,transform] duration-300 hover:-translate-y-0.5 hover:bg-[var(--color-graphite)] hover:text-[var(--color-white)] lg:border-[0.0625rem]";

/** arrow inside a button that moves a little to the right on hover */
export const buttonArrow = "shrink-0 transition-transform duration-300 group-hover:translate-x-1";
