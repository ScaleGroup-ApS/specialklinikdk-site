// Shared FAQ content.
// Used by both the FAQ page (/faq) and the front-page teaser so the
// answers stay identical across the site. "Hvornår er den bedste alder"
// is intentionally first, per the clinic's request.

export type FaqBlock =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] };

export type FaqItem = {
  q: string;
  /** Simple single-paragraph answer. Ignored if `blocks` is set. */
  a?: string;
  /** Rich answer with paragraphs and/or lists. */
  blocks?: FaqBlock[];
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: "Hvornår er den bedste alder for omskæring?",
    blocks: [
      {
        type: "p",
        text: "Vi anbefaler, at omskæring udføres tidligt — helst når barnet er mellem 2 og 8 uger gammelt. På dette tidspunkt er indgrebet mest skånsomt, helingen går hurtigere, og erfaringsmæssigt oplever spædbarnet færre smerter.",
      },
      {
        type: "p",
        text: "Efterhånden som barnet vokser og bliver mere aktivt, kan indgrebet blive mere kompliceret. Det er ikke umuligt at omskære et ældre barn, men vi anbefaler altid at handle tidligt.",
      },
    ],
  },
  {
    q: "Hvor lang tid tager selve indgrebet?",
    blocks: [
      {
        type: "p",
        text: "Selve det kirurgiske indgreb er hurtigt overstået. Med ringmetoden tager det typisk 5–7 minutter, mens den klassiske metode tager cirka 10–15 minutter.",
      },
      {
        type: "p",
        text: "Regn med at være i klinikken i cirka 30 minutter i alt, da der afsættes tid til en indledende samtale, forberedelse af barnet samt ro og observation efter indgrebet.",
      },
    ],
  },
  {
    q: "Hvilke risici er forbundet med omskæring?",
    blocks: [
      {
        type: "p",
        text: "Omskæring er et veldokumenteret og sikkert indgreb, når det udføres korrekt. De hyppigste komplikationer er mindre blødning og infektion, som begge er sjældne og normalt lette at behandle. Alvorlige komplikationer forekommer meget sjældent.",
      },
      {
        type: "p",
        text: "Klinikken vejleder altid grundigt i, hvad I skal holde øje med efter indgrebet, og vi er tilgængelige, hvis I har spørgsmål eller bekymringer i helingsperioden.",
      },
    ],
  },
  {
    q: "Hvilken operationsmetode bruger I?",
    a: "Vi anvender to metoder afhængigt af barnets alder. Til børn under 2 år anvendes ringmetoden (Circumplast®), som er skånsom og velegnet til de mindste. Til børn over 2 år anvendes den klassiske metode.",
  },
  {
    q: "Hvor længe har barnet ondt efter omskæring?",
    blocks: [
      {
        type: "p",
        text: "De fleste børn oplever lette til moderate smerter de første 1–2 dage efter indgrebet. Smerterne er typisk størst den første dag og aftager gradvist. De kan som regel håndteres fint med Panodil Junior i de anbefalede doser.",
      },
      {
        type: "p",
        text: "Efter de første dage vil de fleste børn have det markant bedre, selvom området stadig kan være ømt i op til en uge. Har barnet fortsat kraftige smerter efter 3 dage, eller er I i tvivl om helingsforløbet, er I altid velkomne til at kontakte klinikken.",
      },
    ],
  },
  {
    q: "Hvor længe går der, før såret er helet?",
    blocks: [
      {
        type: "p",
        text: "Selve såret heler typisk i løbet af 1–2 uger. I de første dage vil der ofte være let hævelse og rødme omkring operationsområdet, hvilket er helt normalt og en naturlig del af helingsprocessen.",
      },
      {
        type: "p",
        text: "Let hævelse kan forekomme i op til 3–4 uger efter indgrebet. Det endelige kosmetiske resultat kan først vurderes efter cirka 6 uger, når området er fuldt helet og hævelsen er helt aftaget.",
      },
      {
        type: "p",
        text: "Er I bekymrede for helingsforløbet, eller opstår der tegn på infektion såsom tiltagende rødme, hævelse, pus eller feber, bedes I kontakte klinikken.",
      },
    ],
  },
  {
    q: "Mit barn er forkølet – skal jeg aflyse tiden?",
    blocks: [
      {
        type: "p",
        text: "En let forkølelse er ikke nødvendigvis grund til at aflyse. Er barnet derimod alment påvirket med feber, sløvhed eller nedsat appetit, bør I aflyse og booke en ny tid, når barnet er rask.",
      },
      {
        type: "p",
        text: "Er I i tvivl, er I altid velkomne til at kontakte klinikken inden jeres besøg.",
      },
    ],
  },
  {
    q: "Hvad skal jeg medbringe til klinikken?",
    a: "Husk at medbringe barnets sygesikringskort samt ekstra bleer og skiftetøj. Det kan også være en god idé at have sukkervand, modermælk eller modermælkserstatning med, da det kan hjælpe med at berolige barnet under indgrebet.",
  },
  {
    q: "Hvordan foregår betalingen?",
    a: "Betaling sker ved fremmøde i klinikken. Vi modtager alle betalingskort samt MobilePay.",
  },
  {
    q: "Skal begge forældre komme med i klinikken?",
    blocks: [
      {
        type: "p",
        text: "Vi anbefaler, at begge forældre møder op til indgrebet. Hvis kun den ene forælder kan være til stede, og I har fælles forældremyndighed, skal den fraværende forælder afgive skriftligt samtykke.",
      },
      { type: "p", text: "Samtykket skal formuleres som en kort erklæring, der indeholder:" },
      {
        type: "ul",
        items: [
          "Den fraværende forælders fulde navn og underskrift.",
          "Barnets fulde navn og CPR-nummer.",
          "En erklæring om, at den pågældende forælder samtykker til omskæring af barnet.",
        ],
      },
      { type: "p", text: "Erklæringen skal medbringes til klinikken på dagen for indgrebet." },
    ],
  },
  {
    q: "Er omskæring af drengebørn ulovligt?",
    a: "Omskæring af drengebørn er ikke ulovligt, når det foretages af autoriserede sundhedspersoner og efter gældende regler. D. 18.05.2021 nedstemte Folketinget et forslag om at forbyde ikke-terapeutisk omskæring af personer under 18 år.",
  },
];

