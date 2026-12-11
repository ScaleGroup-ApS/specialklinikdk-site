// ─────────────────────────────────────────────────────────────────────────────
// SEO Helpers
// Generates meta tags, Open Graph, JSON-LD structured data, and canonical URLs.
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Fast kanonisk produktions-origin. Bruges til canonical-links, og:url og
 * JSON-LD @id/url. MÅ IKKE udledes af `new URL(request.url).origin` — bag
 * ingress/proxy er request-protokollen http, så canonicals blev http:// (GSC-
 * fejl). Hardcodet https her, så alle canonicals er korrekte uanset request.
 */
export const SITE_URL = "https://specialklinik.dk";

import { ACTIVE_LOCALES, HTML_LANG, localizePath } from "./i18n";

/**
 * hreflang alternates for a page, keyed off its canonical Danish path
 * (`/priser`, `/` for the home page, …). Emits one `alternate` per active
 * locale plus `x-default` → Danish, which is what tells Google the Danish URL
 * is the fallback for unmatched languages. Returns link descriptors for React
 * Router's `meta` export; the route adds its own `canonical` separately so the
 * existing Danish canonicals stay exactly as they were.
 */
export function localeUrl(danishPath: string, locale: "da" | "en" | "sv"): string {
  // No page path ends in a slash, so trimming a trailing one only normalises
  // the home page ("/" → "") — keeping the Danish home canonical exactly
  // `https://specialklinik.dk`, unchanged.
  return (SITE_URL + localizePath(danishPath, locale)).replace(/\/+$/, "");
}

export function buildAltLinks(danishPath: string) {
  // The key must be lowercase `hreflang` — React Router renders meta `link`
  // descriptor keys verbatim, so `hrefLang` would ship an attribute Google does
  // not recognise.
  const links = ACTIVE_LOCALES.map((l) => ({
    tagName: "link" as const,
    rel: "alternate",
    hreflang: HTML_LANG[l],
    href: localeUrl(danishPath, l),
  }));
  links.push({
    tagName: "link" as const,
    rel: "alternate",
    hreflang: "x-default",
    href: localeUrl(danishPath, "da"),
  });
  return links;
}

interface SeoOptions {
  title: string;
  description?: string;
  url?: string;
  siteName?: string;
  siteUrl?: string;
  type?: "website" | "article";
  image?: string;
  imageAlt?: string;
  locale?: string;
  publishedTime?: string;
  modifiedTime?: string;
  noindex?: boolean;
}

/**
 * Generate a complete set of meta tags for React Router's `meta` export.
 */
export function buildMeta(opts: SeoOptions) {
  const meta: Array<Record<string, string>> = [
    { title: opts.title },
  ];

  if (opts.description) {
    meta.push({ name: "description", content: opts.description });
  }

  // Open Graph
  meta.push({ property: "og:title", content: opts.title });
  meta.push({ property: "og:type", content: opts.type ?? "website" });
  if (opts.description) {
    meta.push({ property: "og:description", content: opts.description });
  }
  if (opts.url) {
    meta.push({ property: "og:url", content: opts.url });
  }
  if (opts.siteName) {
    meta.push({ property: "og:site_name", content: opts.siteName });
  }
  meta.push({ property: "og:locale", content: opts.locale ?? "da_DK" });

  if (opts.image) {
    meta.push({ property: "og:image", content: opts.image });
    meta.push({ property: "og:image:width", content: "1200" });
    meta.push({ property: "og:image:height", content: "630" });
    if (opts.imageAlt) {
      meta.push({ property: "og:image:alt", content: opts.imageAlt });
    }
  }

  // Twitter Card
  meta.push({ name: "twitter:card", content: opts.image ? "summary_large_image" : "summary" });
  meta.push({ name: "twitter:title", content: opts.title });
  if (opts.description) {
    meta.push({ name: "twitter:description", content: opts.description });
  }
  if (opts.image) {
    meta.push({ name: "twitter:image", content: opts.image });
  }

  // Article dates
  if (opts.type === "article") {
    if (opts.publishedTime) {
      meta.push({ property: "article:published_time", content: opts.publishedTime });
    }
    if (opts.modifiedTime) {
      meta.push({ property: "article:modified_time", content: opts.modifiedTime });
    }
  }

  // Robots — noindex,follow (not nofollow) so link equity still flows
  // through pages like the booking confirmation screen.
  if (opts.noindex) {
    meta.push({ name: "robots", content: "noindex, follow" });
  }

  return meta;
}

/**
 * Generate MedicalClinic JSON-LD (site-wide entity/NAP data).
 * Used on every page so Google, the Knowledge Graph, and AI answer
 * engines (AI Overviews, Perplexity, ChatGPT search) can resolve a
 * single, consistent entity for the clinic.
 */
export function buildWebsiteJsonLd(siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "@id": `${siteUrl}/#organization`,
    name: "Specialklinik Taastrup",
    alternateName: "Specialklinik Taastrup / ABB Medical ApS",
    description:
      "Professionel omskæring i trygge rammer for drengebørn. Tryghed — hele vejen.",
    url: siteUrl,
    telephone: "+4520763516",
    email: "kontakt@specialklinik.dk",
    priceRange: "kr.",
    medicalSpecialty: "Surgical",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Taastrup Hovedgade 80, 2. th",
      postalCode: "2630",
      addressLocality: "Taastrup",
      addressCountry: "DK",
    },
    areaServed: "DK",
    availableService: {
      "@type": "MedicalProcedure",
      name: "Rituel drengeomskæring",
      procedureType: "https://schema.org/PercutaneousProcedure",
    },
  };
}

/**
 * Generate FAQPage JSON-LD for a set of question/answer pairs.
 * FAQPage markup is heavily used by AI Overviews and answer engines to
 * source direct answers, in addition to classic rich-result snippets.
 */
export function buildFaqJsonLd(
  items: Array<{
    q: string;
    a?: string;
    blocks?: Array<{ type: "p" | "ul"; text?: string; items?: string[] }>;
  }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a ?? flattenFaqBlocks(item.blocks ?? []),
      },
    })),
  };
}

function flattenFaqBlocks(
  blocks: Array<{ type: "p" | "ul"; text?: string; items?: string[] }>,
): string {
  return blocks
    .map((block) => (block.type === "ul" ? (block.items ?? []).join(" ") : block.text))
    .filter(Boolean)
    .join(" ");
}

/** Strip HTML tags from a string (for use in meta descriptions). */
export function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&nbsp;/g, " ")
    .trim();
}
