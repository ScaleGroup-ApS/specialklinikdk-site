import type { Route } from "./+types/omskaering-med-klassisk-metode";
import { motion } from "framer-motion";
import { useLocation } from "react-router";
import { Header } from "~/components/Header";
import { Footer } from "~/components/Footer";
import { JsonLd } from "~/components/JsonLd";
import { ReviewsSlider } from "~/components/ReviewsSlider";
import { CtaBand } from "~/components/home/CtaBand";
import { SubpageHero } from "~/components/shared/SubpageHero";
import { ContentSection } from "~/components/shared/ContentSection";
import {
  InfoSection,
  BulletList,
  Prose,
  Callout,
} from "~/components/shared/InfoBlock";
import { AnimatedWords } from "~/components/motion/AnimatedWords";
import { HandDrawnUnderline } from "~/components/motion/HandDrawnUnderline";
import { buildAltLinks, buildMeta, buildWebsiteJsonLd, localeUrl, SITE_URL } from "~/lib/seo";
import { localeFromPath, OG_LOCALE, pick } from "~/lib/i18n";

const EASE = [0.22, 1, 0.36, 1] as const;

// Page copy per locale. Danish is the canonical source; English is a clinical,
// faithful translation. Shared method names / prices come from terms.ts where
// they recur; page-specific prose lives here.
const COPY = {
  da: {
    heroEyebrow: "Klassisk metode",
    heroLine1: "Omskæring med den",
    heroLine2: "klassiske metode.",
    heroBody:
      "Denne side beskriver, hvordan omskæring med den klassiske metode foregår, hvad I kan forvente efter omskæringen, og hvilke forholdsregler der gælder.",
    introP1:
      "Omskæring med den klassiske metode i lokalbedøvelse tilbydes til børn på 6 – 11 år og koster 3.500 kr. inkl. lovpligtig patientforsikring. Forhuden fjernes med kirurgiske instrumenter, og hudens indre og ydre blad sys sammen med selvopløselig tråd. Stingene skal ikke fjernes — trådene opløses og absorberes i vævet i løbet af cirka 3 – 4 uger.",
    introP2:
      "Lokalbedøvelsen anlægges gennem to indstikssteder omkring penis, så barnet ikke mærker smerte under indgrebet. Er barnet under 6 år, foretages omskæring i fuld bedøvelse i stedet.",
    infoSticker: "Vigtig information",
    infoBody:
      "Det er en forudsætning, at jeres barn inddrages i beslutningen i det omfang, dets modenhed tillader det, og at han kan samarbejde til at få indgrebet udført i lokalbedøvelse.",
    imageAlt: "Kliniske rammer for behandling",
    procEyebrow: "Forløbet",
    procTitle: "Trin for trin",
    procedure: [
      {
        num: "01",
        title: "Bedøvelse",
        body: "Barnet bedøves med lokalbedøvelse gennem to indstikssteder omkring penis. Bedøvelsen tager kort tid at anlægge, men kan være ubehagelig. Sukkervand på sutteflaske virker beroligende. Der ventes ca. 15 minutter, til fuld effekt er opnået.",
      },
      {
        num: "02",
        title: "Proceduren",
        body: "Under sterile forhold løsnes huden omkring glans penis, forhuden fjernes med kirurgiske instrumenter, og hudens indre og ydre blad sys sammen med selvopløselig tråd. Forbindingen skal typisk sidde i 24 timer.",
      },
    ],
    precautionsEyebrow: "Forholdsregler",
    precautionsTitle: "Efter omskæringen",
    precautions: [
      "Smertestillende: Panodil Junior 24 mg/ml — 0,5 ml pr. kg kropsvægt hver 6. time i 3 dage, herefter efter behov.",
      "Sørg for, at barnet har vandladning inden for 6-8 timer efter indgrebet.",
      "Hygiejne: skyl området forsigtigt med håndbruser to gange dagligt, inden I smører med Fucidin.",
      "Fucidin® salve 2% når såret er tørt: smør et tyndt lag morgen og aften i 7 dage på sårområdet. Træk ikke i stingene. Klinikken laver en elektronisk recept.",
    ],
    precautionsCallout:
      "Efter cirka 24 timer skal forbindingen blødgøres under rindende vand og fjernes. Den kan godt klistre lidt — løsn den eventuelt med saltvand eller lidt babyolie. I kan også anvende klorhexidinpudder 1 – 2 gange dagligt (fås i håndkøb på apoteket), men ikke samtidig med Fucidin-salven — brug det på andre tidspunkter af dagen.",
    painEyebrow: "Det første døgn",
    painTitle: "Smerter og blødning",
    pain: [
      "Bedøvelsen aftager normalt efter 1-2 timer. Det er helt normalt, at barnet har smerter efter omskæringen — typisk mest udtalte på operationsdagen og de første par dage, hvorefter de aftager gradvist i takt med helingen.",
      "Vær opmærksom på blødning fra operationsområdet. Let pletblødning gennem helingsperioden er normalt. Ved vedvarende sivning eller egentlig blødning skal I kontakte klinikken. Ved akut eller kraftig blødning kontaktes klinikken telefonisk — og kan klinikken ikke kontaktes uden for åbningstid, skal I kontakte vagtlægen.",
    ],
    activityEyebrow: "Ro til at hele",
    activityTitle: "Aktivitet og hvile",
    activity: [
      "De første to dage skal barnet holde sengen. Det er tilladt at gå forsigtigt på toilet, men al anden aktivitet bør undgås.",
      "De følgende dage — frem til såret er helet — må barnet gå forsigtigt rundt i hjemmet, men skal hvile i sengen det meste af dagen og undgå unødvendig bevægelse.",
      "Fysisk aktivitet som fodbold, sport, trampolinspring og lignende skal undgås i 3 uger. Det samme gælder svømmehal, badning i hav eller sø samt andre aktiviteter, hvor operationsområdet udsættes for vand.",
      "Barnet bør holdes hjemme fra skole eller institution i cirka 2 uger.",
    ],
    reactionsEyebrow: "Normale reaktioner",
    reactionsTitle: "Inflammation, belægninger og heling",
    inflammation: [
      "Moderat hævelse, rødme og misfarvning af huden er typisk mest udtalt de første dage og aftager gradvist. Hævelsen kan variere gennem helingsperioden.",
      "Sårbelægninger: hvide eller gullige belægninger på penishovedet (glans) og fibrinbelægninger omkring såret og stingene er normalt. De skal ikke fjernes og forsvinder af sig selv i løbet af en til to uger.",
      "Let blålig eller mørkere misfarvning omkring indstiksstederne og på undersiden af penis, mellem penis og pung, er normalt og forsvinder gradvist.",
      "Den normale helingstid er cirka 2 uger. Let hævelse kan vare i op til 3-4 uger, og det endelige kosmetiske resultat kan først vurderes efter cirka 6 uger.",
    ],
    infectionEyebrow: "Vær opmærksom",
    infectionTitle: "Tegn på infektion",
    infectionIntro:
      "Infektion efter omskæring er sjælden, men kan forekomme. Kontakt klinikken, hvis I bemærker et eller flere af følgende:",
    infectionSigns: [
      "Udtalt hævelse",
      "Tiltagende rødme eller varme",
      "Pus eller gulligt sekret fra såret",
      "Feber",
      "Påvirket almentilstand",
      "Besvær med vandladning",
    ],
    infectionCallout:
      "Ved mistanke om infektion bedes I kontakte klinikken via e-mail. Ved påvirket almentilstand eller andre akutte symptomer kontaktes klinikken telefonisk.",
    hiddenEyebrow: "Efter omskæringen er helet",
    hiddenTitle: "Skjult penis (fedtpude)",
    hiddenIntro: [
      "Hos nogle spæd- og småbørn er der en naturlig fedtpude over kønsbenet, som kan få penis til at se kortere ud eller delvist skjult. Det kan betyde, at huden omkring penis dækker en del af penishovedet, og nogle forældre oplever derfor, at det ser ud, som om barnet ikke er omskåret.",
      "Når såret er ophelet (ca. en uge efter indgrebet) anbefales det for at forebygge sammenvoksninger (adhærencer) mellem huden og penishovedet:",
    ],
    hiddenPenis: [
      "Træk jævnligt huden blidt tilbage i det omfang, den dækker penishovedet.",
      "Smør med en fed creme eller vaseline mellem huden og kanten af penishovedet.",
    ],
    hiddenOutro: [
      "Hos nogle børn kan penis være delvist skjult i fedtpuden i måneder til år. Det er en normal anatomisk variation og ikke en komplikation til omskæringen. Hold jævnligt området rent, og forebyg sammenvoksninger ved at holde huden mobil omkring penishovedet. Efterhånden som barnet vokser, vil penis som regel blive mere synlig.",
    ],
    contactEyebrow: "Spørgsmål i helingsperioden",
    contactTitle: "Kontakt til klinikken",
    contact: [
      "Ved spørgsmål eller bekymringer i helingsperioden bedes I kontakte klinikken via e-mail på kontakt@specialklinik.dk. Vi bestræber os på at besvare alle henvendelser inden for få timer.",
      "Ved akutte problemer — herunder vedvarende blødning, betydelige smerter, besvær med vandladning eller andre forhold, der kræver akut vurdering — bedes I kontakte klinikken telefonisk på 20 76 35 16. Kan klinikken ikke kontaktes, og vurderes situationen akut uden for åbningstid, skal I kontakte vagtlægen.",
    ],
  },
  en: {
    heroEyebrow: "Classic method",
    heroLine1: "Circumcision with the",
    heroLine2: "classic method.",
    heroBody:
      "This page describes how circumcision with the classic method is carried out, what you can expect after the circumcision, and which precautions apply.",
    introP1:
      "Circumcision with the classic method under local anaesthesia is offered to children aged 6 – 11 years and costs 3.500 kr. including the statutory patient insurance. The foreskin is removed with surgical instruments, and the inner and outer layers of the skin are sutured together with self-dissolving thread. The stitches do not need to be removed — the thread dissolves and is absorbed into the tissue over about 3 – 4 weeks.",
    introP2:
      "The local anaesthetic is administered through two injection sites around the penis, so the child feels no pain during the procedure. If the child is under 6 years of age, the circumcision is performed under general anaesthesia instead.",
    infoSticker: "Important information",
    infoBody:
      "It is a prerequisite that your child is involved in the decision to the extent his maturity allows, and that he is able to cooperate so the procedure can be carried out under local anaesthesia.",
    imageAlt: "Clinical treatment surroundings",
    procEyebrow: "The process",
    procTitle: "Step by step",
    procedure: [
      {
        num: "01",
        title: "Anaesthesia",
        body: "The child is given a local anaesthetic through two injection sites around the penis. The anaesthetic takes only a short time to administer but can be uncomfortable. Sugar water from a feeding bottle has a calming effect. We then wait about 15 minutes until full effect is achieved.",
      },
      {
        num: "02",
        title: "The procedure",
        body: "Under sterile conditions the skin around the glans penis is released, the foreskin is removed with surgical instruments, and the inner and outer layers of the skin are sutured together with self-dissolving thread. The dressing should typically stay on for 24 hours.",
      },
    ],
    precautionsEyebrow: "Precautions",
    precautionsTitle: "After the circumcision",
    precautions: [
      "Pain relief: Panodil Junior 24 mg/ml — 0.5 ml per kg of body weight every 6 hours for 3 days, then as needed.",
      "Make sure the child passes urine within 6-8 hours after the procedure.",
      "Hygiene: rinse the area gently with a handheld shower twice daily before applying Fucidin.",
      "Fucidin® ointment 2% once the wound is dry: apply a thin layer morning and evening for 7 days to the wound area. Do not pull at the stitches. The clinic issues an electronic prescription.",
    ],
    precautionsCallout:
      "After about 24 hours the dressing should be softened under running water and removed. It may stick a little — if so, loosen it with saline or a little baby oil. You may also use chlorhexidine powder 1 – 2 times daily (available over the counter at the pharmacy), but not at the same time as the Fucidin ointment — use it at other times of the day.",
    painEyebrow: "The first 24 hours",
    painTitle: "Pain and bleeding",
    pain: [
      "The anaesthetic normally wears off after 1-2 hours. It is entirely normal for the child to have pain after the circumcision — typically most pronounced on the day of surgery and the first few days, after which it gradually subsides as healing progresses.",
      "Watch for bleeding from the surgical area. Light spotting throughout the healing period is normal. In case of persistent oozing or actual bleeding, contact the clinic. In case of acute or heavy bleeding, contact the clinic by phone — and if the clinic cannot be reached outside opening hours, contact the on-call doctor (vagtlægen).",
    ],
    activityEyebrow: "Rest to heal",
    activityTitle: "Activity and rest",
    activity: [
      "For the first two days the child should stay in bed. Going carefully to the toilet is allowed, but all other activity should be avoided.",
      "Over the following days — until the wound has healed — the child may move carefully around the home, but should rest in bed for most of the day and avoid unnecessary movement.",
      "Physical activity such as football, sport, trampolining and the like should be avoided for 3 weeks. The same applies to swimming pools, bathing in the sea or a lake, and other activities where the surgical area is exposed to water.",
      "The child should be kept home from school or daycare for about 2 weeks.",
    ],
    reactionsEyebrow: "Normal reactions",
    reactionsTitle: "Inflammation, coatings and healing",
    inflammation: [
      "Moderate swelling, redness and discolouration of the skin are typically most pronounced in the first days and subside gradually. The swelling may vary throughout the healing period.",
      "Wound coatings: white or yellowish coatings on the head of the penis (glans) and fibrin coatings around the wound and stitches are normal. They should not be removed and disappear on their own within one to two weeks.",
      "A slight bluish or darker discolouration around the injection sites and on the underside of the penis, between the penis and the scrotum, is normal and disappears gradually.",
      "The normal healing time is about 2 weeks. Light swelling can last up to 3-4 weeks, and the final cosmetic result can only be assessed after about 6 weeks.",
    ],
    infectionEyebrow: "Be aware",
    infectionTitle: "Signs of infection",
    infectionIntro:
      "Infection after circumcision is rare but can occur. Contact the clinic if you notice one or more of the following:",
    infectionSigns: [
      "Pronounced swelling",
      "Increasing redness or warmth",
      "Pus or yellowish discharge from the wound",
      "Fever",
      "Affected general condition",
      "Difficulty passing urine",
    ],
    infectionCallout:
      "If you suspect an infection, please contact the clinic by email. In case of an affected general condition or other acute symptoms, contact the clinic by phone.",
    hiddenEyebrow: "After the circumcision has healed",
    hiddenTitle: "Hidden penis (fat pad)",
    hiddenIntro: [
      "In some infants and toddlers there is a natural fat pad over the pubic bone that can make the penis look shorter or partly hidden. This can mean that the skin around the penis covers part of the head of the penis, and some parents therefore feel it looks as though the child is not circumcised.",
      "Once the wound has healed (about one week after the procedure) the following is recommended to prevent adhesions between the skin and the head of the penis:",
    ],
    hiddenPenis: [
      "Gently retract the skin regularly, to the extent it covers the head of the penis.",
      "Apply a rich cream or petroleum jelly between the skin and the edge of the head of the penis.",
    ],
    hiddenOutro: [
      "In some children the penis may be partly hidden in the fat pad for months to years. This is a normal anatomical variation and not a complication of the circumcision. Keep the area clean regularly, and prevent adhesions by keeping the skin mobile around the head of the penis. As the child grows, the penis will usually become more visible.",
    ],
    contactEyebrow: "Questions during the healing period",
    contactTitle: "Contacting the clinic",
    contact: [
      "For questions or concerns during the healing period, please contact the clinic by email at kontakt@specialklinik.dk. We aim to answer all enquiries within a few hours.",
      "For acute problems — including persistent bleeding, significant pain, difficulty passing urine or other conditions requiring urgent assessment — please contact the clinic by phone on 20 76 35 16. If the clinic cannot be reached and the situation is deemed acute outside opening hours, contact the on-call doctor (vagtlægen).",
    ],
  },
  sv: {
    heroEyebrow: "Klassisk metod",
    heroLine1: "Omskärelse med den",
    heroLine2: "klassiska metoden.",
    heroBody:
      "Den här sidan beskriver hur omskärelse med den klassiska metoden går till, vad ni kan förvänta er efter omskärelsen och vilka försiktighetsåtgärder som gäller.",
    introP1:
      "Omskärelse med den klassiska metoden i lokalbedövning erbjuds barn i åldern 6 – 11 år och kostar 3.500 kr. (danska kronor) inkl. lagstadgad patientförsäkring. Förhuden avlägsnas med kirurgiska instrument och hudens inre och yttre blad sys ihop med självupplösande tråd. Stygnen behöver inte tas bort — trådarna löses upp och absorberas i vävnaden under cirka 3 – 4 veckor.",
    introP2:
      "Lokalbedövningen anläggs genom två instickställen runt penis, så att barnet inte känner smärta under ingreppet. Är barnet under 6 år utförs omskärelsen under full narkos i stället.",
    infoSticker: "Viktig information",
    infoBody:
      "Det är en förutsättning att ert barn involveras i beslutet i den utsträckning hans mognad tillåter, och att han kan samarbeta för att ingreppet ska kunna utföras i lokalbedövning.",
    imageAlt: "Kliniska ramar för behandling",
    procEyebrow: "Förloppet",
    procTitle: "Steg för steg",
    procedure: [
      {
        num: "01",
        title: "Bedövning",
        body: "Barnet bedövas med lokalbedövning genom två instickställen runt penis. Bedövningen tar kort tid att anlägga men kan vara obehaglig. Sockervatten på nappflaska verkar lugnande. Man väntar cirka 15 minuter tills full effekt har uppnåtts.",
      },
      {
        num: "02",
        title: "Ingreppet",
        body: "Under sterila förhållanden lossas huden runt ollonet (glans penis), förhuden avlägsnas med kirurgiska instrument och hudens inre och yttre blad sys ihop med självupplösande tråd. Förbandet ska vanligtvis sitta kvar i 24 timmar.",
      },
    ],
    precautionsEyebrow: "Försiktighetsåtgärder",
    precautionsTitle: "Efter omskärelsen",
    precautions: [
      "Smärtlindring: Panodil Junior 24 mg/ml — 0,5 ml per kg kroppsvikt var 6:e timme i 3 dagar, därefter vid behov.",
      "Se till att barnet kastar vatten inom 6-8 timmar efter ingreppet.",
      "Hygien: skölj området försiktigt med handdusch två gånger dagligen innan ni smörjer med Fucidin.",
      "Fucidin® salva 2 % när såret är torrt: smörj ett tunt lager morgon och kväll i 7 dagar på sårområdet. Dra inte i stygnen. Kliniken utfärdar ett elektroniskt recept.",
    ],
    precautionsCallout:
      "Efter cirka 24 timmar ska förbandet mjukas upp under rinnande vatten och tas bort. Det kan klibba lite — lossa det eventuellt med koksaltlösning eller lite babyolja. Ni kan även använda klorhexidinpuder 1 – 2 gånger dagligen (receptfritt på apoteket), men inte samtidigt med Fucidin-salvan — använd det vid andra tidpunkter på dagen.",
    painEyebrow: "Det första dygnet",
    painTitle: "Smärta och blödning",
    pain: [
      "Bedövningen avtar normalt efter 1-2 timmar. Det är helt normalt att barnet har smärta efter omskärelsen — vanligtvis mest uttalad på operationsdagen och de första dagarna, varefter den gradvis avtar i takt med läkningen.",
      "Var uppmärksam på blödning från operationsområdet. Lätt småblödning genom hela läkningsperioden är normalt. Vid ihållande sivande eller egentlig blödning ska ni kontakta kliniken. Vid akut eller kraftig blödning kontaktas kliniken per telefon — och om kliniken inte kan nås utanför öppettiderna ska ni kontakta jourläkaren (vagtlægen).",
    ],
    activityEyebrow: "Ro att läka",
    activityTitle: "Aktivitet och vila",
    activity: [
      "De första två dagarna ska barnet hålla sängen. Det är tillåtet att gå försiktigt på toaletten, men all annan aktivitet bör undvikas.",
      "De följande dagarna — fram till att såret har läkt — får barnet gå försiktigt omkring i hemmet, men ska vila i sängen större delen av dagen och undvika onödig rörelse.",
      "Fysisk aktivitet som fotboll, sport, studsmattehoppning och liknande ska undvikas i 3 veckor. Detsamma gäller simhall, bad i hav eller sjö samt andra aktiviteter där operationsområdet utsätts för vatten.",
      "Barnet bör hållas hemma från skola eller förskola i cirka 2 veckor.",
    ],
    reactionsEyebrow: "Normala reaktioner",
    reactionsTitle: "Inflammation, beläggningar och läkning",
    inflammation: [
      "Måttlig svullnad, rodnad och missfärgning av huden är vanligtvis mest uttalad de första dagarna och avtar gradvis. Svullnaden kan variera genom hela läkningsperioden.",
      "Sårbeläggningar: vita eller gulaktiga beläggningar på penishuvudet (glans) och fibrinbeläggningar runt såret och stygnen är normalt. De ska inte avlägsnas och försvinner av sig själva inom en till två veckor.",
      "Lätt blåaktig eller mörkare missfärgning runt instickställena och på penis undersida, mellan penis och pungen, är normalt och försvinner gradvis.",
      "Den normala läkningstiden är cirka 2 veckor. Lätt svullnad kan kvarstå i upp till 3-4 veckor, och det slutliga kosmetiska resultatet kan först bedömas efter cirka 6 veckor.",
    ],
    infectionEyebrow: "Var uppmärksam",
    infectionTitle: "Tecken på infektion",
    infectionIntro:
      "Infektion efter omskärelse är sällsynt men kan förekomma. Kontakta kliniken om ni märker ett eller flera av följande:",
    infectionSigns: [
      "Uttalad svullnad",
      "Tilltagande rodnad eller värme",
      "Var eller gulaktigt sekret från såret",
      "Feber",
      "Påverkat allmäntillstånd",
      "Svårigheter att kasta vatten",
    ],
    infectionCallout:
      "Vid misstanke om infektion ber vi er kontakta kliniken via e-post. Vid påverkat allmäntillstånd eller andra akuta symtom kontaktas kliniken per telefon.",
    hiddenEyebrow: "Efter att omskärelsen har läkt",
    hiddenTitle: "Dold penis (fettkudde)",
    hiddenIntro: [
      "Hos vissa spädbarn och småbarn finns en naturlig fettkudde över blygdbenet som kan få penis att se kortare ut eller delvis dold. Det kan innebära att huden runt penis täcker en del av penishuvudet, och vissa föräldrar upplever därför att det ser ut som om barnet inte är omskuret.",
      "När såret har läkt (cirka en vecka efter ingreppet) rekommenderas följande för att förebygga sammanväxningar (adherenser) mellan huden och penishuvudet:",
    ],
    hiddenPenis: [
      "Dra regelbundet tillbaka huden försiktigt i den mån den täcker penishuvudet.",
      "Smörj med en fet kräm eller vaselin mellan huden och kanten av penishuvudet.",
    ],
    hiddenOutro: [
      "Hos vissa barn kan penis vara delvis dold i fettkudden i månader till år. Det är en normal anatomisk variation och inte en komplikation till omskärelsen. Håll området rent regelbundet och förebygg sammanväxningar genom att hålla huden rörlig runt penishuvudet. I takt med att barnet växer blir penis vanligtvis mer synlig.",
    ],
    contactEyebrow: "Frågor under läkningsperioden",
    contactTitle: "Kontakt med kliniken",
    contact: [
      "Vid frågor eller funderingar under läkningsperioden ber vi er kontakta kliniken via e-post på kontakt@specialklinik.dk. Vi strävar efter att besvara alla förfrågningar inom några timmar.",
      "Vid akuta problem — inklusive ihållande blödning, betydande smärta, svårigheter att kasta vatten eller andra förhållanden som kräver akut bedömning — ber vi er kontakta kliniken per telefon på 20 76 35 16. Om kliniken inte kan nås och situationen bedöms som akut utanför öppettiderna ska ni kontakta jourläkaren (vagtlægen).",
    ],
  },
} as const;

