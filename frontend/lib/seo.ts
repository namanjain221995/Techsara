// ============================================
// TECHSARA - Central SEO configuration
// One source of truth for site URL, brand, locale and structured-data builders.
// ============================================

export const SITE = {
  url: "https://www.techsarasolutions.com",
  name: "Techsara",
  legalName: "Techsara Solutions",
  // en-US locale signals to search engines that the primary audience is the United States.
  locale: "en_US",
  twitter: "@techsara",
  description:
    "Techsara Solutions is a recruiting and staffing firm with an AI and technology practice, based in Frisco, Texas. We place technology, healthcare and professional talent with US employers, and build, deploy and operate enterprise AI systems.",
  // Static 1200x630 social card.
  ogImage: "/brand/og-image.png",
  // Raster logo for structured data: the source artwork on its navy field.
  logo: "/brand/techsara-logo-tile.png",
  // Name, address and phone for structured data. Offices and contact details for the
  // interface come from lib/content/site.ts; keep the two in step.
  telephone: "+1-323-486-6123",
  email: "hello@techsarasolutions.com",
  address: {
    streetAddress: "8668 John Hickman Pkwy, Suite 903",
    addressLocality: "Frisco",
    addressRegion: "TX",
    postalCode: "75034",
    addressCountry: "US",
  },
  secondaryAddress: {
    streetAddress: "15 Independence Blvd",
    addressLocality: "Warren",
    addressRegion: "NJ",
    postalCode: "07059",
    addressCountry: "US",
  },
  linkedIn: "https://www.linkedin.com/company/techsara-solutions",
  // Only profiles Techsara controls. An unverifiable sameAs link hurts more than it helps.
  sameAs: ["https://www.linkedin.com/company/techsara-solutions"],
} as const;

export const HOME_SERVICE_OFFERINGS = [
  {
    name: "Recruiting and Staffing",
    description: "Contract, contract-to-hire and direct-hire talent for technology, healthcare and professional roles.",
    path: "/solutions/talent",
    serviceType: "Staffing and recruiting",
  },
  {
    name: "Dedicated Engineering Teams",
    description: "Managed engineering teams for AI, data, cloud and software delivery.",
    path: "/solutions/team",
    serviceType: "Managed delivery team",
  },
  {
    name: "Generative AI and LLM Development",
    description: "Retrieval-grounded LLM applications, evaluation, guardrails and AI agents for enterprise workflows.",
    path: "/services/generative-ai",
    serviceType: "AI development",
  },
  {
    name: "Cloud, On-Premise and Edge AI Deployment",
    description:
      "AI infrastructure on AWS, Azure and GCP, on customer hardware, in air-gapped networks and at the edge.",
    path: "/services/cloud-deployment",
    serviceType: "AI infrastructure",
  },
  {
    name: "MLOps and Model Evaluation",
    description: "Model release pipelines, monitoring, evaluation and observability for AI in production.",
    path: "/services/mlops",
    serviceType: "MLOps",
  },
] as const;

/** Build an absolute URL from a site-relative path (always leading-slash, no trailing slash except root). */
export function absoluteUrl(path = "/") {
  const clean = path === "/" ? "" : path.replace(/\/+$/, "");
  return `${SITE.url}${clean.startsWith("/") || clean === "" ? clean : `/${clean}`}`;
}

/** Resolve an image reference to an absolute URL - passes through absolute (http) URLs,
 *  prefixes site-relative paths. Prevents double-prefixed URLs in structured data. */
function resolveImage(image?: string) {
  if (!image) return absoluteUrl(SITE.ogImage);
  return image.startsWith("http") ? image : absoluteUrl(image);
}

/**
 * Serialize structured data for injection into a <script type="application/ld+json"> via
 * dangerouslySetInnerHTML. JSON.stringify does NOT escape characters that can break out of
 * a <script> element ("</script>") or a JS string (U+2028/U+2029); this does, so editor-
 * authored content (titles, FAQ answers, …) can never terminate the script early. The
 * escaped sequences are still valid JSON, so crawlers parse the original characters.
 */
export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

