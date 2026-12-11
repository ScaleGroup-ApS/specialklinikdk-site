import type { Route } from "./+types/faq";
import { motion } from "framer-motion";
import { Link, useLocation } from "react-router";
import { Header } from "~/components/Header";
import { Footer } from "~/components/Footer";
import { JsonLd } from "~/components/JsonLd";
import { CtaBand } from "~/components/home/CtaBand";
import { SubpageHero } from "~/components/shared/SubpageHero";
import { ContentSection } from "~/components/shared/ContentSection";
import { AccordionList } from "~/components/shared/AccordionList";
import { AnimatedWords } from "~/components/motion/AnimatedWords";
import { HandDrawnUnderline } from "~/components/motion/HandDrawnUnderline";
import { buildAltLinks, buildMeta, buildWebsiteJsonLd, buildFaqJsonLd, localeUrl, SITE_URL } from "~/lib/seo";
import { faqItems } from "~/lib/faq";
import { localeFromPath, localizedHref, OG_LOCALE, pick } from "~/lib/i18n";

const EASE = [0.22, 1, 0.36, 1] as const;

const META = {
  da: {
    title: "Omskærings-FAQ | Spørgsmål og svar om omskæring",
    description:
      "Få svar på alle dine spørgsmål om omskæring på vores FAQ-side. Hos Specialklinik Taastrup er vi specialiserede i omskæringsprocedurer og har samlet en liste over de mest almindelige spørgsmål, som vores patienter stiller os. Lær mere om proceduren, dens fordele og ulemper, og hvordan man forbereder sig på operationen.",
  },
  en: {
    title: "Circumcision FAQ | Questions and answers about circumcision",
    description:
      "Find answers to all your questions about circumcision on our FAQ page. At Specialklinik Taastrup we specialise in circumcision procedures and have gathered a list of the most common questions our patients ask us. Learn more about the procedure, its benefits and drawbacks, and how to prepare for the operation.",
  },
  sv: {
    title: "Omskärelse-FAQ | Frågor och svar om omskärelse",
    description:
      "Få svar på alla dina frågor om omskärelse på vår FAQ-sida. Hos Specialklinik Taastrup är vi specialiserade på omskärelseprocedurer och har samlat en lista över de vanligaste frågorna som våra patienter ställer till oss. Lär dig mer om proceduren, dess för- och nackdelar, och hur man förbereder sig inför operationen.",
  },
} as const;

const COPY = {
  da: {
    heroEyebrow: "FAQ · Ofte stillede spørgsmål",
    heroHeadA: "Tydelige",
    heroHeadB: "svar.",
    questionsLabel: (n: number) => `${n} spørgsmål`,
    intro:
      "Her finder I svar på de mest almindelige spørgsmål om klinikken og vores procedurer. Hvis I ikke finder svar på jeres spørgsmål, er I altid velkomne til at kontakte os.",
    contact: "Kontakt os",
  },
  en: {
    heroEyebrow: "FAQ · Frequently asked questions",
    heroHeadA: "Clear",
    heroHeadB: "answers.",
    questionsLabel: (n: number) => `${n} questions`,
    intro:
      "Here you will find answers to the most common questions about the clinic and our procedures. If you cannot find an answer to your question, you are always welcome to contact us.",
    contact: "Contact us",
  },
  sv: {
    heroEyebrow: "FAQ · Vanliga frågor",
    heroHeadA: "Tydliga",
    heroHeadB: "svar.",
    questionsLabel: (n: number) => `${n} frågor`,
    intro:
      "Här hittar ni svar på de vanligaste frågorna om kliniken och våra procedurer. Om ni inte hittar svar på er fråga är ni alltid välkomna att kontakta oss.",
    contact: "Kontakta oss",
  },
} as const;

export async function loader({ request }: Route.LoaderArgs) {
  const siteUrl = SITE_URL;
  return { siteUrl };
}

export function meta({ loaderData, location }: Route.MetaArgs) {
  const locale = localeFromPath(location?.pathname ?? "/faq");
  const m = locale === "en" ? META.en : locale === "sv" ? META.sv : META.da;
  if (!loaderData) return [{ title: m.title }];
  const { siteUrl } = loaderData;
  const siteName = "Specialklinik Taastrup";
  const pageUrl = localeUrl("/faq", locale);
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
    ...buildAltLinks("/faq"),
  ];
}

export default function FAQ({ loaderData }: Route.ComponentProps) {
  const { siteUrl } = loaderData;
  const siteName = "Specialklinik Taastrup";
  const locale = localeFromPath(useLocation().pathname);
  const t = locale === "en" ? COPY.en : locale === "sv" ? COPY.sv : COPY.da;
  const items = faqItems(locale);

  return (
    <div className="flex flex-col min-h-screen">
      <Header siteName={siteName} lightBg />
      <JsonLd data={buildWebsiteJsonLd(siteUrl)} />
      <JsonLd data={buildFaqJsonLd(items)} />

      <main className="flex-1">
        <SubpageHero
          eyebrow={t.heroEyebrow}
          headline={
            <>
              <AnimatedWords
                as="span"
                text={t.heroHeadA}
                className="block"
                delay={0.1}
              />
              <span className="relative inline-block">
                <AnimatedWords
                  as="span"
                  text={t.heroHeadB}
                  className="font-display italic font-light"
                  delay={0.25}
                />
                <HandDrawnUnderline
                  className="absolute left-0 right-0 -bottom-1 w-full h-3"
                  delay={1.0}
                />
              </span>
            </>
          }
        />

        <ContentSection bg="ivory">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-32">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: EASE }}
              >
                <span className="sticker sticker-warm mb-6 inline-flex">
                  {t.questionsLabel(items.length)}
                </span>
                <p className="text-[17px] leading-[1.8] text-[color:var(--color-text-muted)] max-w-md mt-6">
                  {t.intro}
                </p>
                <Link
                  to={localizedHref("/kontakt-os", locale)}
                  className="btn-outline mt-8 inline-flex items-center"
                >
                  {t.contact}
                  <span className="btn-arrow">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </Link>
              </motion.div>
            </div>

            <div className="lg:col-span-7">
              <AccordionList items={items} defaultOpen={0} />
            </div>
          </div>
        </ContentSection>

        <CtaBand />
      </main>

      <Footer siteName={siteName} />
    </div>
  );
}
