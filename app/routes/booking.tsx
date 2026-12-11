import type { Route } from "./+types/booking";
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
import { localeFromPath, OG_LOCALE, type Locale } from "~/lib/i18n";

const EASE = [0.22, 1, 0.36, 1] as const;

type InfoCard = {
  title: string;
  body: string;
  link?: { to: string; label: string };
};

const COPY: Record<Locale, {
  heroEyebrow: string;
  heroLine1: string;
  heroLine2: string;
  heroBody: string;
  imageAlt: string;
  infoCards: InfoCard[];
  bookingEyebrow: string;
  bookingHeading: string;
  iframeTitle: string;
  fallbackPre: string;
  fallbackLink: string;
  fallbackPost: string;
}> = {
  da: {
    heroEyebrow: "Booking · Online tidsbestilling",
    heroLine1: "Book en",
    heroLine2: "tid.",
    heroBody:
      "Her kan I booke en tid til at få jeres søn omskåret. Vær opmærksom på, at klinikken kun har åbent på bestemte dage.",
    imageAlt: "Specialklinik Taastrup — klinikken",
    infoCards: [
      {
        title: "Drenge over 10 år",
        body: "Omskæring af drenge over 10 år eller voksenomskæring kræver kontakt til klinikken inden tidsbestilling.",
      },
      {
        title: "Læs forberedelse først",
        body: "Før I bestiller tid, anbefaler vi, at I læser afsnittene om forberedelse inden indgrebet og information om drengeomskæring.",
        link: { to: "/forberedelse-inden-omskaering", label: "Læs forberedelse" },
      },
      {
        title: "Afbestilling",
        body: "Hvis I ikke kan komme, beder vi jer afbestille så tidligt som muligt i bookingmodulet eller skrive til kontakt@specialklinik.dk.",
      },
    ],
    bookingEyebrow: "Online booking",
    bookingHeading: "Vælg en ledig tid",
    iframeTitle: "Online booking - Specialklinik Taastrup",
    fallbackPre: "Hvis booking-vinduet ikke vises, kan du ",
    fallbackLink: "åbne booking i ny fane",
    fallbackPost: ".",
  },
  en: {
    heroEyebrow: "Booking · Online appointments",
    heroLine1: "Book an",
    heroLine2: "appointment.",
    heroBody:
      "Here you can book an appointment to have your son circumcised. Please note that the clinic is only open on certain days.",
    imageAlt: "Specialklinik Taastrup — the clinic",
    infoCards: [
      {
        title: "Boys over 10 years",
        body: "Circumcision of boys over 10 years of age, or adult circumcision, requires contacting the clinic before booking an appointment.",
      },
      {
        title: "Read the preparation first",
        body: "Before you book an appointment, we recommend that you read the sections on preparation before the procedure and the information about boys' circumcision.",
        link: { to: "/forberedelse-inden-omskaering", label: "Read the preparation" },
      },
      {
        title: "Cancellation",
        body: "If you are unable to attend, please cancel as early as possible in the booking module or write to kontakt@specialklinik.dk.",
      },
    ],
    bookingEyebrow: "Online booking",
    bookingHeading: "Choose an available time",
    iframeTitle: "Online booking - Specialklinik Taastrup",
    fallbackPre: "If the booking window does not appear, you can ",
    fallbackLink: "open the booking in a new tab",
    fallbackPost: ".",
  },
  sv: {
    heroEyebrow: "Bokning · Online tidsbokning",
    heroLine1: "Boka en",
    heroLine2: "tid.",
    heroBody:
      "Här kan ni boka en tid för att få er son omskuren. Observera att kliniken endast har öppet på bestämda dagar.",
    imageAlt: "Specialklinik Taastrup — kliniken",
    infoCards: [
      {
        title: "Pojkar över 10 år",
        body: "Omskärelse av pojkar över 10 år eller vuxenomskärelse kräver kontakt med kliniken före tidsbokning.",
      },
      {
        title: "Läs förberedelsen först",
        body: "Innan ni bokar tid rekommenderar vi att ni läser avsnitten om förberedelse inför ingreppet och informationen om pojkomskärelse.",
        link: { to: "/forberedelse-inden-omskaering", label: "Läs förberedelsen" },
      },
      {
        title: "Avbokning",
        body: "Om ni inte kan komma ber vi er avboka så tidigt som möjligt i bokningsmodulen eller skriva till kontakt@specialklinik.dk.",
      },
    ],
    bookingEyebrow: "Onlinebokning",
    bookingHeading: "Välj en ledig tid",
    iframeTitle: "Onlinebokning - Specialklinik Taastrup",
    fallbackPre: "Om bokningsfönstret inte visas kan du ",
    fallbackLink: "öppna bokningen i en ny flik",
    fallbackPost: ".",
  },
};

export async function loader({ request }: Route.LoaderArgs) {
  const siteUrl = SITE_URL;
  return { siteUrl };
}

