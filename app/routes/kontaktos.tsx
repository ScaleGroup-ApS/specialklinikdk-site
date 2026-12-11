import { ContactSpamProtection } from "~/components/ContactSpamProtection";
import type { Route } from "./+types/kontaktos";
import { motion } from "framer-motion";
import { useFetcher, useLocation } from "react-router";
import { Header } from "~/components/Header";
import { Footer } from "~/components/Footer";
import { JsonLd } from "~/components/JsonLd";
import { ReviewsSlider } from "~/components/ReviewsSlider";
import { CtaBand } from "~/components/home/CtaBand";
import { SubpageHero } from "~/components/shared/SubpageHero";
import { ContentSection } from "~/components/shared/ContentSection";
import { AnimatedWords } from "~/components/motion/AnimatedWords";
import { HandDrawnUnderline } from "~/components/motion/HandDrawnUnderline";
import { MagneticButton } from "~/components/motion/MagneticButton";
import { buildAltLinks, buildMeta, buildWebsiteJsonLd, localeUrl, SITE_URL } from "~/lib/seo";
import { localeFromPath, localizePath, OG_LOCALE, pick } from "~/lib/i18n";
import type { action as kontaktSendAction } from "./kontakt-send";

const EASE = [0.22, 1, 0.36, 1] as const;

