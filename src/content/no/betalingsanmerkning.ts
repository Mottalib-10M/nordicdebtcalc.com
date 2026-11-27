import { defineGuide, type Helpers } from '../../lib/guide-types';

const START = '2026-03-01';
const bsp = (H: Helpers) => H.M.anmerkningSlettes(START, { betalt: false, nyeSkritt: false });

export default defineGuide({
  id: 'no-betalingsanmerkning',
  pays: 'no',
  rubrique: 'records',
  order: 130,
  mini: 'no-anmerkning',
  related: ['no-inkasso', 'no-inkassoselskap', 'no-gjeldsordning', 'no-namsmannen'],
  sources: ['kredittopplysningsloven'],
  local: {
    slug: 'betalingsanmerkning',
    nav: 'Betalingsanmerkning',
    card: 'Når en betalingsanmerkning slettes, og hva som stanser den.',
    title: 'Betalingsanmerkning 2026: når slettes den, og hva gjelder?',
    description: 'Betalingsanmerkning 2026: Finn datoen den senest skal slettes. Fire år etter loven, med en gang kravet er gjort opp, og reglene om varsel og omtvistede krav.',
    h1: 'Betalingsanmerkning: Når blir den slettet?',
    intro: 'Kalkulator for betalingsanmerkning: velg hva som har skjedd med kravet, og når den ble registrert. Kalkulatoren viser hvor lenge den kan brukes mot deg.',
    resume: (H) => {
      const a = H.P.anmerkning; const b = bsp(H);
      return `En betalingsanmerkning er en opplysning hos et kredittopplysningsforetak om at et krav mot deg ikke er betalt og har gått til rettslig inndriving. Kredittopplysningsloven setter to grenser. <!--ex-->For det første skal en opplysning ikke behandles lenger enn ${H.num(a.ar)} år, regnet fra første lovlige registrering: En anmerkning fra ${H.date(START)} må altså være borte senest ${H.date(b.dato)}.<!--/ex--> For det andre skal registreringen ikke lenger brukes når kravet er gjort opp, uansett hvor kort tid som har gått. Betaler du, forsvinner anmerkningen derfor uten at du må vente i fire år. Et krav som ikke lar seg drive inn, kan stå i ${H.num(a.nyeSkrittAr)} år til dersom kreditor tar nye rettslige skritt. Opplysninger fra inkasso kan tidligst brukes en måned etter at det er sendt stevning eller begjæring, og et krav du har reelle innsigelser mot, skal ikke brukes i det hele tatt. Før registreringen har du krav på varsel med ${H.num(a.varselDager)} dagers frist til å be om retting.`;
    },
    faqs: (H) => {
      const a = H.P.anmerkning;
      return [
        { q: 'Slettes betalingsanmerkningen når jeg betaler?', a: 'Ja. Loven sier at når et krav er gjort opp, skal registreringen av kravet ikke lenger brukes i kredittopplysninger. Det gjelder også om du betaler dagen etter at anmerkningen kom. Be kreditor eller inkassoselskapet bekrefte oppgjøret skriftlig, og kontroller selv hos kredittopplysningsforetaket at opplysningen er fjernet etter noen dager.' },
        { q: 'Kan en inkassosak gi anmerkning med en gang?', a: 'Nei. Opplysninger om inkassokrav mot en privatperson kan ikke brukes før en måned etter at inkassoselskapet har sendt stevning eller begjæring om rettslig inndriving. Inkassovarsel og betalingsoppfordring alene gir altså ingen anmerkning. Betaler du, eller kommer du med innsigelser, før saken går til forliksrådet eller namsfogden, unngår du registreringen.' },
        { q: 'Hva om jeg er uenig i kravet bak anmerkningen?', a: 'Inkassoopplysninger fra et omtvistet krav skal ikke brukes. Kravet regnes som omtvistet når du har innsigelser mot det, med mindre innsigelsene åpenbart er grunnløse. Skriv til både kreditor og kredittopplysningsforetaket, forklar hvorfor du er uenig, og be om at opplysningen sperres eller slettes mens tvisten pågår.' },
        { q: 'Får jeg beskjed før en anmerkning registreres?', a: `Ja. Kredittopplysningsforetaket skal sende deg et forhåndsvarsel og oppfordre deg til å be om retting innen ${H.num(a.varselDager)} dager fra du mottok det. Opplysningen kan som hovedregel ikke brukes før fristen er ute. Les varselet nøye: Det er her du kan stanse en feil registrering eller rekke å betale kravet før den får virkning.` },
        { q: 'Hvorfor står anmerkningen lenger enn fire år?', a: `Det er to mulige grunner. Utlegg og andre tvangstiltak i bolig eller løsøre kan stå så lenge de er registrert i det offentlige registeret, for eksempel grunnboken. Og et krav som ikke har latt seg drive inn, kan brukes i ${H.num(a.nyeSkrittAr)} år til dersom kreditor har tatt nye rettslige skritt. Gjelder ingen av delene, kan du kreve sletting.` },
      ];
    },
    body: (H) => {
      const a = H.P.anmerkning;
      return `<h2>Betalingsanmerkning: hva loven tillater</h2>
<p>${H.src('kredittopplysningsloven', 'Kredittopplysningsloven')} bestemmer hvilke opplysninger et kredittopplysningsforetak kan bruke om deg, og hvor lenge. Hovedregelen i § 21 er ${H.num(a.ar)} år fra første lovlige registrering. § 24 gjør unntak til din fordel: Et krav som er gjort opp, skal ut. § 22 gjør unntak den andre veien, for tvangstiltak som står i offentlige registre, og for krav der kreditor har tatt nye rettslige skritt.</p>
${H.table(
        ['Situasjon', 'Hvor lenge opplysningen kan brukes'],
        [
          ['Kravet er ikke betalt', `${H.num(a.ar)} år fra registreringen`],
          ['Kravet er gjort opp', 'ikke lenger, fra oppgjøret'],
          ['Ikke betalt, nye rettslige skritt', `${H.num(a.nyeSkrittAr)} år til`],
          ['Utlegg tinglyst i bolig eller løsøre', 'så lenge det står i registeret'],
        ],
      )}
<h2>Hva som kan registreres</h2>
<p>For privatpersoner er det ikke regningen eller purringen som registreres, men at saken har gått videre: en stevning til forliksrådet, en begjæring om utlegg, et utlegg eller en åpnet gjeldsforhandling. Les om kostnadene på veien dit på siden om ${H.a('no-inkasso', 'inkasso')}, og om utlegg på siden om ${H.a('no-namsmannen', 'namsmannen')}.</p>
<h2>Slik kontrollerer du opplysningene</h2>
<p>Du har rett til innsyn hos kredittopplysningsforetakene og kan be om en kopi av det som er registrert. Sammenlign datoen for registreringen med fristene i tabellen. Er kravet betalt, er fristen ute, eller bestrider du kravet med en reell begrunnelse, krever du skriftlig at opplysningen slettes. Får du ikke medhold, kan du klage til Datatilsynet, som fører tilsyn med loven.</p>`;
    },
  },
  en: {
    slug: 'payment-remark',
    nav: 'Payment remark',
    card: 'When a Norwegian payment remark is deleted and what stops it.',
    title: 'Betalingsanmerkning in Norway 2026: when is it deleted?',
    description: 'Betalingsanmerkning in Norway 2026: find the last date a payment remark may be used. Four years by statute, at once when settled, plus notice and dispute rules.',
    h1: 'Betalingsanmerkning in Norway: when does it go?',
    intro: 'Calculator for betalingsanmerkning in Norway: choose what has happened to the claim and when the remark was registered. The calculator shows how long it may be used.',
    resume: (H) => {
      const a = H.P.anmerkning; const b = bsp(H);
      return `A betalingsanmerkning is an entry held by a Norwegian credit reference agency showing that a claim against you went unpaid and reached legal recovery. The Credit Information Act sets two limits. <!--ex-->First, an item may not be processed for more than ${H.num(a.ar)} years from its first lawful registration: a remark dated ${H.date(START)} must be gone by ${H.date(b.dato)}.<!--/ex--> Second, once the claim has been settled the entry may no longer be used, however recent it is, so paying removes the remark without any waiting period. That is a real difference from Sweden, where a remark stays for its full term even after payment. An uncollectable claim can stay a further ${H.num(a.nyeSkrittAr)} years if the creditor takes new legal steps. Collection data may be used no sooner than one month after a writ or enforcement request was sent, and a claim you genuinely dispute may not be used at all. You are entitled to advance notice with ${H.num(a.varselDager)} days to ask for a correction.`;
    },
    faqs: (H) => {
      const a = H.P.anmerkning;
      return [
        { q: 'Is a Norwegian payment remark removed when I pay?', a: 'Yes. The Act says that once a claim has been settled, its registration may no longer be used in credit information activity. That holds even if you pay the day after the remark appeared. Ask the creditor or the agency to confirm the settlement in writing, and check with the credit reference agency a few days later that the entry is gone.' },
        { q: 'Can a collection case in Norway cause a remark straight away?', a: 'No. Data about a collection claim against a private person may not be used until one month after the collection agency sent a writ or a request for legal recovery. A collection notice or a payment demand alone creates no remark. Paying, or raising objections, before the case reaches the conciliation board or the namsfogd avoids registration.' },
        { q: 'What if I dispute the debt behind a Norwegian remark?', a: 'Collection data from a disputed claim must not be used. A claim counts as disputed when you have objections to it, unless they are obviously unfounded. Write to both the creditor and the credit reference agency, explain why you disagree, and ask for the entry to be blocked or deleted while the dispute is unresolved.' },
        { q: 'Will I be warned before a remark is registered in Norway?', a: `Yes. The credit reference agency must send you advance notice and invite you to ask for a correction within ${H.num(a.varselDager)} days of receiving it. As a rule the data cannot be used until that period has passed. Read the notice carefully: this is the moment to stop a wrong entry or to pay before it takes effect.` },
        { q: 'Why is my Norwegian remark older than four years?', a: `There are two possible reasons. Attachments and other enforcement measures on a home or movables may stay as long as they are recorded in the public register, such as the land register. And a claim that could not be collected may be used for ${H.num(a.nyeSkrittAr)} more years if the creditor has taken new legal steps. Otherwise you can demand deletion.` },
      ];
    },
    body: (H) => {
      const a = H.P.anmerkning;
      return `<h2>Betalingsanmerkning in Norway: what the Act allows</h2>
<p>The ${H.src('kredittopplysningsloven', 'Credit Information Act (kredittopplysningsloven)')} decides which data a credit reference agency may use about you and for how long. The main rule in section 21 is ${H.num(a.ar)} years from first lawful registration. Section 24 makes an exception in your favour: a settled claim must go. Section 22 works the other way, for enforcement measures recorded in public registers and for claims where the creditor has taken new legal steps.</p>
${H.table(
        ['Situation', 'How long the entry may be used'],
        [
          ['Claim not paid', `${H.num(a.ar)} years from registration`],
          ['Claim settled', 'no longer, from settlement'],
          ['Not paid, new legal steps', `a further ${H.num(a.nyeSkrittAr)} years`],
          ['Attachment registered on home or movables', 'as long as it is in the register'],
        ],
      )}
<h2>What can be registered</h2>
<p>For private persons it is not the invoice or the reminder that is recorded but the fact that the case moved on: a writ to the conciliation board, a request for attachment, an attachment, or opened debt-settlement negotiations. The costs along the way are on the page about ${H.a('no-inkasso', 'inkasso fees')}, and attachment is explained under ${H.a('no-namsmannen', 'namsmannen')}.</p>
<h2>How to check your file</h2>
<p>You have a right of access and can ask each credit reference agency for a copy of what it holds. Compare the registration date with the periods in the table. If the claim is paid, the period has run out, or you dispute the claim on real grounds, demand deletion in writing. If that fails, you can complain to Datatilsynet, the Norwegian Data Protection Authority, which supervises the Act.</p>`;
    },
  },
});
