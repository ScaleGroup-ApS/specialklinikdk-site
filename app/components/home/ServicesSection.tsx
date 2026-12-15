// app/components/home/ServicesSection.tsx
import { motion } from "framer-motion";
import { Link, useLocation } from "react-router";
import { AnimatedWords } from "~/components/motion/AnimatedWords";
import { HandDrawnUnderline } from "~/components/motion/HandDrawnUnderline";
import { localeFromPath, localizedHref, pick } from "~/lib/i18n";

const EASE = [0.22, 1, 0.36, 1] as const;

type Method = {
  index: string;
  title: string;
  tagline: string;
  description: string;
  age: string;
  ageLabel: string;
  href: string;
};

const T = {
  da: {
    h2a: "Valget af metode",
    h2b: "tilpasses jeres barn.",
    intro:
      "Vi anvender de metoder, som er bedst dokumenteret og mest skånsomme i den pågældende aldersgruppe — og vi rådgiver jer om det rette valg i en ærlig, afklarende samtale.",
    readMore: "Læs mere",
    methods: [
      { index: "01", title: "Ringmetoden", tagline: "Skånsom til nyfødte og spædbørn", description: "Circumplast® anvendes til de mindste børn. En særligt skånsom, sutur-fri metode der giver forudsigelig heling og minimal efterbehandling.", age: "0–18 mdr.", ageLabel: "Alder", href: "/omskaering-med-ringmetoden" },
      { index: "02", title: "Klassisk metode", tagline: "Erfaren, præcis, velafprøvet", description: "Vores foretrukne tilgang til større børn. Indgrebet udføres skånsomt i lokalbedøvelse med fokus på præcision og et roligt forløb.", age: "6–11 år", ageLabel: "Alder", href: "/omskaering-med-klassisk-metode" },
      { index: "03", title: "Fuld bedøvelse", tagline: "For de mellemstore børn", description: "For drengebørn i aldersgruppen, hvor lokalbedøvelse ikke er hensigtsmæssig, tilbyder vi omskæring under fuld bedøvelse i trygge rammer.", age: "2–11 år", ageLabel: "Alder", href: "/omskaering-med-fuld-bedoevelse" },
      { index: "04", title: "Forberedelse", tagline: "Før I møder op", description: "En praktisk guide med alt det, I som forældre skal være opmærksomme på inden aftalen — så dagen bliver så rolig som mulig for jer og barnet.", age: "For forældre", ageLabel: "Guide", href: "/forberedelse-inden-omskaering" },
    ] as Method[],
  },
  en: {
    h2a: "Choosing a method",
    h2b: "to suit your child.",
    intro:
      "We use the methods that are best documented and gentlest for the relevant age group — and we advise you on the right choice in an honest, clarifying conversation.",
    readMore: "Read more",
    methods: [
      { index: "01", title: "The Ring method", tagline: "Gentle for newborns and infants", description: "Circumplast® is used for the youngest children. A particularly gentle, suture-free method that gives predictable healing and minimal aftercare.", age: "0–18 months", ageLabel: "Age", href: "/omskaering-med-ringmetoden" },
      { index: "02", title: "Classic method", tagline: "Experienced, precise, well-proven", description: "Our preferred approach for older children. The procedure is performed gently under local anaesthesia with a focus on precision and a calm experience.", age: "6–11 years", ageLabel: "Age", href: "/omskaering-med-klassisk-metode" },
      { index: "03", title: "General anaesthesia", tagline: "For the in-between ages", description: "For boys in the age group where local anaesthesia is not suitable, we offer circumcision under general anaesthesia in safe surroundings.", age: "2–11 years", ageLabel: "Age", href: "/omskaering-med-fuld-bedoevelse" },
      { index: "04", title: "Preparation", tagline: "Before you arrive", description: "A practical guide with everything you as parents need to be aware of before the appointment — so the day is as calm as possible for you and your child.", age: "For parents", ageLabel: "Guide", href: "/forberedelse-inden-omskaering" },
    ] as Method[],
  },
  sv: {
    h2a: "Valet av metod",
    h2b: "anpassas efter ert barn.",
    intro:
      "Vi använder de metoder som är bäst dokumenterade och mest skonsamma för den aktuella åldersgruppen — och vi rådger er om det rätta valet i ett ärligt, klargörande samtal.",
    readMore: "Läs mer",
    methods: [
      { index: "01", title: "Ringmetoden", tagline: "Skonsam för nyfödda och spädbarn", description: "Circumplast® används för de minsta barnen. En särskilt skonsam, suturfri metod som ger förutsägbar läkning och minimal efterbehandling.", age: "0–18 mån.", ageLabel: "Ålder", href: "/omskaering-med-ringmetoden" },
      { index: "02", title: "Klassisk metod", tagline: "Erfaren, precis, väl beprövad", description: "Vårt föredragna tillvägagångssätt för större barn. Ingreppet utförs skonsamt under lokalbedövning med fokus på precision och ett lugnt förlopp.", age: "6–11 år", ageLabel: "Ålder", href: "/omskaering-med-klassisk-metode" },
      { index: "03", title: "Full narkos", tagline: "För de mellanstora barnen", description: "För pojkar i den åldersgrupp där lokalbedövning inte är lämplig erbjuder vi omskärelse under full narkos i trygga lokaler.", age: "2–11 år", ageLabel: "Ålder", href: "/omskaering-med-fuld-bedoevelse" },
      { index: "04", title: "Förberedelse", tagline: "Innan ni kommer", description: "En praktisk guide med allt som ni som föräldrar bör vara uppmärksamma på inför besöket — så att dagen blir så lugn som möjligt för er och barnet.", age: "För föräldrar", ageLabel: "Guide", href: "/forberedelse-inden-omskaering" },
    ] as Method[],
  },
} as const;

