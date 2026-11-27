import { defineGuide, type Helpers } from '../../lib/guide-types';

const START = '2026-03-01';
const bsp = (H: Helpers) => H.M.rki({ offentlig: false, belob: H.ex.debt, grundlag: true, dato: START });

export default defineGuide({
  id: 'dk-rki',
  pays: 'dk',
  rubrique: 'records',
  order: 230,
  mini: 'dk-rki',
  related: ['dk-inkasso', 'dk-gaeldssanering', 'dk-fogedretten'],
  sources: ['databeskyttelsesloven'],
  local: {
    slug: 'rki',
    nav: 'RKI',
    card: 'Hvornår du kan blive registreret, og hvornår du senest slettes.',
    title: 'RKI 2026: hvornår kan du blive registreret og slettet igen?',
    description: 'RKI 2026: tjek, om din gæld må indberettes til et kreditoplysningsbureau, beløbsgrænserne for privat og offentlig gæld, og datoen, hvor du senest skal slettes.',
    h1: 'RKI: kan du blive registreret, og hvor længe?',
    intro: 'Beregner for RKI: vælg kreditor, og indtast gælden. Beregneren viser, om gælden må indberettes til et kreditoplysningsbureau, og hvornår oplysningen senest skal væk.',
    resume: (H) => {
      const r = H.P.rki; const b = bsp(H);
      return `RKI er det mest kendte danske register over dårlige betalere og drives af et privat kreditoplysningsbureau. Hvad der må stå i det, afgøres af databeskyttelsesloven. Gæld til en privat kreditor må kun videregives, hvis du skylder mere end ${H.kr(r.privatGraense)} til den samme kreditor, og kreditor enten har din skriftlige erkendelse af en forfalden gæld eller har taget retslige skridt mod dig. Offentlige myndigheder må indberette, når den samlede forfaldne gæld overstiger ${H.kr(r.offentligGraense)}, og tidligst ${H.num(r.offentligVarselUger)} uger efter at du har fået skriftlig besked. Oplysninger, der taler imod din kreditværdighed, må ikke behandles, når de er mere end ${H.num(r.ar)} år gamle, medmindre de åbenbart er afgørende for bedømmelsen. <!--ex-->En gæld fra ${H.date(START)} må altså som udgangspunkt ikke optræde efter ${H.date(b.slettes)}.<!--/ex--> En endeligt godkendt gældssanering må slet ikke videregives. Er du uenig i gælden, og har kreditor hverken din erkendelse eller en dom, opfylder indberetningen ikke lovens betingelser.`;
    },
    faqs: (H) => {
      const r = H.P.rki;
      return [
        { q: 'Kan jeg komme i RKI for en lille regning?', a: `Ikke hvis du skylder ${H.kr(r.privatGraense)} eller mindre til den pågældende kreditor: loven kræver, at du skylder samme kreditor mere end det beløb. Derudover skal du enten skriftligt have erkendt gælden som forfalden, eller kreditor skal have taget retslige skridt, for eksempel et betalingspåkrav. Flere små regninger hos samme kreditor lægges sammen.` },
        { q: 'Hvad betyder det, at jeg har erkendt gælden skriftligt?', a: 'Det betyder, at du på skrift har bekræftet, at du skylder beløbet, og at det er forfaldent, altså skulle have været betalt, for eksempel ved at underskrive en afdragsaftale eller et frivilligt forlig. En faktura, du ikke har reageret på, er ikke en erkendelse. Læs derfor altid, hvad du skriver under på, når et inkassobureau tilbyder en afdragsordning.' },
        { q: 'Hvornår må det offentlige indberette mig til RKI?', a: `Når din samlede forfaldne gæld til det offentlige overstiger ${H.kr(r.offentligGraense)}, og lovens øvrige betingelser er opfyldt. Myndigheden skal først give dig skriftlig besked, og indberetningen må tidligst ske ${H.num(r.offentligVarselUger)} uger senere. Brug ugerne: betaler du, eller indgår du en aftale om afdrag, som du overholder, kan indberetningen undgås.` },
        { q: 'Bliver jeg slettet fra RKI, når jeg betaler?', a: `Loven sætter kun den yderste grænse på ${H.num(r.ar)} år. Kreditoplysningsbureauer arbejder desuden under en tilladelse fra Datatilsynet med vilkår, som vi ikke har kunnet læse i den officielle kilde, og derfor gengiver vi dem ikke her. Bed kreditor bekræfte betalingen skriftligt, og spørg bureauet direkte, hvornår registreringen fjernes.` },
        { q: 'Hvordan ser jeg, hvad der står om mig?', a: 'Du har efter databeskyttelsesforordningen ret til indsigt i de oplysninger, et kreditoplysningsbureau behandler om dig. Skriv til bureauet og bed om en kopi. Er en oplysning forkert, for gammel eller indberettet uden grundlag, kan du kræve den rettet eller slettet, og du kan klage til Datatilsynet, hvis bureauet afviser.' },
      ];
    },
    body: (H) => {
      const r = H.P.rki;
      return `<h2>RKI og loven: hvem må indberette hvad</h2>
${H.table(
        ['Kreditor', 'Beløbsgrænse', 'Yderligere betingelse'],
        [
          ['Privat kreditor', `over ${H.kr(r.privatGraense)} til samme kreditor`, 'skriftlig erkendelse af forfalden gæld eller retslige skridt'],
          ['Offentlig myndighed', `samlet forfalden gæld over ${H.kr(r.offentligGraense)}`, `skriftlig besked og ${H.num(r.offentligVarselUger)} ugers frist`],
        ],
      )}
<p>Betingelserne står i ${H.src('databeskyttelsesloven', 'databeskyttelsesloven')}: § 21 for private kreditorer og §§ 16 og 17 for offentlige myndigheder. § 20 bestemmer, at et kreditoplysningsbureau kun må behandle oplysninger, der har betydning for bedømmelsen af økonomisk soliditet og kreditværdighed.</p>
<h2>Fem år er den yderste grænse</h2>
<p>Efter § 20, stk. 3, må oplysninger, der taler imod kreditværdighed, ikke behandles, når de er mere end ${H.num(r.ar)} år gamle, medmindre det i det enkelte tilfælde er åbenbart, at oplysningen er af afgørende betydning. Beregneren regner fristen fra den måned, du vælger.</p>
<h2>Gældssanering og RKI</h2>
<p>Loven siger udtrykkeligt, at oplysning om endeligt godkendt gældssanering ikke må videregives. Det er en af grundene til, at ${H.a('dk-gaeldssanering', 'gældssanering')} kan være en reel ny start.</p>
<h2>Sådan undgår du registreringen</h2>
<p>Reagér på rykkerne. Er du uenig i kravet, så skriv det til kreditor, og lad være med at underskrive en erkendelse af en gæld, du bestrider. Er du enig, så betal eller lav en aftale, før kreditor går til ${H.a('dk-fogedretten', 'fogedretten')}. Hvad rykkere og inkasso højst må koste, kan du regne ud på siden om ${H.a('dk-inkasso', 'inkasso')}.</p>`;
    },
  },
  en: {
    slug: 'rki-credit-register',
    nav: 'RKI register',
    card: 'When a debt may be reported to RKI in Denmark and for how long.',
    title: 'RKI in Denmark 2026: when can you be listed, and removed?',
    description: 'RKI in Denmark 2026: check whether a debt may be reported to a credit reference agency, the thresholds for private and public debt and the latest removal date.',
    h1: 'RKI in Denmark: can you be listed, and for how long?',
    intro: 'Calculator for RKI in Denmark: choose the creditor and enter the debt. The calculator shows whether it may be reported to a credit reference agency and until when.',
    resume: (H) => {
      const r = H.P.rki; const b = bsp(H);
      return `RKI is Denmark’s best-known register of bad payers and is run by a private credit reference agency. What it may contain is decided by the Danish Data Protection Act (databeskyttelsesloven). A private creditor’s claim may be disclosed only if you owe more than ${H.kr(r.privatGraense)} to that same creditor and the creditor either holds your written acknowledgment of an overdue debt or has taken legal steps against you. Public authorities may report once your total overdue debt exceeds ${H.kr(r.offentligGraense)}, and no sooner than ${H.num(r.offentligVarselUger)} weeks after giving you written notice. Information that counts against your creditworthiness may not be processed once it is more than ${H.num(r.ar)} years old, unless it is obviously decisive for the assessment. <!--ex-->A debt from ${H.date(START)} should therefore not appear after ${H.date(b.slettes)}.<!--/ex--> A finally approved debt relief order may not be disclosed at all. If you dispute the debt and the creditor has neither your acknowledgment nor a judgment, reporting does not meet the statutory conditions.`;
    },
    faqs: (H) => {
      const r = H.P.rki;
      return [
        { q: 'Can a small bill put me in RKI in Denmark?', a: `Not if you owe ${H.kr(r.privatGraense)} or less to that creditor: the Act requires a debt to the same creditor above that amount. In addition you must have acknowledged the debt in writing as overdue, or the creditor must have taken legal steps such as a payment order. Several small bills with the same creditor are added together.` },
        { q: 'What counts as a written acknowledgment of debt in Denmark?', a: 'It means you have confirmed in writing that you owe the amount and that it is due, for example by signing an instalment agreement or a voluntary settlement. An invoice you did not react to is not an acknowledgment. So always read what you sign when a collection agency offers you a payment plan.' },
        { q: 'When may Danish public authorities report me to RKI?', a: `When your total overdue debt to the public sector exceeds ${H.kr(r.offentligGraense)} and the other statutory conditions are met. The authority must first notify you in writing, and reporting may happen ${H.num(r.offentligVarselUger)} weeks later at the earliest. Use those weeks: paying, or agreeing an instalment plan that you keep to, can prevent the report.` },
        { q: 'Am I removed from RKI in Denmark once I pay?', a: `The Act only sets the outer limit of ${H.num(r.ar)} years. Credit reference agencies also operate under a licence from Datatilsynet, the Danish Data Protection Agency, with conditions we could not read in the official source, so we do not restate them. Ask the creditor to confirm payment in writing and ask the agency when the entry goes.` },
        { q: 'How do I see what a Danish credit agency holds on me?', a: 'Under the General Data Protection Regulation you have a right of access to the data a credit reference agency processes about you. Write to the agency and ask for a copy. If an entry is wrong, too old or reported without a basis, you can demand correction or deletion and complain to Datatilsynet if the agency refuses.' },
      ];
    },
    body: (H) => {
      const r = H.P.rki;
      return `<h2>RKI in Denmark: who may report what</h2>
${H.table(
        ['Creditor', 'Threshold', 'Further condition'],
        [
          ['Private creditor', `over ${H.kr(r.privatGraense)} to the same creditor`, 'written acknowledgment of an overdue debt, or legal steps'],
          ['Public authority', `total overdue debt over ${H.kr(r.offentligGraense)}`, `written notice and a ${H.num(r.offentligVarselUger)}-week wait`],
        ],
      )}
<p>The conditions are in the ${H.src('databeskyttelsesloven', 'Data Protection Act')}: section 21 for private creditors and sections 16 and 17 for public authorities. Section 20 allows a credit reference agency to process only data that matters for judging financial standing and creditworthiness.</p>
<h2>Five years is the outer limit</h2>
<p>Under section 20(3), data that counts against creditworthiness may not be processed once it is more than ${H.num(r.ar)} years old, unless in the individual case it is obviously of decisive importance. The calculator counts from the month you choose.</p>
<h2>Debt relief and RKI</h2>
<p>The Act says in terms that a finally approved debt relief order may not be disclosed. That is one reason why ${H.a('dk-gaeldssanering', 'gældssanering')} can be a real fresh start.</p>
<h2>How to avoid being listed</h2>
<p>React to the reminders. If you disagree with the claim, tell the creditor in writing and do not sign an acknowledgment of a debt you dispute. If you agree, pay or settle before the creditor goes to the ${H.a('dk-fogedretten', 'bailiff’s court')}. The most that reminders and collection may cost is on the page about ${H.a('dk-inkasso', 'inkasso in Denmark')}.</p>`;
    },
  },
});
