import { type RouteConfig, index, route } from "@react-router/dev/routes";

// Danish pages keep their current URLs (no SEO change). Each content page is
// also mounted under `/en/…` using the SAME route module — the component reads
// the active locale from the URL (see app/lib/i18n.ts) and renders the English
// copy. Swedish (`/sv/…`) is wired through the helpers but not registered yet.
const PAGES: Array<[path: string, file: string]> = [
  ["omskaering", "routes/omskaering.tsx"],
  ["forberedelse-inden-omskaering", "routes/forberedelse-inden-omskaering.tsx"],
  ["omskaering-med-klassisk-metode", "routes/omskaering-med-klassisk-metode.tsx"],
  ["omskaering-med-ringmetoden", "routes/omskaering-med-ringmetoden.tsx"],
  ["omskaering-med-fuld-bedoevelse", "routes/omskaering-med-fuld-bedoevelse.tsx"],
  ["om-os", "routes/omos.tsx"],
  ["faq", "routes/faq.tsx"],
  ["kontakt-os", "routes/kontaktos.tsx"],
  ["kontakt-send", "routes/kontakt-send.tsx"],
  ["booking", "routes/booking.tsx"],
  ["tak-for-din-booking", "routes/tak-for-din-booking.tsx"],
  ["priser", "routes/priser.tsx"],
  ["privatlivspolitik", "routes/privatlivspolitik.tsx"],
  ["cookiepolitik", "routes/cookiepolitik.tsx"],
];

// English pages that exist today (must match EN_READY in i18n.ts). React Router
// needs a distinct module file per route, so each English page is a thin
// re-export wrapper of its Danish module (e.g. routes/en.index.tsx → routes/index.tsx);
// the shared component reads the locale from the URL. A page joins this list in
// the same PR that adds its English copy + wrapper.
const EN_PAGES: Array<[path: string, file: string]> = [
  ["en", "routes/en.index.tsx"], // the `/en` home
  ["en/priser", "routes/en.priser.tsx"],
  ["en/omskaering", "routes/en.omskaering.tsx"],
  ["en/forberedelse-inden-omskaering", "routes/en.forberedelse-inden-omskaering.tsx"],
  ["en/omskaering-med-klassisk-metode", "routes/en.omskaering-med-klassisk-metode.tsx"],
  ["en/omskaering-med-ringmetoden", "routes/en.omskaering-med-ringmetoden.tsx"],
  ["en/omskaering-med-fuld-bedoevelse", "routes/en.omskaering-med-fuld-bedoevelse.tsx"],
  ["en/om-os", "routes/en.omos.tsx"],
  ["en/faq", "routes/en.faq.tsx"],
  ["en/kontakt-os", "routes/en.kontaktos.tsx"],
  ["en/kontakt-send", "routes/en.kontakt-send.tsx"],
  ["en/booking", "routes/en.booking.tsx"],
  ["en/tak-for-din-booking", "routes/en.tak-for-din-booking.tsx"],
  ["en/privatlivspolitik", "routes/en.privatlivspolitik.tsx"],
  ["en/cookiepolitik", "routes/en.cookiepolitik.tsx"],
];

export default [
  index("routes/index.tsx"),
  route("robots.txt", "routes/robots[.]txt.tsx"),
  route("sitemap.xml", "routes/sitemap[.]xml.tsx"),

  ...PAGES.map(([path, file]) => route(path, file)),

  ...EN_PAGES.map(([path, file]) => route(path, file, { id: `en-${path.replace(/\//g, "-")}` })),

  route("*", "routes/catch-all.tsx"),
] satisfies RouteConfig;
