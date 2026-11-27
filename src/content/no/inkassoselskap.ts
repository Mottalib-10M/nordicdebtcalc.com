import { defineGuide, type Helpers } from '../../lib/guide-types';

const DAGER = 20;
const bsp = (H: Helpers) => H.M.tungtOm(DAGER, H.ex.debt);

export default defineGuide({
  id: 'no-inkassoselskap',
  pays: 'no',
  rubrique: 'fees',
  order: 125,
  mini: 'no-inkassoselskap',
  related: ['no-inkasso', 'no-betalingsanmerkning', 'no-namsmannen', 'no-gjeldsordning'],
  sources: ['inkassoloven', 'inkassoforskriften'],
  local: {
    slug: 'inkassoselskap',
    nav: 'Brev fra inkassoselskap',
    card: 'Fristene i inkassobrevene, og dagen salæret dobles.',
    title: 'Inkassoselskap 2026: frister i brevene og når salæret dobles',
    description: 'Inkassoselskap 2026: Se hvor mange dager du har igjen før lett salær blir tungt, og hva det koster. Fristene for inkassovarsel og betalingsoppfordring.',
    h1: 'Inkassoselskap: Hvor lenge kan du vente før det blir dyrere?',
    intro: 'Brev fra et inkassoselskap? Skriv inn kravet og hvor mange dager det er siden betalingsoppfordringen ble sendt. Kalkulatoren viser dagene som er igjen før salæret dobles.',
    resume: (H) => {
      const k = H.P.inkasso; const b = bsp(H);
      return `Et inkassoselskap må følge en bestemt rekkefølge før det kan gå til rettslig inndriving. Først skal du ha fått et skriftlig inkassovarsel, sendt etter forfall, med minst ${H.num(k.ventedager)} dagers betalingsfrist. Deretter kommer betalingsoppfordringen, som også skal gi deg minst ${H.num(k.ventedager)} dager til enten å betale eller komme med innsigelser. Så lenge du er innenfor denne fristen og de neste ${H.num(k.tungtDager)} dagene, gjelder lett salær. Oversitter du fristen i betalingsoppfordringen med mer enn ${H.num(k.tungtDager)} dager, kan selskapet kreve tungt salær, som er det dobbelte. Med lovens korteste frister skjer det ${H.num(b.grense + 1)} dager etter at oppfordringen ble sendt. <!--ex-->For et krav på ${H.kr(H.ex.debt)} betyr det at salæret går fra høyst ${H.kr(b.lett)} til høyst ${H.kr(b.tung)}. Er det ${DAGER} dager siden brevet ble sendt, har du ${H.num(b.dagerIgjen)} dager igjen.<!--/ex--> Selskapet kan ikke starte rettslig inndriving før fristene er ute og det har vurdert om kravet er rettmessig.`;
    },
    faqs: (H) => {
      const k = H.P.inkasso;
      return [
        { q: 'Hva må stå i en betalingsoppfordring?', a: `Betalingsoppfordringen skal være skriftlig og oppgi kreditors navn, hva kravet gjelder, og hvor stort det er. Den skal gi deg minst ${H.num(k.ventedager)} dager til å betale eller komme med innsigelser, og opplyse om at manglende betaling kan føre til flere kostnader og rettslig inndriving. Mangler noe av dette, kan du påpeke feilen, og kostnadene kan falle bort.` },
        { q: 'Hva er god inkassoskikk?', a: 'Inkassoloven krever at inkasso drives i samsvar med god inkassoskikk. Det er i strid med loven å bruke metoder som utsetter noen for urimelig påtrykk, skade eller ulempe. Gjentatte telefoner til arbeidsplassen eller trusler om tiltak selskapet ikke har rett til, er eksempler du kan klage på. Brudd kan føre til at du ikke skal betale inkassokostnadene.' },
        { q: 'Kan inkassoselskapet gå rett til namsfogden?', a: 'Nei. Før rettslig inndriving starter, må selskapet ha sendt deg en betalingsoppfordring, fristen i den må være ute, og selskapet må ha vurdert om kravet er rettmessig. Har det gått mer enn seks måneder siden den siste betalingsoppfordringen, kreves det en ny før saken kan sendes til forliksrådet eller namsfogden.' },
        { q: 'Lønner det seg å betale litt av kravet?', a: 'Salæret regnes etter kravets størrelse, og renten løper bare på det som står ubetalt. En delbetaling reduserer derfor renten med en gang. Avtal skriftlig hvordan betalingen skal føres, slik at den går til hovedkravet og ikke bare til kostnader. Er du uenig i gebyr eller salær, betaler du hovedkravet og bestrider resten.' },
        { q: 'Blir inkassoloven erstattet av en ny lov?', a: 'Stortinget vedtok en ny inkassolov i mai 2026, men den trer først i kraft når Kongen bestemmer, og datoen var ikke fastsatt da denne siden sist ble kontrollert. Inntil videre gjelder inkassoloven av 1988 med forskrift, og det er disse reglene og satsene kalkulatoren bruker. Siden blir oppdatert når den nye loven trer i kraft.' },
      ];
    },
    body: (H) => {
      const k = H.P.inkasso; const b = bsp(H);
      return `<h2>Inkassoselskap: brevene i riktig rekkefølge</h2>
${H.table(
        ['Brev', 'Korteste frist', 'Høyeste kostnad for deg'],
        [
          ['Purring fra kreditor', `sendes tidligst ${H.num(k.ventedager)} dager etter forfall`, H.kr(H.M.purregebyr())],
          ['Inkassovarsel', `${H.num(k.ventedager)} dager til å betale`, H.kr(H.M.purregebyr())],
          ['Betalingsoppfordring fra inkassoselskapet', `${H.num(k.ventedager)} dager til å betale eller protestere`, `lett salær, ${H.kr(b.lett)} i eksemplet`],
          [`Mer enn ${H.num(k.tungtDager)} dager over fristen`, '', `tungt salær, ${H.kr(b.tung)} i eksemplet`],
        ],
      )}
<p>Fristene står i ${H.src('inkassoloven', 'inkassoloven §§ 9 og 10')}, og satsene i ${H.src('inkassoforskriften', 'inkassoforskriften')}. Fristen regnes fra den dagen brevet ble sendt, ikke fra du mottok det. En betaling regnes som betalt i tide når betalingsoppdraget er levert til banken før fristen er ute.</p>
<h2>Når du er uenig</h2>
<p>Betalingsoppfordringen gir deg to valg: betale eller komme med innsigelser. Skriv til selskapet innen fristen og forklar hva du er uenig i. Var det rimelig grunn til å få innsigelsen vurdert, kan kostnadene ikke kreves av deg, og et omtvistet krav skal heller ikke gi ${H.a('no-betalingsanmerkning', 'betalingsanmerkning')}.</p>
<h2>Etter tungt salær</h2>
<p>Betaler du fortsatt ikke, kan kreditor gå til forliksrådet eller be namsfogden om utlegg. Da kommer rettsgebyr i tillegg, og kravet kan ende som ${H.a('no-namsmannen', 'trekk i lønnen')}. Hele regnestykket med rente finner du på siden om ${H.a('no-inkasso', 'hva inkasso koster')}.</p>`;
    },
  },
  en: {
    slug: 'collection-agency-deadlines',
    nav: 'Agency letters',
    card: 'The deadlines in Norwegian collection letters and when the fee doubles.',
    title: 'Inkassoselskap in Norway 2026: deadlines and fee doubling',
    description: 'Inkassoselskap in Norway 2026: see how many days remain before the light collection fee becomes the heavy one, and the minimum deadlines in each letter.',
    h1: 'Inkassoselskap in Norway: how long before it costs more?',
    intro: 'Calculator for inkassoselskap in Norway: enter the claim and the days since the payment demand was sent. The calculator shows the days left before the fee doubles.',
    resume: (H) => {
      const k = H.P.inkasso; const b = bsp(H);
      return `An inkassoselskap, a Norwegian collection agency, has to follow a set order before it can turn to legal recovery. You must first have had a written collection notice (inkassovarsel), sent after the due date, giving at least ${H.num(k.ventedager)} days to pay. Next comes the payment demand (betalingsoppfordring), which again must give at least ${H.num(k.ventedager)} days either to pay or to object. During that period and the following ${H.num(k.tungtDager)} days the light fee applies. If you overrun the deadline in the payment demand by more than ${H.num(k.tungtDager)} days, the agency may charge the heavy fee, which is double. On the shortest statutory deadlines that happens ${H.num(b.grense + 1)} days after the demand was sent. <!--ex-->For a claim of ${H.kr(H.ex.debt)} the fee then goes from at most ${H.kr(b.lett)} to at most ${H.kr(b.tung)}. If the letter was sent ${DAGER} days ago, you have ${H.num(b.dagerIgjen)} days left.<!--/ex--> The agency may not start legal recovery until the deadlines have passed and it has considered whether the claim is justified.`;
    },
    faqs: (H) => {
      const k = H.P.inkasso;
      return [
        { q: 'What must a Norwegian payment demand contain?', a: `A betalingsoppfordring must be in writing and state the creditor’s name, what the claim concerns and its size. It must give you at least ${H.num(k.ventedager)} days to pay or to raise objections, and warn that non-payment can lead to further costs and legal recovery. If any of this is missing, point it out: the costs may fall away.` },
        { q: 'What counts as good collection practice in Norway?', a: 'The Debt Collection Act requires collection to follow good collection practice (god inkassoskikk). Methods that expose anyone to unreasonable pressure, harm or inconvenience breach the Act. Repeated calls to your workplace, or threats of measures the agency has no right to take, are examples you can complain about. A breach can mean you do not owe the collection costs.' },
        { q: 'Can a Norwegian agency go straight to the enforcement officer?', a: 'No. Before legal recovery starts, the agency must have sent you a payment demand, its deadline must have passed, and the agency must have considered whether the claim is justified. If more than six months have gone by since the last payment demand, a new one is needed before the case can go to the conciliation board or the namsfogd.' },
        { q: 'Is a part payment worthwhile on a Norwegian collection claim?', a: 'The fee depends on the size of the claim, and interest only runs on what remains unpaid, so a part payment cuts interest at once. Agree in writing how the payment is allocated, so that it reduces the principal and not just costs. If you contest the notice fees or the agency fee, pay the principal and dispute the rest.' },
        { q: 'Is Norway replacing its Debt Collection Act?', a: 'Parliament passed a new Debt Collection Act in May 2026, but it enters into force only when the King decides, and no date had been set when this page was last checked. Until then the 1988 Act and its regulations apply, and the calculator uses those rules and rates. The page will be updated when the new Act takes effect.' },
      ];
    },
    body: (H) => {
      const k = H.P.inkasso; const b = bsp(H);
      return `<h2>Inkassoselskap in Norway: the letters in order</h2>
${H.table(
        ['Letter', 'Shortest deadline', 'Most it can cost you'],
        [
          ['Reminder from the creditor', `sent ${H.num(k.ventedager)} days after the due date at the earliest`, H.kr(H.M.purregebyr())],
          ['Collection notice (inkassovarsel)', `${H.num(k.ventedager)} days to pay`, H.kr(H.M.purregebyr())],
          ['Payment demand from the agency', `${H.num(k.ventedager)} days to pay or object`, `light fee, ${H.kr(b.lett)} in the example`],
          [`More than ${H.num(k.tungtDager)} days past that deadline`, '', `heavy fee, ${H.kr(b.tung)} in the example`],
        ],
      )}
<p>The deadlines are in ${H.src('inkassoloven', 'sections 9 and 10 of the Debt Collection Act (inkassoloven)')} and the amounts in the ${H.src('inkassoforskriften', 'Debt Collection Regulations')}. Time runs from the day the letter was sent, not the day you received it. A payment is in time if the payment order reached the bank before the deadline expired.</p>
<h2>If you disagree</h2>
<p>The payment demand gives you two options: pay or object. Write to the agency within the deadline and say what you dispute. Where there was reasonable cause to have the objection examined, the costs cannot be charged to you, and a disputed claim must not lead to a ${H.a('no-betalingsanmerkning', 'payment remark')} either.</p>
<h2>After the heavy fee</h2>
<p>If you still do not pay, the creditor can go to the conciliation board or ask the namsfogd for attachment. Court fees are then added, and the claim can end as a ${H.a('no-namsmannen', 'deduction from your pay')}. The full sum with interest is on the page about ${H.a('no-inkasso', 'what inkasso costs')}.</p>`;
    },
  },
});