/**
 * A complete Open Graph object for a page. Next.js replaces (does not deep-merge) the
 * `openGraph` field per route segment, so every page must restate type/siteName/locale/image
 * - this helper keeps that consistent in one place.
 */
export function pageOpenGraph(opts: { title: string; description: string; path: string }) {
  return {
    type: "website" as const,
    siteName: SITE.name,
    locale: SITE.locale,
    url: absoluteUrl(opts.path),
    title: opts.title,
    description: opts.description,
    images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: opts.title }],
  };
}

/**
 * Organization structured data - establishes the brand entity for Google's Knowledge Graph
 * and feeds AI search. United-States address/contact reinforces US geo-relevance.
 */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE.url}/#organization`,
    name: SITE.name,
    legalName: SITE.legalName,
    url: SITE.url,
    logo: `${SITE.url}${SITE.logo}`,
    description: SITE.description,
    foundingDate: "2021",
    areaServed: [
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "Canada" },
    ],
    knowsAbout: [
      "Recruiting",
      "IT Staffing",
      "Healthcare Recruitment",
      "Recruitment Process Outsourcing",
      "Artificial Intelligence",
      "Generative AI",
      "MLOps",
      "Cloud Deployment",
    ],
    address: {
      "@type": "PostalAddress",
      ...SITE.address,
    },
    location: [SITE.address, SITE.secondaryAddress].map((address) => ({
      "@type": "Place",
      address: { "@type": "PostalAddress", ...address },
    })),
    telephone: SITE.telephone,
    email: SITE.email,
    sameAs: [...SITE.sameAs],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: SITE.telephone,
      email: SITE.email,
      availableLanguage: ["English"],
      areaServed: "US",
    },
  };
}

/**
 * ProfessionalService (a LocalBusiness subtype): the headquarters as a local business
 * entity, with name, address and phone. Price range and opening hours are deliberately
 * omitted; neither is documented, and a wrong value here is worse than none.
 */
export function professionalServiceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE.url}/#localbusiness`,
    name: SITE.legalName,
    url: SITE.url,
    image: `${SITE.url}${SITE.ogImage}`,
    logo: `${SITE.url}${SITE.logo}`,
    telephone: SITE.telephone,
    email: SITE.email,
    address: {
      "@type": "PostalAddress",
      ...SITE.address,
    },
    areaServed: { "@type": "Country", name: "United States" },
    parentOrganization: { "@id": `${SITE.url}/#organization` },
    sameAs: [...SITE.sameAs],
  };
}

/** WebSite structured data - enables sitelinks search box and names the site entity. */
export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    url: SITE.url,
    name: SITE.name,
    description: SITE.description,
    inLanguage: "en-US",
    publisher: { "@id": `${SITE.url}/#organization` },
  };
}

/** Homepage WebPage structured data for the root URL. */
export function homePageJsonLd(opts: { title: string; description: string; dateModified?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE.url}/#webpage`,
    url: SITE.url,
    name: opts.title,
    description: opts.description,
    dateModified: opts.dateModified || "2026-11-29",
    inLanguage: "en-US",
    isPartOf: { "@id": `${SITE.url}/#website` },
    about: { "@id": `${SITE.url}/#organization` },
    mainEntity: { "@id": `${SITE.url}/#organization` },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: absoluteUrl(SITE.ogImage),
      width: 1200,
      height: 630,
    },
    audience: {
      "@type": "BusinessAudience",
      audienceType: "US enterprise technology leaders",
      geographicArea: { "@type": "Country", name: "United States" },
    },
    keywords: HOME_SERVICE_OFFERINGS.map((offering) => offering.name).join(", "),
    significantLink: HOME_SERVICE_OFFERINGS.map((offering) => absoluteUrl(offering.path)),
    // The headline and the positioning heading are the two lines that summarize the company.
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["#hero-title", "#positioning-title"],
    },
  };
}

