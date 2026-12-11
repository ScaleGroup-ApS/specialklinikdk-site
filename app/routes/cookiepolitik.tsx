import { motion } from "framer-motion";
import { useLocation } from "react-router";
import { Header } from "~/components/Header";
import { Footer } from "~/components/Footer";
import { JsonLd } from "~/components/JsonLd";
import { SubpageHero } from "~/components/shared/SubpageHero";
import { ContentSection } from "~/components/shared/ContentSection";
import { AnimatedWords } from "~/components/motion/AnimatedWords";
import { openCookieSettings } from "~/components/CookieConsent";
import { buildAltLinks, buildMeta, buildWebsiteJsonLd, localeUrl, SITE_URL } from "~/lib/seo";
import { localeFromPath, OG_LOCALE } from "~/lib/i18n";

const EASE = [0.22, 1, 0.36, 1] as const;

const COPY = {
  da: {
    eyebrow: "Juridisk · Cookiepolitik",
    headline: "Cookiepolitik",
    whatTitle: "Hvad er cookies?",
    whatBody:
      "Denne hjemmeside anvender cookies. En cookie er en lille tekstfil, der lagres på din computer, mobil eller tablet for at genkende enheden, huske indstillinger, lave statistik og forbedre brugeroplevelsen.",
    useTitle: "Hvad bruger vi cookies til?",
    useItems: [
      "At få siden til at fungere teknisk.",
      "At huske dine præferencer.",
      "At analysere trafik og brugsmønstre.",
      "At forbedre indhold og brugeroplevelse.",
    ],
    deleteTitle: "Slet eller blokér cookies",
    deleteBody:
      "Du kan til enhver tid slette eller blokere cookies i din browser. Hvis du blokerer cookies, kan visse funktioner på siden fungere dårligere.",
    guideBefore: "Vejledning findes her: ",
    reopenButton: "Genåbn cookieindstillinger",
    contactTitle: "Kontakt",
    contactBefore: "Hvis du har spørgsmål til vores cookiepolitik, kan du kontakte os på ",
    contactAfter: ".",
  },
  en: {
    eyebrow: "Legal · Cookie policy",
    headline: "Cookie policy",
    whatTitle: "What are cookies?",
    whatBody:
      "This website uses cookies. A cookie is a small text file stored on your computer, phone or tablet in order to recognise the device, remember settings, compile statistics and improve the user experience.",
    useTitle: "What do we use cookies for?",
    useItems: [
      "To make the site work technically.",
      "To remember your preferences.",
      "To analyse traffic and usage patterns.",
      "To improve content and the user experience.",
    ],
    deleteTitle: "Delete or block cookies",
    deleteBody:
      "You can delete or block cookies in your browser at any time. If you block cookies, some features of the site may work less well.",
    guideBefore: "Guidance can be found here: ",
    reopenButton: "Reopen cookie settings",
    contactTitle: "Contact",
    contactBefore: "If you have questions about our cookie policy, you can contact us at ",
    contactAfter: ".",
  },
  sv: {
    eyebrow: "Juridiskt · Cookiepolicy",
    headline: "Cookiepolicy",
    whatTitle: "Vad är cookies?",
    whatBody:
      "Den här webbplatsen använder cookies. En cookie är en liten textfil som lagras på din dator, mobil eller surfplatta för att känna igen enheten, komma ihåg inställningar, föra statistik och förbättra användarupplevelsen.",
    useTitle: "Vad använder vi cookies till?",
    useItems: [
      "Att få webbplatsen att fungera tekniskt.",
      "Att komma ihåg dina preferenser.",
      "Att analysera trafik och användningsmönster.",
      "Att förbättra innehåll och användarupplevelse.",
    ],
    deleteTitle: "Radera eller blockera cookies",
    deleteBody:
      "Du kan när som helst radera eller blockera cookies i din webbläsare. Om du blockerar cookies kan vissa funktioner på webbplatsen fungera sämre.",
    guideBefore: "Vägledning finns här: ",
    reopenButton: "Öppna cookieinställningar igen",
    contactTitle: "Kontakt",
    contactBefore: "Om du har frågor om vår cookiepolicy kan du kontakta oss på ",
    contactAfter: ".",
  },
} as const;

