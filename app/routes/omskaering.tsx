import type { Route } from "./+types/omskaering";
import { motion } from "framer-motion";
import { Link, useLocation } from "react-router";
import { Header } from "~/components/Header";
import { Footer } from "~/components/Footer";
import { JsonLd } from "~/components/JsonLd";
import { ReviewsSlider } from "~/components/ReviewsSlider";
import { CtaBand } from "~/components/home/CtaBand";
import { SubpageHero } from "~/components/shared/SubpageHero";
import { ContentSection } from "~/components/shared/ContentSection";
import { AnimatedWords } from "~/components/motion/AnimatedWords";
import { HandDrawnUnderline } from "~/components/motion/HandDrawnUnderline";
import { buildAltLinks, buildMeta, buildWebsiteJsonLd, localeUrl, SITE_URL } from "~/lib/seo";
import { localeFromPath, localizedHref, OG_LOCALE } from "~/lib/i18n";

const EASE = [0.22, 1, 0.36, 1] as const;

// All visible copy for this page, per locale. Danish is unchanged; English is
// the reviewed clinical translation. The component reads the active locale from
// the URL (see app/lib/i18n.ts).
const COPY = {
  da: {
    heroEyebrow: "Omskæring · Information & metoder",
    heroHead1: "Rituel",
    heroHead2: "drengeomskæring.",
    heroBody:
      "Omskæring er en årtusindegammel skik i mange kulturer og religioner. Der kan være kulturelle, religiøse eller medicinske årsager til, at forældre vælger at lade deres drengebørn omskære.",
    p1: "Omskæring af drengebørn er omdiskuteret. Styrelsen for Patientsikkerhed har i 2020 udgivet en omfattende rapport, der belyser mange aspekter af omskæring, herunder gavnlige sundhedsmæssige effekter samt en opgørelse af komplikationer ved omskæring.",
    p2: "Omskæring af drengebørn er lovligt, når det foretages af en autoriseret læge og ifølge gældende regler på området. Omskæring er ulovligt, når det foretages af en ikke-autoriseret fagperson i en ikke-registreret klinik eller i private hjem.",
    p3: "På Specialklinik Taastrup udføres omskæring af drengebørn med enten ringmetoden eller den klassiske metode.",
    pullQuote:
      "Sikkerhed, tryghed og professionel behandling er altid vores førsteprioritet.",
    cardsEyebrow: "Metoder & forberedelse",
    cardsHead1: "Læs mere om",
    cardsHead2: "jeres muligheder.",
    readMore: "Læs mere",
    cards: [
      {
        to: "/forberedelse-inden-omskaering",
        title: "Forberedelse inden omskæring",
        desc: "Læs hvad I skal medbringe og hvordan I forbereder jeres barn.",
      },
      {
        to: "/omskaering-med-klassisk-metode",
        title: "Klassisk metode",
        desc: "Information om bedøvelse, procedure, efterforløb og komplikationer.",
      },
      {
        to: "/omskaering-med-ringmetoden",
        title: "Ringmetoden",
        desc: "Læs om Circumplast®, forløb, heling og forholdsregler.",
      },
      {
        to: "/omskaering-med-fuld-bedoevelse",
        title: "Fuld bedøvelse eller sedation",
        desc: "Mulighed for omskæring under narkose for relevante aldersgrupper.",
      },
    ],
  },
  en: {
    heroEyebrow: "Circumcision · Information & methods",
    heroHead1: "Ritual",
    heroHead2: "circumcision for boys.",
    heroBody:
      "Circumcision is an age-old custom in many cultures and religions. There can be cultural, religious or medical reasons why parents choose to have their sons circumcised.",
    p1: "Circumcision of boys is debated. In 2020 the Danish Patient Safety Authority published a comprehensive report examining many aspects of circumcision, including beneficial health effects as well as an assessment of complications associated with circumcision.",
    p2: "Circumcision of boys is legal when performed by an authorised doctor and in accordance with the applicable rules in this field. Circumcision is illegal when performed by a non-authorised practitioner in an unregistered clinic or in private homes.",
    p3: "At Specialklinik Taastrup, circumcision of boys is performed using either the ring method or the classic method.",
    pullQuote:
      "Safety, reassurance and professional care are always our first priority.",
    cardsEyebrow: "Methods & preparation",
    cardsHead1: "Read more about",
    cardsHead2: "your options.",
    readMore: "Read more",
    cards: [
      {
        to: "/forberedelse-inden-omskaering",
        title: "Preparation before circumcision",
        desc: "Read what to bring and how to prepare your child.",
      },
      {
        to: "/omskaering-med-klassisk-metode",
        title: "Classic method",
        desc: "Information about anaesthesia, the procedure, aftercare and complications.",
      },
      {
        to: "/omskaering-med-ringmetoden",
        title: "The Ring method",
        desc: "Read about Circumplast®, the process, healing and precautions.",
      },
      {
        to: "/omskaering-med-fuld-bedoevelse",
        title: "General anaesthesia or sedation",
        desc: "The option of circumcision under general anaesthesia for relevant age groups.",
      },
    ],
  },
  sv: {
    heroEyebrow: "Omskärelse · Information & metoder",
    heroHead1: "Rituell",
    heroHead2: "pojkomskärelse.",
    heroBody:
      "Omskärelse är en årtusenden gammal sedvänja i många kulturer och religioner. Det kan finnas kulturella, religiösa eller medicinska skäl till att föräldrar väljer att låta sina pojkar omskäras.",
    p1: "Omskärelse av pojkar är omdiskuterat. Styrelsen for Patientsikkerhed (den danska patientsäkerhetsmyndigheten) publicerade 2020 en omfattande rapport som belyser många aspekter av omskärelse, däribland gynnsamma hälsoeffekter samt en sammanställning av komplikationer vid omskärelse.",
    p2: "Omskärelse av pojkar är laglig när den utförs av en auktoriserad läkare och i enlighet med gällande regler på området. Omskärelse är olaglig när den utförs av en icke-auktoriserad fackperson på en icke-registrerad klinik eller i privata hem.",
    p3: "På Specialklinik Taastrup utförs omskärelse av pojkar med antingen ringmetoden eller den klassiska metoden.",
    pullQuote:
      "Säkerhet, trygghet och professionell behandling är alltid vår högsta prioritet.",
    cardsEyebrow: "Metoder & förberedelse",
    cardsHead1: "Läs mer om",
    cardsHead2: "era möjligheter.",
    readMore: "Läs mer",
    cards: [
      {
        to: "/forberedelse-inden-omskaering",
        title: "Förberedelse inför omskärelse",
        desc: "Läs vad ni ska ta med och hur ni förbereder ert barn.",
      },
      {
        to: "/omskaering-med-klassisk-metode",
        title: "Klassisk metod",
        desc: "Information om bedövning, procedur, efterförlopp och komplikationer.",
      },
      {
        to: "/omskaering-med-ringmetoden",
        title: "Ringmetoden",
        desc: "Läs om Circumplast®, förlopp, läkning och försiktighetsåtgärder.",
      },
      {
        to: "/omskaering-med-fuld-bedoevelse",
        title: "Full narkos eller sedering",
        desc: "Möjlighet till omskärelse under narkos för relevanta åldersgrupper.",
      },
    ],
  },
} as const;

