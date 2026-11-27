import { defineGuide, type Helpers } from '../../lib/guide-types';

// Exemple du texte : le personnage du site (EX.se.debt), 60 jours de retard. Montants toujours tirés des paramètres.
const DAGAR = 60;
const bsp = (H: Helpers) => H.M.inkassoKostnad({ belopp: H.ex.debt, dagar: DAGAR, paminnelse: true, inkassokrav: true, plan: false, dag: H.today });
const avgifter = (H: Helpers) => {
  const k = H.P.inkasso; const sv = H.lang === 'sv';
  return H.table(
    sv ? ['Åtgärd', 'Högsta ersättning', 'Villkor'] : ['Step', 'Maximum charge', 'Condition'],
    [
      [sv ? 'Skriftlig påminnelse' : 'Written reminder', H.kr(k.paminnelse), sv ? 'bara om det avtalades när skulden uppstod' : 'only if agreed when the debt arose'],
      [sv ? 'Inkassokrav' : 'Collection demand', H.kr(k.inkassokrav), sv ? 'kravbrevet följer inkassolagen' : 'the demand letter complies with the Debt Collection Act'],
      [sv ? 'Avbetalningsplan' : 'Instalment plan', H.kr(k.avbetalningsplan), sv ? 'fullständig plan för resten av skulden' : 'a complete plan for the rest of the debt'],
    ],
    undefined, ['l', 'r', 'l'],
  );
};

