import { CONTACT_SPAM_ERROR, verifyContactSubmission } from '~/lib/contact-spam.server';
import { data, Link, useActionData, useLocation } from "react-router";
import { Header } from "~/components/Header";
import { Footer } from "~/components/Footer";
import { SubpageHero } from "~/components/shared/SubpageHero";
import { ContentSection } from "~/components/shared/ContentSection";
import { submitContactForm } from "~/lib/crm.server";
import { localeFromPath, localizePath, pick } from "~/lib/i18n";
import type { Route } from "./+types/kontakt-send";

// Per-locale copy for the no-JS confirmation page. The page is noindex,nofollow
// (a POST target, never crawled), so it carries no canonical/hreflang — only
// the title and visible copy are localised.
const COPY = {
  da: {
    title: "Kontakt Specialklinik Taastrup",
    eyebrow: "Kontakt",
    okHeadline: "Tak for din besked.",
    errHeadline: "Beskeden kunne ikke sendes.",
    okBody: "Vi vender tilbage til dig hurtigst muligt.",
    genericError: "Der opstod en fejl. Prøv venligst igen.",
    back: "Tilbage til kontakt",
  },
  en: {
    title: "Contact Specialklinik Taastrup",
    eyebrow: "Contact",
    okHeadline: "Thank you for your message.",
    errHeadline: "The message could not be sent.",
    okBody: "We will get back to you as soon as possible.",
    genericError: "An error occurred. Please try again.",
    back: "Back to contact",
  },
  sv: {
    title: "Kontakta Specialklinik Taastrup",
    eyebrow: "Kontakt",
    okHeadline: "Tack för ditt meddelande.",
    errHeadline: "Meddelandet kunde inte skickas.",
    okBody: "Vi återkommer till dig så snart som möjligt.",
    genericError: "Ett fel uppstod. Försök igen.",
    back: "Tillbaka till kontakt",
  },
} as const;

// The action returns Danish error strings; map the known ones to English on the
// English page. Unknown values fall back to the generic error.
const DA_TO_EN_ERRORS: Record<string, string> = {
  "Udfyld venligst navn og email.": "Please fill in your name and email.",
  "Beskeden kunne ikke sendes. Prøv igen.": "The message could not be sent. Please try again.",
  "Bekræft venligst, at du ikke er en robot, og prøv igen.":
    "Please confirm that you are not a robot and try again.",
};

// Swedish equivalents of the server's Danish error strings. The server keys are
// never changed.
const DA_TO_SV_ERRORS: Record<string, string> = {
  "Udfyld venligst navn og email.": "Fyll i ditt namn och din e-post.",
  "Beskeden kunne ikke sendes. Prøv igen.": "Meddelandet kunde inte skickas. Försök igen.",
  "Bekræft venligst, at du ikke er en robot, og prøv igen.":
    "Bekräfta att du inte är en robot och försök igen.",
};

export function meta({ location }: Route.MetaArgs) {
  const locale = localeFromPath(location?.pathname ?? "/kontakt-send");
  const t = locale === "en" ? COPY.en : locale === "sv" ? COPY.sv : COPY.da;
  return [
    { title: t.title },
    { name: "robots", content: "noindex, nofollow" },
  ];
}

// Action-only route (#kontakt-form): the contact form on /kontakt-os posts here
// via useFetcher. With JS, the fetcher intercepts the response and renders the
// inline success/error message on the contact page itself — the component
// below never mounts. Without JS, the browser does a full POST navigation here
// and this component renders the result, so the flow still works
// (progressive enhancement).
export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();

  // Honeypot: real visitors never fill this (it's visually hidden). A filled
  // value means a bot filled every field blindly — silently pretend success
  // rather than surfacing an error that would teach it to adapt.
  if (String(formData.get("website") ?? "").trim() !== "") {
    return { ok: true };
  }

  const name = String(formData.get("fulde_navn") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("telefon") ?? "").trim();
  const topic = String(formData.get("emne") ?? "").trim();
  const message = String(formData.get("besked") ?? "").trim();

  if (!name || !email) {
    return data({ ok: false, error: "Udfyld venligst navn og email." }, { status: 400 });
  }

  // The topic <select> is optional and not part of the CRM contract, so fold it
  // into the free-text message the clinic receives rather than dropping it.
  const composedMessage =
    [topic ? `Emne: ${topic}` : null, message || null].filter(Boolean).join("\n\n") || undefined;

  if (!(await verifyContactSubmission(formData))) {
    return data({ ok: false, error: CONTACT_SPAM_ERROR }, { status: 422 });
  }

  let res: Response;
  try {
    res = await submitContactForm({
      name,
      email,
      phone: phone || undefined,
      message: composedMessage,
      sourceUrl: request.headers.get("referer") ?? undefined,
    });
  } catch (error) {
    console.error("kontakt-send: failed to reach CRM", error);
    return data({ ok: false, error: "Beskeden kunne ikke sendes. Prøv igen." }, { status: 502 });
  }

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    console.error(`kontakt-send: CRM rejected submission (${res.status})`, body);
    return data({ ok: false, error: "Beskeden kunne ikke sendes. Prøv igen." }, { status: 502 });
  }

  return { ok: true };
}

// No-JS fallback page: only rendered on a full POST navigation here (JS
// disabled). With JS, the fetcher on /kontakt-os handles the response instead.
export default function KontaktSend() {
  const result = useActionData<typeof action>();
  const siteName = "Specialklinik Taastrup";
  const locale = localeFromPath(useLocation().pathname);
  const t = locale === "en" ? COPY.en : locale === "sv" ? COPY.sv : COPY.da;

  const rawError = result && "error" in result ? result.error : undefined;
  const shownError =
    locale === "en"
      ? (rawError ? (DA_TO_EN_ERRORS[rawError] ?? t.genericError) : t.genericError)
      : locale === "sv"
        ? (rawError ? (DA_TO_SV_ERRORS[rawError] ?? t.genericError) : t.genericError)
        : (rawError ?? t.genericError);

  return (
    <div className="flex flex-col min-h-screen">
      <Header siteName={siteName} lightBg />

      <main className="flex-1">
        <SubpageHero
          eyebrow={t.eyebrow}
          headline={result?.ok ? t.okHeadline : t.errHeadline}
          body={result?.ok ? t.okBody : shownError}
        />

        <ContentSection bg="white" narrow>
          <Link
            to={localizePath("/kontakt-os", locale)}
            className="animated-link text-[color:var(--color-ink)] font-medium text-[15px]"
          >
            {t.back}
          </Link>
        </ContentSection>
      </main>

      <Footer siteName={siteName} />
    </div>
  );
}
