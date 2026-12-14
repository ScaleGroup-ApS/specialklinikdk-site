// app/components/priser/PricingCards.tsx
import { motion } from "framer-motion";
import { Link, useLocation } from "react-router";
import { AnimatedWords } from "~/components/motion/AnimatedWords";
import { HandDrawnUnderline } from "~/components/motion/HandDrawnUnderline";
import { localeFromPath, localizedHref, type Locale } from "~/lib/i18n";
import { terms } from "~/lib/terms";

const EASE = [0.22, 1, 0.36, 1] as const;

type Tier = {
  ageGroup: string;
  method: string;
  description: string;
  price: string;
  unit: string;
  featured?: boolean;
  note?: string;
  bookOnline?: boolean;
};

type Content = {
  eyebrow: string;
  h2a: string;
  h2b: string;
  intro: string;
  ageGroupLabel: string;
  methodLabel: string;
  popular: string;
  importantHeading: string;
  importantInfo: string[];
  outro: string;
  writeClinic: string;
  currencyNote?: string;
  tiers: Tier[];
};

const T: Record<Locale, Content> = {
  da: {
    eyebrow: "Prisoversigt",
    h2a: "Pris efter",
    h2b: "alder & metode.",
    intro:
      "Alle priser er inklusive lovpligtig patientforsikring, samtale inden indgrebet og skriftlig efterbehandlingsvejledning. Kontakt os hvis I er i tvivl om, hvad der er bedst for jeres barn.",
    ageGroupLabel: "Aldersgruppe",
    methodLabel: "Metode",
    popular: "Populær",
    importantHeading: "Vigtig information",
    importantInfo: [
      "Børn på 6 – 11 år: Omskæring i lokalbedøvelse forudsætter, at jeres barn inddrages i beslutningen i det omfang, dets modenhed tillader det, og at han kan samarbejde til at få indgrebet udført i lokalbedøvelse.",
      "Børn på 2 – 6 år: Omskæring foretages i fuld bedøvelse. Tidsbestilling til fuld bedøvelse eller sedation kan ikke foretages online — kontakt klinikken på e-mail for planlægning.",
      "Alle priser er inklusive lovpligtig patientforsikring, forsamtale inden indgrebet og skriftlig efterbehandlingsvejledning.",
    ],
    outro:
      "Er I i tvivl om, hvad der er bedst for jeres barn? Kontakt klinikken for individuel rådgivning, inden I booker.",
    writeClinic: "Skriv til klinikken",
    tiers: [
      { ageGroup: "0 – 6 måneder", method: "Ringmetoden", description: "Skånsom, sutur-fri metode med forudsigelig heling. Ideel til nyfødte og spædbørn.", price: "2.500", unit: "kr. · inkl. forsikring", bookOnline: true },
      { ageGroup: "6 – 18 måneder", method: "Ringmetoden", description: "Samme tilgang med ekstra tid og tilpasning. Lokalbedøvelse og beroligende hvor det er relevant.", price: "3.000", unit: "kr. · inkl. forsikring", bookOnline: true },
      { ageGroup: "6 – 11 år", method: "Klassisk metode · lokalbedøvelse", description: "Rolig gennemgang, grundig smertelindring og fokus på tryghed. Forudsætter, at barnet kan samarbejde til indgrebet i lokalbedøvelse — se vigtig information nedenfor.", price: "3.500", unit: "kr. · inkl. forsikring", bookOnline: true },
      { ageGroup: "2 – 11 år", method: "Fuld bedøvelse · narkoseteam", description: "Indgreb under fuld bedøvelse med komplet narkoseforløb og efterforløb. Børn på 2 – 6 år kan kun omskæres i fuld bedøvelse. Tidsbestilling kun via e-mail.", price: "9.000", unit: "kr. · inkl. forsikring", bookOnline: false },
    ],
  },
  en: {
    eyebrow: "Price overview",
    h2a: "Price by",
    h2b: "age & method.",
    intro:
      "All prices include statutory patient insurance, a consultation before the procedure and written aftercare guidance. Contact us if you are unsure what is best for your child.",
    ageGroupLabel: "Age group",
    methodLabel: "Method",
    popular: "Popular",
    importantHeading: "Important information",
    importantInfo: [
      "Children aged 6 – 11 years: Circumcision under local anaesthesia requires that your child is involved in the decision to the extent their maturity allows, and that he can cooperate for the procedure to be performed under local anaesthesia.",
      "Children aged 2 – 6 years: Circumcision is performed under general anaesthesia. Booking for general anaesthesia or sedation cannot be done online — contact the clinic by e-mail to arrange it.",
      "All prices include statutory patient insurance, a consultation before the procedure and written aftercare guidance.",
    ],
    outro:
      "Unsure what is best for your child? Contact the clinic for individual advice before you book.",
    writeClinic: "Write to the clinic",
    tiers: [
      { ageGroup: "0 – 6 months", method: "The Ring method", description: "Gentle, suture-free method with predictable healing. Ideal for newborns and infants.", price: "2.500", unit: "kr. · incl. insurance", bookOnline: true },
      { ageGroup: "6 – 18 months", method: "The Ring method", description: "The same approach with extra time and adaptation. Local anaesthesia and sedation where relevant.", price: "3.000", unit: "kr. · incl. insurance", bookOnline: true },
      { ageGroup: "6 – 11 years", method: "Classic method · local anaesthesia", description: "A calm walk-through, thorough pain relief and a focus on reassurance. Requires that the child can cooperate for the procedure under local anaesthesia — see important information below.", price: "3.500", unit: "kr. · incl. insurance", bookOnline: true },
      { ageGroup: "2 – 11 years", method: "General anaesthesia · anaesthetic team", description: "Procedure under general anaesthesia with a complete anaesthetic course and aftercare. Children aged 2 – 6 years can only be circumcised under general anaesthesia. Booking by e-mail only.", price: "9.000", unit: "kr. · incl. insurance", bookOnline: false },
    ],
  },
  sv: {
    eyebrow: "Prisöversikt",
    h2a: "Pris efter",
    h2b: "ålder & metod.",
    intro:
      "Alla priser inkluderar lagstadgad patientförsäkring, ett samtal före ingreppet och skriftlig eftervårdsvägledning. Kontakta oss om ni är osäkra på vad som är bäst för ert barn.",
    ageGroupLabel: "Åldersgrupp",
    methodLabel: "Metod",
    popular: "Populär",
    importantHeading: "Viktig information",
    importantInfo: [
      "Barn 6 – 11 år: Omskärelse i lokalbedövning förutsätter att ert barn involveras i beslutet i den mån dess mognad tillåter, och att han kan samarbeta för att ingreppet ska kunna utföras i lokalbedövning.",
      "Barn 2 – 6 år: Omskärelse utförs i full narkos. Tidsbokning för full narkos eller sedering kan inte göras online — kontakta kliniken via e-post för planering.",
      "Alla priser inkluderar lagstadgad patientförsäkring, ett samtal före ingreppet och skriftlig eftervårdsvägledning.",
    ],
    outro:
      "Osäkra på vad som är bäst för ert barn? Kontakta kliniken för individuell rådgivning innan ni bokar.",
    writeClinic: "Skriv till kliniken",
    currencyNote: "Alla priser anges i danska kronor (DKK).",
    tiers: [
      { ageGroup: "0 – 6 månader", method: "Ringmetoden", description: "Skonsam, suturfri metod med förutsägbar läkning. Idealisk för nyfödda och spädbarn.", price: "2.500", unit: "kr. · inkl. försäkring", bookOnline: true },
      { ageGroup: "6 – 18 månader", method: "Ringmetoden", description: "Samma tillvägagångssätt med extra tid och anpassning. Lokalbedövning och lugnande vid behov.", price: "3.000", unit: "kr. · inkl. försäkring", bookOnline: true },
      { ageGroup: "6 – 11 år", method: "Klassisk metod · lokalbedövning", description: "Lugn genomgång, grundlig smärtlindring och fokus på trygghet. Förutsätter att barnet kan samarbeta under ingreppet i lokalbedövning — se viktig information nedan.", price: "3.500", unit: "kr. · inkl. försäkring", bookOnline: true },
      { ageGroup: "2 – 11 år", method: "Full narkos · narkosteam", description: "Ingrepp under full narkos med komplett narkosförlopp och eftervård. Barn 2 – 6 år kan endast omskäras i full narkos. Tidsbokning endast via e-post.", price: "9.000", unit: "kr. · inkl. försäkring", bookOnline: false },
    ],
  },
};