/** First N items for the front-page teaser (same answers as the FAQ page). */
export const FRONTPAGE_FAQ: FaqItem[] = FAQ_ITEMS.slice(0, 4);

// English — the four front-page teaser items. The full FAQ page's English
// translation (all items) is a follow-up; these ship with the home page.
export const FRONTPAGE_FAQ_EN: FaqItem[] = [
  {
    q: "When is the best age for circumcision?",
    blocks: [
      { type: "p", text: "We recommend that circumcision is performed early — ideally when the child is between 2 and 8 weeks old. At this age the procedure is gentlest, healing is faster, and experience shows that the infant feels less pain." },
      { type: "p", text: "As the child grows and becomes more active, the procedure can become more complicated. It is not impossible to circumcise an older child, but we always recommend acting early." },
    ],
  },
  {
    q: "How long does the procedure itself take?",
    blocks: [
      { type: "p", text: "The surgical procedure itself is quickly over. With the ring method it typically takes 5–7 minutes, while the classic method takes about 10–15 minutes." },
      { type: "p", text: "Expect to be at the clinic for about 30 minutes in total, as time is set aside for an initial conversation, preparing the child, and calm observation after the procedure." },
    ],
  },
  {
    q: "What risks are associated with circumcision?",
    blocks: [
      { type: "p", text: "Circumcision is a well-documented and safe procedure when performed correctly. The most common complications are minor bleeding and infection, both of which are rare and usually easy to treat. Serious complications occur very rarely." },
      { type: "p", text: "The clinic always gives thorough guidance on what to watch for after the procedure, and we are available if you have questions or concerns during the healing period." },
    ],
  },
  {
    q: "Which surgical method do you use?",
    a: "We use two methods depending on the child's age. For children under 2 years we use the ring method (Circumplast®), which is gentle and suited to the youngest. For children over 2 years we use the classic method.",
  },
];

