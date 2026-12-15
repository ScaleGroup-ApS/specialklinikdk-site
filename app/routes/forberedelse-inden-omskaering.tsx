import type { Route } from "./+types/forberedelse-inden-omskaering";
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
import { localeFromPath, OG_LOCALE, pick } from "~/lib/i18n";

const EASE = [0.22, 1, 0.36, 1] as const;

// ── Copy ────────────────────────────────────────────────────────────────────
// Per-page copy keyed by locale; the component reads the active locale from the
// URL. Danish is byte-identical to the original page.
const COPY = {
  da: {
    heroEyebrow: "Forberedelse · For forældrene",
    heroHeadline1: "Forbered jer inden",
    heroHeadline2: "omskæring.",
    heroBody:
      "Før I møder op på klinikken, er det vigtigt at læse følgende information for at sikre en bedre oplevelse for jeres søn.",
    healthReq:
      "For at sikre et succesfuldt indgreb er det vigtigt, at jeres søn er sund og rask. Hvis jeres barn lider af kendte sygdomme eller lidelser, bedes I kontakte klinikken inden tidsbestilling.",
    ageSticker: "Anbefalet alder: 2–12 uger",
    ageQuote:
      "Vores erfaring viser, at det er bedst at udføre omskæringen, når barnet er mellem 2-12 uger gammelt. Forudsætningen er, at barnet ikke er født for tidligt og vejer mindst 3 kg.",
    ageBody:
      "Hvis I er i tvivl, bedes I kontakte os inden tidsbestilling. Når barnet er ældre end 12 uger, er der risiko for, at han vil være utryg og urolig under indgrebet, og helingstiden kan være længere. Der vil også være en større risiko for en skjult penis på grund af øget fedtomfang, hvilket vil kræve, at omskæringen udsættes til en senere alder. Hvis I har mistanke om, at jeres søn har en skjult penis, bedes I kontakte klinikken.",
    checklistEyebrow: "Hvad I skal medbringe",
    checklistTitle: "Forberedelsestjekliste",
    checklistIntro:
      "Følgende forberedelser og genstande skal I medbringe inden fremmødet:",
    tryllecremeTitle: "Tryllecreme",
    tryllecremeBody:
      "Brugen af tryllecreme sikrer, at barnet ikke føler stikket fra kanylen under lokalbedøvelsen, men det kan stadig opleve en svien og en let spænding, når bedøvelsen sprøjtes ind under huden. Vi anbefaler, at I smører Tryllecreme på ca. 45-60 minutter før jeres aftale. Tryllecreme kan købes på apoteket i håndkøb under navnene Emla og Tapin. Det fås både som creme, plaster og som en kombination af creme og plaster. Vi anbefaler at købe det som en kombination af creme og plaster. Påfør et tykt lag rundt om penisroden og dæk det til med det tilhørende plaster. Hvis I bruger creme uden det tilhørende plaster, kan I dække det med husholdningsfilm.",
    tryllecremeAlt:
      "Denne figur viser dig hvor omkring penis tryllecremen skal påsmøres",
    tryllecremeCaption:
      "Denne figur viser dig hvor omkring penis tryllecremen skal påsmøres",
    checklist: [
      {
        title: "Sukkervand",
        body: "Til småbørn under 6 måneder anbefaler vi, at I medbringer sukkervand i en sutteflaske. Sukkervand har en dokumenteret smertestillende og beroligende effekt, især til nyfødte, og kan bruges som supplement til lokalbedøvelse både under bedøvelse og under omskæringen. Bland 10 gram sukker i 100 ml forkogt vand for at lave sukkervandet.",
      },
      {
        title: "Modermælk/erstatning",
        body: "Hvis jeres barn drikker modermælk eller modermælkserstatning fra flaske, bedes I også medbringe dette.",
      },
      {
        title: "Sygesikringskort/CPR-nummer",
        body: "Husk at medbringe barnets sygesikringskort, hvis I har dette. Hvis I endnu ikke har modtaget det, bedes I medbringe barnets CPR-nummer.",
      },
      {
        title: "Bleer og tøj mm.",
        body: "Tag ekstra bleer og tøj med til indgrebet i tilfælde af uheld. For store drenge anbefales løst tøj, f.eks. en lang traditionel kjortel.",
      },
    ],
    consentIntro:
      "Når I ankommer til klinikken, vil den læge, der udfører indgrebet, tage imod jer og informere jer om proceduren, risiciene og de forholdsregler, der skal tages efter omskæringen.",
    consentQuote:
      "Det er vigtigt, at begge forældre er til stede og giver informeret samtykke til indgrebet. Hvis begge forældre ikke kan være til stede, og der er delt forældremyndighed, skal I medbringe en samtykkeerklæring fra den anden forælder.",
  },
  en: {
    heroEyebrow: "Preparation · For the parents",
    heroHeadline1: "Prepare before",
    heroHeadline2: "the circumcision.",
    heroBody:
      "Before you arrive at the clinic, it is important to read the following information to ensure a better experience for your son.",
    healthReq:
      "To ensure a successful procedure, it is important that your son is fit and well. If your child suffers from any known illnesses or conditions, please contact the clinic before booking an appointment.",
    ageSticker: "Recommended age: 2–12 weeks",
    ageQuote:
      "Our experience shows that it is best to perform the circumcision when the child is between 2 and 12 weeks old. The condition is that the child was not born prematurely and weighs at least 3 kg.",
    ageBody:
      "If you are in any doubt, please contact us before booking an appointment. Once the child is older than 12 weeks, there is a risk that he will be uneasy and restless during the procedure, and the healing time may be longer. There will also be a greater risk of a concealed penis due to increased fat volume, which will require the circumcision to be postponed to a later age. If you suspect that your son has a concealed penis, please contact the clinic.",
    checklistEyebrow: "What to bring",
    checklistTitle: "Preparation checklist",
    checklistIntro:
      "You should make the following preparations and bring the following items before your visit:",
    tryllecremeTitle: "Numbing cream (Tryllecreme)",
    tryllecremeBody:
      "Using numbing cream ensures that the child does not feel the prick of the needle during the local anaesthetic, but he may still experience a stinging sensation and a slight pressure when the anaesthetic is injected under the skin. We recommend applying the numbing cream about 45–60 minutes before your appointment. Numbing cream can be bought over the counter at the pharmacy under the names Emla and Tapin. It is available as a cream, as a patch, and as a combination of cream and patch. We recommend buying it as a combination of cream and patch. Apply a thick layer around the base of the penis and cover it with the accompanying patch. If you use the cream without the accompanying patch, you can cover it with cling film.",
    tryllecremeAlt:
      "This figure shows you where around the penis the numbing cream should be applied",
    tryllecremeCaption:
      "This figure shows you where around the penis the numbing cream should be applied",
    checklist: [
      {
        title: "Sugar water",
        body: "For infants under 6 months, we recommend that you bring sugar water in a baby bottle. Sugar water has a documented pain-relieving and calming effect, especially for newborns, and can be used to supplement the local anaesthetic both during the anaesthetic and during the circumcision. Mix 10 grams of sugar in 100 ml of pre-boiled water to make the sugar water.",
      },
      {
        title: "Breast milk/formula",
        body: "If your child drinks breast milk or infant formula from a bottle, please bring this as well.",
      },
      {
        title: "Health insurance card (sygesikringskort)/CPR number",
        body: "Remember to bring the child's health insurance card (sygesikringskort) if you have it. If you have not yet received it, please bring the child's CPR number.",
      },
      {
        title: "Nappies and clothing, etc.",
        body: "Bring extra nappies and clothing for the procedure in case of accidents. For older boys, loose clothing is recommended, for example a long traditional tunic.",
      },
    ],
    consentIntro:
      "When you arrive at the clinic, the doctor performing the procedure will receive you and inform you about the procedure, the risks and the precautions to be taken after the circumcision.",
    consentQuote:
      "It is important that both parents are present and give informed consent to the procedure. If both parents cannot be present and custody is shared, you must bring a statement of consent from the other parent.",
  },
  sv: {
    heroEyebrow: "Förberedelse · För föräldrarna",
    heroHeadline1: "Förbered er inför",
    heroHeadline2: "omskärelsen.",
    heroBody:
      "Innan ni kommer till kliniken är det viktigt att läsa följande information för att säkerställa en bättre upplevelse för er son.",
    healthReq:
      "För att säkerställa ett lyckat ingrepp är det viktigt att er son är frisk och rask. Om ert barn lider av kända sjukdomar eller besvär ber vi er kontakta kliniken innan tidsbokning.",
    ageSticker: "Rekommenderad ålder: 2–12 veckor",
    ageQuote:
      "Vår erfarenhet visar att det är bäst att utföra omskärelsen när barnet är mellan 2 och 12 veckor gammalt. Förutsättningen är att barnet inte är fött för tidigt och väger minst 3 kg.",
    ageBody:
      "Om ni är osäkra ber vi er kontakta oss innan tidsbokning. När barnet är äldre än 12 veckor finns en risk för att han blir otrygg och orolig under ingreppet, och läkningstiden kan bli längre. Det finns också en större risk för en dold penis på grund av ökad fettmängd, vilket kommer att kräva att omskärelsen skjuts upp till en senare ålder. Om ni misstänker att er son har en dold penis ber vi er kontakta kliniken.",
    checklistEyebrow: "Vad ni ska ta med",
    checklistTitle: "Förberedelsechecklista",
    checklistIntro:
      "Följande förberedelser och föremål ska ni ta med er inför besöket:",
    tryllecremeTitle: "Bedövningskräm (Tryllecreme)",
    tryllecremeBody:
      "Användningen av bedövningskräm säkerställer att barnet inte känner sticket från kanylen under lokalbedövningen, men det kan fortfarande uppleva en sveda och en lätt spänning när bedövningen sprutas in under huden. Vi rekommenderar att ni smörjer på bedövningskrämen cirka 45-60 minuter före ert besök. Bedövningskräm kan köpas receptfritt på apoteket under namnen Emla och Tapin. Den finns både som kräm, plåster och som en kombination av kräm och plåster. Vi rekommenderar att köpa den som en kombination av kräm och plåster. Applicera ett tjockt lager runt penisroten och täck det med det tillhörande plåstret. Om ni använder kräm utan det tillhörande plåstret kan ni täcka det med plastfolie.",
    tryllecremeAlt:
      "Den här figuren visar var runt penis bedövningskrämen ska appliceras",
    tryllecremeCaption:
      "Den här figuren visar var runt penis bedövningskrämen ska appliceras",
    checklist: [
      {
        title: "Sockervatten",
        body: "Till småbarn under 6 månader rekommenderar vi att ni tar med sockervatten i en nappflaska. Sockervatten har en dokumenterad smärtlindrande och lugnande effekt, särskilt för nyfödda, och kan användas som komplement till lokalbedövning både under bedövningen och under omskärelsen. Blanda 10 gram socker i 100 ml förkokt vatten för att göra sockervattnet.",
      },
      {
        title: "Bröstmjölk/ersättning",
        body: "Om ert barn dricker bröstmjölk eller modersmjölksersättning ur flaska ber vi er även ta med detta.",
      },
      {
        title: "Sjukförsäkringskort (sygesikringskort)/CPR-nummer",
        body: "Kom ihåg att ta med barnets sjukförsäkringskort (sygesikringskort) om ni har det. Om ni ännu inte har fått det ber vi er ta med barnets CPR-nummer.",
      },
      {
        title: "Blöjor och kläder m.m.",
        body: "Ta med extra blöjor och kläder till ingreppet i händelse av olyckor. För större pojkar rekommenderas löst sittande kläder, till exempel en lång traditionell klädnad.",
      },
    ],
    consentIntro:
      "När ni anländer till kliniken tar den läkare som utför ingreppet emot er och informerar er om ingreppet, riskerna och de försiktighetsåtgärder som ska vidtas efter omskärelsen.",
    consentQuote:
      "Det är viktigt att båda föräldrarna är närvarande och ger informerat samtycke till ingreppet. Om båda föräldrarna inte kan vara närvarande och vårdnaden är delad ska ni ta med en samtyckesförklaring från den andra föräldern.",
  },
} as const;