// Per-page copy. Danish is byte-identical to the original; English is the
// professional, clinical translation. Shared contact details (email, phone,
// address) are never translated.
const COPY = {
  da: {
    metaTitle: "Kontakt Specialklinik Taastrup | Få svar på dine spørgsmål om omskæring",
    metaDesc:
      "Har du spørgsmål om omskæring, eller vil du booke en tid til en professionel omskæringsprocedure? Kontakt Specialklinik Taastrup i dag. Vi tilbyder vores patienter en sikker og effektiv behandling, udført af erfarne læger.",
    heroEyebrow: "Kontakt · Vi er klar til at hjælpe",
    heroWord1: "Kontakt",
    heroWord2: "klinikken.",
    heroBody:
      "Vi er her for at hjælpe jer med spørgsmål om omskæring, booking og forberedelse. Vores team giver jer tydelig information og støtte gennem hele forløbet.",
    quickContact: "Hurtig kontakt",
    emailLabel: "Email",
    addressLabel: "Adresse",
    writeEmail: "Skriv e-mail",
    acutePhoneLabel: "Akut telefon",
    acuteNote:
      "Kun akutte henvendelser efter omskæring – øvrige spørgsmål bedes sendt på mail.",
    clinicImgAlt: "Specialklinik Taastrup kliniklokaler",
    formEyebrow: "Kontaktformular",
    formH1a: "Send os en",
    formH1b: "besked.",
    formIntro:
      "Skriv til os om omskæring, priser eller forberedelse — vi læser hver besked personligt og vender tilbage med et klart, konkret svar. Det tager under et minut at udfylde.",
    trustPoints: [
      {
        title: "Svar inden for 24 timer",
        body: "På hverdage vender vi tilbage samme eller næste dag.",
      },
      {
        title: "Fortroligt og diskret",
        body: "Dine oplysninger behandles GDPR-sikkert og deles aldrig.",
      },
      {
        title: "Helt uforpligtende",
        body: "Still spørgsmål frit — du binder dig ikke til noget.",
      },
    ],
    ratingBold: "4.9 / 5",
    ratingRest: " i vurdering · 1000+ familier har valgt Specialklinik Taastrup",
    required1: "Felter markeret med",
    required2: "er påkrævet.",
    nameLabel: "Fulde navn",
    namePlaceholder: "Fx Sara Hansen",
    phoneLabel: "Telefon",
    phonePlaceholder: "Fx 20 76 35 16",
    emailFieldLabel: "Email",
    emailPlaceholder: "din@email.dk",
    topicLabel: "Hvad drejer det sig om?",
    topicPlaceholder: "Vælg et emne (valgfrit)",
    topics: [
      "Book en tid til omskæring",
      "Spørgsmål om priser",
      "Spørgsmål om metode eller bedøvelse",
      "Forberedelse og efterforløb",
      "Andet",
    ],
    messageLabel: "Besked",
    messagePlaceholder:
      "Skriv gerne dit spørgsmål eller ønsket tidspunkt, så kan vi svare præcist.",
    successMsg: "Tak for din besked! Vi vender tilbage til dig hurtigst muligt.",
    genericError: "Der opstod en fejl. Prøv venligst igen.",
    sending: "Sender...",
    sendBtn: "Send besked",
    privacyNote:
      "Vi svarer typisk inden for 24 timer. Dine oplysninger behandles fortroligt og deles aldrig med tredjepart.",
    mapEyebrow: "Find klinikken",
    mapHeading: "Kort & rutevejledning",
    mapBody:
      "Taastrup S-togsstation ligger cirka 450 meter fra klinikken. Der er gratis parkering foran klinikken.",
    mapTitle: "Kort over Specialklinik Taastrup",
  },
  en: {
    metaTitle: "Contact Specialklinik Taastrup | Get answers to your questions about circumcision",
    metaDesc:
      "Do you have questions about circumcision, or would you like to book an appointment for a professional circumcision procedure? Contact Specialklinik Taastrup today. We offer our patients a safe and effective treatment, performed by experienced doctors.",
    heroEyebrow: "Contact · We are ready to help",
    heroWord1: "Contact",
    heroWord2: "the clinic.",
    heroBody:
      "We are here to help you with questions about circumcision, booking and preparation. Our team gives you clear information and support throughout the entire process.",
    quickContact: "Quick contact",
    emailLabel: "Email",
    addressLabel: "Address",
    writeEmail: "Write an email",
    acutePhoneLabel: "Emergency phone",
    acuteNote:
      "For urgent enquiries after a circumcision only – please send other questions by email.",
    clinicImgAlt: "Specialklinik Taastrup clinic premises",
    formEyebrow: "Contact form",
    formH1a: "Send us a",
    formH1b: "message.",
    formIntro:
      "Write to us about circumcision, prices or preparation — we read every message personally and get back to you with a clear, concrete answer. It takes under a minute to complete.",
    trustPoints: [
      {
        title: "A reply within 24 hours",
        body: "On weekdays we get back to you the same or the next day.",
      },
      {
        title: "Confidential and discreet",
        body: "Your information is handled securely in line with GDPR and is never shared.",
      },
      {
        title: "Entirely without obligation",
        body: "Ask any question freely — you are not committing to anything.",
      },
    ],
    ratingBold: "4.9 / 5",
    ratingRest: " rating · 1000+ families have chosen Specialklinik Taastrup",
    required1: "Fields marked with",
    required2: "are required.",
    nameLabel: "Full name",
    namePlaceholder: "E.g. Sara Hansen",
    phoneLabel: "Phone",
    phonePlaceholder: "E.g. 20 76 35 16",
    emailFieldLabel: "Email",
    emailPlaceholder: "your@email.com",
    topicLabel: "What is it about?",
    topicPlaceholder: "Choose a topic (optional)",
    topics: [
      "Book an appointment for circumcision",
      "Questions about prices",
      "Questions about method or anaesthesia",
      "Preparation and aftercare",
      "Other",
    ],
    messageLabel: "Message",
    messagePlaceholder:
      "Feel free to write your question or preferred time, so we can answer precisely.",
    successMsg: "Thank you for your message! We will get back to you as soon as possible.",
    genericError: "An error occurred. Please try again.",
    sending: "Sending...",
    sendBtn: "Send message",
    privacyNote:
      "We usually reply within 24 hours. Your information is treated confidentially and is never shared with third parties.",
    mapEyebrow: "Find the clinic",
    mapHeading: "Map & directions",
    mapBody:
      "Taastrup S-train station is about 450 metres from the clinic. There is free parking in front of the clinic.",
    mapTitle: "Map of Specialklinik Taastrup",
  },
  sv: {
    metaTitle: "Kontakta Specialklinik Taastrup | Få svar på dina frågor om omskärelse",
    metaDesc:
      "Har du frågor om omskärelse, eller vill du boka en tid för en professionell omskärelseprocedur? Kontakta Specialklinik Taastrup idag. Vi erbjuder våra patienter en säker och effektiv behandling, utförd av erfarna läkare.",
    heroEyebrow: "Kontakt · Vi är redo att hjälpa",
    heroWord1: "Kontakta",
    heroWord2: "kliniken.",
    heroBody:
      "Vi finns här för att hjälpa er med frågor om omskärelse, bokning och förberedelse. Vårt team ger er tydlig information och stöd genom hela förloppet.",
    quickContact: "Snabb kontakt",
    emailLabel: "E-post",
    addressLabel: "Adress",
    writeEmail: "Skriv e-post",
    acutePhoneLabel: "Akuttelefon",
    acuteNote:
      "Endast akuta ärenden efter omskärelse – övriga frågor ber vi er skicka via e-post.",
    clinicImgAlt: "Specialklinik Taastrup kliniklokaler",
    formEyebrow: "Kontaktformulär",
    formH1a: "Skicka oss ett",
    formH1b: "meddelande.",
    formIntro:
      "Skriv till oss om omskärelse, priser eller förberedelse — vi läser varje meddelande personligen och återkommer med ett tydligt, konkret svar. Det tar under en minut att fylla i.",
    trustPoints: [
      {
        title: "Svar inom 24 timmar",
        body: "På vardagar återkommer vi samma eller nästa dag.",
      },
      {
        title: "Förtroligt och diskret",
        body: "Dina uppgifter behandlas GDPR-säkert och delas aldrig.",
      },
      {
        title: "Helt utan förpliktelser",
        body: "Ställ frågor fritt — du binder dig inte till något.",
      },
    ],
    ratingBold: "4.9 / 5",
    ratingRest: " i betyg · 1000+ familjer har valt Specialklinik Taastrup",
    required1: "Fält markerade med",
    required2: "är obligatoriska.",
    nameLabel: "Fullständigt namn",
    namePlaceholder: "T.ex. Sara Hansen",
    phoneLabel: "Telefon",
    phonePlaceholder: "T.ex. 20 76 35 16",
    emailFieldLabel: "E-post",
    emailPlaceholder: "din@email.se",
    topicLabel: "Vad gäller det?",
    topicPlaceholder: "Välj ett ämne (valfritt)",
    topics: [
      "Boka en tid för omskärelse",
      "Frågor om priser",
      "Frågor om metod eller bedövning",
      "Förberedelse och efterförlopp",
      "Övrigt",
    ],
    messageLabel: "Meddelande",
    messagePlaceholder:
      "Skriv gärna din fråga eller önskad tid, så kan vi svara exakt.",
    successMsg: "Tack för ditt meddelande! Vi återkommer till dig så snart som möjligt.",
    genericError: "Ett fel uppstod. Försök igen.",
    sending: "Skickar...",
    sendBtn: "Skicka meddelande",
    privacyNote:
      "Vi svarar vanligtvis inom 24 timmar. Dina uppgifter behandlas förtroligt och delas aldrig med tredje part.",
    mapEyebrow: "Hitta kliniken",
    mapHeading: "Karta & vägbeskrivning",
    mapBody:
      "Taastrup S-tågsstation ligger cirka 450 meter från kliniken. Det finns gratis parkering framför kliniken.",
    mapTitle: "Karta över Specialklinik Taastrup",
  },
} as const;