const META = {
  da: {
    title: "Cookiepolitik - Specialklinik Taastrup",
    description:
      "Læs hvordan vi anvender cookies, hvilke typer der bruges, og hvordan du kan slette eller blokere dem.",
  },
  en: {
    title: "Cookie policy - Specialklinik Taastrup",
    description:
      "Read how we use cookies, which types are used, and how you can delete or block them.",
  },
  sv: {
    title: "Cookiepolicy - Specialklinik Taastrup",
    description:
      "Läs hur vi använder cookies, vilka typer som används och hur du kan radera eller blockera dem.",
  },
} as const;

export async function loader({ request }: { request: Request }) {
  const siteUrl = SITE_URL;
  return { siteUrl };
}

export function meta({ loaderData, location }: { loaderData?: { siteUrl: string }; location?: { pathname: string } }) {
  const locale = localeFromPath(location?.pathname ?? "/cookiepolitik");
  const m = locale === "en" ? META.en : locale === "sv" ? META.sv : META.da;
  if (!loaderData) return [{ title: m.title }];

  const { siteUrl } = loaderData;
  const siteName = "Specialklinik Taastrup";
  const pageUrl = localeUrl("/cookiepolitik", locale);

  return [
    ...buildMeta({
      title: m.title,
      description: m.description,
      url: pageUrl,
      siteName,
      siteUrl,
      type: "website",
      locale: OG_LOCALE[locale],
    }),
    { tagName: "link", rel: "canonical", href: pageUrl },
    ...buildAltLinks("/cookiepolitik"),
  ];
}

export default function Cookiepolitik({ loaderData }: { loaderData: { siteUrl: string } }) {
  const { siteUrl } = loaderData;
  const siteName = "Specialklinik Taastrup";
  const locale = localeFromPath(useLocation().pathname);
  const t = locale === "en" ? COPY.en : locale === "sv" ? COPY.sv : COPY.da;

  return (
    <div className="flex flex-col min-h-screen">
      <Header siteName={siteName} lightBg />
      <JsonLd data={buildWebsiteJsonLd(siteUrl)} />

      <main className="flex-1">
        <SubpageHero
          eyebrow={t.eyebrow}
          size="xl"
          headline={
            <AnimatedWords
              as="span"
              text={t.headline}
              className="block"
              delay={0.1}
            />
          }
        />

        <ContentSection bg="ivory" narrow>
          <div className="space-y-12">
            <motion.section
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              <h2 className="display-lg text-[color:var(--color-ink)] mb-4">{t.whatTitle}</h2>
              <p className="text-[17px] leading-[1.8] text-[color:var(--color-text-muted)]">
                {t.whatBody}
              </p>
            </motion.section>

            <motion.section
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              <h2 className="display-lg text-[color:var(--color-ink)] mb-4">{t.useTitle}</h2>
              <ul className="space-y-3 text-[17px] leading-[1.8] text-[color:var(--color-text-muted)]">
                {t.useItems.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[color:var(--color-accent-warm)] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.section>

            <motion.section
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              <h2 className="display-lg text-[color:var(--color-ink)] mb-4">{t.deleteTitle}</h2>
              <p className="text-[17px] leading-[1.8] text-[color:var(--color-text-muted)]">
                {t.deleteBody}
              </p>
              <p className="mt-3 text-[17px] leading-[1.8] text-[color:var(--color-text-muted)]">
                {t.guideBefore}
                <a
                  href="http://minecookies.org/cookiehandtering"
                  target="_blank"
                  rel="noreferrer"
                  className="animated-link text-[color:var(--color-ink)] font-medium"
                >
                  minecookies.org/cookiehandtering
                </a>
              </p>
              <button
                type="button"
                onClick={openCookieSettings}
                className="btn-outline mt-6"
              >
                {t.reopenButton}
              </button>
            </motion.section>

            <motion.section
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              <div className="card-ivory p-8 rounded-[1.25rem]">
                <h2 className="display-lg text-[color:var(--color-ink)] mb-4">{t.contactTitle}</h2>
                <p className="text-[17px] leading-[1.8] text-[color:var(--color-text-muted)]">
                  {t.contactBefore}
                  <a
                    href="mailto:kontakt@specialklinik.dk"
                    className="animated-link text-[color:var(--color-ink)] font-medium"
                  >
                    kontakt@specialklinik.dk
                  </a>
                  {t.contactAfter}
                </p>
              </div>
            </motion.section>
          </div>
        </ContentSection>
      </main>

      <Footer siteName={siteName} />
    </div>
  );
}
