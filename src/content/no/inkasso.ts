import { defineGuide, type Helpers } from '../../lib/guide-types';

const DAGER = 60;
const bsp = (H: Helpers, tungt = false) => H.M.inkassoKostnad({ krav: H.ex.debt, dager: DAGER, tungt, purringer: 1, dag: H.today });
const tabell = (H: Helpers) => {
  const k = H.P.inkasso; const nb = H.lang === 'nb';
  return H.table(
    nb ? ['Hovedkrav til og med', 'Lett salær', 'Tungt salær'] : ['Principal up to', 'Light fee', 'Heavy fee'],
    k.salaer.map((t: { til: number; lett: number; tungt: number }, i: number) => [i === k.salaer.length - 1 ? (nb ? `over ${H.kr(k.salaer[i - 1].til)}` : `over ${H.kr(k.salaer[i - 1].til)}`) : H.kr(t.til), H.kr(t.lett * k.sats, 2), H.kr(t.tungt * k.sats, 2)]),
    nb ? `Maksimalt inkassosalær for forbrukere, inkassosats ${H.kr(k.sats)}` : `Maximum collection fee for consumers, base rate ${H.kr(k.sats)}`, ['l', 'r', 'r'],
  );
};

export default defineGuide({
  id: 'no-inkasso',
  pays: 'no',
  rubrique: 'fees',
  order: 120,
  mini: 'no-inkasso',
  related: ['no-inkassoselskap', 'no-betalingsanmerkning', 'no-namsmannen', 'no-gjeldsordning'],
  sources: ['inkassoforskriften', 'inkassoloven', 'forsinkelsesrenteloven'],
  local: {
    slug: 'inkasso',
    nav: 'Hva inkasso koster',
    card: 'Høyeste salær, gebyr og forsinkelsesrente på et ubetalt krav.',
    title: 'Inkasso 2026: salær, purregebyr og forsinkelsesrente i dag',
    description: 'Inkasso 2026: Regn ut hva et ubetalt krav høyst kan koste med purregebyr, lett eller tungt inkassosalær og forsinkelsesrente. Maksimalsatsene fra forskriften.',
    h1: 'Inkasso: Hva kan et ubetalt krav koste deg?',
    intro: 'Har et krav gått til inkasso? Skriv inn beløpet og hvor mange dager som har gått siden forfall. Kalkulatoren viser det høyeste beløpet som kan kreves av deg i dag.',
    resume: (H) => {
      const k = H.P.inkasso; const l = bsp(H); const t = bsp(H, true);
      return `Inkasso gir kreditor rett til å kreve tre ting i tillegg til selve kravet, og alle har et tak. For en purring eller et inkassovarsel som sendes tidligst ${H.num(k.ventedager)} dager etter forfall, kan det kreves ${H.kr(H.M.purregebyr())}, som er en tjuedel av inkassosatsen på ${H.kr(k.sats)}. <!--ex-->Når et inkassoselskap har overtatt saken, kommer salæret: for en forbruker høyst ${H.kr(l.salaer)} for et krav på ${H.kr(H.ex.debt)}, og det dobbelte, ${H.kr(t.salaer)}, hvis du ikke betaler innen ${H.num(k.tungtDager)} dager etter fristen i betalingsoppfordringen. I tillegg løper forsinkelsesrente, som fra ${H.today >= '2027-01-01' ? '1. januar 2027' : '1. juli 2026'} er ${H.pct(l.rentesats, 2)} i året. Et krav på ${H.kr(H.ex.debt)} som er ${DAGER} dager forsinket, koster dermed høyst ${H.kr(l.totalt)} med ett gebyr og lett salær.<!--/ex--> Hadde du innsigelser som det var rimelig grunn til å få vurdert, kan kostnadene ikke kreves av deg.`;
    },
    faqs: (H) => {
      const k = H.P.inkasso;
      return [
        { q: 'Hvor mange purregebyr kan kreves for samme krav?', a: `Forskriften tillater gebyr for enten to purringer og én betalingsoppfordring, eller én purring, ett inkassovarsel og én betalingsoppfordring. Hvert varsel må være sendt minst ${H.num(k.ventedager)} dager etter forfall, og det andre gebyret forutsetter at du har oversittet en frist på minst ${H.num(k.ventedager)} dager i det første. Betalingsoppfordring fra kreditor selv gir tre tjuedeler av satsen, ${H.kr(H.M.oppfordringsgebyr())}.` },
        { q: 'Må jeg betale salær hvis jeg er uenig i kravet?', a: 'Ikke uten videre. Etter inkassoloven kan kostnadene ikke kreves av deg når du hadde innsigelser som det var rimelig grunn til å få vurdert før inndrivingen startet. Send innsigelsen skriftlig og forklar hvorfor. Kostnadene faller også bort når inkassoselskapet har brutt god inkassoskikk eller reglene om varsel og betalingsoppfordring.' },
        { q: 'Kommer merverdiavgift i tillegg til inkassosalæret?', a: 'Bare i noen saker. Maksimalsatsene økes med et beløp som tilsvarer den vanlige satsen for merverdiavgift (moms) når hele eller mer enn halvparten av kravet ikke stammer fra avgiftspliktig virksomhet, for eksempel et lån eller et forsikringskrav. I andre saker skal det ikke legges merverdiavgift på det salæret du betaler.' },
        { q: 'Hva koster en avdragsordning hos inkassoselskapet?', a: `Avtaler dere en nedbetaling med mer enn fire avdrag, kan maksimalsalæret økes med ${H.num(k.avdragTillegg, 1)} ganger inkassosatsen, altså ${H.kr(k.avdragTillegg * k.sats)}. Tillegget gjelder ikke når saken allerede er brakt inn for forliksrådet, tingretten eller namsmyndighetene. Spør derfor hva ordningen koster før du godtar den, og vurder færre og større avdrag hvis du har mulighet.` },
        { q: 'Hvor høy er forsinkelsesrenten nå?', a: `Forsinkelsesrenten fastsettes hvert halvår og skal svare til Norges Banks styringsrente per 1. januar og 1. juli, pluss minst åtte prosentpoeng. Fra ${H.today >= '2027-01-01' ? '1. januar 2027' : '1. juli 2026'} er satsen ${H.pct(H.M.forsinkelsesrente(H.today), 2)} i året. Renten regnes av det ubetalte kravet, dag for dag, og ikke av gebyrer og salær. Betaler du hovedkravet, stanser renten.` },
      ];
    },
    body: (H) => {
      const k = H.P.inkasso; const l = bsp(H);
      return `<h2>Inkasso: maksimalsatsene for salær</h2>
${tabell(H)}
<p>Satsene følger av ${H.src('inkassoforskriften', 'inkassoforskriften §§ 2-2 og 2-3')} og gjelder når du pådro deg gjelden som forbruker. For næringsdrivende er taket ${H.num(k.naeringFaktor, 1)} ganger høyere. Salæret er en øvre grense for hva kreditor kan kreve av deg, ikke en fast pris.</p>
<h2>Gebyr før saken går til inkasso</h2>
<p>Før et inkassoselskap kan kreve salær, skal du ha fått et inkassovarsel med minst ${H.num(k.ventedager)} dagers frist, og deretter en betalingsoppfordring med like lang frist. Det følger av ${H.src('inkassoloven', 'inkassoloven §§ 9 og 10')}. Gebyret for hvert varsel er ${H.kr(H.M.purregebyr())}, avrundet til nærmeste krone.</p>
<h2>Forsinkelsesrenten</h2>
<p>${H.src('forsinkelsesrenteloven', 'Forsinkelsesrenteloven § 3')} knytter renten til styringsrenten. I eksemplet gir ${DAGER} dager ${H.kr(l.rente, 2)} i rente på ${H.kr(H.ex.debt)}. Standardkompensasjonen på ${H.kr(H.M.forsinkelsesrenteSats(H.today).standardkompensasjon!)} gjelder bare mellom næringsdrivende og kan ikke kreves av en forbruker.</p>
<h2>Hva du bør gjøre</h2>
<p>Betal hovedkravet så tidlig som mulig, også om du er uenig i gebyrene: Da stanser renten, og du kan bestride resten skriftlig. Siden om ${H.a('no-inkassoselskap', 'inkassoselskap')} viser hvor mange dager du har igjen før salæret dobles.</p>`;
    },
  },
  en: {
    slug: 'debt-collection-fees',
    nav: 'Collection costs',
    card: 'Maximum collection fee, notice fees and late interest in Norway.',
    title: 'Inkasso in Norway 2026: maximum fees and late interest',
    description: 'Inkasso in Norway 2026: work out the most an unpaid claim can cost with notice fees, the light or heavy collection fee and statutory late-payment interest.',
    h1: 'Inkasso in Norway: what can an unpaid claim cost?',
    intro: 'Calculator for inkasso in Norway: enter the claim and the number of days since it fell due. The calculator shows the most that can be charged to you today.',
    resume: (H) => {
      const k = H.P.inkasso; const l = bsp(H); const t = bsp(H, true);
      return `Inkasso, debt collection in Norway, lets the creditor recover three things on top of the claim, each with a ceiling. A reminder or collection notice sent no earlier than ${H.num(k.ventedager)} days after the due date may carry a fee of ${H.kr(H.M.purregebyr())}, one twentieth of the base rate (inkassosats) of ${H.kr(k.sats)}. <!--ex-->Once a collection agency has the case, its fee (salær) is added: for a consumer at most ${H.kr(l.salaer)} on a claim of ${H.kr(H.ex.debt)}, and twice that, ${H.kr(t.salaer)}, if you have not paid within ${H.num(k.tungtDager)} days of the deadline in the payment demand. Late-payment interest also runs, at ${H.pct(l.rentesats, 2)} a year from ${H.today >= '2027-01-01' ? '1 January 2027' : '1 July 2026'}. A claim of ${H.kr(H.ex.debt)} that is ${DAGER} days late therefore costs at most ${H.kr(l.totalt)} with one notice fee and the light fee.<!--/ex--> If you raised objections that there was reasonable cause to have examined, the costs cannot be charged to you at all.`;
    },
    faqs: (H) => {
      const k = H.P.inkasso;
      return [
        { q: 'How many reminder fees are allowed for one claim in Norway?', a: `The regulations allow fees for either two reminders and one payment demand, or one reminder, one collection notice and one payment demand. Each notice must be sent at least ${H.num(k.ventedager)} days after the due date, and the second fee requires that you missed a deadline of at least ${H.num(k.ventedager)} days in the first. A payment demand sent by the creditor itself carries three twentieths of the base rate, ${H.kr(H.M.oppfordringsgebyr())}.` },
        { q: 'Do I owe the Norwegian collection fee if I dispute the claim?', a: 'Not automatically. Under the Debt Collection Act, costs cannot be recovered where you had objections that there was reasonable cause to have examined before collection began. Put the objection in writing and explain it. Costs also fall away where the agency has breached good collection practice or the rules on notices and payment demands.' },
        { q: 'Is VAT added to a collection fee in Norway?', a: 'Only in some cases. The maximum amounts are increased by the general VAT rate where all or more than half of the claim does not arise from VAT-liable business, for example a loan or an insurance claim. In other cases no VAT is to be added to the fee you pay.' },
        { q: 'What does an instalment plan with a Norwegian agency cost?', a: `If you agree a repayment plan with more than four instalments, the maximum fee may rise by ${H.num(k.avdragTillegg, 1)} times the base rate, that is ${H.kr(k.avdragTillegg * k.sats)}. The increase does not apply once the case has been taken to the conciliation board, the district court or the enforcement authorities. Ask what the plan costs before accepting it.` },
        { q: 'What is the late-payment interest rate in Norway now?', a: `The rate is fixed every half-year and must equal Norges Bank’s policy rate on 1 January and 1 July plus at least eight percentage points. From ${H.today >= '2027-01-01' ? '1 January 2027' : '1 July 2026'} it is ${H.pct(H.M.forsinkelsesrente(H.today), 2)} a year. Interest is charged day by day on the unpaid claim, not on fees. Paying the principal stops it.` },
      ];
    },
    body: (H) => {
      const k = H.P.inkasso; const l = bsp(H);
      return `<h2>Inkasso in Norway: the fee ceilings</h2>
${tabell(H)}
<p>The amounts follow from ${H.src('inkassoforskriften', 'sections 2-2 and 2-3 of the Debt Collection Regulations')} and apply where you incurred the debt as a consumer. For businesses the ceiling is ${H.num(k.naeringFaktor, 1)} times higher. The fee is an upper limit on what the creditor may recover from you, not a fixed price.</p>
<h2>Notice fees before collection starts</h2>
<p>Before an agency can charge its fee you must have received a collection notice giving at least ${H.num(k.ventedager)} days, then a payment demand with the same minimum period, as ${H.src('inkassoloven', 'sections 9 and 10 of the Debt Collection Act')} require. Each notice fee is ${H.kr(H.M.purregebyr())}, rounded to the nearest krone.</p>
<h2>Late-payment interest</h2>
<p>${H.src('forsinkelsesrenteloven', 'Section 3 of the Late Payment Interest Act')} ties the rate to the policy rate. In the example, ${DAGER} days produce ${H.kr(l.rente, 2)} of interest on ${H.kr(H.ex.debt)}. The standard compensation of ${H.kr(H.M.forsinkelsesrenteSats(H.today).standardkompensasjon!)} applies between businesses only and can never be claimed from a consumer.</p>
<h2>What to do</h2>
<p>Pay the principal as early as you can, even if you contest the fees: interest stops, and you can dispute the rest in writing. The page on ${H.a('no-inkassoselskap', 'Norwegian collection agencies')} shows how many days remain before the fee doubles.</p>`;
    },
  },
});
