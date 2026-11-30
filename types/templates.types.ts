export interface ThemeFonts {
  primary: string;
  display: string;
}

export interface ThemeData {
  fonts: ThemeFonts;
}

export interface SiteMetadataData {
  title: string;
  description: string;
  lang: string;
}

export interface LinkItem {
  id: string;
  label: string;
  url: string;
}

export interface ButtonData {
  text: string;
  url: string;
  /** icon before the text (an icon name from components/ui/Icon.tsx) */
  icon?: string;
}

/** A phone number, e-mail, address or studio hours (shared by the contact section and the footer) */
export interface ContactItem {
  id: string;
  icon: string;
  title: string;
  /** "\n" starts a new line */
  value: string;
  /** without a url the detail is shown as plain text (studio hours) */
  url?: string;
}

export interface SocialLink {
  id: string;
  icon: string;
  label: string;
  url: string;
}

export interface CompanyData {
  /** the logo's word ("ARCVANA") and the small spaced line under it ("ARCHITECTURE & INTERIORS") */
  logoText: string;
  logoSubtext: string;
  /** the arch mark beside the words: for light backgrounds, and a light version for the dark footer */
  logoMark: string;
  logoMarkLight: string;
  logoMarkWidth: number;
  logoMarkHeight: number;
  /** the studio's phone, e-mail, address and hours, written once for the whole site */
  contactItems: ContactItem[];
  socialLinks: SocialLink[];
  /** label of the list of social links ("Follow Arcvana") */
  socialLabel: string;
}

export interface FooterLinkGroup {
  id: string;
  title: string;
  /** ids of the header menu links shown in this column, in this order */
  linkIds: string[];
}

export interface FooterData {
  logoUrl: string;
  homeLabel: string;
  about: string;
  linkGroups: FooterLinkGroup[];
  contactTitle: string;
  /** which of the company contact details the footer shows, in this order (the studio hours are left out) */
  contactIds: string[];
  copyrightText: string;
  /** Fills "{poweredBy}" in the copyright line as a link */
  poweredBy: Omit<LinkItem, "id">;
}

export interface HeaderData {
  logoUrl: string;
  homeLabel: string;
  navLinks: LinkItem[];
  button: ButtonData;
  mainNavLabel: string;
  mobileNavLabel: string;
  openMenuLabel: string;
  closeMenuLabel: string;
}

/** A section title: the words in charcoal, the highlighted words in bronze on their own line, and any words after them */
export interface SplitTitle {
  titleTop: string;
  titleAccent: string;
  titleEnd?: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface HeroData extends SplitTitle {
  id: string;
  label: string;
  description: string;
  primaryButton: ButtonData;
  secondaryButton: ButtonData;
  image: string;
  imageAlt: string;
}

export interface FeatureItem {
  id: string;
  icon: string;
  title: string;
  text: string;
}

export interface AboutData extends SplitTitle {
  id: string;
  label: string;
  description: string;
  /** "Who We Are" and "Our Goal" */
  pillars: FeatureItem[];
  /** the bronze badge on the photo ("12+ / Years of design & build") */
  experience: StatItem;
  image: string;
  imageAlt: string;
}

export interface ServiceItem extends FeatureItem {
  image: string;
  imageAlt: string;
}

export interface ServicesData extends SplitTitle {
  id: string;
  label: string;
  description: string;
  button: ButtonData;
  items: ServiceItem[];
}

export interface ProjectItem {
  id: string;
  category: string;
  title: string;
  location: string;
  year: string;
  image: string;
  imageAlt: string;
}

export interface ProjectsData extends SplitTitle {
  id: string;
  label: string;
  description: string;
  /** "Show project {n}" for the narrow panels from 1024px up */
  showLabel: string;
  items: ProjectItem[];
}

export interface WhyChooseData extends SplitTitle {
  id: string;
  label: string;
  description: string;
  items: FeatureItem[];
  image: string;
  imageAlt: string;
  badge: StatItem & { icon: string };
  button: ButtonData;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  project: string;
  stars: number;
  image: string;
  imageAlt: string;
}

export interface TestimonialsData extends SplitTitle {
  id: string;
  label: string;
  description: string;
  /** "{stars} out of 5 stars" */
  ratingLabel: string;
  prevLabel: string;
  nextLabel: string;
  /** "Show review {n}" */
  dotLabel: string;
  items: TestimonialItem[];
}

export interface FormField {
  placeholder: string;
  /** icon on the left of the field */
  icon: string;
}

export interface EnquiryFormData {
  title: string;
  fields: {
    name: FormField;
    email: FormField;
    phone: FormField;
    service: FormField & { options: string[] };
    message: FormField;
  };
  button: string;
  sending: string;
  note: string;
  /** "{name}" is the visitor's first name */
  successTitle: string;
  /** the same title when the visitor gave no name */
  successTitleNoName: string;
  success: string;
  closeLabel: string;
}

export interface ContactData extends SplitTitle {
  id: string;
  label: string;
  description: string;
  image: string;
  imageAlt: string;
  /** title of the charcoal card with the studio's details */
  infoTitle: string;
  form: EnquiryFormData;
}

interface Variants<T> {
  variants: Record<string, T>;
}

export interface TemplateComponent {
  key: string;
  component: string;
}

export interface ArcvanaTemplateData {
  common: {
    theme: ThemeData;
    metadata: SiteMetadataData;
    company: CompanyData;
    Footer: FooterData;
  };
  categories: {
    Construction: {
      sections: {
        Header?: Variants<HeaderData>;
        Hero?: Variants<HeroData>;
        About?: Variants<AboutData>;
        Services?: Variants<ServicesData>;
        Projects?: Variants<ProjectsData>;
        WhyChoose?: Variants<WhyChooseData>;
        Testimonials?: Variants<TestimonialsData>;
        Contact?: Variants<ContactData>;
      };
      templateComponents: {
        [template: string]: {
          shared: Record<string, string>;
          pages: Record<string, { components: TemplateComponent[] }>;
        };
      };
    };
  };
}