/** Front-page FAQ items for a locale (English only where translated). */
export function frontpageFaq(locale: "da" | "en" | "sv"): FaqItem[] {
  return locale === "en" ? FRONTPAGE_FAQ_EN : FRONTPAGE_FAQ;
}

// English — the full FAQ page (all items, same order as FAQ_ITEMS). The first
// four are kept byte-identical to FRONTPAGE_FAQ_EN so the teaser and the FAQ
// page never diverge.
export const FAQ_ITEMS_EN: FaqItem[] = [
  ...FRONTPAGE_FAQ_EN,
  {
    q: "How long is the child in pain after circumcision?",
    blocks: [
      { type: "p", text: "Most children experience mild to moderate pain for the first 1–2 days after the procedure. The pain is typically greatest on the first day and gradually subsides. It can usually be managed well with Panodil Junior in the recommended doses." },
      { type: "p", text: "After the first few days, most children feel markedly better, although the area may still be tender for up to a week. If the child continues to have significant pain after 3 days, or if you are unsure about the healing, you are always welcome to contact the clinic." },
    ],
  },
  {
    q: "How long before the wound has healed?",
    blocks: [
      { type: "p", text: "The wound itself typically heals within 1–2 weeks. In the first few days there will often be mild swelling and redness around the surgical area, which is entirely normal and a natural part of the healing process." },
      { type: "p", text: "Mild swelling may occur for up to 3–4 weeks after the procedure. The final cosmetic result can only be assessed after about 6 weeks, once the area is fully healed and the swelling has completely subsided." },
      { type: "p", text: "If you are concerned about the healing, or if signs of infection appear such as increasing redness, swelling, pus or fever, please contact the clinic." },
    ],
  },
  {
    q: "My child has a cold – should I cancel the appointment?",
    blocks: [
      { type: "p", text: "A mild cold is not necessarily a reason to cancel. If, however, the child is generally affected with fever, drowsiness or reduced appetite, you should cancel and book a new appointment once the child is well." },
      { type: "p", text: "If you are in doubt, you are always welcome to contact the clinic before your visit." },
    ],
  },
  {
    q: "What should I bring to the clinic?",
    a: "Remember to bring the child's health insurance card as well as extra nappies and a change of clothes. It can also be a good idea to bring sugar water, breast milk or infant formula, as these can help soothe the child during the procedure.",
  },
  {
    q: "How does payment work?",
    a: "Payment is made on arrival at the clinic. We accept all payment cards as well as MobilePay.",
  },
  {
    q: "Do both parents need to come to the clinic?",
    blocks: [
      { type: "p", text: "We recommend that both parents attend the procedure. If only one parent can be present and you have joint custody, the absent parent must give written consent." },
      { type: "p", text: "The consent must be worded as a short declaration that contains:" },
      {
        type: "ul",
        items: [
          "The absent parent's full name and signature.",
          "The child's full name and CPR number (Danish civil registration number).",
          "A statement that the parent in question consents to the circumcision of the child.",
        ],
      },
      { type: "p", text: "The declaration must be brought to the clinic on the day of the procedure." },
    ],
  },
  {
    q: "Is circumcision of boys illegal?",
    a: "Circumcision of boys is not illegal when it is carried out by authorised healthcare professionals and in accordance with the applicable rules. On 18 May 2021, the Danish Parliament (Folketinget) voted down a proposal to ban non-therapeutic circumcision of persons under 18 years of age.",
  },
];

/** FAQ items for a locale (English where translated, otherwise Danish). */
export function faqItems(locale: "da" | "en" | "sv"): FaqItem[] {
  return locale === "en" ? FAQ_ITEMS_EN : FAQ_ITEMS;
}