export async function loader({ request }: Route.LoaderArgs) {
  const siteUrl = SITE_URL;
  return { siteUrl };
}

const META = {
  da: {
    title: "Forberedelse inden omskæring | Sådan forbereder du dig på en omskæringsprocedure",
    description:
      "Få tips og råd til, hvordan du bedst forbereder dig til en omskæringsprocedure på vores side om forberedelse inden omskæring. Hos Specialklinik Taastrup er vi specialiserede i omskæringsprocedurer og tilbyder vores patienter en sikker og effektiv behandling.",
  },
  en: {
    title: "Preparation before circumcision | How to prepare for a circumcision procedure",
    description:
      "Get tips and advice on how best to prepare for a circumcision procedure on our page about preparation before circumcision. At Specialklinik Taastrup we specialise in circumcision procedures and offer our patients a safe and effective treatment.",
  },
  sv: {
    title: "Förberedelse inför omskärelse | Så förbereder du dig inför en omskärelseprocedur",
    description:
      "Få tips och råd om hur du bäst förbereder dig inför en omskärelseprocedur på vår sida om förberedelse inför omskärelse. Hos Specialklinik Taastrup är vi specialiserade på omskärelseprocedurer och erbjuder våra patienter en säker och effektiv behandling.",
  },
} as const;

