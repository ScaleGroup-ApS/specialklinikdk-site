import { useState } from "react";
import { useLocation } from "react-router";
import {
  ACTIVE_LOCALES,
  localeFromPath,
  localizedHref,
  pageHasLocale,
  switchLocalePath,
  toDanishPath,
  type Locale,
} from "~/lib/i18n";

interface HeaderProps {
  siteName?: string;
  lightBg?: boolean;
}

type NavItem = { title: string; url: string; children?: Array<{ title: string; url: string }> };

// Nav labels per locale. URLs are always the Danish (canonical) paths; the
// header localises each href for the active locale, so the English menu links
// to /en/… automatically.
const NAV: Record<Locale, NavItem[]> = {
  da: [
    {
      title: "Omskæring",
      url: "/omskaering",
      children: [
        { title: "Om omskæring", url: "/omskaering" },
        { title: "Ringmetoden", url: "/omskaering-med-ringmetoden" },
        { title: "Klassisk metode", url: "/omskaering-med-klassisk-metode" },
        { title: "Fuld bedøvelse", url: "/omskaering-med-fuld-bedoevelse" },
        { title: "Forberedelse", url: "/forberedelse-inden-omskaering" },
      ],
    },
    { title: "Om os", url: "/om-os" },
    { title: "FAQ", url: "/faq" },
    { title: "Priser", url: "/priser" },
    { title: "Kontakt", url: "/kontakt-os" },
  ],
  en: [
    {
      title: "Circumcision",
      url: "/omskaering",
      children: [
        { title: "About circumcision", url: "/omskaering" },
        { title: "The Ring method", url: "/omskaering-med-ringmetoden" },
        { title: "Classic method", url: "/omskaering-med-klassisk-metode" },
        { title: "General anaesthesia", url: "/omskaering-med-fuld-bedoevelse" },
        { title: "Preparation", url: "/forberedelse-inden-omskaering" },
      ],
    },
    { title: "About us", url: "/om-os" },
    { title: "FAQ", url: "/faq" },
    { title: "Prices", url: "/priser" },
    { title: "Contact", url: "/kontakt-os" },
  ],
  sv: [
    {
      title: "Omskärelse",
      url: "/omskaering",
      children: [
        { title: "Om omskärelse", url: "/omskaering" },
        { title: "Ringmetoden", url: "/omskaering-med-ringmetoden" },
        { title: "Klassisk metod", url: "/omskaering-med-klassisk-metode" },
        { title: "Full narkos", url: "/omskaering-med-fuld-bedoevelse" },
        { title: "Förberedelse", url: "/forberedelse-inden-omskaering" },
      ],
    },
    { title: "Om oss", url: "/om-os" },
    { title: "FAQ", url: "/faq" },
    { title: "Priser", url: "/priser" },
    { title: "Kontakt", url: "/kontakt-os" },
  ],
};

const UI: Record<Locale, {
  announce: string;
  book: string;
  contactClinic: string;
  menu: string;
  close: string;
  openMenu: string;
  closeMenu: string;
  openSub: string;
  language: string;
}> = {
  da: {
    announce: "Besøg også vores klinik i Brabrand →",
    book: "Book tid",
    contactClinic: "Kontakt klinikken",
    menu: "Menu",
    close: "Luk",
    openMenu: "Åbn menu",
    closeMenu: "Luk menu",
    openSub: "Åbn undermenu",
    language: "Sprog",
  },
  en: {
    announce: "Visit our clinic in Brabrand too →",
    book: "Book an appointment",
    contactClinic: "Contact the clinic",
    menu: "Menu",
    close: "Close",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    openSub: "Open submenu",
    language: "Language",
  },
  sv: {
    announce: "Besök även vår klinik i Brabrand →",
    book: "Boka tid",
    contactClinic: "Kontakta kliniken",
    menu: "Meny",
    close: "Stäng",
    openMenu: "Öppna meny",
    closeMenu: "Stäng meny",
    openSub: "Öppna undermeny",
    language: "Språk",
  },
};