/** Homepage catalog of the main services surfaced above the fold and in navigation. */
export function homeOfferCatalogJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    "@id": `${SITE.url}/#offer-catalog`,
    name: "Techsara AI engineering and technology talent services",
    url: SITE.url,
    itemListElement: HOME_SERVICE_OFFERINGS.map((offering) => ({
      "@type": "Offer",
      url: absoluteUrl(offering.path),
      areaServed: { "@type": "Country", name: "United States" },
      itemOffered: {
        "@type": "Service",
        "@id": `${absoluteUrl(offering.path)}#service`,
        name: offering.name,
        description: offering.description,
        serviceType: offering.serviceType,
        provider: { "@id": `${SITE.url}/#organization` },
        areaServed: { "@type": "Country", name: "United States" },
      },
    })),
  };
}

/** Service structured data for a service/solution detail page. */
export function serviceJsonLd(opts: { name: string; description: string; path: string; category?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    serviceType: opts.category || "AI Service",
    url: absoluteUrl(opts.path),
    areaServed: { "@type": "Country", name: "United States" },
    provider: { "@id": `${SITE.url}/#organization` },
  };
}

/** BreadcrumbList structured data - drives breadcrumb rich results in SERPs. */
export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/**
 * Open Graph object for an editorial article (blog post). Next.js replaces (does not merge)
 * `openGraph` per route, so - like pageOpenGraph - every field is restated here. Uses
 * type:"article" so social/AI crawlers treat it as a dated, authored piece.
 */
export function articleOpenGraph(opts: {
  title: string;
  description: string;
  path: string;
  publishedTime: string;
  modifiedTime?: string;
  authorName?: string;
  tags?: string[];
  image?: string;
}) {
  return {
    type: "article" as const,
    siteName: SITE.name,
    locale: SITE.locale,
    url: absoluteUrl(opts.path),
    title: opts.title,
    description: opts.description,
    publishedTime: opts.publishedTime,
    modifiedTime: opts.modifiedTime || opts.publishedTime,
    authors: opts.authorName ? [opts.authorName] : undefined,
    tags: opts.tags,
    images: [{ url: opts.image || SITE.ogImage, width: 1200, height: 630, alt: opts.title }],
  };
}

/**
 * Article structured data for one article or blog post. When the piece has a named author
 * it is attributed to that person; otherwise the publisher is given as the author, so no
 * person is invented for content that has none recorded.
 */
export function articleJsonLd(opts: {
  title: string;
  description: string;
  path: string;
  publishedDate: string;
  modifiedDate?: string;
  authorName?: string;
  authorTitle?: string;
  image?: string;
  keywords?: string[];
  section?: string;
  wordCount?: number;
}) {
  const url = absoluteUrl(opts.path);
  const organization = { "@id": `${SITE.url}/#organization` };
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    headline: opts.title,
    description: opts.description,
    image: resolveImage(opts.image),
    datePublished: opts.publishedDate,
    dateModified: opts.modifiedDate || opts.publishedDate,
    inLanguage: "en-US",
    isAccessibleForFree: true,
    author: opts.authorName
      ? {
          "@type": "Person",
          name: opts.authorName,
          ...(opts.authorTitle ? { jobTitle: opts.authorTitle } : {}),
          worksFor: organization,
        }
      : organization,
    publisher: organization,
    ...(opts.section ? { articleSection: opts.section } : {}),
    ...(opts.keywords?.length ? { keywords: opts.keywords.join(", ") } : {}),
    ...(opts.wordCount ? { wordCount: opts.wordCount } : {}),
  };
}

/** Blog structured data - names the blog entity and lists its posts as an itemized feed. */
export function blogJsonLd(posts: { title: string; description: string; path: string; datePublished: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${SITE.url}/blogs#blog`,
    name: `${SITE.name} Blog`,
    description:
      "Enterprise AI, staffing, cloud and MLOps insight for US B2B technology leaders - from the Techsara team.",
    url: absoluteUrl("/blogs"),
    inLanguage: "en-US",
    publisher: { "@id": `${SITE.url}/#organization` },
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      description: p.description,
      url: absoluteUrl(p.path),
      datePublished: p.datePublished,
    })),
  };
}

/** FAQPage structured data - surfaces an article's Q&A as eligible for FAQ rich results. */
export function faqPageJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

