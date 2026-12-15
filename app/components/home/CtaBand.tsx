// app/components/home/CtaBand.tsx
import { motion } from "framer-motion";
import { Link, useLocation } from "react-router";
import { AnimatedWords } from "~/components/motion/AnimatedWords";
import { MagneticButton } from "~/components/motion/MagneticButton";
import { localeFromPath, localizedHref, pick } from "~/lib/i18n";

const EASE = [0.22, 1, 0.36, 1] as const;

const T = {
  da: {
    h2a: "Book en tid",
    h2b: "— i trygge hænder.",
    lead:
      "Reservér jeres tid online på få minutter — eller kontakt klinikken direkte for en uforpligtende samtale om forløbet.",
    book: "Book tid",
    write: "Skriv til os",
    addressLabel: "Adresse",
    contactLabel: "Kontakt",
    sendMsg: "Send os en besked",
    hoursLabel: "Åbningstid",
    hours1: "Kun efter aftale",
    hours2: "Book online",
  },
  en: {
    h2a: "Book an appointment",
    h2b: "— in safe hands.",
    lead:
      "Reserve your appointment online in just a few minutes — or contact the clinic directly for a no-obligation conversation about the process.",
    book: "Book an appointment",
    write: "Write to us",
    addressLabel: "Address",
    contactLabel: "Contact",
    sendMsg: "Send us a message",
    hoursLabel: "Opening hours",
    hours1: "By appointment only",
    hours2: "Book online",
  },
  sv: {
    h2a: "Boka en tid",
    h2b: "— i trygga händer.",
    lead:
      "Reservera er tid online på några minuter — eller kontakta kliniken direkt för ett förutsättningslöst samtal om förloppet.",
    book: "Boka tid",
    write: "Skriv till oss",
    addressLabel: "Adress",
    contactLabel: "Kontakt",
    sendMsg: "Skicka oss ett meddelande",
    hoursLabel: "Öppettider",
    hours1: "Endast efter överenskommelse",
    hours2: "Boka online",
  },
} as const;

export function CtaBand() {
  const locale = localeFromPath(useLocation().pathname);
  const t = locale === "en" ? T.en : locale === "sv" ? T.sv : T.da;
  const L = (p: string) => localizedHref(p, locale);

  return (
    <section className="relative overflow-hidden isolate bg-[color:var(--color-ink)] text-[color:var(--color-text-on-dark)]">
      {/* Ambient */}
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-1/3 left-1/4 w-[60%] h-[80%] rounded-full animate-blob" style={{ background: "radial-gradient(circle, rgba(105,125,168,0.28) 0%, transparent 70%)", filter: "blur(100px)" }} />
        <div className="absolute -bottom-1/4 right-0 w-[55%] h-[70%] rounded-full animate-blob-2" style={{ background: "radial-gradient(circle, rgba(183,133,91,0.22) 0%, transparent 70%)", filter: "blur(120px)" }} />
      </div>
      <div aria-hidden className="absolute inset-0 grain grain-dark pointer-events-none" />

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10 py-24 md:py-36">
        <div className="grid lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-8">
            <h2 className="display-xxl text-white">
              <AnimatedWords as="span" mode="inView" text={t.h2a} className="block" delay={0.05} />
              <AnimatedWords as="span" mode="inView" text={t.h2b} className="block font-display italic font-light text-[color:var(--color-accent-warm-soft)]" delay={0.2} />
            </h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.25 }}
            className="lg:col-span-4 space-y-6"
          >
            <p className="text-[15px] leading-[1.8] text-[color:var(--color-text-on-dark-muted)] max-w-md">{t.lead}</p>
            <div className="flex flex-wrap gap-3">
              <MagneticButton strength={6}>
                <Link to={L("/booking")} className="btn-gradient btn-on-dark">
                  {t.book}
                  <span className="btn-arrow">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </Link>
              </MagneticButton>
              <Link to={L("/kontakt-os")} className="btn-gradient btn-outline-on-dark">
                {t.write}
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Meta row */}
        <div className="relative mt-20 md:mt-28 pt-8 border-t border-white/10 grid md:grid-cols-3 gap-8 text-[13px]">
          <div>
            <p className="eyebrow eyebrow-light mb-3">{t.addressLabel}</p>
            <p className="text-[color:var(--color-text-on-dark)]">
              Taastrup Hovedgade 80, 2. th
              <br />
              2630 Taastrup
            </p>
          </div>
          <div>
            <p className="eyebrow eyebrow-light mb-3">{t.contactLabel}</p>
            <p className="text-[color:var(--color-text-on-dark)]">
              kontakt@specialklinik.dk
              <br />
              <Link to={L("/kontakt-os")} className="animated-link">{t.sendMsg}</Link>
            </p>
          </div>
          <div>
            <p className="eyebrow eyebrow-light mb-3">{t.hoursLabel}</p>
            <p className="text-[color:var(--color-text-on-dark)]">
              {t.hours1}
              <br />
              {t.hours2}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