// The contact action returns Danish error strings (it has no locale context and
// its no-JS page is locale-aware on its own). On the English page we map the
// known ones to English; anything else falls back to the generic error. The
// server keys are never changed.
const DA_TO_EN_ERRORS: Record<string, string> = {
  "Udfyld venligst navn og email.": "Please fill in your name and email.",
  "Beskeden kunne ikke sendes. Prøv igen.": "The message could not be sent. Please try again.",
  "Bekræft venligst, at du ikke er en robot, og prøv igen.":
    "Please confirm that you are not a robot and try again.",
};

// Swedish equivalents of the server's Danish error strings — same purpose as
// DA_TO_EN_ERRORS. The server keys are never changed.
const DA_TO_SV_ERRORS: Record<string, string> = {
  "Udfyld venligst navn og email.": "Fyll i ditt namn och din e-post.",
  "Beskeden kunne ikke sendes. Prøv igen.": "Meddelandet kunde inte skickas. Försök igen.",
  "Bekræft venligst, at du ikke er en robot, og prøv igen.":
    "Bekräfta att du inte är en robot och försök igen.",
};

export async function loader({ request }: Route.LoaderArgs) {
  const siteUrl = SITE_URL;
  return { siteUrl };
}

export function meta({ loaderData, location }: Route.MetaArgs) {
  const locale = localeFromPath(location?.pathname ?? "/kontakt-os");
  const m = locale === "en" ? COPY.en : locale === "sv" ? COPY.sv : COPY.da;
  if (!loaderData) return [{ title: m.metaTitle }];

  const { siteUrl } = loaderData;
  const siteName = "Specialklinik Taastrup";
  const pageUrl = localeUrl("/kontakt-os", locale);

  return [
    ...buildMeta({
      title: m.metaTitle,
      description: m.metaDesc,
      url: pageUrl,
      siteName,
      siteUrl,
      type: "website",
      locale: OG_LOCALE[locale],
    }),
    { tagName: "link", rel: "canonical", href: pageUrl },
    ...buildAltLinks("/kontakt-os"),
  ];
}