export async function loader({ request }: Route.LoaderArgs) {
  const siteUrl = SITE_URL;
  return { siteUrl };
}

const META = {
  da: {
    title: "Omskæring i Danmark | Professionelle procedurer hos Specialklinik Taastrup",
    description:
      "Specialklinik Taastrup er specialiseret i omskæringsprocedurer i Danmark og tilbyder vores patienter en sikker og effektiv behandling udført af erfarne læger og sundhedsprofessionelle. Vi tilbyder flere forskellige procedurer.",
  },
  en: {
    title: "Circumcision in Denmark | Professional procedures at Specialklinik Taastrup",
    description:
      "Specialklinik Taastrup specialises in circumcision procedures in Denmark and offers our patients safe and effective treatment performed by experienced, licensed doctors and healthcare professionals. We offer several different procedures.",
  },
  sv: {
    title: "Omskärelse i Danmark | Professionella ingrepp hos Specialklinik Taastrup",
    description:
      "Specialklinik Taastrup är specialiserad på omskärelseingrepp i Danmark och erbjuder våra patienter en säker och effektiv behandling utförd av erfarna läkare och vårdpersonal. Vi erbjuder flera olika ingrepp.",
  },
} as const;

export function meta({ loaderData, location }: Route.MetaArgs) {
  const locale = localeFromPath(location?.pathname ?? "/omskaering");
  const m = META[locale] ?? META.da;
  if (!loaderData) return [{ title: m.title }];

  const { siteUrl } = loaderData;
  const siteName = "Specialklinik Taastrup";
  const pageUrl = localeUrl("/omskaering", locale);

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
    ...buildAltLinks("/omskaering"),
  ];
}

