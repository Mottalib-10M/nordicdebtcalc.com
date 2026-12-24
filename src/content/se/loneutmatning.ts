import { defineGuide, type Helpers } from '../../lib/guide-types';

const bsp = (H: Helpers) => H.M.loneutmatning(H.ex.netPay, { vuxna: 1, barnAldrar: [H.ex.childAge], boende: H.ex.housing });
// Table d'un barème annuel ; sans second argument : celui en vigueur le jour du build (H.P.normalbelopp).
const tabell = (H: Helpers, n = H.P.normalbelopp) => {
  const sv = H.lang === 'sv';
  const alder = (i: number) => (i === 0 ? `0–${n.barn[0].till}` : i === n.barn.length - 1 ? `${n.barn[i - 1].till + 1}+` : `${n.barn[i - 1].till + 1}–${n.barn[i].till}`);
  return H.table(sv ? ['Hushållsmedlem', `Normalbelopp per månad ${n.ar}`] : ['Household member', `Standard amount a month, ${n.ar}`], [
    [sv ? 'Ensamstående vuxen' : 'Single adult', H.kr(n.ensam)],
    [sv ? 'Makar och sambor tillsammans' : 'Spouses or cohabitants together', H.kr(n.sambor)],
    ...n.barn.map((b: { belopp: number }, i: number) => [`${sv ? 'Barn' : 'Child aged'} ${alder(i)} ${sv ? 'år' : ''}`.trim(), H.kr(b.belopp)]),
  ], undefined, ['l', 'r']);
};

// L'autre millésime : 2027 tant que 2026 est en vigueur (KFMFS 2026:3, décidé le 30.11.2026), puis 2026 pour mémoire.
const annat = (H: Helpers) => {
  const n = H.P.normalbelopp; const sv = H.lang === 'sv'; const nytt = n.ar < H.M.SE.normalbelopp2027.ar;
  const o = nytt ? H.M.SE.normalbelopp2027 : H.M.SE.normalbelopp; const k = H.src(o.src, o.namn);
  if (nytt) return sv
    ? `<h2>Normalbeloppen ${o.ar}: gäller från 1 januari ${o.ar}</h2>
${tabell(H, o)}
<p>Kronofogden beslutade beloppen för ${o.ar} den 30 november 2026 i ${k}. De gäller från den 1 januari till den 31 december ${o.ar}: för en ensamstående vuxen höjs normalbeloppet från ${H.kr(n.ensam)} till ${H.kr(o.ensam)} i månaden. Räknaren på sidan byter till de nya beloppen vid årsskiftet.</p>`
    : `<h2>Standard amounts for ${o.ar}: in force from 1 January ${o.ar}</h2>
${tabell(H, o)}
<p>Kronofogden set the ${o.ar} amounts on 30 November 2026 in ${k}. They apply from 1 January to 31 December ${o.ar}: for a single adult the standard amount rises from ${H.kr(n.ensam)} to ${H.kr(o.ensam)} a month. The calculator on this page switches to the new amounts at the turn of the year.</p>`;
  return sv
    ? `<h2>Normalbeloppen ${o.ar}, föregående år</h2>
${tabell(H, o)}
<p>Beloppen för ${o.ar} kom från ${k} och gällde till och med den 31 december ${o.ar}.</p>`
    : `<h2>Standard amounts for ${o.ar}, the previous year</h2>
${tabell(H, o)}
<p>The ${o.ar} amounts came from ${k} and applied until 31 December ${o.ar}.</p>`;
};

