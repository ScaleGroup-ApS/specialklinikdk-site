import type { Route } from "./+types/omskaering-med-ringmetoden";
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
  SubHeading,
} from "~/components/shared/InfoBlock";
import { AnimatedWords } from "~/components/motion/AnimatedWords";
import { HandDrawnUnderline } from "~/components/motion/HandDrawnUnderline";
import { buildAltLinks, buildMeta, buildWebsiteJsonLd, localeUrl, SITE_URL } from "~/lib/seo";
import { localeFromPath, OG_LOCALE, pick } from "~/lib/i18n";

const EASE = [0.22, 1, 0.36, 1] as const;

// External references for the Circumplast® intro.
const STUDY_URL =
  "https://www.sciencedirect.com/science/article/pii/S2213576623000295?via%3Dihub";
const CIRCUMPLAST_URL = "https://www.novadien.com/circumplast";
const VIDEO_URL = "https://www.youtube.com/watch?v=x4x5O1Q0GeY";

const refLink =
  "underline decoration-[color:var(--color-accent-warm)] decoration-1 underline-offset-4 hover:text-[color:var(--color-ink)] transition-colors";

// All page copy, per locale. Danish is unchanged; English is a clinical,
// faithful translation. Proper nouns (Circumplast®, Plastibell, Novadien,
// Fucidin®, Mesoft®, Panodil Junior) are never translated.
const COPY = {
  da: {
    heroEyebrow: "Ringmetoden · Circumplast®",
    heroLine1: "Omskæring med",
    heroLine2: "ringmetoden.",

    introEyebrow: "Ringmetoden med Circumplast®",
    introP1a:
      "Specialklinik Taastrup er stolt af at kunne præsentere Circumplast® i Danmark. Circumplast® er en avanceret ring til omskæring af drenge, som er overlegen i forhold til den traditionelle Plastibell-ring. Det er blevet påvist i flere studier, at brugen af Circumplast® er forbundet med en lavere risiko for komplikationer. Særligt er den velkendte risiko for, at ringen forskyder sig ned og sidder fast omkring penisskaftet med voldsomme smerter og besværet vandladning til følge, ikke til stede med Circumplast® i forhold til Plastibell. Dette bliver belyst i en artikel fra 2023, hvor der blev foretaget 1.000 omskæringer med Circumplast® (",
    introStudyLink: "læs studiet",
    introP1b: ").",
    introP2a:
      "Det skyldes Circumplasts® helt unikke cylindriske form, som adskiller sig fra den traditionelle Plastibell-ring. Circumplast® er produceret af den engelske medicotekniske virksomhed Novadien Healthcare og er godkendt af både den amerikanske lægemiddelstyrelse FDA og UKCA-mærket i Storbritannien. Du kan læse mere om Circumplast® ",
    introHereLink: "her",
    introP2mid: ", og se ",
    introVideoLink: "videoen",
    introP2b:
      " med en sammenligning af operationsteknikken med Circumplast® og Plastibell.",

    cardSticker: "FDA & UKCA godkendt",
    cardQuote:
      "Lavere risiko for komplikationer sammenlignet med den traditionelle Plastibell-ring.",
    cardNote:
      "Dokumenteret i et studie fra 2023 med 1.000 omskæringer med Circumplast®.",

    imageAlt: "Trygge omgivelser hos Specialklinik Taastrup",

    procEyebrow: "Forløbet",
    procTitle: "Trin for trin",
    procedure: [
      {
        num: "01",
        title: "Bedøvelse",
        body: "Barnet bedøves med lokalbedøvelse gennem to indstikssteder omkring penis. Vi anbefaler tryllecreme inden fremmøde, og sukkervand på sutteflaske virker beroligende. Efter anlæggelse ventes ca. 10-20 minutter for fuld effekt.",
      },
      {
        num: "02",
        title: "Proceduren",
        body: "Forhuden løsnes fra glans penis. En plastikring placeres omkring penishovedet, huden trækkes ud over ringen, og en stram snor bindes på niveauet for omskæringen. Overskydende hud klippes væk, og ringen falder selv af efter 5-10 dage.",
      },
    ],

    precautionsEyebrow: "Forholdsregler",
    precautionsTitle: "Efter omskæringen",
    precautions: [
      "Dæk operationsområdet i bleen med en tør forbinding, fx et stykke Mesoft®, for at forebygge forurening med afføring og urin.",
      "Smertestillende: Panodil Junior 24 mg/ml — 0,5 ml pr. kg kropsvægt hver 6. time i 2 dage, herefter efter behov.",
      "Sørg for, at barnet har vandladning inden for 6-8 timer efter indgrebet.",
      "Hygiejne: skyl området forsigtigt med håndbruser efter hvert bleskift, hvis der er afføring eller en meget våd ble. Barnet må gerne få et kort karbad på ca. 5 minutter efter behov — babyolie og mild babyshampoo må anvendes i vandet.",
      "Fucidin® salve 2% fra dag 2: smør et tyndt lag morgen og aften i 7 dage på den overskydende hud uden på ringen. Træk ikke i ringen eller snorene. Klinikken laver en elektronisk recept.",
    ],

    painEyebrow: "Det første døgn",
    painTitle: "Smerter og blødning",
    pain: [
      "Bedøvelsen aftager normalt efter 1-2 timer. Det er helt normalt, at barnet har smerter efter omskæringen — typisk mest udtalte på operationsdagen, hvorefter de aftager gradvist. Når ringen begynder at løsne sig, kan der igen opstå ømhed eller smerter.",
      "Vær opmærksom på blødning fra operationsområdet. Det første døgn anbefales det at kontrollere bleen cirka én gang i timen i dagtimerne og et par gange i løbet af natten. Let pletblødning gennem helingsperioden er normalt.",
      "Ved vedvarende sivning eller egentlig blødning skal I kontakte klinikken. Ved akut eller kraftig blødning kontaktes klinikken telefonisk. Kan klinikken ikke kontaktes, og vurderes situationen akut uden for åbningstid, skal I kontakte vagtlægen.",
    ],

    ringEyebrow: "Vigtig information",
    ringTitle: "Ringen falder selv af",
    ringP: [
      "Ringen falder normalt af sig selv efter 5-10 dage sammen med den overskydende hud, som gradvist tørrer ind og bliver bleg, brun eller sort. Hvis ringen kun er delvist løsnet, skal I lade den sidde, indtil den falder helt af af sig selv.",
    ],
    ringCallout:
      "Hvis ringen ikke er faldet af efter 14 dage, eller hvis der opstår udtalt hævelse, stærke smerter eller besvær med vandladning, bedes I kontakte klinikken via e-mail. Ved akutte problemer kontaktes klinikken telefonisk.",

    inflEyebrow: "Normale reaktioner",
    inflTitle: "Inflammation, belægninger og heling",
    inflammation: [
      "Moderat hævelse, rødme og misfarvning af huden kan være til stede, indtil ringen falder af, og aftager derefter gradvist. Hævelsen kan variere gennem helingsperioden.",
      "Sårbelægninger: hvide eller gullige belægninger på penishovedet (glans) og fibrinbelægninger omkring såret og ringen er normalt. De skal ikke fjernes og forsvinder af sig selv i løbet af nogle uger.",
      "Let blålig eller mørkere misfarvning omkring indstiksstederne og på undersiden af penis, mellem penis og pung, er normalt og forsvinder gradvist.",
      "Den normale helingstid er cirka 2 uger. Let hævelse kan vare i op til 3-4 uger, og det endelige kosmetiske resultat kan først vurderes efter cirka 6 uger.",
    ],

    infEyebrow: "Vær opmærksom",
    infTitle: "Tegn på infektion",
    infIntro:
      "Infektion efter omskæring er sjælden, men kan forekomme. Kontakt klinikken, hvis I bemærker et eller flere af følgende:",
    infectionSigns: [
      "Udtalt hævelse",
      "Tiltagende rødme eller varme",
      "Pus eller gulligt sekret fra såret",
      "Feber",
      "Påvirket almentilstand",
      "Besvær med vandladning",
    ],
    infCallout:
      "Ved mistanke om infektion bedes I kontakte klinikken via e-mail. Ved påvirket almentilstand eller andre akutte symptomer kontaktes klinikken telefonisk.",

    pressEyebrow: "Mens ringen sidder på",
    pressTitle: "Undgå tryk på operationsområdet",
    pressIntro:
      "Så længe ringen sidder på, bør unødigt tryk på operationsområdet undgås.",
    recommendHeading: "Vi anbefaler",
    recommend: [
      "Brug løst tøj.",
      "Lad være med at lukke knapper på bodystocking hen over operationsområdet.",
      "Undgå tryk mod penis, når barnet bæres eller bøvses.",
      "Stram ikke sikkerhedsseler i autostol unødigt over operationsområdet.",
    ],
    avoidHeading: "Undgå desuden",
    avoid: [
      "Mavetid.",
      "Bæreseler.",
      "Andre hjælpemidler eller aktiviteter, der giver direkte tryk mod operationsområdet.",
      "At lade barnet ligge uden ble — spædbørn sparker ofte med benene og kan ramme operationsområdet, hvilket kan give smerter, irritation eller blødning.",
    ],
    pressCallout:
      "Barnet må gerne sidde i autostol, så længe selen ikke strammes unødigt over operationsområdet.",

    hiddenEyebrow: "Efter ringen er faldet af",
    hiddenTitle: "Skjult penis (fedtpude)",
    hiddenP: [
      "Hos nogle spæd- og småbørn er der en naturlig fedtpude over kønsbenet, som kan få penis til at se kortere ud eller delvist skjult. Det kan betyde, at huden omkring penis dækker en del af penishovedet, og nogle forældre oplever derfor, at det ser ud, som om barnet ikke er omskåret.",
      "For at forebygge sammenvoksninger (adhærencer) mellem huden og penishovedet anbefales det:",
    ],
    hidden: [
      "Træk jævnligt huden blidt tilbage i det omfang, den dækker penishovedet.",
      "Smør med en fed creme eller vaseline mellem huden og kanten af penishovedet.",
    ],
    hiddenFinal: [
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
    heroEyebrow: "The Ring method · Circumplast®",
    heroLine1: "Circumcision with",
    heroLine2: "the Ring method.",

    introEyebrow: "The Ring method with Circumplast®",
    introP1a:
      "Specialklinik Taastrup is proud to introduce Circumplast® in Denmark. Circumplast® is an advanced ring for the circumcision of boys that is superior to the traditional Plastibell ring. Several studies have shown that the use of Circumplast® is associated with a lower risk of complications. In particular, the well-known risk of the ring slipping down and becoming stuck around the shaft of the penis — causing severe pain and difficulty urinating — is not present with Circumplast® compared with Plastibell. This is examined in a 2023 article in which 1,000 circumcisions were performed with Circumplast® (",
    introStudyLink: "read the study",
    introP1b: ").",
    introP2a:
      "This is due to Circumplast's® entirely unique cylindrical shape, which differs from the traditional Plastibell ring. Circumplast® is manufactured by the English medical-device company Novadien Healthcare and is approved by both the US Food and Drug Administration (FDA) and UKCA-marked in the United Kingdom. You can read more about Circumplast® ",
    introHereLink: "here",
    introP2mid: ", and watch ",
    introVideoLink: "the video",
    introP2b:
      " comparing the surgical technique with Circumplast® and Plastibell.",

    cardSticker: "FDA & UKCA approved",
    cardQuote:
      "A lower risk of complications compared with the traditional Plastibell ring.",
    cardNote:
      "Documented in a 2023 study of 1,000 circumcisions with Circumplast®.",

    imageAlt: "Safe, caring surroundings at Specialklinik Taastrup",

    procEyebrow: "The process",
    procTitle: "Step by step",
    procedure: [
      {
        num: "01",
        title: "Anaesthesia",
        body: "The child is given a local anaesthetic through two injection sites around the penis. We recommend a numbing cream before arrival, and sugar water from a bottle has a calming effect. After the anaesthetic is administered, we wait about 10–20 minutes for full effect.",
      },
      {
        num: "02",
        title: "The procedure",
        body: "The foreskin is released from the glans penis. A plastic ring is placed around the head of the penis, the skin is drawn out over the ring, and a tight ligature is tied at the level of the circumcision. Excess skin is trimmed away, and the ring falls off on its own after 5–10 days.",
      },
    ],

    precautionsEyebrow: "Precautions",
    precautionsTitle: "After the circumcision",
    precautions: [
      "Cover the surgical area inside the nappy with a dry dressing, for example a piece of Mesoft®, to prevent contamination with stool and urine.",
      "Pain relief: Panodil Junior 24 mg/ml — 0.5 ml per kg of body weight every 6 hours for 2 days, then as needed.",
      "Make sure the child passes urine within 6–8 hours after the procedure.",
      "Hygiene: rinse the area gently with a handheld shower after every nappy change if there is stool or a very wet nappy. The child may have a short bath of about 5 minutes as needed — baby oil and mild baby shampoo may be used in the water.",
      "Fucidin® ointment 2% from day 2: apply a thin layer morning and evening for 7 days to the excess skin on the outside of the ring. Do not pull on the ring or the ligatures. The clinic issues an electronic prescription.",
    ],

    painEyebrow: "The first 24 hours",
    painTitle: "Pain and bleeding",
    pain: [
      "The anaesthetic normally wears off after 1–2 hours. It is completely normal for the child to have pain after the circumcision — typically most pronounced on the day of the procedure, after which it gradually subsides. When the ring begins to loosen, tenderness or pain may occur again.",
      "Watch for bleeding from the surgical area. During the first 24 hours we recommend checking the nappy roughly once an hour during the daytime and a couple of times during the night. Light spotting throughout the healing period is normal.",
      "In the event of persistent oozing or actual bleeding, please contact the clinic. In the event of acute or heavy bleeding, contact the clinic by phone. If the clinic cannot be reached and the situation is deemed acute outside opening hours, contact the out-of-hours doctor (vagtlæge).",
    ],

    ringEyebrow: "Important information",
    ringTitle: "The ring falls off on its own",
    ringP: [
      "The ring normally falls off on its own after 5–10 days together with the excess skin, which gradually dries up and turns pale, brown or black. If the ring has only partially detached, leave it in place until it falls off completely on its own.",
    ],
    ringCallout:
      "If the ring has not fallen off after 14 days, or if marked swelling, severe pain or difficulty urinating occurs, please contact the clinic by email. For urgent problems, contact the clinic by phone.",

    inflEyebrow: "Normal reactions",
    inflTitle: "Inflammation, coatings and healing",
    inflammation: [
      "Moderate swelling, redness and discolouration of the skin may be present until the ring falls off, and then gradually subsides. The swelling may vary throughout the healing period.",
      "Wound coatings: white or yellowish coatings on the head of the penis (glans) and fibrin coatings around the wound and the ring are normal. They should not be removed and disappear on their own over a few weeks.",
      "Slight bluish or darker discolouration around the injection sites and on the underside of the penis, between the penis and the scrotum, is normal and fades gradually.",
      "The normal healing time is about 2 weeks. Light swelling can last up to 3–4 weeks, and the final cosmetic result can only be assessed after about 6 weeks.",
    ],

    infEyebrow: "Be attentive",
    infTitle: "Signs of infection",
    infIntro:
      "Infection after circumcision is rare but can occur. Contact the clinic if you notice one or more of the following:",
    infectionSigns: [
      "Pronounced swelling",
      "Increasing redness or warmth",
      "Pus or yellowish discharge from the wound",
      "Fever",
      "A generally affected condition",
      "Difficulty urinating",
    ],
    infCallout:
      "If you suspect an infection, please contact the clinic by email. If the child's general condition is affected or there are other acute symptoms, contact the clinic by phone.",

    pressEyebrow: "While the ring is in place",
    pressTitle: "Avoid pressure on the surgical area",
    pressIntro:
      "As long as the ring is in place, unnecessary pressure on the surgical area should be avoided.",
    recommendHeading: "We recommend",
    recommend: [
      "Use loose clothing.",
      "Do not fasten the poppers of a bodysuit across the surgical area.",
      "Avoid pressure against the penis when the child is carried or burped.",
      "Do not tighten car-seat safety straps unnecessarily over the surgical area.",
    ],
    avoidHeading: "Also avoid",
    avoid: [
      "Tummy time.",
      "Baby carriers.",
      "Other aids or activities that put direct pressure on the surgical area.",
      "Leaving the child without a nappy — infants often kick their legs and may strike the surgical area, which can cause pain, irritation or bleeding.",
    ],
    pressCallout:
      "The child may sit in a car seat, as long as the strap is not tightened unnecessarily over the surgical area.",

    hiddenEyebrow: "After the ring has fallen off",
    hiddenTitle: "Hidden penis (fat pad)",
    hiddenP: [
      "In some infants and toddlers there is a natural fat pad over the pubic bone, which can make the penis look shorter or partly hidden. This can mean that the skin around the penis covers part of the head of the penis, and some parents therefore find that it looks as though the child has not been circumcised.",
      "To prevent adhesions between the skin and the head of the penis, we recommend:",
    ],
    hidden: [
      "Regularly draw the skin back gently, to the extent that it covers the head of the penis.",
      "Apply a rich cream or petroleum jelly (Vaseline) between the skin and the edge of the head of the penis.",
    ],
    hiddenFinal: [
      "In some children the penis may be partly hidden in the fat pad for months to years. This is a normal anatomical variation and not a complication of the circumcision. Keep the area clean regularly, and prevent adhesions by keeping the skin mobile around the head of the penis. As the child grows, the penis will usually become more visible.",
    ],

    contactEyebrow: "Questions during the healing period",
    contactTitle: "Contacting the clinic",
    contact: [
      "If you have questions or concerns during the healing period, please contact the clinic by email at kontakt@specialklinik.dk. We strive to answer all enquiries within a few hours.",
      "For urgent problems — including persistent bleeding, significant pain, difficulty urinating or other conditions requiring acute assessment — please contact the clinic by phone on 20 76 35 16. If the clinic cannot be reached and the situation is deemed acute outside opening hours, contact the out-of-hours doctor (vagtlæge).",
    ],
  },
  sv: {
    heroEyebrow: "Ringmetoden · Circumplast®",
    heroLine1: "Omskärelse med",
    heroLine2: "ringmetoden.",

    introEyebrow: "Ringmetoden med Circumplast®",
    introP1a:
      "Specialklinik Taastrup är stolta över att kunna presentera Circumplast® i Danmark. Circumplast® är en avancerad ring för omskärelse av pojkar som är överlägsen den traditionella Plastibell-ringen. Flera studier har visat att användningen av Circumplast® är förknippad med en lägre risk för komplikationer. Särskilt den välkända risken för att ringen förskjuts nedåt och fastnar runt penisskaftet med kraftig smärta och försvårad vattenkastning som följd föreligger inte med Circumplast® jämfört med Plastibell. Detta belyses i en artikel från 2023, där 1 000 omskärelser utfördes med Circumplast® (",
    introStudyLink: "läs studien",
    introP1b: ").",
    introP2a:
      "Det beror på Circumplasts® helt unika cylindriska form, som skiljer sig från den traditionella Plastibell-ringen. Circumplast® tillverkas av det engelska medicintekniska företaget Novadien Healthcare och är godkänd av både den amerikanska läkemedelsmyndigheten FDA och UKCA-märkt i Storbritannien. Du kan läsa mer om Circumplast® ",
    introHereLink: "här",
    introP2mid: ", och se ",
    introVideoLink: "videon",
    introP2b:
      " med en jämförelse av operationstekniken med Circumplast® och Plastibell.",

    cardSticker: "FDA- och UKCA-godkänd",
    cardQuote:
      "Lägre risk för komplikationer jämfört med den traditionella Plastibell-ringen.",
    cardNote:
      "Dokumenterat i en studie från 2023 med 1 000 omskärelser med Circumplast®.",

    imageAlt: "Trygga omgivningar hos Specialklinik Taastrup",

    procEyebrow: "Förloppet",
    procTitle: "Steg för steg",
    procedure: [
      {
        num: "01",
        title: "Bedövning",
        body: "Barnet bedövas med lokalbedövning genom två instickställen runt penis. Vi rekommenderar bedövningskräm före ankomst, och sockervatten på nappflaska verkar lugnande. Efter anläggning väntar man cirka 10–20 minuter för full effekt.",
      },
      {
        num: "02",
        title: "Ingreppet",
        body: "Förhuden lossas från ollonet (glans penis). En plastring placeras runt penishuvudet, huden dras ut över ringen och en stram ligatur knyts i nivå med omskärelsen. Överflödig hud klipps bort och ringen faller av av sig själv efter 5–10 dagar.",
      },
    ],

    precautionsEyebrow: "Försiktighetsåtgärder",
    precautionsTitle: "Efter omskärelsen",
    precautions: [
      "Täck operationsområdet i blöjan med ett torrt förband, till exempel en bit Mesoft®, för att förebygga förorening med avföring och urin.",
      "Smärtlindring: Panodil Junior 24 mg/ml — 0,5 ml per kg kroppsvikt var 6:e timme i 2 dagar, därefter vid behov.",
      "Se till att barnet kastar vatten inom 6–8 timmar efter ingreppet.",
      "Hygien: skölj området försiktigt med handdusch efter varje blöjbyte om det finns avföring eller en mycket blöt blöja. Barnet får gärna ta ett kort karbad på cirka 5 minuter vid behov — babyolja och mild babyschampo får användas i vattnet.",
      "Fucidin® salva 2 % från dag 2: smörj ett tunt lager morgon och kväll i 7 dagar på den överflödiga huden utanpå ringen. Dra inte i ringen eller ligaturerna. Kliniken utfärdar ett elektroniskt recept.",
    ],

    painEyebrow: "Det första dygnet",
    painTitle: "Smärta och blödning",
    pain: [
      "Bedövningen avtar normalt efter 1–2 timmar. Det är helt normalt att barnet har smärta efter omskärelsen — vanligtvis mest uttalad på operationsdagen, varefter den gradvis avtar. När ringen börjar lossna kan ömhet eller smärta uppstå igen.",
      "Var uppmärksam på blödning från operationsområdet. Det första dygnet rekommenderas att kontrollera blöjan ungefär en gång i timmen under dagtid och ett par gånger under natten. Lätt småblödning genom hela läkningsperioden är normalt.",
      "Vid ihållande sivande eller egentlig blödning ska ni kontakta kliniken. Vid akut eller kraftig blödning kontaktas kliniken per telefon. Om kliniken inte kan nås och situationen bedöms som akut utanför öppettiderna ska ni kontakta jourläkaren (vagtlæge).",
    ],

    ringEyebrow: "Viktig information",
    ringTitle: "Ringen faller av av sig själv",
    ringP: [
      "Ringen faller normalt av av sig själv efter 5–10 dagar tillsammans med den överflödiga huden, som gradvis torkar in och blir blek, brun eller svart. Om ringen endast delvis har lossnat ska ni låta den sitta kvar tills den faller av helt av sig själv.",
    ],
    ringCallout:
      "Om ringen inte har fallit av efter 14 dagar, eller om uttalad svullnad, kraftig smärta eller svårigheter att kasta vatten uppstår, ber vi er kontakta kliniken via e-post. Vid akuta problem kontaktas kliniken per telefon.",

    inflEyebrow: "Normala reaktioner",
    inflTitle: "Inflammation, beläggningar och läkning",
    inflammation: [
      "Måttlig svullnad, rodnad och missfärgning av huden kan förekomma tills ringen faller av och avtar därefter gradvis. Svullnaden kan variera genom hela läkningsperioden.",
      "Sårbeläggningar: vita eller gulaktiga beläggningar på penishuvudet (glans) och fibrinbeläggningar runt såret och ringen är normalt. De ska inte avlägsnas och försvinner av sig själva inom några veckor.",
      "Lätt blåaktig eller mörkare missfärgning runt instickställena och på penis undersida, mellan penis och pungen, är normalt och försvinner gradvis.",
      "Den normala läkningstiden är cirka 2 veckor. Lätt svullnad kan kvarstå i upp till 3–4 veckor, och det slutliga kosmetiska resultatet kan först bedömas efter cirka 6 veckor.",
    ],

    infEyebrow: "Var uppmärksam",
    infTitle: "Tecken på infektion",
    infIntro:
      "Infektion efter omskärelse är sällsynt men kan förekomma. Kontakta kliniken om ni märker ett eller flera av följande:",
    infectionSigns: [
      "Uttalad svullnad",
      "Tilltagande rodnad eller värme",
      "Var eller gulaktigt sekret från såret",
      "Feber",
      "Påverkat allmäntillstånd",
      "Svårigheter att kasta vatten",
    ],
    infCallout:
      "Vid misstanke om infektion ber vi er kontakta kliniken via e-post. Vid påverkat allmäntillstånd eller andra akuta symtom kontaktas kliniken per telefon.",

    pressEyebrow: "Medan ringen sitter kvar",
    pressTitle: "Undvik tryck på operationsområdet",
    pressIntro:
      "Så länge ringen sitter kvar bör onödigt tryck på operationsområdet undvikas.",
    recommendHeading: "Vi rekommenderar",
    recommend: [
      "Använd löst sittande kläder.",
      "Knäpp inte knappar på body över operationsområdet.",
      "Undvik tryck mot penis när barnet bärs eller rapar.",
      "Spänn inte säkerhetsbälten i bilbarnstol onödigt hårt över operationsområdet.",
    ],
    avoidHeading: "Undvik dessutom",
    avoid: [
      "Magläge.",
      "Bärselar.",
      "Andra hjälpmedel eller aktiviteter som ger direkt tryck mot operationsområdet.",
      "Att låta barnet ligga utan blöja — spädbarn sparkar ofta med benen och kan träffa operationsområdet, vilket kan orsaka smärta, irritation eller blödning.",
    ],
    pressCallout:
      "Barnet får gärna sitta i bilbarnstol så länge bältet inte spänns onödigt hårt över operationsområdet.",

    hiddenEyebrow: "Efter att ringen har fallit av",
    hiddenTitle: "Dold penis (fettkudde)",
    hiddenP: [
      "Hos vissa spädbarn och småbarn finns en naturlig fettkudde över blygdbenet, som kan få penis att se kortare ut eller delvis dold. Det kan innebära att huden runt penis täcker en del av penishuvudet, och vissa föräldrar upplever därför att det ser ut som om barnet inte är omskuret.",
      "För att förebygga sammanväxningar (adherenser) mellan huden och penishuvudet rekommenderas:",
    ],
    hidden: [
      "Dra regelbundet tillbaka huden försiktigt i den mån den täcker penishuvudet.",
      "Smörj med en fet kräm eller vaselin mellan huden och kanten av penishuvudet.",
    ],
    hiddenFinal: [
      "Hos vissa barn kan penis vara delvis dold i fettkudden i månader till år. Det är en normal anatomisk variation och inte en komplikation till omskärelsen. Håll området rent regelbundet och förebygg sammanväxningar genom att hålla huden rörlig runt penishuvudet. I takt med att barnet växer blir penis vanligtvis mer synlig.",
    ],

    contactEyebrow: "Frågor under läkningsperioden",
    contactTitle: "Kontakt med kliniken",
    contact: [
      "Vid frågor eller funderingar under läkningsperioden ber vi er kontakta kliniken via e-post på kontakt@specialklinik.dk. Vi strävar efter att besvara alla förfrågningar inom några timmar.",
      "Vid akuta problem — inklusive ihållande blödning, betydande smärta, svårigheter att kasta vatten eller andra förhållanden som kräver akut bedömning — ber vi er kontakta kliniken per telefon på 20 76 35 16. Om kliniken inte kan nås och situationen bedöms som akut utanför öppettiderna ska ni kontakta jourläkaren (vagtlæge).",
    ],
  },
} as const;

export async function loader({ request }: Route.LoaderArgs) {
  const siteUrl = SITE_URL;
  return { siteUrl };
}

const META = {
  da: {
    title: "Omskæring med ringmetoden - Specialklinik Taastrup",
    description:
      "Information om Circumplast® ringmetoden: hvorfor den er bedre end Plastibell, procedure, efterforløb, normale reaktioner og komplikationer.",
  },
  en: {
    title: "Circumcision with the Ring method - Specialklinik Taastrup",
    description:
      "Information about the Circumplast® Ring method: why it is better than Plastibell, the procedure, aftercare, normal reactions and complications.",
  },
  sv: {
    title: "Omskärelse med ringmetoden - Specialklinik Taastrup",
    description:
      "Information om Circumplast® ringmetoden: varför den är bättre än Plastibell, ingreppet, eftervård, normala reaktioner och komplikationer.",
  },
} as const;

export function meta({ loaderData, location }: Route.MetaArgs) {
  const locale = localeFromPath(location?.pathname ?? "/omskaering-med-ringmetoden");
  const m = locale === "en" ? META.en : locale === "sv" ? META.sv : META.da;
  if (!loaderData) return [{ title: m.title }];

  const { siteUrl } = loaderData;
  const siteName = "Specialklinik Taastrup";
  const pageUrl = localeUrl("/omskaering-med-ringmetoden", locale);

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
    ...buildAltLinks("/omskaering-med-ringmetoden"),
  ];
}

