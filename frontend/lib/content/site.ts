/**
 * Company facts and navigation shared by the header, footer, contact surfaces and
 * structured data. Everything here is either already published by Techsara
 * (lib/seo.ts NAP, the About page) or was supplied directly by the company.
 */

export type Office = {
  city: string;
  region: string;
  lines: string[];
  postalCode: string;
  country: string;
};

export const COMPANY = {
  name: "Techsara",
  legalName: "Techsara Solutions, Inc.",
  founded: 2021,
  mission: "Impact Through Employment",
  email: "hello@techsarasolutions.com",
  salesEmail: "sales@techsarasolutions.com",
  phoneDisplay: "(323) 486-6123",
  phoneHref: "tel:+13234866123",
  linkedIn: "https://www.linkedin.com/company/techsara-solutions",
  offices: [
    {
      city: "Frisco",
      region: "TX",
      lines: ["8668 John Hickman Pkwy, Suite 903"],
      postalCode: "75034",
      country: "United States",
    },
    {
      city: "Warren",
      region: "NJ",
      lines: ["15 Independence Blvd"],
      postalCode: "07059",
      country: "United States",
    },
  ] satisfies Office[],
  /** Delivery locations in India. City names only: no street addresses are published. */
  indiaLocations: ["Ahmedabad", "Noida"],
} as const;

export const MAILTO_HREF = `mailto:${COMPANY.email}?cc=${COMPANY.salesEmail}`;

export type NavMenuId = "services" | "solutions";

export type NavItem = {
  label: string;
  href: string;
  menu?: NavMenuId;
  /** Other path prefixes that should mark this item as current. */
  alsoActiveFor?: string[];
};

/** Staffing leads: recruiting is the core of the business, AI services the second practice. */
export const PRIMARY_NAV: NavItem[] = [
  { label: "Staffing", href: "/solutions", menu: "solutions" },
  { label: "AI Services", href: "/services", menu: "services" },
  { label: "Industries", href: "/industries" },
  { label: "Insights", href: "/articles" },
  { label: "Company", href: "/about" },
  { label: "Careers", href: "/careers", alsoActiveFor: ["/jobsearch", "/life-at-techsara"] },
];

export const LEGAL_NAV = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "EULA", href: "/eula" },
];
