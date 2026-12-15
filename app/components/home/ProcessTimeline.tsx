// app/components/home/ProcessTimeline.tsx
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Link, useLocation } from "react-router";
import { AnimatedWords } from "~/components/motion/AnimatedWords";
import { HandDrawnUnderline } from "~/components/motion/HandDrawnUnderline";
import { localeFromPath, localizedHref, pick } from "~/lib/i18n";

const EASE = [0.22, 1, 0.36, 1] as const;

const T = {
  da: {
    h2a: "Fire rolige trin —",
    h2b: "fra første tanke til heling.",
    intro:
      "Vi har bygget vores forløb op om det, som forældre har brug for: tid, klarhed og tydelig opfølgning. I ved præcis, hvad der skal ske — og hvornår.",
    outro:
      "Er I i tvivl om forløbet eller hvilken metode der passer jeres barn? Skriv til os — vi svarer altid hurtigt.",
    book: "Book tid",
    write: "Skriv til klinikken",
    steps: [
      { step: "Trin 01", title: "Booking & forberedelse", desc: "Book jeres tid online. Vi sender klare retningslinjer for hvordan I forbereder jeres barn inden aftalen." },
      { step: "Trin 02", title: "Samtale i klinikken", desc: "Ved ankomst tager vi en rolig samtale, svarer på spørgsmål og forbereder smertelindringen, så I er trygge og velinformerede inden indgrebet." },
      { step: "Trin 03", title: "Indgrebet", desc: "Den autoriserede læge udfører indgrebet skånsomt, typisk på få minutter. I må gerne være til stede eller vente i et tilstødende rum." },
      { step: "Trin 04", title: "Efterforløb & opfølgning", desc: "Vi gennemgår efterbehandlingen grundigt, udleverer skriftlig vejledning og er til rådighed via telefon og mail i hele helingsforløbet." },
    ],
  },
  en: {
    h2a: "Four calm steps —",
    h2b: "from first thought to healing.",
    intro:
      "We've built our process around what parents need: time, clarity and clear follow-up. You know exactly what will happen — and when.",
    outro:
      "Unsure about the process or which method suits your child? Write to us — we always reply quickly.",
    book: "Book an appointment",
    write: "Write to the clinic",
    steps: [
      { step: "Step 01", title: "Booking & preparation", desc: "Book your appointment online. We send clear guidelines on how to prepare your child before the appointment." },
      { step: "Step 02", title: "A conversation at the clinic", desc: "On arrival we have a calm conversation, answer your questions and prepare the pain relief, so you feel safe and well-informed before the procedure." },
      { step: "Step 03", title: "The procedure", desc: "The licensed doctor performs the procedure gently, usually within a few minutes. You are welcome to be present or wait in an adjoining room." },
      { step: "Step 04", title: "Aftercare & follow-up", desc: "We go through the aftercare thoroughly, hand over written guidance and remain available by phone and email throughout the healing period." },
    ],
  },
  sv: {
    h2a: "Fyra lugna steg —",
    h2b: "från första tanken till läkning.",
    intro:
      "Vi har byggt upp vårt förlopp kring det som föräldrar behöver: tid, tydlighet och klar uppföljning. Ni vet precis vad som ska hända — och när.",
    outro:
      "Är ni osäkra på förloppet eller vilken metod som passar ert barn? Skriv till oss — vi svarar alltid snabbt.",
    book: "Boka tid",
    write: "Skriv till kliniken",
    steps: [
      { step: "Steg 01", title: "Bokning & förberedelse", desc: "Boka er tid online. Vi skickar tydliga riktlinjer för hur ni förbereder ert barn inför besöket." },
      { step: "Steg 02", title: "Samtal på kliniken", desc: "Vid ankomst tar vi ett lugnt samtal, svarar på frågor och förbereder smärtlindringen, så att ni känner er trygga och välinformerade inför ingreppet." },
      { step: "Steg 03", title: "Ingreppet", desc: "Den legitimerade läkaren utför ingreppet skonsamt, vanligtvis på några minuter. Ni är välkomna att vara närvarande eller vänta i ett angränsande rum." },
      { step: "Steg 04", title: "Efterförlopp & uppföljning", desc: "Vi går igenom efterbehandlingen noggrant, lämnar ut skriftlig vägledning och finns tillgängliga via telefon och mejl under hela läkningsförloppet." },
    ],
  },
} as const;

export function ProcessTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const locale = localeFromPath(useLocation().pathname);
  const t = locale === "en" ? T.en : locale === "sv" ? T.sv : T.da;
  const L = (p: string) => localizedHref(p, locale);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 20%"] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden"
      style={{ position: "relative", background: "linear-gradient(180deg, var(--color-surface-dim) 0%, #FFFFFF 100%)" }}
    >
      <div aria-hidden className="absolute inset-0 grain pointer-events-none" />

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10 py-24 md:py-32">
        <div className="grid lg:grid-cols-12 gap-10 mb-16 md:mb-24 items-end">
          <div className="lg:col-span-7">
            <h2 className="display-xl text-[color:var(--color-ink)]">
              <AnimatedWords as="span" mode="inView" text={t.h2a} className="block" />
              <span className="relative inline-block">
                <span className="font-display italic font-light">{t.h2b}</span>
                <HandDrawnUnderline className="absolute left-0 right-0 -bottom-1 w-full h-3" delay={0.8} />
              </span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="text-[15px] leading-[1.8] text-[color:var(--color-text-muted)]">{t.intro}</p>
          </div>
        </div>

        {/* Timeline grid */}
        <div className="relative">
          <div aria-hidden className="absolute left-[11px] top-2 bottom-2 w-px bg-[color:var(--color-border)] hidden md:block" />
          <motion.div aria-hidden style={{ scaleY: lineScale, transformOrigin: "top" }} className="absolute left-[11px] top-2 bottom-2 w-px bg-[color:var(--color-ink)] hidden md:block" />

          <ol className="space-y-10 md:space-y-16">
            {t.steps.map((s, i) => (
              <motion.li
                key={s.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, ease: EASE, delay: i * 0.08 }}
                className="relative pl-10 md:pl-16 grid md:grid-cols-12 gap-6 md:gap-10 items-start"
              >
                <motion.span
                  aria-hidden
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ type: "spring", stiffness: 320, damping: 14, delay: i * 0.08 + 0.1 }}
                  className="absolute left-0 top-1.5 w-[23px] h-[23px] rounded-full bg-white border border-[color:var(--color-border-strong)] flex items-center justify-center shadow-[0_4px_12px_-4px_rgba(11,16,32,0.25)]"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[color:var(--color-ink)]" />
                </motion.span>

                <div className="md:col-span-3">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-[color:var(--color-accent-warm)]">{s.step}</p>
                </div>
                <div className="md:col-span-6">
                  <h3 className="display-lg text-[color:var(--color-ink)]">{s.title}</h3>
                </div>
                <div className="md:col-span-3">
                  <p className="text-[15px] leading-[1.8] text-[color:var(--color-text-muted)]">{s.desc}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>

        <div className="mt-16 md:mt-20 flex flex-wrap items-center justify-between gap-6">
          <p className="text-[15px] text-[color:var(--color-text-muted)] max-w-lg">{t.outro}</p>
          <div className="flex flex-wrap gap-3">
            <Link to={L("/booking")} className="btn-gradient">
              {t.book}
              <span className="btn-arrow">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </Link>
            <Link to={L("/kontakt-os")} className="btn-outline">
              {t.write}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
