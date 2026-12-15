import type { Route } from "./+types/omos";
import { motion } from "framer-motion";
import { useLocation } from "react-router";
import { Header } from "~/components/Header";
import { Footer } from "~/components/Footer";
import { JsonLd } from "~/components/JsonLd";
import { ReviewsSlider } from "~/components/ReviewsSlider";
import { CtaBand } from "~/components/home/CtaBand";
import { SubpageHero } from "~/components/shared/SubpageHero";
import { ContentSection } from "~/components/shared/ContentSection";
import { AnimatedWords } from "~/components/motion/AnimatedWords";
import { HandDrawnUnderline } from "~/components/motion/HandDrawnUnderline";
import { CountUp } from "~/components/motion/CountUp";
import { buildAltLinks, buildMeta, buildWebsiteJsonLd, localeUrl, SITE_URL } from "~/lib/seo";
import { localeFromPath, OG_LOCALE, pick } from "~/lib/i18n";

const EASE = [0.22, 1, 0.36, 1] as const;

// Numbers (years, counts) are identical across languages — only the labels
// localise. "1000+" / "100%" / "1995" never change.
const STAT_VALUES = ["1995", "1000+", "100%"] as const;

const COPY = {
  da: {
    heroEyebrow: "Om os · Specialklinik Taastrup",
    heroLine1: "Speciallæger med",
    heroLine2: "mange års erfaring.",
    sticker: "Est. 2023 · Taastrup",
    statLabels: [
      "Kirurgisk Klinik Brabrand grundlagt",
      "Vellykkede indgreb udført",
      "Autoriserede speciallæger",
    ],
    // Paragraph 1 opens with the bold clinic name (a proper noun, never
    // translated); this is the prose that follows it.
    aboutP1Rest:
      " blev etableret i 2023 og er en underafdeling af Kirurgisk Klinik Brabrand, som har eksisteret siden 1995. Klinikken bemandes af autoriserede speciallæger med mange års erfaring inden for omskæring af spædbørn og drenge.",
    aboutP2:
      "Vi overholder Styrelsen for Patientsikkerheds vejledning om ikke-terapeutisk omskæring af drenge, og vores primære mål er at levere høj kvalitet af behandling, så forældre kan føle sig trygge ved at lade deres søn blive omskåret hos os.",
    aboutP3:
      "Vi lægger stor vægt på at give omfattende information til forældrene både før, under og efter indgrebet. Det har medført høj tilfredshed og en stærk anbefalingsrate fra familier, der har været i klinikken.",
    imgAlt: "Specialklinik Taastrup — klinikken indefra",
    metaTitle: "Om Specialklinik Taastrup | Erfarne læger i trygge rammer",
    metaDescription:
      "Specialklinik Taastrup er specialiseret i omskæringsprocedurer og tilbyder vores patienter en sikker og effektiv behandling udført af erfarne læger og sundhedsprofessionelle. Vores klinik er udstyret med den nyeste teknologi og er designet til at give vores patienter en behagelig oplevelse i trygge rammer.",
  },
  en: {
    heroEyebrow: "About us · Specialklinik Taastrup",
    heroLine1: "Specialist doctors with",
    heroLine2: "many years of experience.",
    sticker: "Est. 2023 · Taastrup",
    statLabels: [
      "Kirurgisk Klinik Brabrand founded",
      "Successful procedures performed",
      "Licensed specialist doctors",
    ],
    aboutP1Rest:
      " was established in 2023 and is a division of Kirurgisk Klinik Brabrand, which has existed since 1995. The clinic is staffed by licensed specialist doctors with many years of experience in the circumcision of infants and boys.",
    aboutP2:
      "We comply with the Danish Patient Safety Authority's guidance on non-therapeutic circumcision of boys, and our primary aim is to deliver high-quality treatment, so that parents can feel reassured about having their son circumcised with us.",
    aboutP3:
      "We place great emphasis on providing comprehensive information to parents before, during and after the procedure. This has led to high satisfaction and a strong recommendation rate from families who have visited the clinic.",
    imgAlt: "Specialklinik Taastrup — inside the clinic",
    metaTitle: "About Specialklinik Taastrup | Experienced doctors in safe surroundings",
    metaDescription:
      "Specialklinik Taastrup specialises in circumcision procedures and offers our patients a safe and effective treatment performed by experienced doctors and healthcare professionals. Our clinic is equipped with the latest technology and designed to give our patients a comfortable experience in safe surroundings.",
  },
  sv: {
    heroEyebrow: "Om oss · Specialklinik Taastrup",
    heroLine1: "Specialistläkare med",
    heroLine2: "många års erfarenhet.",
    sticker: "Est. 2023 · Taastrup",
    statLabels: [
      "Kirurgisk Klinik Brabrand grundad",
      "Lyckade ingrepp utförda",
      "Auktoriserade specialistläkare",
    ],
    aboutP1Rest:
      " grundades 2023 och är en underavdelning av Kirurgisk Klinik Brabrand, som har funnits sedan 1995. Kliniken bemannas av auktoriserade specialistläkare med många års erfarenhet av omskärelse av spädbarn och pojkar.",
    aboutP2:
      "Vi följer den danska Styrelsen for Patientsikkerheds riktlinjer om icke-terapeutisk omskärelse av pojkar, och vårt främsta mål är att leverera behandling av hög kvalitet, så att föräldrar kan känna sig trygga med att låta sin son bli omskuren hos oss.",
    aboutP3:
      "Vi lägger stor vikt vid att ge föräldrarna utförlig information både före, under och efter ingreppet. Det har lett till hög tillfredsställelse och en stark rekommendationsgrad från familjer som har besökt kliniken.",
    imgAlt: "Specialklinik Taastrup — kliniken inifrån",
    metaTitle: "Om Specialklinik Taastrup | Erfarna läkare i trygga ramar",
    metaDescription:
      "Specialklinik Taastrup är specialiserad på omskärelseprocedurer och erbjuder våra patienter en säker och effektiv behandling utförd av erfarna läkare och vårdpersonal. Vår klinik är utrustad med den senaste tekniken och är utformad för att ge våra patienter en bekväm upplevelse i trygga ramar.",
  },
} as const;

