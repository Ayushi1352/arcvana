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
}

export interface ContactItem {
  id: string;
  icon: string;
  title: string;
  value: string;
  url?: string;
}

export interface SocialLink {
  id: string;
  icon: string;
  label: string;
  url: string;
}

export interface CompanyData {
  logoText: string;
  logoSubtext: string;
  logoMark: string;
  logoMarkLight: string;
  logoMarkWidth: number;
  logoMarkHeight: number;
  contactItems: ContactItem[];
  socialLinks: SocialLink[];
  socialLabel: string;
}

export interface FooterLinkGroup {
  id: string;
  title: string;
  linkIds: string[];
}

export interface FooterData {
  logoUrl: string;
  homeLabel: string;
  about: string;
  linkGroups: FooterLinkGroup[];
  contactTitle: string;
  contactIds: string[];
  copyrightText: string;
  poweredBy: {
    label: string;
    url: string;
  };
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

export interface HeroData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  titleEnd: string;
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

export interface AboutData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  pillars: FeatureItem[];
  badge: {
    value: string;
    label: string;
  };
  image: string;
  imageAlt: string;
}

export interface ServiceItem extends FeatureItem {
  image: string;
  imageAlt: string;
}

export interface ServicesData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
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

export interface ProjectsData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  showLabel: string;
  items: ProjectItem[];
}

export interface WhyChooseData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  items: FeatureItem[];
  image: string;
  imageAlt: string;
  badge: {
    icon: string;
    value: string;
    label: string;
  };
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

export interface TestimonialsData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  ratingLabel: string;
  prevLabel: string;
  nextLabel: string;
  dotLabel: string;
  items: TestimonialItem[];
}

export interface FormField {
  placeholder: string;
  icon: string;
}

export interface EnquiryFormData {
  title: string;
  fields: {
    name: FormField;
    email: FormField;
    phone: FormField;
    service: FormField;
    message: FormField;
  };
  serviceOptions: string[];
  button: string;
  sending: string;
  note: string;
  successTitle: string;
  successTitleNoName: string;
  success: string;
  closeLabel: string;
}

export interface ContactData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  image: string;
  imageAlt: string;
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
