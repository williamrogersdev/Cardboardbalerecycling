import { faqItems } from "@/lib/data";

const SITE_URL = "https://www.cardboardbalerecycling.com";
const SITE_NAME = "Cardboard Bale Recycling";
const DESCRIPTION =
  "Commercial cardboard bale pickup, OCC bale buyback, loose cardboard recycling, and baler rental for warehouses, retail stores, and distribution centers across the United States.";

function JsonLdScript({ schema }: { schema: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// Organization schema for the site. No address, phone, geo or ratings: the
// site is a referral service, not a recycler with a location.
export function OrganizationJsonLd({
  city,
  state,
}: {
  city?: string;
  state?: string;
} = {}) {
  const areaServed =
    city && state
      ? [
          { "@type": "City", name: `${city}, ${state}` },
          { "@type": "State", name: state },
        ]
      : state
        ? { "@type": "State", name: state }
        : { "@type": "Country", name: "United States" };

  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    description: DESCRIPTION,
    areaServed,
    address: {
      "@type": "PostalAddress",
      ...(city ? { addressLocality: city } : {}),
      ...(state ? { addressRegion: state } : {}),
      addressCountry: "US",
    },
  };

  return <JsonLdScript schema={schema} />;
}

// Service schema for the services page.
export function ServiceJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Commercial Cardboard Bale Recycling",
    serviceType: "Cardboard Recycling",
    description:
      "Commercial cardboard bale pickup, OCC bale sales, loose cardboard collection, and baler rental for businesses nationwide.",
    provider: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    areaServed: {
      "@type": "Country",
      name: "United States",
    },
  };

  return <JsonLdScript schema={schema} />;
}

// FAQ schema for FAQ sections.
export function FAQJsonLd({ items }: { items?: typeof faqItems }) {
  const faqData = items || faqItems;

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqData.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return <JsonLdScript schema={schema} />;
}

// Breadcrumb schema for location pages.
export function BreadcrumbJsonLd({
  items,
}: {
  items: { name: string; url: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return <JsonLdScript schema={schema} />;
}

// Website schema for the home page.
export function WebsiteJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description: DESCRIPTION,
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
    },
  };

  return <JsonLdScript schema={schema} />;
}

// HowTo schema for the how-it-works page.
export function HowToJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How commercial cardboard bale recycling works",
    description:
      "How to request cardboard bale pickup, OCC bale pricing, or baler rental for your facility.",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Share your cardboard volume",
        text: "Fill in the free, no-obligation quote request with your volume, bale format, and location.",
        url: `${SITE_URL}/quote`,
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Review service options",
        text: "We review your facility volume, dock access, and regional routing options.",
        url: `${SITE_URL}/how-it-works`,
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Receive your quote",
        text: "Get clear pricing, rebate terms where applicable, and a proposed pickup schedule.",
        url: `${SITE_URL}/how-it-works`,
      },
      {
        "@type": "HowToStep",
        position: 4,
        name: "Schedule pickup",
        text: "Approve the schedule and start recurring or on-call cardboard bale pickup.",
        url: `${SITE_URL}/pricing`,
      },
    ],
  };

  return <JsonLdScript schema={schema} />;
}

// Combined schema for the root layout.
export function HomePageJsonLd() {
  return (
    <>
      <OrganizationJsonLd />
      <WebsiteJsonLd />
    </>
  );
}
