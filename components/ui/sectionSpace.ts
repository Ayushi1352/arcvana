/**
 * Space of a section above and below its content: phones 64px · tablets 80px · from 1024px up 4rem
 * (on the 1920px canvas: 64px, so 48px at 1440px and 34px at 1024px), giving 8rem / 10rem / 8rem between sections.
 */
export const sectionSpace = "py-16 sm:py-20 lg:py-[4rem]";

/** The same space above the footer's content, so the gap above the footer matches the gap between sections */
export const sectionSpaceTop = "pt-16 sm:pt-20 lg:pt-[4rem]";

/** The same space below the hero's content, so Hero → About matches the gap between all other sections */
export const sectionSpaceBottom = "pb-16 sm:pb-20 lg:pb-[4rem]";

/** The fixed header's compact height, so a menu link scrolls its section to just below the header */
export const scrollMargin = "scroll-mt-[4.5rem] lg:scroll-mt-[6rem]";

/** Side space of the content: phones and tablets, and from 1024px up the canvas' 8rem margins */
export const sidePadding = "px-4 sm:px-6 md:px-8 lg:px-[8rem]";