function Row({ t, i, c, L, book }: { t: Tier; i: number; c: Content; L: (p: string) => string; book: string }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: EASE, delay: i * 0.06 }}
      className={[
        "group relative grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-center py-8 md:py-10 border-b border-[color:var(--color-border)]",
        t.featured ? "bg-[color:var(--color-surface-dim)] px-6 md:px-10 -mx-6 md:-mx-10 rounded-2xl border-b-0 md:border md:border-[color:var(--color-border-strong)]" : "",
      ].join(" ")}
    >
      {t.featured && (
        <motion.span
          initial={{ opacity: 0, y: -6, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 320, damping: 16, delay: 0.2 }}
          className="absolute -top-3 left-6 md:left-10 inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.24em] bg-[color:var(--color-ink)] text-white shadow-[0_10px_20px_-8px_rgba(11,16,32,0.45)]"
        >
          <span className="relative inline-flex w-1.5 h-1.5 rounded-full bg-[color:var(--color-accent-warm-soft)]">
            <span className="absolute inset-0 rounded-full bg-[color:var(--color-accent-warm-soft)] pulse-dot-outer" />
          </span>
          {t.note ?? c.popular}
        </motion.span>
      )}

      <div className="md:col-span-3">
        <p className="text-[11px] uppercase tracking-[0.26em] text-[color:var(--color-accent-warm)]">{c.ageGroupLabel}</p>
        <p className="mt-2 font-display text-2xl md:text-[26px] font-light tracking-tight text-[color:var(--color-ink)]">{t.ageGroup}</p>
      </div>

      <div className="md:col-span-5">
        <p className="text-[11px] uppercase tracking-[0.26em] text-[color:var(--color-text-muted)] mb-2">{c.methodLabel}</p>
        <p className="text-[15px] font-medium text-[color:var(--color-ink)]">{t.method}</p>
        <p className="mt-2 text-[14px] leading-[1.7] text-[color:var(--color-text-muted)] max-w-prose">{t.description}</p>
      </div>

      <div className="md:col-span-2 md:text-right">
        <p className="font-display text-[40px] md:text-[44px] font-light leading-none tracking-tight text-[color:var(--color-ink)]">{t.price}</p>
        <p className="text-[12px] uppercase tracking-[0.22em] text-[color:var(--color-text-muted)] mt-1">{t.unit}</p>
      </div>

      <div className="md:col-span-2 md:justify-self-end">
        {t.bookOnline === false ? (
          <a href="mailto:kontakt@specialklinik.dk" className="inline-flex items-center gap-2 text-sm font-semibold text-[color:var(--color-ink)] animated-link">
            {c.writeClinic}
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        ) : (
          <Link to={L("/booking")} className="inline-flex items-center gap-2 text-sm font-semibold text-[color:var(--color-ink)] animated-link">
            {book}
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        )}
      </div>
    </motion.article>
  );
}

