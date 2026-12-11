import { motion } from "framer-motion";
import { useLocation } from "react-router";
import { Header } from "~/components/Header";
import { Footer } from "~/components/Footer";
import { JsonLd } from "~/components/JsonLd";
import { SubpageHero } from "~/components/shared/SubpageHero";
import { ContentSection } from "~/components/shared/ContentSection";
import { AnimatedWords } from "~/components/motion/AnimatedWords";
import { buildAltLinks, buildMeta, buildWebsiteJsonLd, localeUrl, SITE_URL } from "~/lib/seo";
import { localeFromPath, OG_LOCALE } from "~/lib/i18n";

const EASE = [0.22, 1, 0.36, 1] as const;

type Section = { title: string; body: string };

const COPY = {
  da: {
    eyebrow: "Juridisk · Privatlivspolitik",
    headline: "Privatlivspolitik",
    sections: [
      {
        title: "Introduktion",
        body: "Når du besøger vores website, indsamles oplysninger om dig, som bruges til at tilpasse og forbedre vores indhold. Hvis du ikke ønsker, at der indsamles oplysninger, bør du slette dine cookies og undlade videre brug af websitet.",
      },
      {
        title: "Cookies",
        body: "Websitet anvender cookies, som er små tekstfiler, der gemmes på din enhed med det formål at genkende dig, huske indstillinger, udføre statistik og målrette indhold. Cookies kan ikke indeholde skadelig kode.",
      },
      {
        title: "Personoplysninger",
        body: "Personoplysninger er informationer, der kan henføres til dig. Vi behandler eksempelvis tekniske oplysninger, IP-adresse, geografisk placering og hvilke sider du besøger. Hvis du selv indtaster oplysninger, kan vi også behandle navn, telefonnummer, e-mail, adresse og betalingsoplysninger.",
      },
      {
        title: "Sikkerhed",
        body: "Vi behandler dine personoplysninger sikkert og fortroligt i overensstemmelse med gældende lovgivning, herunder persondataforordningen og databeskyttelsesloven. Oplysningerne bruges kun til de formål, de er indsamlet til, og slettes når de ikke længere er relevante.",
      },
      {
        title: "Formål",
        body: "Oplysninger bruges bl.a. til at identificere dig som bruger, levere services du efterspørger, registrere køb/betalinger og optimere website og indhold.",
      },
      {
        title: "Opbevaring og videregivelse",
        body: "Oplysninger opbevares kun så længe det er nødvendigt og lovligt. Data kan behandles af databehandlere på vores vegne. Videregivelse af personoplysninger som navn og e-mail sker kun ved samtykke.",
      },
    ] as Section[],
    insightTitle: "Indsigt og klager",
    insightBefore: "Du har ret til indsigt, berigtigelse, sletning og indsigelse. Du kan kontakte os på ",
    insightAfter: ". Du kan også klage til Datatilsynet.",
    publisherTitle: "Udgiver",
    publisherLine1: "Kirurgisk Klinik Brabrand v/Amin Bakhtyar Baram",
    publisherAddress: "Taastrup Hovedgade 80, 2. th, 2630 Taastrup",
    emailLabel: "E-mail: ",
  },
  en: {
    eyebrow: "Legal · Privacy policy",
    headline: "Privacy policy",
    sections: [
      {
        title: "Introduction",
        body: "When you visit our website, information about you is collected and used to tailor and improve our content. If you do not want information to be collected, you should delete your cookies and refrain from further use of the website.",
      },
      {
        title: "Cookies",
        body: "The website uses cookies, which are small text files stored on your device in order to recognise you, remember settings, compile statistics and target content. Cookies cannot contain harmful code.",
      },
      {
        title: "Personal data",
        body: "Personal data is information that can be attributed to you. For example, we process technical information, IP address, geographic location and which pages you visit. If you enter information yourself, we may also process your name, phone number, email, address and payment details.",
      },
      {
        title: "Security",
        body: "We process your personal data securely and confidentially in accordance with applicable law, including the General Data Protection Regulation (GDPR) and the Danish Data Protection Act. The information is used only for the purposes for which it was collected, and is deleted when it is no longer relevant.",
      },
      {
        title: "Purpose",
        body: "Information is used, among other things, to identify you as a user, deliver the services you request, register purchases/payments, and optimise the website and content.",
      },
      {
        title: "Storage and disclosure",
        body: "Information is stored only for as long as it is necessary and lawful. Data may be processed by data processors on our behalf. Disclosure of personal data such as name and email takes place only with consent.",
      },
    ] as Section[],
    insightTitle: "Access and complaints",
    insightBefore:
      "You have the right of access, rectification, erasure and objection. You can contact us at ",
    insightAfter:
      ". You can also lodge a complaint with the Danish Data Protection Agency (Datatilsynet).",
    publisherTitle: "Publisher",
    publisherLine1: "Kirurgisk Klinik Brabrand v/Amin Bakhtyar Baram",
    publisherAddress: "Taastrup Hovedgade 80, 2. th, 2630 Taastrup",
    emailLabel: "Email: ",
  },
  sv: {
    eyebrow: "Juridiskt · Integritetspolicy",
    headline: "Integritetspolicy",
    sections: [
      {
        title: "Introduktion",
        body: "När du besöker vår webbplats samlas information om dig in, som används för att anpassa och förbättra vårt innehåll. Om du inte vill att information samlas in bör du radera dina cookies och avstå från fortsatt användning av webbplatsen.",
      },
      {
        title: "Cookies",
        body: "Webbplatsen använder cookies, som är små textfiler som lagras på din enhet i syfte att känna igen dig, komma ihåg inställningar, föra statistik och rikta innehåll. Cookies kan inte innehålla skadlig kod.",
      },
      {
        title: "Personuppgifter",
        body: "Personuppgifter är information som kan hänföras till dig. Vi behandlar till exempel teknisk information, IP-adress, geografisk placering och vilka sidor du besöker. Om du själv anger uppgifter kan vi även behandla namn, telefonnummer, e-post, adress och betalningsuppgifter.",
      },
      {
        title: "Säkerhet",
        body: "Vi behandlar dina personuppgifter säkert och konfidentiellt i enlighet med gällande lagstiftning, inklusive dataskyddsförordningen (GDPR) och den danska dataskyddslagen. Uppgifterna används endast för de ändamål de samlats in för och raderas när de inte längre är relevanta.",
      },
      {
        title: "Ändamål",
        body: "Uppgifter används bland annat för att identifiera dig som användare, leverera de tjänster du efterfrågar, registrera köp/betalningar och optimera webbplats och innehåll.",
      },
      {
        title: "Lagring och utlämnande",
        body: "Uppgifter lagras endast så länge det är nödvändigt och lagligt. Data kan behandlas av databehandlare på våra vägnar. Utlämnande av personuppgifter som namn och e-post sker endast med samtycke.",
      },
    ] as Section[],
    insightTitle: "Insyn och klagomål",
    insightBefore:
      "Du har rätt till insyn, rättelse, radering och invändning. Du kan kontakta oss på ",
    insightAfter:
      ". Du kan även lämna in ett klagomål till den danska dataskyddsmyndigheten (Datatilsynet).",
    publisherTitle: "Utgivare",
    publisherLine1: "Kirurgisk Klinik Brabrand v/Amin Bakhtyar Baram",
    publisherAddress: "Taastrup Hovedgade 80, 2. th, 2630 Taastrup",
    emailLabel: "E-post: ",
  },
} as const;

