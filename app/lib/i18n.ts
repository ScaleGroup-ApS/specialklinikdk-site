// ─────────────────────────────────────────────────────────────────────────────
// i18n — locale detection and path helpers.
//
// Danish is the default and keeps the CURRENT URLs unchanged (no SEO loss):
// `/priser`, `/omskaering-med-ringmetoden`, … stay exactly as they are. English
// lives under `/en/...` and Swedish under `/sv/...`. The URL prefix is the only
// source of truth for the active locale — there is no cookie that could
// disagree with what the address bar says — so a shared link always renders the
// language it points at.
//
// Swedish is wired through every helper here but not yet registered as routes
// or given a dictionary; adding it is a follow-up that touches only the route
// table and the content modules, not this file.
// ─────────────────────────────────────────────────────────────────────────────

export const LOCALES = ["da", "en", "sv"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "da";

/** The locales we actually serve today. Swedish joins this list when its
 *  dictionaries land; until then it is a known type but not an active route. */
export const ACTIVE_LOCALES: Locale[] = ["da", "en", "sv"];

const PREFIX: Record<Locale, string> = { da: "", en: "/en", sv: "/sv" };

export const LOCALE_LABELS: Record<Locale, string> = {
  da: "Dansk",
  en: "English",
  sv: "Svenska",
};

/** The `<html lang>` / `og:locale` value for a locale. */
export const HTML_LANG: Record<Locale, string> = { da: "da", en: "en", sv: "sv" };
export const OG_LOCALE: Record<Locale, string> = {
  da: "da_DK",
  en: "en_US",
  sv: "sv_SE",
};

/** Which locale a pathname belongs to, by its leading segment. */
export function localeFromPath(pathname: string): Locale {
  if (pathname === "/en" || pathname.startsWith("/en/")) return "en";
  if (pathname === "/sv" || pathname.startsWith("/sv/")) return "sv";
  return "da";
}

/** Strip the locale prefix, returning the canonical Danish path (always leading
 *  slash). `/en/priser` → `/priser`, `/en` → `/`, `/priser` → `/priser`. */
export function toDanishPath(pathname: string): string {
  const locale = localeFromPath(pathname);
  if (locale === "da") return pathname || "/";
  const stripped = pathname.slice(PREFIX[locale].length);
  return stripped === "" ? "/" : stripped;
}

/** Put a Danish path into another locale. `/priser` + en → `/en/priser`;
 *  `/` + en → `/en`; any path + da → itself. */
export function localizePath(danishPath: string, locale: Locale): string {
  const path = danishPath.startsWith("/") ? danishPath : `/${danishPath}`;
  if (locale === "da") return path;
  return path === "/" ? PREFIX[locale] : `${PREFIX[locale]}${path}`;
}

/** Translate whatever path we are on into the same page in another locale —
 *  what the language switcher links to. */
export function switchLocalePath(currentPath: string, target: Locale): string {
  return localizePath(toDanishPath(currentPath), target);
}

/**
 * A translatable value: Danish is required, the rest optional while they are
 * still being filled in. `pick` resolves the active locale and falls back to
 * Danish so a half-translated page can never render `undefined` — though an
 * active route only ships once its dictionary is complete.
 */
export type Dict<T> = { da: T; en?: T; sv?: T };

export function pick<T>(dict: Dict<T>, locale: Locale): T {
  return dict[locale] ?? dict.da;
}

/**
 * Which Danish pages already have an English version. The site is translated
 * page by page (medical copy is reviewed before it ships), so the language
 * switcher and the localised nav only offer English where it actually exists —
 * everywhere else they stay on Danish rather than link to a page that is not
 * translated yet. Add a path here the moment its `/en/…` route and English
 * copy land, and the links upgrade themselves.
 */
export const EN_READY: ReadonlySet<string> = new Set<string>([
  "/",
  "/priser",
  "/omskaering",
  "/forberedelse-inden-omskaering",
  "/omskaering-med-klassisk-metode",
  "/omskaering-med-ringmetoden",
  "/omskaering-med-fuld-bedoevelse",
  "/om-os",
  "/faq",
  "/kontakt-os",
  "/booking",
  "/privatlivspolitik",
  "/cookiepolitik",
  // NOTE: /kontakt-send and /tak-for-din-booking are intentionally NOT listed.
  // Both are noindex utility targets (form POST / booking confirmation), not
  // navigable pages — their /en/… routes are registered in routes.ts so they
  // resolve, but EN_READY drives the sitemap + language switcher, which should
  // not surface them.
]);

/** Which Danish pages already have a Swedish version. Same contract as
 *  {@link EN_READY}: Swedish is translated page by page and reviewed before it
 *  ships, so the switcher and localised nav only offer Swedish where the copy
 *  actually exists. /kontakt-send and /tak-for-din-booking are intentionally
 *  omitted for the same reason they are omitted from EN_READY. */
export const SV_READY: ReadonlySet<string> = new Set<string>([
  "/",
  "/priser",
  "/omskaering",
  "/forberedelse-inden-omskaering",
  "/omskaering-med-klassisk-metode",
  "/omskaering-med-ringmetoden",
  "/omskaering-med-fuld-bedoevelse",
  "/om-os",
  "/faq",
  "/kontakt-os",
  "/booking",
  "/privatlivspolitik",
  "/cookiepolitik",
]);

/** True if `danishPath` can be shown in `locale` today. Danish always; English
 *  only where {@link EN_READY} says so; Swedish only where {@link SV_READY} says so. */
export function pageHasLocale(danishPath: string, locale: Locale): boolean {
  if (locale === "da") return true;
  if (locale === "en") return EN_READY.has(danishPath);
  if (locale === "sv") return SV_READY.has(danishPath);
  return false;
}

/** Localise a Danish path for the active locale, but only if that page exists
 *  in it — otherwise fall back to the Danish URL so no link ever 404s. */
export function localizedHref(danishPath: string, locale: Locale): string {
  return pageHasLocale(danishPath, locale) ? localizePath(danishPath, locale) : danishPath;
}
