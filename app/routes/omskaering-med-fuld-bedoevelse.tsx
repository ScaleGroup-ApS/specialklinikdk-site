import type { Route } from "./+types/omskaering-med-fuld-bedoevelse";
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
import { buildAltLinks, buildMeta, buildWebsiteJsonLd, localeUrl, SITE_URL } from "~/lib/seo";
import { localeFromPath, OG_LOCALE } from "~/lib/i18n";
import { terms } from "~/lib/terms";

const EASE = [0.22, 1, 0.36, 1] as const;

// ── Meta ──────────────────────────────────────────────────────────────────────

const META = {
  da: {
    title: "Omskæring med fuld bedøvelse - Specialklinik Taastrup",
    description:
      "Hos Specialklinik sætter vi sikkerhed, tryghed og komfort i højsædet, og vi forstår, at nogle forældre foretrækker, at deres sønner får denne procedure udført under narkose eller sedation. Omskæring under narkose er forbeholdt drenge som er fyldt 2 år.",
  },
  en: {
    title: "Circumcision under general anaesthesia - Specialklinik Taastrup",
    description:
      "At Specialklinik we put safety, reassurance and comfort first, and we understand that some parents prefer their sons to have this procedure performed under general anaesthesia or sedation. Circumcision under general anaesthesia is reserved for boys who have turned 2 years old.",
  },
  sv: {
    title: "Omskärelse med full narkos - Specialklinik Taastrup",
    description:
      "Hos Specialklinik sätter vi säkerhet, trygghet och komfort i främsta rummet, och vi förstår att vissa föräldrar föredrar att deras söner får ingreppet utfört under narkos eller sedering. Omskärelse under narkos är förbehållet pojkar som har fyllt 2 år.",
  },
} as const;

export function meta({ loaderData, location }: Route.MetaArgs) {
  const locale = localeFromPath(location?.pathname ?? "/omskaering-med-fuld-bedoevelse");
  const m = META[locale] ?? META.da;
  if (!loaderData) return [{ title: m.title }];

  const { siteUrl } = loaderData;
  const siteName = "Specialklinik Taastrup";
  const pageUrl = localeUrl("/omskaering-med-fuld-bedoevelse", locale);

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
    ...buildAltLinks("/omskaering-med-fuld-bedoevelse"),
  ];
}

// ── Copy ────────────────────────────────────────────────────────────────────

