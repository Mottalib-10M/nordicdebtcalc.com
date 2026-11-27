import { defineGuide, type Helpers } from '../../lib/guide-types';

const krav = (H: Helpers) => {
  const sv = H.lang === 'sv';
  return H.table(sv ? ['Kravbrevet ska ange', 'Varför'] : ['The demand letter must show', 'Why'], [
    [sv ? 'Borgenären och vad skulden avser' : 'The creditor and what the debt is for', sv ? 'så att du kan pröva om skulden är din' : 'so you can check the debt is yours'],
    [sv ? 'Belopp, avgifter och ränta var för sig' : 'Amount, fees and interest separately', sv ? 'så att varje post kan jämföras med taket' : 'so each item can be compared with the cap'],
    [sv ? 'En skälig tid att betala eller bestrida' : 'A reasonable time to pay or dispute', sv ? 'innan borgenären går vidare' : 'before the creditor goes further'],
    [sv ? 'Vad som händer om du inte betalar' : 'What happens if you do not pay', sv ? 'till exempel ansökan hos Kronofogden' : 'for example an application to Kronofogden'],
  ], undefined, ['l', 'l']);
};

export default defineGuide({
  id: 'se-inkassobolag', pays: 'se', rubrique: 'fees', order: 32, mini: 'se-inkassobolag',
  related: ['se-inkasso', 'se-inkassokrav', 'se-betalningsforelaggande', 'se-betalningsanmarkning'],
  sources: ['inkassokostnadslag', 'rantelag', 'preskriptionslag'],
  local: {
    slug: 'inkassobolag',
    nav: 'Kontrollera inkassobolaget',
    card: 'Jämför avgifterna i kravbrevet med lagens tak.',
    title: 'Inkassobolag 2026: kontrollera avgifterna i kravbrevet',
    description: 'Inkassobolag 2026: kontrollera om inkassoavgiften, påminnelseavgiften och planavgiften i kravbrevet följer lagens tak, och se direkt hur mycket du kan bestrida.',
    h1: 'Inkassobolag: tar de ut för mycket?',
    intro: 'Skriv in avgifterna som står i brevet från inkassobolaget. Räknaren jämför dem med lagens tak och visar vad som är för mycket.',
    resume: (H) => {
      const k = H.P.inkasso;
      return `Ett inkassobolag driver in skulder åt andra och måste ha tillstånd från Integritetsskyddsmyndigheten. Bolaget får bara lägga på de avgifter som lagen (1981:739) om ersättning för inkassokostnader tillåter, och bara mot en privatperson inom de belopp som står i 4 §: högst ${H.kr(k.inkassokrav)} för ett inkassokrav, högst ${H.kr(k.avbetalningsplan)} för en fullständig avbetalningsplan och högst ${H.kr(k.paminnelse)} för en påminnelse, den sista bara om den avtalades när skulden uppstod. Andra avgifter, till exempel för ett andra kravbrev, ett telefonsamtal eller en "hanteringsavgift", har inget stöd i lagen mot en konsument. Räntan får inte överstiga avtalets ränta eller, utan avtal, räntelagens dröjsmålsränta. Står det mer i brevet kan du bestrida skillnaden skriftligt och betala resten. Ett inkassokrav är inget beslut: först Kronofogden eller en domstol kan fastställa att du ska betala, och då prövas också avgifterna.`;
    },
    faqs: (H) => [
      { q: 'Måste inkassobolaget ha tillstånd?', a: 'Ja. Den som driver in skulder åt någon annan, eller köpta skulder, måste ha tillstånd enligt inkassolagen. Tillstånden ges av Integritetsskyddsmyndigheten, som också granskar att bolagen följer god inkassosed. Du kan anmäla ett bolag som inte gör det, och myndigheten kan då ingripa.' },
      { q: 'Får de ta betalt för flera kravbrev?', a: `Nej. Ersättningen för inkassokrav, högst ${H.kr(H.P.inkasso.inkassokrav)}, får tas ut en gång för samma skuld. Att bolaget skickar fler brev ger ingen rätt till ny avgift. En ny avgift kan bara komma för en annan åtgärd, till exempel en avbetalningsplan.` },
      { q: 'Vad gör jag om avgiften är för hög?', a: 'Skriv till inkassobolaget, ange ärendenumret och att du bestrider den del av avgiften som överstiger lagens tak. Betala resten för att slippa ränta på den. Bolaget ska då inte driva den bestridda delen vidare som om den vore ostridig, och spara gärna en kopia.' },
      { q: 'Får inkassobolaget höja räntan?', a: 'Inte över det som gäller enligt avtalet med den ursprungliga borgenären. Finns ingen avtalad ränta gäller räntelagens dröjsmålsränta, referensräntan plus åtta procentenheter. En köpt skuld får inte heller bli dyrare för att den har bytt ägare, och avtalet med den ursprungliga borgenären gäller fortfarande.' },
    ],
    body: (H) => `<h2>Inkassobolag: vad kravbrevet ska innehålla</h2>
${krav(H)}
<p>Avgifterna jämförs med taken i ${H.src('inkassokostnadslag', 'lagen om ersättning för inkassokostnader')}. Se också sidan om ${H.a('se-inkasso', 'vad inkasso kostar')} för räntan per dag.</p>
<h2>Köpta skulder</h2>
<p>Många inkassobolag köper skulder och driver in dem i eget namn. Du ska då få besked om att skulden har överlåtits. Dina invändningar mot den ursprungliga borgenären, till exempel att varan var felaktig eller att skulden är preskriberad, gäller också mot den nya ägaren.</p>
<h2>Preskription</h2>
<p>En fordran preskriberas enligt preskriptionslagen normalt efter tio år, och efter tre år när en näringsidkare har en fordran på en konsument för en vara eller tjänst. Tiden avbryts av ett skriftligt krav, en betalning eller ett erkännande. Ett gammalt krav kan alltså vara preskriberat om inget har hänt på länge.</p>
<p>Räntan följer ${H.src('rantelag', 'räntelagen')} när avtalet inte säger något annat. Spara alla brev från inkassobolaget och skriv ned när du har betalat och hur mycket. Om ni är oense prövar Kronofogden eller tingsrätten avgifterna när borgenären går vidare, och då är dina brev och kvitton ditt underlag.</p>`,
  },
  en: {
    slug: 'collection-agency-check',
    nav: 'Check a collection agency',
    card: 'Compare the fees in a Swedish demand letter with the legal caps.',
    title: 'Inkassobolag in Sweden 2026: check the fees in the letter',
    description: 'Inkassobolag, Swedish collection agencies, in 2026: check whether the collection, reminder and plan fees in a demand letter respect the legal caps in full.',
    h1: 'Inkassobolag: is a Swedish collection agency overcharging you?',
    intro: 'Calculator for inkassobolag in Sweden: enter the fees shown in the letter from the collection agency. The calculator compares them with the legal caps and shows the excess.',
    resume: (H) => {
      const k = H.P.inkasso;
      return `An inkassobolag (collection agency) collects debts for others in Sweden and must be licensed by the Swedish data protection authority, IMY. It may only add the fees allowed by the Act on compensation for debt-collection costs (1981:739), and against a private person only within the amounts in section 4: at most ${H.kr(k.inkassokrav)} for a collection demand, at most ${H.kr(k.avbetalningsplan)} for a complete instalment plan, and at most ${H.kr(k.paminnelse)} for a reminder, the last only if it was agreed when the debt arose. Other charges, such as a fee for a second letter, a phone call or "handling", have no basis in the Act against a consumer. Interest may not exceed the rate in the contract or, without one, the statutory late interest of the Interest Act. If the letter asks for more, you can dispute the difference in writing and pay the rest. A demand is not a decision: only Kronofogden, the Swedish Enforcement Authority, or a court can rule that you must pay, and the fees are examined then too.`;
    },
    faqs: (H) => [
      { q: 'Does a Swedish collection agency need a licence?', a: 'Yes. Anyone collecting debts for someone else, or debts they have bought, needs a licence under the Debt Collection Act. Licences are issued by IMY, the Swedish data protection authority, which also checks that agencies follow good collection practice. You can report an agency that does not.' },
      { q: 'Can a Swedish agency charge for several demand letters?', a: `No. The fee for a collection demand, at most ${H.kr(H.P.inkasso.inkassokrav)}, may be charged once for the same debt. Sending more letters gives no right to a new fee. A further fee can only come for a different step, such as drawing up an instalment plan.` },
      { q: 'What should I do if a Swedish collection fee is too high?', a: 'Write to the agency, quote the case number and say that you dispute the part of the fee above the statutory cap. Pay the rest so that interest stops on it. The agency should then not pursue the disputed part as if it were undisputed.' },
      { q: 'Can a Swedish collection agency raise the interest rate?', a: 'Not above what the contract with the original creditor allows. Without an agreed rate, the statutory late interest applies: the reference rate plus eight percentage points. A debt that has been sold may not become more expensive because it changed owner.' },
    ],
    body: (H) => `<h2>Inkassobolag in Sweden: what the demand letter must contain</h2>
${krav(H)}
<p>The fees are compared with the caps in ${H.src('inkassokostnadslag', 'the Act on compensation for debt-collection costs')}. See also the page on ${H.a('se-inkasso', 'what inkasso costs')} for interest by the day.</p>
<h2>Purchased debts</h2>
<p>Many agencies buy debts and collect them in their own name. You must then be told that the debt has been transferred. Your objections against the original creditor, for example that the goods were faulty or that the debt is time-barred, also apply against the new owner.</p>
<h2>Limitation</h2>
<p>Under the Limitation Act a claim is normally time-barred after ten years, and after three years where a business has a claim on a consumer for goods or services. The period is interrupted by a written demand, a payment or an acknowledgement. An old demand may therefore be time-barred if nothing has happened for a long time.</p>
<p>Interest follows ${H.src('rantelag', 'the Interest Act')} where the contract says nothing else.</p>`,
  },
});