export async function loader({ request }: Route.LoaderArgs) {
  const siteUrl = SITE_URL;
  return { siteUrl };
}

export function meta({ loaderData, location }: Route.MetaArgs) {
  const locale = localeFromPath(location?.pathname ?? "/om-os");
  const m = locale === "en" ? COPY.en : locale === "sv" ? COPY.sv : COPY.da;
  if (!loaderData) return [{ title: m.metaTitle }];
  const { siteUrl } = loaderData;
  const siteName = "Specialklinik Taastrup";
  const pageUrl = localeUrl("/om-os", locale);
  return [
    ...buildMeta({
      title: m.metaTitle,
      description: m.metaDescription,
      url: pageUrl,
      siteName,
      siteUrl,
      type: "website",
      locale: OG_LOCALE[locale],
    }),
    { tagName: "link", rel: "canonical", href: pageUrl },
    ...buildAltLinks("/om-os"),
  ];
}

export default function OmOs({ loaderData }: Route.ComponentProps) {
  const { siteUrl } = loaderData;
  const siteName = "Specialklinik Taastrup";
  const locale = localeFromPath(useLocation().pathname);
  const t = locale === "en" ? COPY.en : locale === "sv" ? COPY.sv : COPY.da;
  const stats = STAT_VALUES.map((value, i) => ({ value, label: t.statLabels[i] }));

  return (
    <div className="flex flex-col min-h-screen">
      <Header siteName={siteName} lightBg />
      <JsonLd data={buildWebsiteJsonLd(siteUrl)} />

      <main className="flex-1">
        <SubpageHero
          eyebrow={t.heroEyebrow}
          headline={
            <>
              <AnimatedWords
                as="span"
                text={t.heroLine1}
                className="block"
                delay={0.1}
              />
              <span className="relative inline-block">
                <AnimatedWords
                  as="span"
                  text={t.heroLine2}
                  className="font-display italic font-light"
                  delay={0.3}
                />
                <HandDrawnUnderline
                  className="absolute left-0 right-0 -bottom-1 w-full h-3"
                  delay={1.1}
                />
              </span>
            </>
          }
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.5 }}
            className="mt-8"
          >
            <span className="sticker sticker-warm">
              {t.sticker}
            </span>
          </motion.div>
        </SubpageHero>

        {/* Stats strip */}
        <ContentSection bg="white">
          <div className="grid md:grid-cols-3 gap-8 md:gap-0 md:divide-x md:divide-[color:var(--color-border)]">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, ease: EASE, delay: i * 0.1 }}
                className="text-center px-8"
              >
                <CountUp
                  value={stat.value}
                  className="stat-number text-[color:var(--color-ink)]"
                />
                <p className="mt-3 text-[14px] text-[color:var(--color-text-muted)] tracking-wide">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </ContentSection>

        {/* About content */}
        <ContentSection bg="ivory">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            <div className="lg:col-span-7 space-y-6">
              <motion.p
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: EASE }}
                className="text-[17px] leading-[1.8] text-[color:var(--color-text-muted)]"
              >
                <strong className="text-[color:var(--color-ink)]">Specialklinik Taastrup</strong>{t.aboutP1Rest}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.08 }}
                className="text-[17px] leading-[1.8] text-[color:var(--color-text-muted)]"
              >
                {t.aboutP2}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.16 }}
                className="text-[17px] leading-[1.8] text-[color:var(--color-text-muted)]"
              >
                {t.aboutP3}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: EASE, delay: 0.15 }}
              className="lg:col-span-5"
            >
              <div className="relative overflow-hidden rounded-[1.5rem] border border-[color:var(--color-border)] shadow-[0_50px_100px_-40px_rgba(11,16,32,0.25)]">
                <img
                  src="/images/specialklinik-omskaering-scaled%20(1).jpg"
                  alt={t.imgAlt}
                  className="w-full h-[320px] md:h-[420px] object-cover animate-ken-burns"
                  loading="lazy"
                />
              </div>
            </motion.div>
          </div>
        </ContentSection>

        <ReviewsSlider />
        <CtaBand />
      </main>

      <Footer siteName={siteName} />
    </div>
  );
}
