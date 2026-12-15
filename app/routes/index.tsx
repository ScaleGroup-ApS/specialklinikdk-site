/**
 * Homepage Route — editorial redesign.
 */
import type { Route } from "./+types/index";
import { Header } from "~/components/Header";
import { Footer } from "~/components/Footer";
import { JsonLd } from "~/components/JsonLd";
import { HeroSection } from "~/components/home/HeroSection";
import { SocialProof } from "~/components/home/SocialProof";
import { ServicesSection } from "~/components/home/ServicesSection";
import { ProcessTimeline } from "~/components/home/ProcessTimeline";
import { ReviewsSlider } from "~/components/ReviewsSlider";
import { FaqTeaser } from "~/components/home/FaqTeaser";
import { CtaBand } from "~/components/home/CtaBand";
import { buildAltLinks, buildMeta, buildWebsiteJsonLd, localeUrl, SITE_URL } from "~/lib/seo";
import { localeFromPath, OG_LOCALE } from "~/lib/i18n";

// ── Loader ───────────────────────────────────────────────────────────────────

export async function loader({ request }: Route.LoaderArgs) {
  const siteUrl = SITE_URL;
  return { siteUrl };
}

// ── Meta ─────────────────────────────────────────────────────────────────────

const META = {
  da: {
    title: "Specialklinik Taastrup | Professionel omskæring i trygge rammer",
    description:
      "Hos Specialklinik Taastrup tilbyder vi professionelle omskæringsprocedurer udført af erfarne læger og sundhedsprofessionelle. Vi er specialiserede i omskæringsbehandlinger og sørger altid for at give vores patienter en sikker og effektiv behandling.",
  },
  en: {
    title: "Specialklinik Taastrup | Professional circumcision in safe surroundings",
    description:
      "At Specialklinik Taastrup we offer professional circumcision performed by experienced, licensed doctors and healthcare professionals. We specialise in circumcision and always ensure our patients a safe and effective treatment.",
  },
  sv: {
    title: "Specialklinik Taastrup | Professionell omskärelse i trygga ramar",
    description:
      "Hos Specialklinik Taastrup erbjuder vi professionella omskärelseingrepp utförda av erfarna läkare och vårdpersonal. Vi är specialiserade på omskärelsebehandlingar och ser alltid till att ge våra patienter en säker och effektiv behandling.",
  },
} as const;

export function meta({ loaderData, location }: Route.MetaArgs) {
  const locale = localeFromPath(location?.pathname ?? "/");
  const m = META[locale] ?? META.da;
  if (!loaderData) return [{ title: m.title }];

  const { siteUrl } = loaderData;
  const siteName = "Specialklinik Taastrup";
  const pageUrl = localeUrl("/", locale);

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
    ...buildAltLinks("/"),
  ];
}

// ── Component ────────────────────────────────────────────────────────────────

export default function Index({ loaderData }: Route.ComponentProps) {
  const { siteUrl } = loaderData;
  const siteName = "Specialklinik Taastrup";

  return (
    <div className="flex flex-col min-h-screen">
      <Header siteName={siteName} lightBg />

      {/* Structured Data */}
      <JsonLd data={buildWebsiteJsonLd(siteUrl)} />

      <main className="flex-1">
        <HeroSection />
        <SocialProof />
        <ServicesSection />
        <ProcessTimeline />
        <ReviewsSlider />
        <FaqTeaser />
        <CtaBand />
      </main>

      <Footer siteName={siteName} />
    </div>
  );
}