export function meta({ loaderData, location }: Route.MetaArgs) {
  const locale = localeFromPath(location?.pathname ?? "/forberedelse-inden-omskaering");
  const m = locale === "en" ? META.en : locale === "sv" ? META.sv : META.da;
  if (!loaderData) return [{ title: m.title }];

  const { siteUrl } = loaderData;
  const siteName = "Specialklinik Taastrup";
  const pageUrl = localeUrl("/forberedelse-inden-omskaering", locale);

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
    ...buildAltLinks("/forberedelse-inden-omskaering"),
  ];
}

export default function Forberedelse({ loaderData }: Route.ComponentProps) {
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
          eyebrow={t.heroEyebrow}
          headline={
            <>
              <AnimatedWords
                as="span"
                text={t.heroHeadline1}
                className="block"
                delay={0.1}
              />
              <span className="relative inline-block">
                <AnimatedWords
                  as="span"
                  text={t.heroHeadline2}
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
          body={t.heroBody}
        />

        {/* Health requirement + timing callout */}
        <ContentSection bg="ivory">
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE }}
              className="text-[17px] leading-[1.8] text-[color:var(--color-text-muted)] mb-12"
            >
              {t.healthReq}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE }}
              className="flex flex-col md:flex-row md:items-start gap-6"
            >
              <span className="sticker sticker-warm shrink-0">
                {t.ageSticker}
              </span>
              <div>
                <p className="font-display italic font-light text-[clamp(1.5rem,3vw,2rem)] leading-[1.4] text-[color:var(--color-ink)]">
                  {t.ageQuote}
                </p>
                <p className="text-[17px] leading-[1.8] text-[color:var(--color-text-muted)] mt-6">
                  {t.ageBody}
                </p>
              </div>
            </motion.div>
          </div>
        </ContentSection>

        {/* Checklist */}
        <ContentSection bg="white">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE }}
            className="eyebrow mb-4"
          >
            {t.checklistEyebrow}
          </motion.p>
          <h2 className="display-xl text-[color:var(--color-ink)] mb-6">
            <AnimatedWords
              as="span"
              mode="inView"
              text={t.checklistTitle}
              className="block"
            />
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE }}
            className="text-[17px] leading-[1.8] text-[color:var(--color-text-muted)] max-w-2xl mb-14"
          >
            {t.checklistIntro}
          </motion.p>

          {/* Tryllecreme — full-width feature with application figure */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: EASE }}
            className="card-elevated p-8 md:p-10 glow-on-hover mb-5"
          >
            <div className="grid md:grid-cols-2 gap-8 md:gap-10 md:items-center">
              <div>
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[color:var(--color-surface-dim)] text-[color:var(--color-accent-warm)] text-[13px] font-semibold tracking-wide mb-5">
                  01
                </span>
                <h3 className="font-heading text-xl font-medium text-[color:var(--color-ink)] mb-3">
                  {t.tryllecremeTitle}
                </h3>
                <p className="text-[15px] leading-[1.8] text-[color:var(--color-text-muted)]">
                  {t.tryllecremeBody}
                </p>
              </div>
              <figure className="m-0">
                <div className="overflow-hidden rounded-[1.25rem] border border-[color:var(--color-border)] bg-white">
                  <img
                    src="/images/tryllecreme.png"
                    alt={t.tryllecremeAlt}
                    className="w-full h-auto max-h-[420px] object-contain"
                    loading="lazy"
                  />
                </div>
                <figcaption className="mt-3 text-[13px] leading-[1.6] text-[color:var(--color-text-muted)] italic text-center">
                  {t.tryllecremeCaption}
                </figcaption>
              </figure>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-5">
            {t.checklist.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, ease: EASE, delay: i * 0.08 }}
                className="card-elevated p-8 glow-on-hover"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[color:var(--color-surface-dim)] text-[color:var(--color-accent-warm)] text-[13px] font-semibold tracking-wide mb-5">
                  {String(i + 2).padStart(2, "0")}
                </span>
                <h3 className="font-heading text-xl font-medium text-[color:var(--color-ink)] mb-3">
                  {item.title}
                </h3>
                <p className="text-[15px] leading-[1.8] text-[color:var(--color-text-muted)]">
                  {item.body}
                </p>
              </motion.div>
            ))}
          </div>
        </ContentSection>

        {/* Consent */}
        <ContentSection bg="ivory">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              <p className="text-[17px] leading-[1.8] text-[color:var(--color-text-muted)] mb-8">
                {t.consentIntro}
              </p>
              <div className="card-ivory p-8 rounded-[1.25rem] border-l-4 border-l-[color:var(--color-accent-warm)]">
                <p className="font-display text-[1.25rem] font-light leading-[1.5] text-[color:var(--color-ink)]">
                  {t.consentQuote}
                </p>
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
