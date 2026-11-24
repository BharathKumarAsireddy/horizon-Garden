import type { Metadata } from "next";
import {
  BBB_URL,
  GEO,
  INSTAGRAM_URL,
  MAPS_URL,
  PHONE_TEL,
  SITE_URL,
  YELLOW_PAGES_URL,
  areas,
  faqs,
  products,
} from "@/lib/site-data";

export const SITE_NAME = "Horizon Gardens";

export const DEFAULT_TITLE =
  "Horizon Gardens | Plant Nursery & Landscape Supply in Loxahatchee Groves, FL";

export const DEFAULT_DESCRIPTION =
  "Plant nursery & landscape supply yard in Loxahatchee Groves, FL. Plants, flowers, mulch, topsoil, sand & rock with pickup or delivery across Palm Beach County.";

/**
 * Per-page metadata: title, description, canonical URL and matching
 * Open Graph / Twitter tags, so shared links show the right page title
 * rather than the site-wide default.
 */
// A page that sets its own openGraph replaces the root one wholesale, which
// drops the root opengraph-image file, so name the share image explicitly.
const SHARE_IMAGE = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: "Horizon Gardens plant nursery and landscape supply yard in Loxahatchee Groves, Florida",
};

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: SITE_NAME,
      url: path,
      title: fullTitle,
      description,
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [SHARE_IMAGE],
    },
  };
}

const BUSINESS_ID = `${SITE_URL}/#business`;

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["GardenStore", "LocalBusiness"],
  "@id": BUSINESS_ID,
  name: SITE_NAME,
  legalName: "Horizon Gardens Inc.",
  alternateName: "Horizon Gardens Inc.",
  description: DEFAULT_DESCRIPTION,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  image: [`${SITE_URL}/opengraph-image.jpg`, `${SITE_URL}/hero/yard.webp`],
  telephone: `+1${PHONE_TEL}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "230 D Rd",
    addressLocality: "Loxahatchee Groves",
    addressRegion: "FL",
    postalCode: "33470",
    addressCountry: "US",
  },
  geo: { "@type": "GeoCoordinates", ...GEO },
  hasMap: MAPS_URL,
  areaServed: [
    ...areas.map((name) => ({ "@type": "City", name: `${name}, FL` })),
    { "@type": "AdministrativeArea", name: "Palm Beach County, FL" },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "07:30",
      closes: "16:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "09:00",
      closes: "15:00",
    },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Plants & Landscape Materials",
    itemListElement: products.map((p) => ({
      "@type": "OfferCatalog",
      name: p.title,
      url: `${SITE_URL}/products/${p.slug}`,
    })),
  },
  sameAs: [INSTAGRAM_URL, BBB_URL, YELLOW_PAGES_URL],
};

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

/** BreadcrumbList for a page, starting from Home. */
export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}${c.path === "/" ? "" : c.path}`,
    })),
  };
}

/** Serialises JSON-LD safely for a <script> tag (escapes `<`). */
export function jsonLd(data: object) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