const META = {
  da: {
    title: "Privatlivspolitik - Specialklinik Taastrup",
    description:
      "Læs hvordan vi behandler personoplysninger, cookies, datalagring, videregivelse og dine rettigheder.",
  },
  en: {
    title: "Privacy policy - Specialklinik Taastrup",
    description:
      "Read how we process personal data, cookies, data storage, disclosure and your rights.",
  },
  sv: {
    title: "Integritetspolicy - Specialklinik Taastrup",
    description:
      "Läs hur vi behandlar personuppgifter, cookies, datalagring, utlämnande och dina rättigheter.",
  },
} as const;

export async function loader({ request }: { request: Request }) {
  const siteUrl = SITE_URL;
  return { siteUrl };
}

export function meta({ loaderData, location }: { loaderData?: { siteUrl: string }; location?: { pathname: string } }) {
  const locale = localeFromPath(location?.pathname ?? "/privatlivspolitik");
  const m = locale === "en" ? META.en : locale === "sv" ? META.sv : META.da;
  if (!loaderData) return [{ title: m.title }];

  const { siteUrl } = loaderData;
  const siteName = "Specialklinik Taastrup";
  const pageUrl = localeUrl("/privatlivspolitik", locale);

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
    ...buildAltLinks("/privatlivspolitik"),
  ];
}

export default function Privatlivspolitik({ loaderData }: { loaderData: { siteUrl: string } }) {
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
          eyebrow={t.eyebrow}
          size="xl"
          headline={
            <AnimatedWords
              as="span"
              text={t.headline}
              className="block"
              delay={0.1}
            />
          }
        />

        <ContentSection bg="ivory" narrow>
          <div className="space-y-12">
            {t.sections.map((section) => (
              <motion.section
                key={section.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: EASE }}
              >
                <h2 className="display-lg text-[color:var(--color-ink)] mb-4">{section.title}</h2>
                <p className="text-[17px] leading-[1.8] text-[color:var(--color-text-muted)]">
                  {section.body}
                </p>
              </motion.section>
            ))}

            <motion.section
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              <h2 className="display-lg text-[color:var(--color-ink)] mb-4">{t.insightTitle}</h2>
              <p className="text-[17px] leading-[1.8] text-[color:var(--color-text-muted)]">
                {t.insightBefore}
                <a
                  href="mailto:kontakt@specialklinik.dk"
                  className="animated-link text-[color:var(--color-ink)] font-medium"
                >
                  kontakt@specialklinik.dk
                </a>
                {t.insightAfter}
              </p>
            </motion.section>

            <motion.section
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              <div className="card-elevated p-8">
                <h2 className="display-lg text-[color:var(--color-ink)] mb-4">{t.publisherTitle}</h2>
                <p className="text-[17px] leading-[1.8] text-[color:var(--color-text-muted)]">
                  {t.publisherLine1}
                  <br />
                  {t.publisherAddress}
                  <br />
                  {t.emailLabel}
                  <a
                    href="mailto:kontakt@specialklinik.dk"
                    className="animated-link text-[color:var(--color-ink)] font-medium"
                  >
                    kontakt@specialklinik.dk
                  </a>
                </p>
              </div>
            </motion.section>
          </div>
        </ContentSection>
      </main>

      <Footer siteName={siteName} />
    </div>
  );
}
