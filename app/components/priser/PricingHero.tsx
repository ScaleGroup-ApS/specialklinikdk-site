// app/components/priser/PricingHero.tsx
import { motion } from "framer-motion";
import { useLocation } from "react-router";
import { AnimatedWords } from "~/components/motion/AnimatedWords";
import { HandDrawnUnderline } from "~/components/motion/HandDrawnUnderline";
import { localeFromPath } from "~/lib/i18n";

const EASE = [0.22, 1, 0.36, 1] as const;

const T = {
  da: {
    eyebrow: "Priser · Transparent & inkl. patientforsikring",
    h1a: "Tydelige priser",
    h1b: "— ingen tillæg.",
    lead:
      "Vores priser afspejler barnets alder og den metode, som vi sammen vurderer er bedst. Alt er inklusive lovpligtig patientforsikring, samtale og skriftlig efterbehandlingsvejledning.",
  },
  en: {
    eyebrow: "Prices · Transparent & incl. patient insurance",
    h1a: "Clear prices",
    h1b: "— no surcharges.",
    lead:
      "Our prices reflect the child's age and the method we judge together to be best. Everything is included: statutory patient insurance, a consultation and written aftercare guidance.",
  },
  sv: {
    eyebrow: "Priser · Transparent & inkl. patientförsäkring",
    h1a: "Tydliga priser",
    h1b: "— inga tillägg.",
    lead:
      "Våra priser återspeglar barnets ålder och den metod som vi tillsammans bedömer är bäst. Allt ingår: lagstadgad patientförsäkring, ett samtal och skriftlig eftervårdsvägledning.",
  },
} as const;

export function PricingHero() {
  const locale = localeFromPath(useLocation().pathname);
  const t = T[locale] ?? T.da;

  return (
    <section className="relative overflow-hidden isolate" style={{ background: "linear-gradient(180deg, #FFFFFF 0%, #FAF8F2 60%, #F3EFE3 100%)" }}>
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-1/3 left-1/4 w-[55%] h-[70%] rounded-full animate-blob" style={{ background: "radial-gradient(circle, rgba(105,125,168,0.2) 0%, transparent 70%)", filter: "blur(100px)" }} />
      </div>
      <div aria-hidden className="absolute inset-0 grain pointer-events-none" />

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10 pt-40 pb-24 md:pb-28">
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }} className="eyebrow mb-6">
          {t.eyebrow}
        </motion.p>

        <h1 className="display-xxl text-[color:var(--color-ink)] max-w-[14ch]">
          <AnimatedWords as="span" text={t.h1a} className="block" delay={0.1} />
          <span className="relative inline-block">
            <AnimatedWords as="span" text={t.h1b} className="font-display italic font-light" delay={0.3} />
            <HandDrawnUnderline className="absolute left-0 right-0 -bottom-1 w-full h-3" delay={1.1} />
          </span>
        </h1>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.25 }} className="mt-10 text-[17px] leading-[1.75] text-[color:var(--color-text-muted)] max-w-xl">
          {t.lead}
        </motion.p>
      </div>
    </section>
  );
}