export function ServicesSection() {
  const locale = localeFromPath(useLocation().pathname);
  const t = locale === "en" ? T.en : locale === "sv" ? T.sv : T.da;
  const L = (p: string) => localizedHref(p, locale);

  return (
    <section id="metoder" className="relative overflow-hidden" style={{ background: "var(--color-surface-dim)" }}>
      <div aria-hidden className="absolute inset-0 grain pointer-events-none" />

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10 py-24 md:py-32">
        {/* Section header */}
        <div className="grid lg:grid-cols-12 gap-10 mb-16 md:mb-20 items-end">
          <div className="lg:col-span-7">
            <h2 className="display-xl text-[color:var(--color-ink)]">
              <AnimatedWords as="span" mode="inView" text={t.h2a} className="block" />{" "}
              <span className="relative inline-block">
                <span className="font-display italic font-light">{t.h2b}</span>
                <HandDrawnUnderline className="absolute left-0 right-0 -bottom-1 w-full h-3" delay={0.7} variant="scribble" />
              </span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="text-[15px] leading-[1.8] text-[color:var(--color-text-muted)]">{t.intro}</p>
          </div>
        </div>

        {/* Editorial 2×2 grid with hairline rule */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[color:var(--color-border)] rounded-[1.5rem] overflow-hidden border border-[color:var(--color-border)]">
          {t.methods.map((m, i) => (
            <motion.div
              key={m.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, ease: EASE, delay: i * 0.08 }}
              className="bg-white"
            >
              <Link to={L(m.href)} className="group block h-full p-8 md:p-10 relative overflow-hidden">
                <span aria-hidden className="absolute inset-0 bg-[color:var(--color-ink)] translate-y-full group-hover:translate-y-0 transition-transform duration-[650ms]" style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }} />

                <div className="relative">
                  <div className="flex items-start justify-between mb-10 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <span className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--color-text-muted)] group-hover:text-[color:var(--color-text-on-dark-muted)] transition-colors duration-500">{m.ageLabel}</span>
                      <span className="font-display text-[2rem] md:text-[2.4rem] leading-[1.05] font-light text-[color:var(--color-ink)] group-hover:text-[color:var(--color-accent-warm-soft)] transition-colors duration-500">{m.age}</span>
                    </div>
                    <span className="number-roll text-[11px] uppercase tracking-[0.28em] text-[color:var(--color-text-muted)] group-hover:text-[color:var(--color-text-on-dark-muted)] transition-colors duration-500">
                      <span>→</span>
                    </span>
                  </div>

                  <h3 className="display-lg text-[color:var(--color-ink)] group-hover:text-white transition-colors duration-500 mb-3">{m.title}</h3>
                  <p className="font-display italic text-[color:var(--color-primary-dark)] group-hover:text-[color:var(--color-accent-warm-soft)] text-lg mb-6 transition-colors duration-500">{m.tagline}</p>
                  <p className="text-[15px] leading-[1.8] text-[color:var(--color-text-muted)] group-hover:text-[color:var(--color-text-on-dark-muted)] max-w-prose transition-colors duration-500">{m.description}</p>

                  <span className="mt-10 inline-flex items-center gap-3 text-sm font-semibold text-[color:var(--color-ink)] group-hover:text-white transition-colors duration-500">
                    {t.readMore}
                    <span className="w-10 h-px bg-current" />
                    <svg className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