/**
 * HowTo structured data - encodes Techsara's real, step-by-step delivery methodology so AI
 * answer engines can extract "how Techsara works" (directly answers the audit's "Sparse
 * Methodology" / "Limited Proof Depth" findings). Steps describe the genuine process; do not
 * invent stages the team does not actually run.
 */
export function howToJsonLd(opts: {
  name: string;
  description: string;
  steps: { name: string; text: string; url?: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: opts.name,
    description: opts.description,
    step: opts.steps.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.name,
      text: s.text,
      ...(s.url ? { url: absoluteUrl(s.url) } : {}),
    })),
  };
}

/**
 * Person structured data for a real Techsara team member / author. Anchored by @id so the
 * same person can be referenced from BlogPosting.author, Organization.employee/founder, and
 * the /about page. ONLY emit for real, named people with verifiable profiles - never for
 * placeholder or fabricated identities (a Person node for a non-existent person is a trust
 * liability and an AI-detectable contradiction).
 */
export function personJsonLd(opts: {
  slug: string;
  name: string;
  jobTitle: string;
  bio?: string;
  image?: string;
  sameAs?: string[];
  knowsAbout?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE.url}/about#person-${opts.slug}`,
    name: opts.name,
    jobTitle: opts.jobTitle,
    ...(opts.bio ? { description: opts.bio } : {}),
    ...(opts.image ? { image: resolveImage(opts.image) } : {}),
    worksFor: { "@id": `${SITE.url}/#organization` },
    url: `${SITE.url}/about`,
    ...(opts.sameAs?.length ? { sameAs: opts.sameAs } : {}),
    ...(opts.knowsAbout?.length ? { knowsAbout: opts.knowsAbout } : {}),
  };
}

/**
 * AboutPage structured data - declares /about as the canonical "about" WebPage for the brand
 * entity so search/AI engines can resolve the company's identity, history, and people.
 */
export function aboutPageJsonLd(opts: { title: string; description: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${SITE.url}/about#webpage`,
    url: absoluteUrl("/about"),
    name: opts.title,
    description: opts.description,
    inLanguage: "en-US",
    isPartOf: { "@id": `${SITE.url}/#website` },
    about: { "@id": `${SITE.url}/#organization` },
    mainEntity: { "@id": `${SITE.url}/#organization` },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: absoluteUrl(SITE.ogImage),
      width: 1200,
      height: 630,
    },
  };
}

const EMPLOYMENT_TYPES: [RegExp, string][] = [
  [/full[\s-]?time/i, "FULL_TIME"],
  [/part[\s-]?time/i, "PART_TIME"],
  [/intern/i, "INTERN"],
  [/temp/i, "TEMPORARY"],
  [/contract|c2h|c2c|w-?2/i, "CONTRACTOR"],
];

/**
 * JobPosting structured data for one live role. Emitted only for roles that are open,
 * dated and described (the caller checks), so nothing stale is advertised to search.
 * Location is passed through as published in Salesforce; no country is assumed.
 */
export function jobPostingJsonLd(opts: {
  title: string;
  descriptionHtml: string;
  datePosted: string;
  validThrough?: string;
  employmentType: string;
  location: string;
  workMode: string;
  identifier: string;
  url: string;
}) {
  const employmentType = EMPLOYMENT_TYPES.find(([pattern]) => pattern.test(opts.employmentType))?.[1] ?? "OTHER";
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: opts.title,
    description: opts.descriptionHtml,
    datePosted: opts.datePosted,
    ...(opts.validThrough ? { validThrough: opts.validThrough } : {}),
    employmentType,
    identifier: { "@type": "PropertyValue", name: SITE.legalName, value: opts.identifier },
    hiringOrganization: {
      "@type": "Organization",
      name: SITE.legalName,
      sameAs: SITE.url,
      logo: `${SITE.url}${SITE.logo}`,
    },
    ...(opts.location
      ? {
          jobLocation: {
            "@type": "Place",
            address: { "@type": "PostalAddress", addressLocality: opts.location },
          },
        }
      : {}),
    ...(/remote/i.test(opts.workMode) ? { jobLocationType: "TELECOMMUTE" } : {}),
    directApply: true,
    url: opts.url,
  };
}