export default defineGuide({
  id: 'se-loneutmatning', pays: 'se', rubrique: 'enforcement', order: 20, mini: 'se-loneutmatning',
  related: ['se-skuldsanering', 'se-betalningsforelaggande', 'se-inkassokrav', 'se-betalningsanmarkning'],
  sources: ['utsokningsbalk', 'kfmfs', 'kfmfs2027'],
  local: {
    slug: 'loneutmatning',
    nav: 'Löneutmätning',
    card: 'Hur mycket Kronofogden tar av lönen och vad du får behålla.',
    title: 'Löneutmätning 2026: förbehållsbelopp och vad Kronofogden tar',
    description: 'Löneutmätning 2026: räkna ut förbehållsbeloppet med normalbelopp och boendekostnad, och hur mycket Kronofogden får dra från din lön varje månad. Svar direkt.',
    h1: 'Löneutmätning: hur mycket får du behålla?',
    intro: 'Räknare för löneutmätning: skriv in din nettolön och din hyra. Räknaren visar förbehållsbeloppet och vad Kronofogden kan dra varje månad.',
    resume: (H) => {
      const b = bsp(H);
      return `Vid löneutmätning tar Kronofogden den del av lönen som överstiger förbehållsbeloppet, det du behöver för att leva. Förbehållsbeloppet består enligt utsökningsbalken 7 kap. 4–5 §§ av ett normalbelopp för levnadskostnader plus din faktiska och skäliga boendekostnad. Normalbeloppet bestäms varje år av Kronofogden: för ${H.P.normalbelopp.ar} är det ${H.kr(H.P.normalbelopp.ensam)} i månaden för en ensamstående vuxen, ${H.kr(H.P.normalbelopp.sambor)} för makar eller sambor tillsammans och mellan ${H.kr(H.P.normalbelopp.barn[0].belopp)} och ${H.kr(H.P.normalbelopp.barn[H.P.normalbelopp.barn.length - 1].belopp)} per barn beroende på ålder. Lever du med någon delas de gemensamma kostnaderna efter era inkomster. <!--ex-->För en ensamstående förälder med ett barn på ${H.num(H.ex.childAge)} år, ${H.kr(H.ex.netPay)} i nettolön och ${H.kr(H.ex.housing)} i hyra blir förbehållsbeloppet ${H.kr(b.totalt)}, och Kronofogden kan dra ${H.kr(b.utmatning)} i månaden.<!--/ex--> Arbetsgivaren gör avdraget och betalar direkt till Kronofogden.`;
    },
    faqs: (H) => [
      { q: 'Vem bestämmer normalbeloppet vid löneutmätning?', a: `Kronofogden fastställer normalbeloppen varje år i föreskrifter. Beloppen för ${H.P.normalbelopp.ar} gäller hela kalenderåret och ska täcka mat, kläder, hygien, förbrukningsvaror, fritid, telefon, försäkringar och liknande. Boendekostnaden ingår inte i normalbeloppet utan läggs till separat, med den faktiska och skäliga kostnaden.` },
      { q: 'Räknas hela hyran in i förbehållsbeloppet?', a: 'Den faktiska boendekostnaden räknas in om den är skälig för hushållet. Är hyran mycket hög kan Kronofogden ge dig tid att ordna ett billigare boende och därefter räkna med en lägre kostnad. Bor du med en sambo delas hyran efter era inkomster.' },
      { q: 'Kan jag få behålla mer än normalbeloppet?', a: 'Ja, om du har nödvändiga kostnader som normalbeloppet inte täcker, till exempel resor till arbetet, umgänge med barn som bor hos den andra föräldern eller sjukvård. Visa kvitton eller intyg för Kronofogden, som prövar om kostnaden ska läggas till förbehållsbeloppet.' },
      { q: 'Hur länge pågår en löneutmätning?', a: 'Tills skulden är betald eller Kronofogden avslutar utmätningen. Ändras din lön eller din familjesituation kan du begära att förbehållsbeloppet räknas om. Beslutet om löneutmätning skickas till dig och till arbetsgivaren, som drar beloppet vid varje löneutbetalning och betalar det direkt till Kronofogden.' },
    ],
    body: (H) => `<h2>Löneutmätning: normalbeloppen ${H.P.normalbelopp.ar}</h2>
${tabell(H)}
<p>Beloppen kommer från ${H.src(H.P.normalbelopp.src, `Kronofogdens föreskrifter ${H.P.normalbelopp.namn}`)}.</p>
${annat(H)}
<h2>Så räknas förbehållsbeloppet</h2>
<p>${H.src('utsokningsbalk', 'Utsökningsbalken 7 kap. 4 och 5 §§')} säger att gäldenären alltid ska få behålla det som behövs för underhåll av sig själv, maken eller sambon och barnen. Normalbeloppen täcker de löpande levnadskostnaderna. Till dem läggs boendekostnaden. Är ni två vuxna med inkomst delas normalbeloppet för makar och boendekostnaden i förhållande till inkomsterna, så att du bara bär din andel.</p>
<h2>Vad som händer i praktiken</h2>
<p>Kronofogden skickar ett beslut till din arbetsgivare, som drar beloppet från nettolönen och betalar in det. Pengarna går till de skulder som Kronofogden driver in, i den ordning lagen anger. Har du flera skulder hos Kronofogden blir det en enda utmätning. Om lönen inte räcker till mer än förbehållsbeloppet blir det ingen löneutmätning, men andra tillgångar kan fortfarande utmätas.</p>
<p>Beslutet om löneutmätning kan överklagas till tingsrätten. Tiden för att överklaga står i beslutet, och under tiden fortsätter avdraget om inte domstolen bestämmer något annat. Räcker skulderna längre än du orkar betala, kan ${H.a('se-skuldsanering', 'skuldsanering')} vara nästa steg: då ersätts utmätningen av en betalningsplan med ett slut.</p>`,
  },
  en: {
    slug: 'wage-garnishment',
    nav: 'Wage garnishment',
    card: 'How much Kronofogden takes from your pay and what you keep.',
    title: 'Löneutmätning in Sweden 2026: protected pay and deductions',
    description: 'Löneutmätning, Swedish wage garnishment, in 2026: work out the protected amount from the standard amounts and housing, and what Kronofogden deducts each month.',
    h1: 'Löneutmätning: what you keep under Swedish wage garnishment',
    intro: 'Calculator for löneutmätning in Sweden: enter your net pay and your rent. The calculator shows your protected amount and what Kronofogden can deduct each month.',
    resume: (H) => {
      const b = bsp(H);
      return `Under löneutmätning (wage garnishment) in Sweden, Kronofogden, the Swedish Enforcement Authority, takes the part of your pay above the protected amount (förbehållsbelopp), the sum you need to live on. Under chapter 7, sections 4 and 5 of the Enforcement Code, that amount is a standard amount (normalbelopp) for living costs plus your actual and reasonable housing cost. Kronofogden sets the standard amounts every year: for ${H.P.normalbelopp.ar} they are ${H.kr(H.P.normalbelopp.ensam)} a month for a single adult, ${H.kr(H.P.normalbelopp.sambor)} for a couple together, and between ${H.kr(H.P.normalbelopp.barn[0].belopp)} and ${H.kr(H.P.normalbelopp.barn[H.P.normalbelopp.barn.length - 1].belopp)} per child depending on age. If you live with a partner, shared costs are split according to your incomes. <!--ex-->For a single parent with one child aged ${H.num(H.ex.childAge)}, net pay of ${H.kr(H.ex.netPay)} and rent of ${H.kr(H.ex.housing)}, the protected amount is ${H.kr(b.totalt)} and Kronofogden can deduct ${H.kr(b.utmatning)} a month.<!--/ex--> Your employer makes the deduction and pays it to Kronofogden.`;
    },
    faqs: (H) => [
      { q: 'Who sets the Swedish standard amount for wage garnishment?', a: `Kronofogden sets the standard amounts every year in its regulations. The ${H.P.normalbelopp.ar} amounts apply for the whole calendar year and cover food, clothes, hygiene, household goods, leisure, phone, insurance and similar costs. Housing is not part of the standard amount and is added separately.` },
      { q: 'Does Kronofogden count my full rent?', a: 'The actual housing cost is counted if it is reasonable for the household. If the rent is very high, Kronofogden can give you time to find cheaper housing and then count a lower cost. If you live with a partner, the rent is split according to your incomes.' },
      { q: 'Can I keep more than the standard amount in Sweden?', a: 'Yes, if you have necessary costs the standard amount does not cover, such as travel to work, contact with children who live with the other parent, or healthcare. Show receipts or certificates to Kronofogden, which decides whether to add the cost.' },
      { q: 'How long does Swedish wage garnishment last?', a: 'Until the debt is paid or Kronofogden ends the garnishment. If your pay or family situation changes, you can ask for the protected amount to be recalculated. The decision is sent to you and to your employer, who deducts the amount from every pay packet.' },
    ],
    body: (H) => `<h2>Löneutmätning in Sweden: standard amounts for ${H.P.normalbelopp.ar}</h2>
${tabell(H)}
<p>The amounts come from ${H.src(H.P.normalbelopp.src, `Kronofogden regulation ${H.P.normalbelopp.namn}`)}.</p>
${annat(H)}
<h2>How the protected amount is worked out</h2>
<p>${H.src('utsokningsbalk', 'Chapter 7, sections 4 and 5 of the Enforcement Code')} guarantee that the debtor keeps what is needed to support themselves, their spouse or partner and their children. The standard amounts cover everyday living costs, and housing is added on top. Where two adults both have income, the couple's standard amount and the housing cost are shared in proportion to income, so you carry only your share.</p>
<h2>What happens in practice</h2>
<p>Kronofogden sends a decision to your employer, who deducts the amount from net pay and pays it in. The money goes to the debts Kronofogden is collecting, in the order the law sets. Several debts at Kronofogden lead to a single garnishment. If your pay does not exceed the protected amount there is no wage garnishment, but other assets can still be seized.</p>
<p>If the debts would take longer to clear than you can manage, ${H.a('se-skuldsanering', 'debt restructuring')} may be the next step.</p>`,
  },
});
