import { defineGuide, type Helpers } from '../../lib/guide-types';

const GJELD = (H: Helpers) => H.ex.debt * 20;
const bsp = (H: Helpers) => H.M.gjeldsordning({ netto: H.ex.netPay, gjeld: GJELD(H), voksne: 1, barnAldre: [H.ex.childAge], bolig: H.ex.housing });

export default defineGuide({
  id: 'no-gjeldsordning',
  pays: 'no',
  rubrique: 'relief',
  order: 100,
  mini: 'no-gjeldsordning',
  related: ['no-namsmannen', 'no-betalingsanmerkning', 'no-inkasso', 'no-tvangssalg'],
  sources: ['gjeldsordningsloven', 'livsoppholdsforskrift'],
  local: {
    slug: 'gjeldsordning',
    nav: 'Gjeldsordning',
    card: 'Hva du betaler i fem år, og hvor mye gjeld som slettes.',
    title: 'Gjeldsordning 2026: hva du betaler i fem år og hva slettes',
    description: 'Gjeldsordning 2026: Regn ut hva du betaler til kreditorene hver måned i fem år, hvor mye gjeld som slettes, og når du er ferdig. Etter loven og satsene.',
    h1: 'Gjeldsordning: Hva betaler du, og hva blir slettet?',
    intro: 'Skriv inn inntekt, boutgifter og samlet gjeld. Kalkulatoren viser hva du betaler i gjeldsordningsperioden og hvor mye som slettes til slutt.',
    resume: (H) => {
      const g = H.P.gjeldsordning; const b = bsp(H);
      return `En gjeldsordning er for den som er varig ute av stand til å betale gjelden sin. Du søker hos namsfogden i kommunen der du bor. Blir gjeldsforhandling åpnet, får du ${H.num(g.forhandlingManeder)} måneder der kreditorene ikke kan drive inn kravene, og i den tiden settes det opp et forslag. Perioden er normalt ${H.num(g.planAr)} år. I disse årene beholder du det du med rimelighet trenger til livsopphold, beregnet etter livsoppholdssatsene pluss boutgifter, og alt over det går til kreditorene. Når perioden er over, slettes resten. <!--ex-->For en enslig forelder med ett barn, ${H.kr(H.ex.netPay)} i nettoinntekt, ${H.kr(H.ex.housing)} i boutgifter og ${H.kr(GJELD(H))} i gjeld blir det ${H.kr(b.perManed)} i måneden, ${H.kr(b.totalt)} i alt, og ${H.kr(b.slettes)} blir slettet.<!--/ex--> Bøter fastsatt ved dom og barnebidrag skal dekkes fullt ut. Går ikke kreditorene med på forslaget, kan retten fastsette en tvungen gjeldsordning, som aldri kan vare lenger enn ${H.num(g.maksAr)} år.`;
    },
    faqs: (H) => {
      const g = H.P.gjeldsordning;
      return [
        { q: 'Hvem kan få gjeldsordning?', a: 'Loven krever at du er varig ute av stand til å oppfylle forpliktelsene dine. Det er du når det må antas at du ikke kan betale gjelden fullt ut innen rimelig tid. Kommunen har plikt til å hjelpe deg med å prøve å komme fram til en ordning med kreditorene på egen hånd først. Namsfogden avgjør om gjeldsforhandling åpnes.' },
        { q: 'Hvor lenge varer en gjeldsordning?', a: `Normalt ${H.num(g.planAr)} år, regnet fra åpningen av gjeldsforhandlingen. Ved tvungen gjeldsordning kan retten bare fastsette en annen lengde når det er tungtveiende grunner, for eksempel betydelig studiegjeld. Perioden kan aldri overstige ${H.num(g.maksAr)} år, og mer enn åtte år er forbeholdt helt særegne tilfeller.` },
        { q: 'Kan jeg få gjeldsordning en gang til?', a: `Bare unntaksvis. Har du gjennomført en gjeldsordning, kan det bare i særlige tilfeller åpnes ny gjeldsforhandling før det har gått ${H.num(g.sperreAr)} år. Ble den forrige ordningen opphevet, kreves det som regel at situasjonen din har endret seg. Derfor er det viktig å følge betalingsplanen og melde fra til kreditorene dersom økonomien endrer seg underveis.` },
        { q: 'Hva skjer i gjeldsforhandlingsperioden?', a: `Når namsfogden åpner gjeldsforhandling, starter en periode på ${H.num(g.forhandlingManeder)} måneder med betalingsutsettelse. Kreditorene kan da ikke ta utlegg eller gjennomføre tvangssalg for gjeld som er omfattet, og du skal ikke betale på den gamle gjelden. Selv kan du ikke ta opp ny gjeld uten samtykke fra namsfogden. I perioden utarbeides forslaget som kreditorene tar stilling til.` },
        { q: 'Hvilken gjeld slettes ikke i en gjeldsordning?', a: 'Straffebøter som er fastsatt ved dom, skal dekkes fullt ut, og det samme gjelder som hovedregel barnebidrag. Skatte- og avgiftskrav som oppstår etter at gjeldsforhandlingen ble åpnet, holdes utenfor ordningen og må betales løpende. Beholder du boligen, blir pantegjelden stående opp til boligens verdi pluss ti prosent: Du betaler renter, men ikke avdrag, i perioden.' },
      ];
    },
    body: (H) => {
      const g = H.P.gjeldsordning; const b = bsp(H); const s = H.P.livsopphold;
      return `<h2>Gjeldsordning: vilkår og søknad</h2>
<p>Vilkåret står i ${H.src('gjeldsordningsloven', 'gjeldsordningsloven § 1-3')}: Du må være varig ute av stand til å oppfylle forpliktelsene dine. Søknaden sender du til namsfogden i kommunen der du bor. Du må legge fram en full oversikt over inntekter, utgifter, eiendeler og hver enkelt kreditor. Gjeldsforhandling skal nektes åpnet blant annet når det åpenbart vil virke støtende for andre skyldnere eller samfunnet for øvrig, for eksempel fordi gjelden er helt ny.</p>
<h2>Hva du beholder</h2>
<p>Etter § 4-3 kan du beholde så mye av inntekten at det dekker det du med rimelighet trenger til livsopphold for deg selv og dem du forsørger. Utgangspunktet er de samme satsene som ved ${H.a('no-namsmannen', 'utleggstrekk')}, fastsatt i ${H.src('livsoppholdsforskrift', 'forskriften om livsoppholdssatser')}: ${H.kr(s.enslig)} for en enslig, tillegg for barn, og boutgifter i tillegg. I eksemplet beholder forelderen ${H.kr(b.livsopphold)} i måneden.</p>
<h2>Frivillig eller tvungen</h2>
<p>Først prøver man å få til en frivillig ordning, som alle berørte kreditorer må godta; den som ikke svarer innen fristen, regnes som enig. Sier noen nei, kan du be tingretten om en tvungen gjeldsordning etter kapittel 5. Perioden skal da være ${H.num(g.planAr)} år, og bare tungtveiende grunner gir en annen lengde.</p>
<h2>Etter perioden</h2>
<p>Når du har fulgt planen i ${H.num(g.planAr)} år, faller resten av gjelden bort; i eksemplet er det ${H.pct(b.andelSlettet, 0)} av den. En registrert gjeldsordning kan stå hos kredittopplysningsforetakene; se siden om ${H.a('no-betalingsanmerkning', 'betalingsanmerkning')}.</p>`;
    },
  },
  en: {
    slug: 'gjeldsordning-debt-settlement',
    nav: 'Debt settlement',
    card: 'What you pay over five years in Norway and how much is written off.',
    title: 'Gjeldsordning in Norway 2026: five-year debt settlement cost',
    description: 'Gjeldsordning in Norway 2026: work out what you pay creditors each month for five years, how much debt is written off and when it ends, from the statute.',
    h1: 'Gjeldsordning in Norway: what do you pay over five years?',
    intro: 'Calculator for gjeldsordning in Norway: enter income, housing costs and total debts. The calculator shows what you pay during the settlement period and what is written off.',
    resume: (H) => {
      const g = H.P.gjeldsordning; const b = bsp(H);
      return `Gjeldsordning is Norway’s statutory debt settlement for people who are permanently unable to meet their obligations. You apply to the namsfogd, the enforcement officer for your municipality. If negotiations are opened, a ${H.num(g.forhandlingManeder)}-month standstill begins during which creditors cannot enforce, and a proposal is prepared. The settlement period is normally ${H.num(g.planAr)} years. During it you keep what is reasonably needed to live on, worked out from the living-allowance rates plus housing, and everything over that goes to creditors. What remains at the end is cancelled. <!--ex-->For a single parent with one child, net income of ${H.kr(H.ex.netPay)}, housing costs of ${H.kr(H.ex.housing)} and debts of ${H.kr(GJELD(H))}, that means ${H.kr(b.perManed)} a month, ${H.kr(b.totalt)} in all, with ${H.kr(b.slettes)} written off.<!--/ex--> Court-imposed fines and child maintenance must be paid in full. If creditors reject the proposal, the court can impose a compulsory settlement, which may never run longer than ${H.num(g.maksAr)} years.`;
    },
    faqs: (H) => {
      const g = H.P.gjeldsordning;
      return [
        { q: 'Who qualifies for gjeldsordning in Norway?', a: 'The Act requires that you are permanently unable to meet your obligations, which is the case when it must be assumed that you cannot repay in full within a reasonable time. The municipality has a duty to help you try for an out-of-court arrangement with your creditors first. The namsfogd then decides whether to open debt negotiations.' },
        { q: 'How long does a Norwegian debt settlement last?', a: `Normally ${H.num(g.planAr)} years, counted from the opening of negotiations. In a compulsory settlement the court may fix another length only for weighty reasons, such as a large student debt. The period can never exceed ${H.num(g.maksAr)} years, and anything over eight years is reserved for wholly exceptional cases.` },
        { q: 'Can I get gjeldsordning twice in Norway?', a: `Only exceptionally. After a completed settlement, new negotiations can be opened within ${H.num(g.sperreAr)} years only in special cases. If the earlier settlement was revoked, your circumstances must normally have changed. That is why it matters to follow the payment plan and to tell creditors if your finances change while it runs.` },
        { q: 'What happens during the Norwegian negotiation standstill?', a: `Once the namsfogd opens negotiations, a deferral of ${H.num(g.forhandlingManeder)} months starts. Creditors may not attach wages or carry out a forced sale for debts covered by the case, and you do not pay on the old debts. You may not take on new debt without the officer’s consent. The proposal that creditors vote on is drawn up during these months.` },
        { q: 'Which debts survive a debt settlement in Norway?', a: 'Criminal fines imposed by judgment must be covered in full, and so, as a main rule, must child maintenance. Tax and duty claims that arise after negotiations opened fall outside the settlement and have to be paid as they come. If you keep your home, mortgage debt within its value plus ten per cent remains: you pay interest but no instalments during the period.' },
      ];
    },
    body: (H) => {
      const g = H.P.gjeldsordning; const b = bsp(H); const s = H.P.livsopphold;
      return `<h2>Gjeldsordning in Norway: conditions and application</h2>
<p>The test is in ${H.src('gjeldsordningsloven', 'section 1-3 of the Debt Settlement Act')}: permanent inability to meet your obligations. The application goes to the namsfogd for the municipality where you live, with a full statement of income, expenses, assets and every creditor. Opening must be refused, among other grounds, where a settlement would clearly appear offensive to other debtors or to society, for instance because the debt is very recent.</p>
<h2>What you keep</h2>
<p>Section 4-3 lets you keep enough income to cover what is reasonably needed to support yourself and your dependants. The starting point is the same set of rates used for a ${H.a('no-namsmannen', 'wage deduction')}, laid down in the ${H.src('livsoppholdsforskrift', 'living-allowance regulation')}: ${H.kr(s.enslig)} for a single person, additions for children, and housing on top. In the example the parent keeps ${H.kr(b.livsopphold)} a month.</p>
<h2>Voluntary or compulsory</h2>
<p>A voluntary settlement is tried first and needs the consent of every creditor affected; a creditor who does not answer in time counts as agreeing. If one refuses, you can ask the district court for a compulsory settlement under chapter 5. The period is then ${H.num(g.planAr)} years unless weighty reasons justify another length.</p>
<h2>After the period</h2>
<p>Once you have followed the plan for ${H.num(g.planAr)} years, the rest of the debt lapses; in the example that is ${H.pct(b.andelSlettet, 0)} of it. A registered settlement can appear with credit reference agencies; see the page on the ${H.a('no-betalingsanmerkning', 'Norwegian payment remark')}.</p>`;
    },
  },
});
