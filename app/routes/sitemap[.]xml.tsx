/**
 * sitemap[.]xml route — served at /sitemap.xml
 *
 * Static sitemap generated from the app's route table (app/routes.ts).
 * The site is fully code-defined, so routes are enumerated here directly.
 * Each page lists its language versions as xhtml:link alternates, and a
 * translated page also gets its own `<url>` entry.
 */
import type { Route } from "./+types/sitemap[.]xml";
import { localeUrl, SITE_URL } from "~/lib/seo";
import { ACTIVE_LOCALES, EN_READY, HTML_LANG, pageHasLocale, SV_READY } from "~/lib/i18n";

/** Public routes with their sitemap priority. Keep in sync with app/routes.ts. */
const ROUTES: Array<{ path: string; priority: string; changefreq: string }> = [
  { path: "", priority: "1.0", changefreq: "weekly" },
  { path: "omskaering", priority: "0.8", changefreq: "monthly" },
  { path: "priser", priority: "0.8", changefreq: "monthly" },
  { path: "booking", priority: "0.8", changefreq: "monthly" },
  { path: "omskaering-med-klassisk-metode", priority: "0.7", changefreq: "monthly" },
  { path: "omskaering-med-ringmetoden", priority: "0.7", changefreq: "monthly" },
  { path: "omskaering-med-fuld-bedoevelse", priority: "0.7", changefreq: "monthly" },
  { path: "forberedelse-inden-omskaering", priority: "0.7", changefreq: "monthly" },
  { path: "om-os", priority: "0.6", changefreq: "monthly" },
  { path: "faq", priority: "0.6", changefreq: "monthly" },
  { path: "kontakt-os", priority: "0.6", changefreq: "monthly" },
  { path: "privatlivspolitik", priority: "0.3", changefreq: "yearly" },
  { path: "cookiepolitik", priority: "0.3", changefreq: "yearly" },
];

export async function loader(_args: Route.LoaderArgs) {
  const lastmod = new Date().toISOString().split("T")[0];

  const urls: string[] = [];
  for (const r of ROUTES) {
    const danishPath = r.path ? `/${r.path}` : "/";

    // The language alternates this page offers (da always; en/sv where ready),
    // plus x-default → Danish. Shared by every language version of the page.
    const alternates = [
      ...ACTIVE_LOCALES.filter((l) => pageHasLocale(danishPath, l)).map(
        (l) => `    <xhtml:link rel="alternate" hreflang="${HTML_LANG[l]}" href="${escapeXml(localeUrl(danishPath, l))}"/>`,
      ),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(localeUrl(danishPath, "da"))}"/>`,
    ].join("\n");

    const entry = (loc: string) => `  <url>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
${alternates}
  </url>`;

    urls.push(entry(localeUrl(danishPath, "da")));
    if (EN_READY.has(danishPath)) urls.push(entry(localeUrl(danishPath, "en")));
    if (SV_READY.has(danishPath)) urls.push(entry(localeUrl(danishPath, "sv")));
  }

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    "</urlset>",
  ].join("\n");

  return new Response(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}