export async function loader({ request }: Route.LoaderArgs) {
  const siteUrl = SITE_URL;
  return { siteUrl };
}

const META = {
  da: {
    title: "Omskæring med klassisk metode - Specialklinik Taastrup",
    description:
      "Information om omskæring med den klassiske metode: bedøvelse, procedure, efterforløb, aktivitet og hvile, normale reaktioner og komplikationer.",
  },
  en: {
    title: "Circumcision with the classic method - Specialklinik Taastrup",
    description:
      "Information about circumcision with the classic method: anaesthesia, procedure, aftercare, activity and rest, normal reactions and complications.",
  },
  sv: {
    title: "Omskärelse med klassisk metod - Specialklinik Taastrup",
    description:
      "Information om omskärelse med den klassiska metoden: bedövning, ingreppet, eftervård, aktivitet och vila, normala reaktioner och komplikationer.",
  },
} as const;

export function meta({ loaderData, location }: Route.MetaArgs) {
  const locale = localeFromPath(location?.pathname ?? "/omskaering-med-klassisk-metode");
  const m = locale === "en" ? META.en : locale === "sv" ? META.sv : META.da;
  if (!loaderData) return [{ title: m.title }];

  const { siteUrl } = loaderData;
  const siteName = "Specialklinik Taastrup";
  const pageUrl = localeUrl("/omskaering-med-klassisk-metode", locale);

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
    ...buildAltLinks("/omskaering-med-klassisk-metode"),
  ];
}