export default function OmskaeringRingmetoden({ loaderData }: Route.ComponentProps) {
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
        />

        {/* Intro — Circumplast® vs. Plastibell */}
        <ContentSection bg="ivory">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            <div className="lg:col-span-7 space-y-6">
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: EASE }}
                className="eyebrow"
              >
                {t.introEyebrow}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: EASE }}
                className="text-[17px] leading-[1.8] text-[color:var(--color-text-muted)]"
              >
                {t.introP1a}
                <a href={STUDY_URL} target="_blank" rel="noopener noreferrer" className={refLink}>
                  {t.introStudyLink}
                </a>
                {t.introP1b}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.08 }}
                className="text-[17px] leading-[1.8] text-[color:var(--color-text-muted)]"
              >
                {t.introP2a}
                <a href={CIRCUMPLAST_URL} target="_blank" rel="noopener noreferrer" className={refLink}>
                  {t.introHereLink}
                </a>
                {t.introP2mid}
                <a href={VIDEO_URL} target="_blank" rel="noopener noreferrer" className={refLink}>
                  {t.introVideoLink}
                </a>
                {t.introP2b}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
              className="lg:col-span-4 lg:col-start-9"
            >
              <div className="card-elevated p-8">
                <span className="sticker sticker-warm mb-5 inline-flex">
                  {t.cardSticker}
                </span>
                <p className="font-display italic font-light text-[1.25rem] leading-[1.4] text-[color:var(--color-ink)]">
                  {t.cardQuote}
                </p>
                <p className="mt-5 text-[14px] leading-[1.7] text-[color:var(--color-text-muted)]">
                  {t.cardNote}
                </p>
              </div>
            </motion.div>
          </div>
        </ContentSection>

        {/* Feature image */}
        <ContentSection bg="white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: EASE }}
          >
            <div className="relative overflow-hidden rounded-[1.5rem] border border-[color:var(--color-border)] shadow-[0_50px_100px_-40px_rgba(11,16,32,0.25)]">
              <img
                src="/images/Klinikken-scaled%20(1).jpg"
                alt={t.imageAlt}
                className="w-full h-[280px] md:h-[400px] object-cover animate-ken-burns"
                loading="lazy"
              />
            </div>
          </motion.div>
        </ContentSection>

        {/* Procedure cards */}
        <ContentSection bg="ivory">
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
        <InfoSection bg="white" eyebrow={t.precautionsEyebrow} title={t.precautionsTitle}>
          <BulletList items={[...t.precautions]} />
        </InfoSection>

        {/* Smerter & blødning */}
        <InfoSection bg="ivory" eyebrow={t.painEyebrow} title={t.painTitle}>
          <Prose paragraphs={[...t.pain]} />
        </InfoSection>

        {/* Ringen */}
        <InfoSection bg="white" eyebrow={t.ringEyebrow} title={t.ringTitle}>
          <Prose paragraphs={[...t.ringP]} />
          <Callout>{t.ringCallout}</Callout>
        </InfoSection>

        {/* Normale reaktioner */}
        <InfoSection bg="ivory" eyebrow={t.inflEyebrow} title={t.inflTitle}>
          <BulletList items={[...t.inflammation]} />
        </InfoSection>

        {/* Infektion */}
        <InfoSection bg="white" eyebrow={t.infEyebrow} title={t.infTitle}>
          <Prose paragraphs={[t.infIntro]} />
          <div className="mt-6">
            <BulletList items={[...t.infectionSigns]} />
          </div>
          <Callout>{t.infCallout}</Callout>
        </InfoSection>

        {/* Undgå tryk */}
        <InfoSection bg="ivory" eyebrow={t.pressEyebrow} title={t.pressTitle}>
          <Prose paragraphs={[t.pressIntro]} />
          <div className="mt-8">
            <SubHeading>{t.recommendHeading}</SubHeading>
            <BulletList items={[...t.recommend]} />
          </div>
          <div className="mt-8">
            <SubHeading>{t.avoidHeading}</SubHeading>
            <BulletList items={[...t.avoid]} />
          </div>
          <Callout>{t.pressCallout}</Callout>
        </InfoSection>

        {/* Efter ringen er faldet af */}
        <InfoSection bg="white" eyebrow={t.hiddenEyebrow} title={t.hiddenTitle}>
          <Prose paragraphs={[...t.hiddenP]} />
          <div className="mt-6">
            <BulletList items={[...t.hidden]} />
          </div>
          <div className="mt-8">
            <Prose paragraphs={[...t.hiddenFinal]} />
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