export function PricingCards() {
  const locale = localeFromPath(useLocation().pathname);
  const c = T[locale] ?? T.da;
  const tm = terms(locale);
  const L = (p: string) => localizedHref(p, locale);

  return (
    <section className="relative bg-white">
      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10 py-20 md:py-28">
        <div className="grid lg:grid-cols-12 gap-10 mb-12 md:mb-16 items-end">
          <div className="lg:col-span-6">
            <p className="eyebrow mb-5">{c.eyebrow}</p>
            <h2 className="display-xl text-[color:var(--color-ink)]">
              <AnimatedWords as="span" mode="inView" text={c.h2a} className="block" />
              <span className="relative inline-block">
                <span className="font-display italic font-light">{c.h2b}</span>
                <HandDrawnUnderline className="absolute left-0 right-0 -bottom-1 w-full h-3" delay={0.7} />
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="text-[15px] leading-[1.8] text-[color:var(--color-text-muted)]">{c.intro}</p>
          </div>
        </div>

        {c.currencyNote && (
          <p className="mb-6 text-[13px] uppercase tracking-[0.22em] text-[color:var(--color-text-muted)]">{c.currencyNote}</p>
        )}

        <div className="border-t border-[color:var(--color-border)]">
          {c.tiers.map((t, i) => (
            <Row key={`${t.ageGroup}-${t.method}`} t={t} i={i} c={c} L={L} book={tm.book} />
          ))}
        </div>

        {/* Vigtig information */}
        <div className="mt-16 rounded-[1.5rem] border border-[color:var(--color-border)] bg-[color:var(--color-surface-dim)] p-8 md:p-10">
          <p className="eyebrow mb-5">{c.importantHeading}</p>
          <ul className="space-y-4 max-w-3xl">
            {c.importantInfo.map((item, i) => (
              <li key={i} className="flex items-start gap-4">
                <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[color:var(--color-accent-warm)] shrink-0" />
                <p className="text-[15px] leading-[1.8] text-[color:var(--color-text-muted)]">{item}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-6">
          <p className="text-[15px] text-[color:var(--color-text-muted)] max-w-lg">{c.outro}</p>
          <div className="flex flex-wrap gap-3">
            <Link to={L("/booking")} className="btn-gradient">
              {tm.bookOnline}
              <span className="btn-arrow">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </Link>
            <Link to={L("/kontakt-os")} className="btn-outline">
              {c.writeClinic}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