const COPY = {
  da: {
    eyebrow: "Fuld bedøvelse · Narkose & sedation",
    headlineA: "Omskæring under",
    headlineB: "fuld bedøvelse.",
    body:
      "Vi tilbyder omskæring af drengebørn i fuld bedøvelse eller sedation med fokus på sikkerhed, tryghed og komfort.",
    keyFacts: [
      { label: "Alderskrav", value: "Fyldt 2 år" },
      { label: "Minimumsvægt", value: "20 kg" },
      { label: "Tidsbestilling", value: "Kun via e-mail" },
    ],
    paragraphs: [
      "Omskæring under narkose er forbeholdt drenge, som er fyldt 2 år og vejer mindst 20 kg.",
      "For at arrangere tid til omskæring under narkose eller sedation skal I kontakte klinikken via e-mail. Tidsbestilling til denne type forløb kan ikke foretages online.",
      "Klinikken planlægger herefter forløbet sammen med jer, så tidspunkt og rammer passer bedst muligt til barnet og familien.",
      "Har I spørgsmål eller behov for yderligere information, er I velkomne til at kontakte os. Vi står altid klar til at hjælpe.",
    ],
    importantInfo: "Vigtig info",
    contactForBooking: "Kontakt os for tidsbestilling:",
  },
  en: {
    eyebrow: "General anaesthesia · Anaesthesia & sedation",
    headlineA: "Circumcision under",
    headlineB: "general anaesthesia.",
    body:
      "We offer circumcision of boys under general anaesthesia or sedation, with a focus on safety, reassurance and comfort.",
    keyFacts: [
      { label: "Age requirement", value: "At least 2 years old" },
      { label: "Minimum weight", value: "20 kg" },
      { label: "Appointments", value: "By email only" },
    ],
    paragraphs: [
      "Circumcision under general anaesthesia is reserved for boys who have turned 2 years old and weigh at least 20 kg.",
      "To arrange an appointment for circumcision under general anaesthesia or sedation, please contact the clinic by email. Appointments for this type of procedure cannot be booked online.",
      "The clinic will then plan the procedure together with you, so that the timing and setting suit the child and the family as well as possible.",
      "If you have questions or need further information, you are welcome to contact us. We are always ready to help.",
    ],
    importantInfo: "Important info",
    contactForBooking: "Contact us to book an appointment:",
  },
  sv: {
    eyebrow: "Full narkos · Narkos & sedering",
    headlineA: "Omskärelse under",
    headlineB: "full narkos.",
    body:
      "Vi erbjuder omskärelse av pojkar under full narkos eller sedering med fokus på säkerhet, trygghet och komfort.",
    keyFacts: [
      { label: "Ålderskrav", value: "Fyllda 2 år" },
      { label: "Minimivikt", value: "20 kg" },
      { label: "Tidsbokning", value: "Endast via e-post" },
    ],
    paragraphs: [
      "Omskärelse under narkos är förbehållet pojkar som har fyllt 2 år och väger minst 20 kg.",
      "För att boka tid för omskärelse under narkos eller sedering ska ni kontakta kliniken via e-post. Tidsbokning för denna typ av förlopp kan inte göras online.",
      "Kliniken planerar därefter förloppet tillsammans med er, så att tidpunkt och ramar passar barnet och familjen så bra som möjligt.",
      "Har ni frågor eller behöver ytterligare information är ni välkomna att kontakta oss. Vi står alltid redo att hjälpa.",
    ],
    importantInfo: "Viktig info",
    contactForBooking: "Kontakta oss för tidsbokning:",
  },
} as const;

export async function loader({ request }: Route.LoaderArgs) {
  const siteUrl = SITE_URL;
  return { siteUrl };
}

export default function OmskaeringFuldBedoevelse({ loaderData }: Route.ComponentProps) {
  const { siteUrl } = loaderData;
  const siteName = "Specialklinik Taastrup";
  const locale = localeFromPath(useLocation().pathname);
  const t = COPY[locale] ?? COPY.da;
  const tt = terms(locale);

  return (
    <div className="flex flex-col min-h-screen">
      <Header siteName={siteName} lightBg />
      <JsonLd data={buildWebsiteJsonLd(siteUrl)} />

      <main className="flex-1">
        <SubpageHero
          eyebrow={t.eyebrow}
          headline={
            <>
              <AnimatedWords
                as="span"
                text={t.headlineA}
                className="block"
                delay={0.1}
              />
              <span className="relative inline-block">
                <AnimatedWords
                  as="span"
                  text={t.headlineB}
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
          body={t.body}
        />

        {/* Key facts + content */}
        <ContentSection bg="ivory">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            <div className="lg:col-span-7 space-y-6">
              {t.paragraphs.map((text, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: EASE, delay: i * 0.08 }}
                  className="text-[17px] leading-[1.8] text-[color:var(--color-text-muted)]"
                >
                  {text}
                </motion.p>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
              className="lg:col-span-4 lg:col-start-9"
            >
              <div className="card-elevated p-8">
                <span className="sticker sticker-warm mb-6 inline-flex">
                  {t.importantInfo}
                </span>
                <dl className="space-y-5">
                  {t.keyFacts.map((fact) => (
                    <div key={fact.label}>
                      <dt className="eyebrow mb-1">{fact.label}</dt>
                      <dd className="font-display text-[1.5rem] font-light text-[color:var(--color-ink)]">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-8 pt-6 border-t border-[color:var(--color-border)]">
                  <p className="text-[14px] text-[color:var(--color-text-muted)] mb-4">
                    {t.contactForBooking}
                  </p>
                  <a
                    href="mailto:kontakt@specialklinik.dk"
                    className="btn-gradient inline-flex items-center"
                  >
                    {tt.writeUs}
                    <span className="btn-arrow">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </a>
                </div>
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