export default function KontaktOs({ loaderData }: Route.ComponentProps) {
  const { siteUrl } = loaderData;
  const siteName = "Specialklinik Taastrup";
  const locale = localeFromPath(useLocation().pathname);
  const t = locale === "en" ? COPY.en : locale === "sv" ? COPY.sv : COPY.da;
  const fetcher = useFetcher<typeof kontaktSendAction>();
  const isSubmitting = fetcher.state !== "idle";

  // Keep no-JS users in their language: the English form posts to the English
  // action route so its confirmation page renders in English. With JS the
  // fetcher intercepts the response either way.
  const sendAction = localizePath("/kontakt-send", locale);

  const rawError =
    fetcher.data && !fetcher.data.ok && "error" in fetcher.data ? fetcher.data.error : undefined;
  const shownError =
    locale === "en"
      ? (rawError ? (DA_TO_EN_ERRORS[rawError] ?? t.genericError) : t.genericError)
      : locale === "sv"
        ? (rawError ? (DA_TO_SV_ERRORS[rawError] ?? t.genericError) : t.genericError)
        : (rawError ?? t.genericError);

  const contactItems = [
    {
      label: t.emailLabel,
      value: "kontakt@specialklinik.dk",
      icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
    },
    {
      label: t.addressLabel,
      value: "Taastrup Hovedgade 80, 2. th\n2630 Taastrup",
      icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z",
    },
  ];

  const trustIcons = [
    "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
    "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
    "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
  ];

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
                text={t.heroWord1}
                className="block"
                delay={0.1}
              />
              <span className="relative inline-block">
                <AnimatedWords
                  as="span"
                  text={t.heroWord2}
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

        {/* Contact grid */}
        <ContentSection bg="ivory">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE }}
              className="lg:col-span-5"
            >
              <div className="card-elevated p-8">
                <h2 className="font-heading text-xl font-medium text-[color:var(--color-ink)] mb-6">
                  {t.quickContact}
                </h2>
                <div className="space-y-5 mb-8">
                  {contactItems.map((item) => (
                    <div key={item.label} className="flex items-start gap-4">
                      <svg
                        className="w-5 h-5 text-[color:var(--color-accent-warm)] mt-0.5 shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d={item.icon}
                        />
                      </svg>
                      <div>
                        <p className="eyebrow text-[11px] mb-1">{item.label}</p>
                        <p className="text-[15px] text-[color:var(--color-ink)] whitespace-pre-line">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a href="mailto:kontakt@specialklinik.dk" className="btn-gradient inline-flex justify-center items-center">
                    {t.writeEmail}
                    <span className="btn-arrow">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </a>
                </div>

                <div className="mt-8 pt-6 border-t border-[color:var(--color-border)]">
                  <div className="flex items-start gap-4">
                    <svg
                      className="w-5 h-5 text-[color:var(--color-accent-warm)] mt-0.5 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                    <div>
                      <p className="eyebrow text-[11px] mb-1">{t.acutePhoneLabel}</p>
                      <a
                        href="tel:+4520763516"
                        className="text-[15px] font-semibold text-[color:var(--color-ink)] animated-link"
                      >
                        20 76 35 16
                      </a>
                      <p className="mt-2 text-[13px] leading-[1.7] text-[color:var(--color-text-muted)]">
                        {t.acuteNote}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: EASE, delay: 0.15 }}
              className="lg:col-span-7"
            >
              <div className="relative overflow-hidden rounded-[1.5rem] border border-[color:var(--color-border)] shadow-[0_50px_100px_-40px_rgba(11,16,32,0.25)]">
                <img
                  src="/images/Klinikken-scaled%20(1).jpg"
                  alt={t.clinicImgAlt}
                  className="w-full h-[320px] md:h-[440px] object-cover animate-ken-burns"
                  loading="lazy"
                />
              </div>
            </motion.div>
          </div>
        </ContentSection>

        {/* Contact form */}
        <ContentSection bg="white">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Reassurance / value panel */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE }}
              className="lg:col-span-5 lg:sticky lg:top-28"
            >
              <p className="eyebrow mb-4">{t.formEyebrow}</p>
              <h2 className="display-lg text-[color:var(--color-ink)] mb-5">
                <AnimatedWords as="span" mode="inView" text={t.formH1a} className="block" />
                <span className="relative inline-block">
                  <span className="font-display italic font-light">{t.formH1b}</span>
                  <HandDrawnUnderline
                    className="absolute left-0 right-0 -bottom-1 w-full h-3"
                    delay={0.6}
                  />
                </span>
              </h2>
              <p className="text-[15px] leading-[1.8] text-[color:var(--color-text-muted)] mb-9 max-w-md">
                {t.formIntro}
              </p>

              <ul className="space-y-5 mb-9">
                {t.trustPoints.map((point, i) => (
                  <li key={point.title} className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[color:var(--color-surface-dim)] border border-[color:var(--color-border)]">
                      <svg
                        className="w-5 h-5 text-[color:var(--color-accent-warm)]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d={trustIcons[i]}
                        />
                      </svg>
                    </span>
                    <div>
                      <p className="text-[15px] font-semibold text-[color:var(--color-ink)]">
                        {point.title}
                      </p>
                      <p className="mt-0.5 text-[13px] leading-[1.6] text-[color:var(--color-text-muted)]">
                        {point.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Social proof — mirrors the numbers used across the site */}
              <div className="flex items-center gap-4 rounded-2xl border border-[color:var(--color-border)] bg-[color:var(--color-surface-dim)] p-4">
                <div
                  className="flex text-[color:var(--color-accent-warm)]"
                  aria-hidden
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2l2.39 4.84L20 8l-4 3.9.94 5.47L12 14.77 7.06 17.37 8 11.9 4 8l5.61-1.16L12 2z" />
                    </svg>
                  ))}
                </div>
                <p className="text-[13px] leading-[1.5] text-[color:var(--color-ink)]">
                  <span className="font-semibold">{t.ratingBold}</span>{t.ratingRest}
                </p>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: EASE, delay: 0.15 }}
              className="lg:col-span-7"
            >
              <fetcher.Form
                method="post"
                action={sendAction}
                className="card-elevated p-8 md:p-10"
              >
                {/* Honeypot — hidden from real visitors, invisible to screen readers via
                    aria-hidden, and skipped in tab order. Bots that fill every field
                    blindly trip it; the action route silently no-ops on a filled value. */}
                <div aria-hidden className="absolute w-0 h-0 overflow-hidden opacity-0">
                  <label>
                    Website
                    <input type="text" name="website" tabIndex={-1} autoComplete="off" />
                  </label>
                </div>

                <p className="text-[13px] text-[color:var(--color-text-muted)] mb-6">
                  {t.required1} <span className="text-[color:var(--color-accent-warm)]">*</span> {t.required2}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <label className="block">
                    <span className="text-[13px] font-semibold text-[color:var(--color-ink)] mb-1.5 block">
                      {t.nameLabel} <span className="text-[color:var(--color-accent-warm)]">*</span>
                    </span>
                    <input
                      type="text"
                      name="fulde_navn"
                      required
                      autoComplete="name"
                      placeholder={t.namePlaceholder}
                      className="w-full rounded-lg border border-[color:var(--color-border)] bg-white px-4 py-3 text-[color:var(--color-ink)] placeholder:text-[color:var(--color-text-muted)]/60 focus:outline-none focus:ring-2 focus:ring-[color:var(--color-primary)]/40 transition-shadow"
                    />
                  </label>

                  <label className="block">
                    <span className="text-[13px] font-semibold text-[color:var(--color-ink)] mb-1.5 block">
                      {t.phoneLabel}
                    </span>
                    <input
                      type="tel"
                      name="telefon"
                      autoComplete="tel"
                      placeholder={t.phonePlaceholder}
                      className="w-full rounded-lg border border-[color:var(--color-border)] bg-white px-4 py-3 text-[color:var(--color-ink)] placeholder:text-[color:var(--color-text-muted)]/60 focus:outline-none focus:ring-2 focus:ring-[color:var(--color-primary)]/40 transition-shadow"
                    />
                  </label>

                  <label className="block md:col-span-2">
                    <span className="text-[13px] font-semibold text-[color:var(--color-ink)] mb-1.5 block">
                      {t.emailFieldLabel} <span className="text-[color:var(--color-accent-warm)]">*</span>
                    </span>
                    <input
                      type="email"
                      name="email"
                      required
                      autoComplete="email"
                      placeholder={t.emailPlaceholder}
                      className="w-full rounded-lg border border-[color:var(--color-border)] bg-white px-4 py-3 text-[color:var(--color-ink)] placeholder:text-[color:var(--color-text-muted)]/60 focus:outline-none focus:ring-2 focus:ring-[color:var(--color-primary)]/40 transition-shadow"
                    />
                  </label>

                  <label className="block md:col-span-2">
                    <span className="text-[13px] font-semibold text-[color:var(--color-ink)] mb-1.5 block">
                      {t.topicLabel}
                    </span>
                    <select
                      name="emne"
                      defaultValue=""
                      className="w-full rounded-lg border border-[color:var(--color-border)] bg-white px-4 py-3 text-[color:var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[color:var(--color-primary)]/40 transition-shadow"
                    >
                      <option value="" disabled>
                        {t.topicPlaceholder}
                      </option>
                      {t.topics.map((topic) => (
                        <option key={topic} value={topic}>
                          {topic}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block md:col-span-2">
                    <span className="text-[13px] font-semibold text-[color:var(--color-ink)] mb-1.5 block">
                      {t.messageLabel}
                    </span>
                    <textarea
                      name="besked"
                      rows={5}
                      placeholder={t.messagePlaceholder}
                      className="w-full rounded-lg border border-[color:var(--color-border)] bg-white px-4 py-3 text-[color:var(--color-ink)] placeholder:text-[color:var(--color-text-muted)]/60 focus:outline-none focus:ring-2 focus:ring-[color:var(--color-primary)]/40 transition-shadow resize-y"
                    />
                  </label>
                </div>

                {fetcher.data && (
                  <p
                    role="status"
                    className={`mt-6 flex items-start gap-2 text-[14px] ${
                      fetcher.data.ok
                        ? "text-[color:var(--color-ink)]"
                        : "text-red-600"
                    }`}
                  >
                    {fetcher.data.ok && (
                      <svg className="w-5 h-5 shrink-0 text-[color:var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    )}
                    <span>{fetcher.data.ok ? t.successMsg : shownError}</span>
                  </p>
                )}

                <div className="mt-7 flex flex-col items-start gap-6">
                  <ContactSpamProtection />
                  <MagneticButton strength={6}>
                    <button type="submit" disabled={isSubmitting} className="btn-gradient w-full sm:w-auto disabled:opacity-60">
                      {isSubmitting ? t.sending : t.sendBtn}
                      <span className="btn-arrow">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                      </span>
                    </button>
                  </MagneticButton>

                  <p className="mt-4 flex items-start gap-2 text-[13px] leading-[1.6] text-[color:var(--color-text-muted)]">
                    <svg className="w-4 h-4 mt-0.5 shrink-0 text-[color:var(--color-accent-warm)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    {t.privacyNote}
                  </p>
                </div>
              </fetcher.Form>
            </motion.div>
          </div>
        </ContentSection>

        {/* Map */}
        <ContentSection bg="ivory">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE }}
            className="eyebrow mb-4"
          >
            {t.mapEyebrow}
          </motion.p>
          <h2 className="display-lg text-[color:var(--color-ink)] mb-4">
            <AnimatedWords as="span" mode="inView" text={t.mapHeading} className="block" />
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
            className="text-[15px] leading-[1.8] text-[color:var(--color-text-muted)] mb-10 max-w-xl"
          >
            {t.mapBody}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <div className="card-elevated overflow-hidden">
              <iframe
                title={t.mapTitle}
                src="https://maps.google.com/maps?q=Taastrup%20Hovedgade%2080%2C%202630%20Taastrup&z=15&output=embed"
                width="100%"
                height="380"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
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