const META = {
  da: {
    title: "Book tid til omskæring hos Specialklinik Taastrup",
    description:
      "Book en tid til en professionel omskæringsprocedure hos Specialklinik Taastrup. Vi tilbyder vores patienter en sikker og effektiv behandling, udført af erfarne læger og sundhedsprofessionelle. Kontakt os i dag for at bestille en tid og få svar på eventuelle spørgsmål, du måtte have om proceduren og dens fordele. Vi glæder os til at høre fra dig!",
  },
  en: {
    title: "Book an appointment for circumcision at Specialklinik Taastrup",
    description:
      "Book an appointment for a professional circumcision at Specialklinik Taastrup. We offer our patients safe and effective treatment, performed by experienced, licensed doctors and healthcare professionals. Contact us today to book an appointment and get answers to any questions you may have about the procedure and its benefits. We look forward to hearing from you!",
  },
  sv: {
    title: "Boka tid för omskärelse hos Specialklinik Taastrup",
    description:
      "Boka en tid för ett professionellt omskärelseingrepp hos Specialklinik Taastrup. Vi erbjuder våra patienter en säker och effektiv behandling, utförd av erfarna läkare och vårdpersonal. Kontakta oss idag för att boka en tid och få svar på eventuella frågor du kan ha om ingreppet och dess fördelar. Vi ser fram emot att höra från dig!",
  },
} as const;

export function meta({ loaderData, location }: Route.MetaArgs) {
  const locale = localeFromPath(location?.pathname ?? "/booking");
  const m = META[locale] ?? META.da;
  if (!loaderData) return [{ title: m.title }];

  const { siteUrl } = loaderData;
  const siteName = "Specialklinik Taastrup";
  const pageUrl = localeUrl("/booking", locale);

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
    ...buildAltLinks("/booking"),
  ];
}

export default function Booking({ loaderData }: Route.ComponentProps) {
  const { siteUrl } = loaderData;
  const siteName = "Specialklinik Taastrup";
  const locale: Locale = localeFromPath(useLocation().pathname);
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
                text={t.heroLine1}
                className="block"
                delay={0.1}
              />
              <span className="relative inline-block">
                <AnimatedWords
                  as="span"
                  text={t.heroLine2}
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

        {/* Editorial image */}
        <ContentSection bg="white">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: EASE }}
            className="relative overflow-hidden rounded-[1.5rem] border border-[color:var(--color-border)] shadow-[0_50px_100px_-40px_rgba(11,16,32,0.25)]"
          >
            <img
              src="/images/specialklinik-omskaering-scaled%20(1).jpg"
              alt={t.imageAlt}
              className="w-full h-[280px] md:h-[420px] object-cover animate-ken-burns"
              loading="lazy"
            />
          </motion.div>
        </ContentSection>

        {/* Info cards */}
        <ContentSection bg="ivory">
          <div className="grid md:grid-cols-3 gap-5">
            {t.infoCards.map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, ease: EASE, delay: i * 0.08 }}
                className="card-ivory p-7 rounded-[1.25rem]"
              >
                <h3 className="font-heading text-lg font-medium text-[color:var(--color-ink)] mb-3">
                  {card.title}
                </h3>
                <p className="text-[15px] leading-[1.8] text-[color:var(--color-text-muted)]">
                  {card.body}
                </p>
                {card.link && (
                  <Link
                    to={card.link.to}
                    className="animated-link text-[color:var(--color-ink)] font-medium text-[15px] mt-4 inline-block"
                  >
                    {card.link.label}
                  </Link>
                )}
              </motion.div>
            ))}
          </div>
        </ContentSection>

        {/* Booking embed */}
        <ContentSection bg="white">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE }}
            className="eyebrow mb-4"
          >
            {t.bookingEyebrow}
          </motion.p>
          <h2 className="display-lg text-[color:var(--color-ink)] mb-10">
            <AnimatedWords
              as="span"
              mode="inView"
              text={t.bookingHeading}
              className="block"
            />
          </h2>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <div className="card-elevated overflow-hidden">
              <iframe
                title={t.iframeTitle}
                src="https://system.easypractice.net/book/specialklinik-taastrup?cookie_fixed=1"
                width="100%"
                height="760"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <p className="text-[14px] text-[color:var(--color-text-muted)] mt-4">
              {t.fallbackPre}
              <a
                href="https://system.easypractice.net/book/specialklinik-taastrup?cookie_fixed=1"
                target="_blank"
                rel="noreferrer"
                className="animated-link text-[color:var(--color-ink)] font-medium"
              >
                {t.fallbackLink}
              </a>
              {t.fallbackPost}
            </p>
          </motion.div>
        </ContentSection>

        <ReviewsSlider />
        <CtaBand />
      </main>

      <Footer siteName={siteName} />
    </div>
  );
}