export function Header({ siteName = "Specialklinik Taastrup" }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const locale = localeFromPath(pathname);
  const t = UI[locale] ?? UI.da;
  const navItems = NAV[locale]?.length ? NAV[locale] : NAV.da;
  // Links stay on Danish for any page not yet translated into the active
  // locale, so the English menu never points at a missing page.
  const L = (url: string) => (url.startsWith("http") ? url : localizedHref(url, locale));

  const solid = true;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 bg-white border-b border-[color:var(--color-border)]">
      {/* Announcement bar */}
      <div className={["transition-colors duration-500", solid ? "bg-[color:var(--color-ink)] text-white" : "bg-black/20 text-white"].join(" ")}>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 h-9 flex items-center justify-center">
          <a
            href="https://cityvestklinik.dk"
            target="_blank"
            rel="noopener noreferrer"
            className="animated-link text-[12px] font-medium tracking-[0.02em] text-center"
          >
            {t.announce}
          </a>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 h-20 flex items-center justify-between gap-3 sm:gap-6">
        {/* Logo */}
        <a href={L("/")} className="inline-flex items-center gap-3 shrink-0 group min-w-0">
          <img
            src="/images/logo_hvid_baggrund.svg"
            alt={siteName}
            className="h-14 sm:h-16 lg:h-[76px] w-auto object-contain transition-opacity duration-300"
          />
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-9">
          {navItems.map((item) => (
            <NavLink key={item.url} href={L(item.url)} label={item.title} childrenItems={item.children?.map((c) => ({ title: c.title, url: L(c.url) }))} solid={solid} />
          ))}
        </nav>

        {/* Right cluster */}
        <div className="hidden lg:flex items-center gap-4">
          <LanguageSwitcher pathname={pathname} locale={locale} label={t.language} />
          <a href={L("/booking")} className="btn-gradient" style={{ padding: "0.65rem 1.3rem" }}>
            {t.book}
            <span className="btn-arrow">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </a>
        </div>

        {/* Mobile trigger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={["lg:hidden shrink-0 inline-flex items-center gap-2 px-2 py-2 sm:px-3 rounded-full border transition-all duration-300", solid ? "border-[color:var(--color-border)] text-[color:var(--color-ink)]" : "border-white/40 text-white"].join(" ")}
          aria-label={mobileOpen ? t.closeMenu : t.openMenu}
          aria-expanded={mobileOpen}
        >
          <span className="flex flex-col gap-[5px] w-4">
            <span className={"block h-px bg-current transition-all duration-300 " + (mobileOpen ? "translate-y-[6px] rotate-45" : "")} />
            <span className={"block h-px bg-current transition-all duration-300 " + (mobileOpen ? "opacity-0" : "opacity-100")} />
            <span className={"block h-px bg-current transition-all duration-300 " + (mobileOpen ? "-translate-y-[6px] -rotate-45" : "")} />
          </span>
          <span className="hidden sm:inline text-[11px] uppercase tracking-[0.24em]">{mobileOpen ? t.close : t.menu}</span>
        </button>
      </div>

      {/* Mobile menu */}
      <div className={["lg:hidden overflow-hidden bg-white/98 backdrop-blur-xl border-t border-[color:var(--color-border)] transition-[max-height,opacity] duration-500 ease-out", mobileOpen ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0"].join(" ")}>
        <nav className="max-w-[1400px] mx-auto px-6 lg:px-10 py-6 space-y-1">
          {navItems.map((item) => (
            <MobileNavLink key={item.url} href={L(item.url)} label={item.title} childrenItems={item.children?.map((c) => ({ title: c.title, url: L(c.url) }))} openSubLabel={t.openSub} onClick={() => setMobileOpen(false)} />
          ))}
          <div className="pt-5 mt-3 border-t border-[color:var(--color-border)] flex flex-col gap-2">
            <a href={L("/booking")} onClick={() => setMobileOpen(false)} className="btn-gradient w-full">
              {t.book}
              <span className="btn-arrow">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </a>
            <a href={L("/kontakt-os")} onClick={() => setMobileOpen(false)} className="btn-outline w-full">
              {t.contactClinic}
            </a>
            <div className="pt-3">
              <LanguageSwitcher pathname={pathname} locale={locale} label={t.language} />
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}

/** Dansk / English (/ Svenska when live) — each links to the same page in the
 *  other language. The active one is marked and not a link. */
function LanguageSwitcher({ pathname, locale, label }: { pathname: string; locale: Locale; label: string }) {
  const danishPath = toDanishPath(pathname);
  // Only offer a language this page actually exists in; the current one is
  // shown as active rather than a link.
  const options = ACTIVE_LOCALES.filter((l) => l === locale || pageHasLocale(danishPath, l));
  if (options.length < 2) return null;

  return (
    <div className="flex items-center gap-2" aria-label={label}>
      {options.map((l, i) => (
        <span key={l} className="flex items-center gap-2">
          {i > 0 ? <span className="text-[color:var(--color-border)]">/</span> : null}
          {l === locale ? (
            <span aria-current="true" className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[color:var(--color-ink)]">
              {l.toUpperCase()}
            </span>
          ) : (
            <a href={switchLocalePath(pathname, l)} hrefLang={l} className="animated-link text-[12px] font-medium uppercase tracking-[0.14em] text-[color:var(--color-text-muted)] hover:text-[color:var(--color-ink)]">
              {l.toUpperCase()}
            </a>
          )}
        </span>
      ))}
    </div>
  );
}

function NavLink({ href, label, childrenItems, solid }: { href: string; label: string; childrenItems?: Array<{ title: string; url: string }>; solid: boolean }) {
  const to = href.startsWith("http") ? new URL(href).pathname : href;
  const hasChildren = !!childrenItems?.length;

  return (
    <div className="relative group">
      <a href={to} className={["animated-link text-[13px] font-medium uppercase tracking-[0.18em] transition-colors duration-300 inline-flex items-center gap-1.5", solid ? "text-[color:var(--color-ink)] hover:text-[color:var(--color-primary-dark)]" : "text-white/90 hover:text-white"].join(" ")}>
        {label}
        {hasChildren && (
          <svg className="w-3 h-3 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        )}
      </a>

      {hasChildren && (
        <div className="absolute left-0 top-full pt-4 opacity-0 invisible translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-300">
          <div className="min-w-[320px] rounded-2xl border border-[color:var(--color-border)] bg-white shadow-[0_30px_60px_-30px_rgba(11,16,32,0.3)] p-2">
            {childrenItems!.map((item) => {
              const childTo = item.url.startsWith("http") ? new URL(item.url).pathname : item.url;
              return (
                <a key={item.url} href={childTo} className="flex items-center justify-between px-4 py-3 rounded-xl text-[14px] text-[color:var(--color-ink)] hover:bg-[color:var(--color-surface-dim)] transition-colors">
                  <span>{item.title}</span>
                  <svg className="w-3.5 h-3.5 text-[color:var(--color-text-muted)]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function MobileNavLink({ href, label, childrenItems, openSubLabel, onClick }: { href: string; label: string; childrenItems?: Array<{ title: string; url: string }>; openSubLabel: string; onClick: () => void }) {
  const to = href.startsWith("http") ? new URL(href).pathname : href;
  const hasChildren = !!childrenItems?.length;
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="border-b border-[color:var(--color-border)] last:border-b-0">
      <div className="flex items-center">
        <a href={to} onClick={onClick} className="flex-1 block py-4 font-display text-xl text-[color:var(--color-ink)]">
          {label}
        </a>
        {hasChildren && (
          <button onClick={() => setExpanded((v) => !v)} aria-label={openSubLabel} className="p-2">
            <svg className={"w-4 h-4 transition-transform duration-300 " + (expanded ? "rotate-180" : "")} viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        )}
      </div>
      {hasChildren && expanded && (
        <div className="pl-2 pb-3 space-y-1">
          {childrenItems!.map((item) => {
            const childTo = item.url.startsWith("http") ? new URL(item.url).pathname : item.url;
            return (
              <a key={item.url} href={childTo} onClick={onClick} className="block px-3 py-2 rounded-lg text-[14px] text-[color:var(--color-text-muted)] hover:text-[color:var(--color-ink)] hover:bg-[color:var(--color-surface-dim)] transition-colors">
                {item.title}
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
}