export default function OmskaeringKlassisk({ loaderData }: Route.ComponentProps) {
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
                text={t.heroLine1}
                className="block"
                delay={0.1}
              />
              <span className="relative inline-block">
                <AnimatedWords
                  as="span"
                  text={t.heroLine2}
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

        {/* Intro + prerequisite */}
        <ContentSection bg="white">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            <div className="lg:col-span-7 space-y-6">
              <motion.p
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: EASE }}
                className="text-[17px] leading-[1.8] text-[color:var(--color-text-muted)]"
              >
                {t.introP1}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.08 }}
                className="text-[17px] leading-[1.8] text-[color:var(--color-text-muted)]"
              >
                {t.introP2}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
              className="lg:col-span-4 lg:col-start-9"
            >
              <div className="card-elevated p-8 border-l-4 border-l-[color:var(--color-accent-warm)]">
                <span className="sticker sticker-warm mb-5 inline-flex">
                  {t.infoSticker}
                </span>
                <p className="text-[16px] leading-[1.8] text-[color:var(--color-text-muted)]">
                  {t.infoBody}
                </p>
              </div>
            </motion.div>
          </div>
        </ContentSection>

        {/* Feature image */}
        <ContentSection bg="ivory">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: EASE }}
          >
            <div className="relative overflow-hidden rounded-[1.5rem] border border-[color:var(--color-border)] shadow-[0_50px_100px_-40px_rgba(11,16,32,0.25)]">
              <img
                src="/images/Forside-specialklinik-Taastrup%20(2).jpg"
                alt={t.imageAlt}
                className="w-full h-[280px] md:h-[400px] object-cover animate-ken-burns"
                loading="lazy"
              />
            </div>
          </motion.div>
        </ContentSection>

        {/* Procedure cards */}
        <ContentSection bg="white">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE }}
            className="eyebrow mb-4"
          >
            {t.procEyebrow}
          </motion.p>
          <h2 className="display-lg text-[color:var(--color-ink)] mb-12">
            <AnimatedWords as="span" mode="inView" text={t.procTitle} className="block" />
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {t.procedure.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, ease: EASE, delay: i * 0.1 }}
                className="card-elevated p-8 glow-on-hover"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[color:var(--color-surface-dim)] text-[color:var(--color-accent-warm)] text-[13px] font-semibold tracking-wide mb-5">
                  {step.num}
                </span>
                <h3 className="font-heading text-xl font-medium text-[color:var(--color-ink)] mb-3">
                  {step.title}
                </h3>
                <p className="text-[15px] leading-[1.8] text-[color:var(--color-text-muted)]">
                  {step.body}
                </p>
              </motion.div>
            ))}
          </div>
        </ContentSection>

        {/* Forholdsregler */}
        <InfoSection bg="ivory" eyebrow={t.precautionsEyebrow} title={t.precautionsTitle}>
          <BulletList items={[...t.precautions]} />
          <Callout>{t.precautionsCallout}</Callout>
        </InfoSection>

        {/* Smerter & blødning */}
        <InfoSection bg="white" eyebrow={t.painEyebrow} title={t.painTitle}>
          <Prose paragraphs={[...t.pain]} />
        </InfoSection>

        {/* Aktivitet og hvile */}
        <InfoSection bg="ivory" eyebrow={t.activityEyebrow} title={t.activityTitle}>
          <BulletList items={[...t.activity]} />
        </InfoSection>

        {/* Normale reaktioner */}
        <InfoSection bg="white" eyebrow={t.reactionsEyebrow} title={t.reactionsTitle}>
          <BulletList items={[...t.inflammation]} />
        </InfoSection>

        {/* Infektion */}
        <InfoSection bg="ivory" eyebrow={t.infectionEyebrow} title={t.infectionTitle}>
          <Prose paragraphs={[t.infectionIntro]} />
          <div className="mt-6">
            <BulletList items={[...t.infectionSigns]} />
          </div>
          <Callout>{t.infectionCallout}</Callout>
        </InfoSection>

        {/* Efter omskæringen er helet */}
        <InfoSection bg="white" eyebrow={t.hiddenEyebrow} title={t.hiddenTitle}>
          <Prose paragraphs={[...t.hiddenIntro]} />
          <div className="mt-6">
            <BulletList items={[...t.hiddenPenis]} />
          </div>
          <div className="mt-8">
            <Prose paragraphs={[...t.hiddenOutro]} />
          </div>
        </InfoSection>

        {/* Kontakt */}
        <InfoSection bg="ivory" eyebrow={t.contactEyebrow} title={t.contactTitle}>
          <Prose paragraphs={[...t.contact]} />
        </InfoSection>

        <ReviewsSlider />
        <CtaBand />
      </main>

      <Footer siteName={siteName} />
    </div>
  );
}
