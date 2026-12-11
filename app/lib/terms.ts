// Shared glossary — the terms that recur across the whole site, in one place
// per language, so a correction (a method name, an age, a price) is made once
// and propagates everywhere. Pages pull these for shared items; page-specific
// prose lives in each page's own dictionary.
//
// Numbers (ages, prices) are identical across languages — only units/words are
// localised. Proper nouns (Circumplast®, Plastibell) are never translated.
import type { Locale } from "./i18n";

export type Terms = {
  // Method names
  ringMethod: string;
  classicMethod: string;
  generalAnaesthesia: string;
  preparation: string;
  circumcision: string;
  aboutCircumcision: string;
  // Age ranges (numbers identical across languages)
  ageRing: string;
  ageClassic: string;
  ageGeneral: string;
  // Prices — byte-identical across languages (Viktor: "priser identiske med
  // dansk"), so a figure is never reformatted or mistaken for a change.
  priceRing0to6: string;
  priceRing6to18: string;
  priceClassic: string;
  priceGeneral: string;
  // Recurring UI
  book: string;
  bookOnline: string;
  seePrices: string;
  prices: string;
  contact: string;
  aboutUs: string;
  faq: string;
  home: string;
  readMore: string;
  writeUs: string;
};

const DA: Terms = {
  ringMethod: "Ringmetoden",
  classicMethod: "Klassisk metode",
  generalAnaesthesia: "Fuld bedøvelse",
  preparation: "Forberedelse",
  circumcision: "Omskæring",
  aboutCircumcision: "Om omskæring",
  ageRing: "0–18 mdr.",
  ageClassic: "6–11 år",
  ageGeneral: "2–11 år",
  priceRing0to6: "2.500 kr.",
  priceRing6to18: "3.000 kr.",
  priceClassic: "3.500 kr.",
  priceGeneral: "9.000 kr.",
  book: "Book tid",
  bookOnline: "Book tid online",
  seePrices: "Se priser",
  prices: "Priser",
  contact: "Kontakt",
  aboutUs: "Om os",
  faq: "FAQ",
  home: "Forside",
  readMore: "Læs mere",
  writeUs: "Skriv til os",
};

const EN: Terms = {
  ringMethod: "The Ring method",
  classicMethod: "Classic method",
  generalAnaesthesia: "General anaesthesia",
  preparation: "Preparation",
  circumcision: "Circumcision",
  aboutCircumcision: "About circumcision",
  ageRing: "0–18 months",
  ageClassic: "6–11 years",
  ageGeneral: "2–11 years",
  priceRing0to6: "2.500 kr.",
  priceRing6to18: "3.000 kr.",
  priceClassic: "3.500 kr.",
  priceGeneral: "9.000 kr.",
  book: "Book an appointment",
  bookOnline: "Book an appointment online",
  seePrices: "See prices",
  prices: "Prices",
  contact: "Contact",
  aboutUs: "About us",
  faq: "FAQ",
  home: "Home",
  readMore: "Read more",
  writeUs: "Write to us",
};

const SV: Terms = {
  ringMethod: "Ringmetoden",
  classicMethod: "Klassisk metod",
  generalAnaesthesia: "Full narkos",
  preparation: "Förberedelse",
  circumcision: "Omskärelse",
  aboutCircumcision: "Om omskärelse",
  ageRing: "0–18 mån.",
  ageClassic: "6–11 år",
  ageGeneral: "2–11 år",
  priceRing0to6: "2.500 kr.",
  priceRing6to18: "3.000 kr.",
  priceClassic: "3.500 kr.",
  priceGeneral: "9.000 kr.",
  book: "Boka tid",
  bookOnline: "Boka tid online",
  seePrices: "Se priser",
  prices: "Priser",
  contact: "Kontakt",
  aboutUs: "Om oss",
  faq: "FAQ",
  home: "Startsida",
  readMore: "Läs mer",
  writeUs: "Skriv till oss",
};

const BY_LOCALE: Record<Locale, Terms> = { da: DA, en: EN, sv: SV };

export function terms(locale: Locale): Terms {
  return BY_LOCALE[locale] ?? DA;
}
