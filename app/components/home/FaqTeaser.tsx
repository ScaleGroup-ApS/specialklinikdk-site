import { Link, useLocation } from "react-router";
import { AnimatedWords } from "~/components/motion/AnimatedWords";
import { HandDrawnUnderline } from "~/components/motion/HandDrawnUnderline";
import { AccordionList } from "~/components/shared/AccordionList";
import { frontpageFaq } from "~/lib/faq";
import { localeFromPath, localizedHref, pick } from "~/lib/i18n";

const T = {
  da: {
    sticker: "Spørgsmål & svar",
    h2a: "Tydelige svar",
    h2b: "når I har brug for dem.",
    lead:
      "Vi har samlet de spørgsmål, som forældre oftest stiller os — om smertelindring, forberedelse, efterbehandling og heling.",
    all: "Se alle spørgsmål",
    imgAlt: "Specialklinik Taastrup — kliniklokaler",
  },
  en: {
    sticker: "Questions & answers",
    h2a: "Clear answers",
    h2b: "when you need them.",
    lead:
      "We've gathered the questions parents ask us most often — about pain relief, preparation, aftercare and healing.",
    all: "See all questions",
    imgAlt: "Specialklinik Taastrup — the clinic's premises",
  },
  sv: {
    sticker: "Frågor & svar",
    h2a: "Tydliga svar",
    h2b: "när ni behöver dem.",
    lead:
      "Vi har samlat de frågor som föräldrar oftast ställer oss — om smärtlindring, förberedelse, efterbehandling och läkning.",
    all: "Se alla frågor",
    imgAlt: "Specialklinik Taastrup — klinikens lokaler",
  },
} as const;

export function FaqTeaser() {
  const locale = localeFromPath(useLocation().pathname);
  const t = locale === "en" ? T.en : locale === "sv" ? T.sv : T.da;
  const faq = frontpageFaq(locale);

  return (
    <section className="relative bg-white">
      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10 py-24 md:py-32">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <div className="mb-5 flex items-center gap-3">
              <span className="sticker sticker-warm">
                <span className="text-base leading-none">💡</span>
                {t.sticker}
              </span>
            </div>
            <h2 className="display-xl text-[color:var(--color-ink)]">
              <AnimatedWords as="span" mode="inView" text={t.h2a} className="block" />
              <span className="relative inline-block">
                <span className="font-display italic font-light">{t.h2b}</span>
                <HandDrawnUnderline className="absolute left-0 right-0 -bottom-1 w-full h-3" delay={0.7} variant="scribble" />
              </span>
            </h2>
            <p className="mt-8 text-[15px] leading-[1.8] text-[color:var(--color-text-muted)] max-w-md">{t.lead}</p>
            <Link to={localizedHref("/faq", locale)} className="btn-outline mt-10">
              {t.all}
              <span className="btn-arrow">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </Link>

            <div className="hidden lg:block mt-12 relative overflow-hidden rounded-[1.25rem] border border-[color:var(--color-border)] shadow-[0_30px_60px_-30px_rgba(11,16,32,0.2)]">
              <img src="/images/Klinikken-scaled%20(1).jpg" alt={t.imgAlt} className="w-full h-[260px] object-cover animate-ken-burns" loading="lazy" />
            </div>
          </div>

          <div className="lg:col-span-7">
            <AccordionList items={faq} defaultOpen={0} />
          </div>
        </div>
      </div>
    </section>
  );
}