export default defineGuide({
  id: 'se-inkasso',
  pays: 'se',
  rubrique: 'fees',
  order: 30,
  mini: 'se-inkasso',
  related: ['se-inkassobolag', 'se-inkassokrav', 'se-betalningsforelaggande', 'se-betalningsanmarkning'],
  sources: ['inkassokostnadslag', 'rantelag', 'referensranta'],
  local: {
    slug: 'inkasso',
    nav: 'Vad inkasso kostar',
    card: 'Avgifter och ränta som får läggas på en obetald faktura.',
    title: 'Inkasso 2026: avgifter, dröjsmålsränta och totalkostnad',
    description: 'Inkasso 2026: vad en obetald faktura kostar med påminnelseavgift, inkassoavgift, avbetalningsplan och dröjsmålsränta. Räkna ut ditt högsta belopp direkt.',
    h1: 'Inkasso: vad kostar en obetald faktura nu?',
    intro: 'Skriv in skulden och hur många dagar den är sen. Räknaren visar det högsta belopp en inkassobyrå får kräva av dig i dag.',
    resume: (H) => {
      const k = H.P.inkasso; const b = bsp(H);
      return `När en faktura går till inkasso får borgenären lägga på tre slags avgifter, alla med ett tak i lagen (1981:739) om ersättning för inkassokostnader: högst ${H.kr(k.paminnelse)} för en skriftlig påminnelse, men bara om avgiften avtalades när skulden uppstod, högst ${H.kr(k.inkassokrav)} för inkassokravet och högst ${H.kr(k.avbetalningsplan)} om ni gör upp en avbetalningsplan. <!--ex-->Till det kommer dröjsmålsränta enligt räntelagen: referensräntan plus åtta procentenheter, i dag ${H.pct(b.ranteSats)} per år, från förfallodagen om den var bestämd i förväg. En skuld på ${H.kr(H.ex.debt)} som är ${DAGAR} dagar sen kostar därför högst ${H.kr(b.totalt)} med påminnelse och inkassokrav.<!--/ex--> Allt utöver det kan du bestrida. Ett inkassokrav är ännu inget beslut: först om du inte betalar eller bestrider kan borgenären gå vidare till Kronofogden.`;
    },
    faqs: (H) => {
      const k = H.P.inkasso;
      return [
        { q: 'Får inkassobyrån ta ut mer än lagens avgifter?', a: `Nej, inte av en privatperson för själva kraven. Lagen sätter taket till ${H.kr(k.inkassokrav)} för ett inkassokrav och ${H.kr(k.avbetalningsplan)} för en avbetalningsplan. Andra avgifter, som en "administrationsavgift" eller en avgift för ett andra kravbrev, saknar stöd i lagen. Betala den ostridiga delen och bestrid resten skriftligt.` },
        { q: 'När börjar dröjsmålsräntan löpa?', a: 'Om förfallodagen stod på fakturan eller i avtalet löper räntan från den dagen. Saknas en sådan dag löper den först trettio dagar efter att borgenären skickat ett krav som säger att ränta tas ut. Senast från delgivningen av en ansökan om betalningsföreläggande löper räntan i alla fall.' },
        { q: 'Kan påminnelseavgiften tas ut utan avtal?', a: `Nej. Påminnelseavgiften på högst ${H.kr(k.paminnelse)} får bara tas ut om ni kom överens om den senast när skulden uppstod, till exempel i köpevillkoren. Står den inte i villkoren får borgenären skicka påminnelser men inte ta betalt för dem, och du kan begära att avgiften stryks.` },
        { q: 'Vad händer om jag inte betalar inkassokravet?', a: 'Borgenären kan ansöka om betalningsföreläggande hos Kronofogden. Då får du ett brev med en tid att bestrida. Gör du inget kan Kronofogden meddela utslag, och då får du en betalningsanmärkning och skulden kan drivas in genom utmätning av lön eller annan egendom.' },
      ];
    },
    body: (H) => {
      const b = bsp(H);
      return `<h2>Inkasso: avgifterna har ett tak</h2>
${avgifter(H)}
<p>Beloppen står i ${H.src('inkassokostnadslag', '4 § lagen om ersättning för inkassokostnader')}. Taken gäller per åtgärd, inte per brev: skickar byrån två kravbrev för samma skuld får den ändå bara ersättning för ett krav. Mellan företag gäller dessutom en förseningsersättning, men den får aldrig tas ut av en konsument.</p>
<h2>Dröjsmålsräntan</h2>
<p>Räntan bestäms i ${H.src('rantelag', 'räntelagen')}: Riksbankens ${H.src('referensranta', 'referensränta')} för kalenderhalvåret plus åtta procentenheter. Referensräntan sätts den första januari och den första juli. Räntan räknas på det obetalda beloppet, inte på avgifterna, och den växer varje dag som skulden står kvar. I exemplet ger ${DAGAR} dagar ${H.kr(b.ranta, 2)} i ränta.</p>
<h2>Så kontrollerar du kravet</h2>
<p>Jämför kravbrevet rad för rad med tabellen. Kravet ska ange vem borgenären är, vad skulden avser, beloppet, avgifterna och räntan var för sig, och en sista dag att betala eller bestrida. Står det en avgift som inte finns i lagen, eller en högre ränta än den lagliga utan att ett avtal säger det, skriver du till byrån och bestrider just den delen. Betala det du inte bestrider, så slipper du ränta på den delen.</p>
<p>Är du oense om hela skulden, bestrid den skriftligt och förklara varför. Byrån får då inte fortsätta som om skulden vore ostridig, och om borgenären ändå ansöker hos Kronofogden blir det en tvist som kan gå till tingsrätten.</p>`;
    },
  },
  en: {
    slug: 'debt-collection-fees',
    nav: 'Debt collection costs',
    card: 'The fees and interest a Swedish agency may add to an unpaid bill.',
    title: 'Inkasso in Sweden 2026: collection fees and late interest',
    description: 'Inkasso in Sweden 2026: what an unpaid bill costs with the reminder fee, collection fee, instalment plan and statutory late interest. Work out your maximum.',
    h1: 'Inkasso in Sweden: what does an unpaid bill cost now?',
    intro: 'Calculator for inkasso in Sweden: enter the debt and how many days late it is. The calculator shows the most a Swedish collection agency may ask you to pay today.',
    resume: (H) => {
      const k = H.P.inkasso; const b = bsp(H);
      return `When a bill is passed to inkasso (debt collection) in Sweden, the creditor may add three kinds of fee, each capped by the Act on compensation for debt-collection costs (1981:739): at most ${H.kr(k.paminnelse)} for a written reminder, and only if that fee was agreed when the debt arose; at most ${H.kr(k.inkassokrav)} for the collection demand; and at most ${H.kr(k.avbetalningsplan)} if you agree an instalment plan. <!--ex-->On top comes late-payment interest under the Interest Act: the Riksbank reference rate plus eight percentage points, ${H.pct(b.ranteSats)} a year today, running from the due date if it was fixed in advance. A debt of ${H.kr(H.ex.debt)} that is ${DAGAR} days late therefore costs at most ${H.kr(b.totalt)} with a reminder and a demand.<!--/ex--> Anything more can be disputed. A collection demand is not a decision: only if you neither pay nor dispute can the creditor turn to Kronofogden, the Swedish Enforcement Authority.`;
    },
    faqs: (H) => {
      const k = H.P.inkasso;
      return [
        { q: 'Can a Swedish collection agency charge more than the statutory fees?', a: `Not to a private person for the demands themselves. The law caps the demand at ${H.kr(k.inkassokrav)} and an instalment plan at ${H.kr(k.avbetalningsplan)}. Other charges, such as an "administration fee" or a fee for a second demand letter, have no basis in the Act. Pay the undisputed part and dispute the rest in writing.` },
        { q: 'From when does Swedish late interest run?', a: 'If the due date was on the invoice or in the contract, interest runs from that day. Without such a date it only runs thirty days after the creditor sent a demand saying interest would be charged. In every case it runs at the latest from service of an application for an order to pay at Kronofogden.' },
        { q: 'Is the reminder fee allowed without an agreement?', a: `No. The reminder fee of at most ${H.kr(k.paminnelse)} may only be charged if you agreed to it no later than when the debt arose, for example in the terms of sale. If it is not in the terms, the creditor may send reminders but not charge for them.` },
        { q: 'What happens if I ignore an inkasso demand in Sweden?', a: 'The creditor can apply to Kronofogden for an order to pay (betalningsföreläggande). You then get a letter with a deadline to dispute. If you do nothing, Kronofogden can issue a judgment (utslag), which leads to a payment remark and lets the debt be enforced, for example by wage garnishment.' },
      ];
    },
    body: (H) => {
      const b = bsp(H);
      return `<h2>Inkasso in Sweden: the fees are capped</h2>
${avgifter(H)}
<p>The amounts are set in ${H.src('inkassokostnadslag', 'section 4 of the Act on compensation for debt-collection costs')}. The caps apply per step, not per letter: an agency that sends two demand letters for the same debt is still only paid for one demand. Between businesses a fixed late-payment compensation also applies, but it can never be charged to a consumer.</p>
<h2>Late-payment interest</h2>
<p>The rate is set by the ${H.src('rantelag', 'Interest Act')}: the Riksbank ${H.src('referensranta', 'reference rate')} for the half-year plus eight percentage points. The reference rate is fixed on 1 January and 1 July. Interest is charged on the unpaid amount, not on the fees, and grows every day the debt remains. In the example, ${DAGAR} days give ${H.kr(b.ranta, 2)} of interest.</p>
<h2>How to check the demand</h2>
<p>Compare the demand line by line with the table. It must name the creditor, say what the debt is for, and show the amount, the fees and the interest separately, with a last day to pay or dispute. If a fee is not in the Act, or the interest is above the statutory rate without a contract saying so, write to the agency and dispute that part only. Pay what you do not dispute, so that interest stops on it.</p>
<p>If you disagree with the whole debt, dispute it in writing and say why. The agency may then not carry on as if the debt were undisputed, and if the creditor still applies to Kronofogden the matter becomes a dispute that can go to the district court.</p>`;
    },
  },
});