export default function Omskaering({ loaderData }: Route.ComponentProps) {
  const { siteUrl } = loaderData;
  const siteName = "Specialklinik Taastrup";
  const locale = localeFromPath(useLocation().pathname);
  const t = COPY[locale] ?? COPY.da;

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
                text={t.heroHead1}
                className="block"
                delay={0.1}
              />
              <span className="relative inline-block">
                <AnimatedWords
                  as="span"
                  text={t.heroHead2}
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
          body={t.heroBody}
        />

        {/* Content */}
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
                {t.p1}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.08 }}
                className="text-[17px] leading-[1.8] text-[color:var(--color-text-muted)]"
              >
                {t.p2}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.16 }}
                className="text-[17px] leading-[1.8] text-[color:var(--color-text-muted)]"
              >
                {t.p3}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
              className="lg:col-span-4 lg:col-start-9"
            >
              <div className="card-ivory p-8 rounded-[1.25rem] border-l-4 border-l-[color:var(--color-accent-warm)]">
                <p className="font-display italic font-light text-[clamp(1.25rem,2.5vw,1.75rem)] leading-[1.4] text-[color:var(--color-ink)]">
                  {t.pullQuote}
                </p>
              </div>
            </motion.div>
          </div>
        </ContentSection>

        {/* Method cards */}
        <ContentSection bg="white">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE }}
            className="eyebrow mb-4"
          >
            {t.cardsEyebrow}
          </motion.p>
          <h2 className="display-xl text-[color:var(--color-ink)] mb-14">
            <AnimatedWords
              as="span"
              mode="inView"
              text={t.cardsHead1}
              className="block"
            />
            <span className="relative inline-block">
              <span className="font-display italic font-light">
                {t.cardsHead2}
              </span>
              <HandDrawnUnderline
                className="absolute left-0 right-0 -bottom-1 w-full h-3"
                delay={0.7}
                variant="scribble"
              />
            </span>
          </h2>

          <div className="grid md:grid-cols-2 border border-[color:var(--color-border)] rounded-[1.25rem] overflow-hidden">
            {t.cards.map((card, i) => (
              <motion.div
                key={card.to}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, ease: EASE, delay: i * 0.08 }}
              >
                <Link
                  to={localizedHref(card.to, locale)}
                  className="group relative block p-8 md:p-10 border-[color:var(--color-border)] transition-colors duration-500 hover:bg-[color:var(--color-ink)] overflow-hidden"
                  style={{
                    borderRight: i % 2 === 0 ? "1px solid var(--color-border)" : "none",
                    borderBottom: i < 2 ? "1px solid var(--color-border)" : "none",
                  }}
                >
                  <span className="text-[11px] uppercase tracking-[0.28em] text-[color:var(--color-text-muted)] group-hover:text-[color:var(--color-accent-warm-soft)] transition-colors duration-500">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-heading text-xl md:text-2xl font-medium text-[color:var(--color-ink)] group-hover:text-white mt-4 mb-3 transition-colors duration-500">
                    {card.title}
                  </h3>
                  <p className="text-[15px] leading-[1.7] text-[color:var(--color-text-muted)] group-hover:text-[color:var(--color-text-on-dark-muted)] transition-colors duration-500">
                    {card.desc}
                  </p>
                  <span className="inline-flex items-center gap-2 mt-5 text-[14px] font-medium text-[color:var(--color-ink)] group-hover:text-[color:var(--color-accent-warm-soft)] transition-colors duration-500">
                    {t.readMore}
                    <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </ContentSection>

        {/* Feature image */}
        <ContentSection bg="ivory">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: EASE }}
          >
            <div className="relative overflow-hidden rounded-[1.5rem] border border-[color:var(--color-border)] shadow-[0_50px_100px_-40px_rgba(11,16,32,0.25)]">
              <img
                src="/images/Forside-specialklinik-Taastrup%20(2).jpg"
                alt="Specialklinik Taastrup"
                className="w-full h-[300px] md:h-[460px] object-cover animate-ken-burns"
                loading="lazy"
              />
            </div>
          </motion.div>
        </ContentSection>

        <ReviewsSlider />
        <CtaBand />
      </main>

      <Footer siteName={siteName} />
    </div>
  );
}
