const QUERY = "(prefers-reduced-motion: reduce)";

/** Whether the visitor asked for reduced motion (only in the browser) */
export const prefersReducedMotion = () => window.matchMedia(QUERY).matches;

/** Calls `onChange` whenever the visitor changes that setting; returns the clean-up */
export const subscribeReducedMotion = (onChange: () => void) => {
  const query = window.matchMedia(QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};
