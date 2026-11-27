import { defineGuide, type Helpers } from '../../lib/guide-types';

const SKULDER = (H: Helpers) => H.ex.debt * 10;
const bsp = (H: Helpers) => H.M.skuldsanering({ netto: H.ex.netPay, skulder: SKULDER(H), vuxna: 1, barnAldrar: [H.ex.childAge], boende: H.ex.housing });
const villkor = (H: Helpers) => {
  const sv = H.lang === 'sv';
  return H.table(sv ? ['Villkor', 'Vad Kronofogden prövar'] : ['Condition', 'What Kronofogden examines'], [
    [sv ? 'Fysisk person' : 'Natural person', sv ? 'bara privatpersoner; företagare har F-skuldsanering' : 'individuals only; business owners have F-restructuring'],
    [sv ? 'Huvudsakliga intressen i Sverige' : 'Main interests in Sweden', sv ? 'där du bor och arbetar' : 'where you live and work'],
    [sv ? 'Kvalificerat insolvent' : 'Seriously insolvent', sv ? 'du kan inte betala skulderna inom överskådlig tid' : 'you cannot pay your debts within a foreseeable time'],
    [sv ? 'Skäligt' : 'Reasonable', sv ? 'hur skulderna uppstod, vad du gjort för att betala, hur du medverkar' : 'how the debts arose, your efforts to pay, your cooperation'],
  ], undefined, ['l', 'l']);
};

export default defineGuide({
  id: 'se-skuldsanering', pays: 'se', rubrique: 'relief', order: 10, mini: 'se-skuldsanering',
  related: ['se-loneutmatning', 'se-betalningsanmarkning', 'se-inkasso', 'se-inkassokrav'],
  sources: ['skuldsaneringslag', 'kfmfs', 'utsokningsbalk'],
  local: {
    slug: 'skuldsanering',
    nav: 'Skuldsanering',
    card: 'Vad du betalar per månad i fem år och hur mycket som skrivs av.',
    title: 'Skuldsanering 2026: månadsbelopp och vad som skrivs av',
    description: 'Skuldsanering 2026: räkna ut betalningsutrymmet efter förbehållsbeloppet, vad du betalar på fem år och hur stor del av skulderna som skrivs av hos Kronofogden.',
    h1: 'Skuldsanering: vad betalar du, och vad skrivs av?',
    intro: 'Räknare för skuldsanering: skriv in din nettoinkomst och dina skulder. Räknaren visar ett troligt månadsbelopp under planen och hur mycket som skrivs av när den är klar.',
    resume: (H) => {
      const b = bsp(H);
      return `Skuldsanering beviljas av Kronofogden enligt skuldsaneringslagen (2016:675) till en privatperson som är så skuldsatt att skulderna inte kan betalas inom överskådlig tid, om det är skäligt. Under en betalningsplan på normalt ${H.num(H.P.skuldsanering.planAr)} år betalar du det som blir över när förbehållsbeloppet är avräknat: normalbeloppet för dig och barnen plus en skälig boendekostnad, samma riktmärke som vid löneutmätning. Det som återstår av skulderna när planen är fullföljd skrivs av. <!--ex-->För en ensamstående förälder med ett barn på ${H.num(H.ex.childAge)} år, ${H.kr(H.ex.netPay)} i nettolön, ${H.kr(H.ex.housing)} i hyra och ${H.kr(SKULDER(H))} i skulder blir betalningsutrymmet cirka ${H.kr(b.perManad)} i månaden, ${H.kr(b.totalt)} på fem år, och ${H.pct(b.andelAvskriven, 0)} av skulderna skrivs av.<!--/ex--> Planen kan bli kortare om det finns beaktansvärda skäl. Kronofogden tar också ut en årlig avgift för att hantera betalningarna.`;
    },
    faqs: (H) => [
      { q: 'Hur länge varar en skuldsanering?', a: `Betalningsplanen är normalt ${H.num(H.P.skuldsanering.planAr)} år. Kronofogden kan bestämma en kortare tid om det finns beaktansvärda skäl, till exempel hög ålder eller allvarlig sjukdom. Om planen ändras vid en omprövning kan den sammanlagt bli högst ${H.num(H.P.skuldsanering.planArMax)} år, räknat från det första beslutet om skuldsanering.` },
      { q: 'Vilka skulder omfattas av skuldsaneringen?', a: 'Skulder som fanns när Kronofogden beslutade att inleda ärendet omfattas, också sådana som borgenären inte anmält, så länge borgenären fått veta om ärendet. Nya skulder efter beslutet omfattas inte och måste betalas i vanlig ordning, annars kan Kronofogden ompröva och i värsta fall upphäva skuldsaneringen.' },
      { q: 'Kan jag ha kvar min bostad under skuldsaneringen?', a: 'Ja, om boendekostnaden är skälig för dig och din familj. Den räknas in i förbehållsbeloppet. Äger du en bostad med ett värde över lånen kan Kronofogden kräva att den säljs, eftersom alla tillgångar i princip ska användas till att betala skulderna före avskrivningen.' },
      { q: 'Vad händer med betalningsanmärkningen vid skuldsanering?', a: `Uppgiften om skuldsanering får finnas hos kreditupplysningsföretagen i högst ${H.num(H.P.anmarkning.skuldsaneringAr)} år från beslutet att inleda, eller till planens slut om den löper längre. Under den tiden blir det i regel svårt att få nya lån, krediter eller avbetalningsköp. Läs mer på sidan om ${H.a('se-betalningsanmarkning', 'betalningsanmärkning')}.` },
    ],
    body: (H) => `<h2>Villkoren för skuldsanering</h2>
${villkor(H)}
<p>Villkoren står i ${H.src('skuldsaneringslag', '5–9 §§ skuldsaneringslagen')}. Kronofogden ser särskilt på hur skulderna uppstod, hur gamla de är, vad du har gjort för att betala och hur du medverkar i ärendet. En ny skuldsanering efter en tidigare kräver särskilda skäl.</p>
<h2>Så räknas betalningsutrymmet</h2>
<p>Enligt 33 § ska planen ta hänsyn till alla dina tillgångar och inkomster, efter avdrag för det som behövs för din och familjens försörjning. Kronofogden utgår från ${H.src('utsokningsbalk', 'reglerna om förbehållsbelopp i utsökningsbalken')}: normalbeloppet i ${H.src('kfmfs', 'Kronofogdens föreskrifter')}, ${H.kr(H.P.normalbelopp.ensam)} i månaden för en ensamstående vuxen under ${H.P.normalbelopp.ar}, plus normalbelopp för barnen och den faktiska, skäliga boendekostnaden. Det som blir över betalas varje månad till Kronofogden, som fördelar pengarna mellan borgenärerna.</p>
<h2>Från ansökan till avskrivning</h2>
<p>Du ansöker hos Kronofogden. Om villkoren verkar uppfyllda fattar myndigheten ett beslut om att inleda, och borgenärerna får yttra sig. Därefter beslutar Kronofogden om skuldsanering med en betalningsplan. Under planen betalar du varje månad och klarar dig utan nya skulder. När planen är fullföljd är du befriad från resten av de skulder som omfattas.</p>
<p>Om din inkomst ändras mycket kan planen omprövas, både uppåt och nedåt. Den kommunala budget- och skuldrådgivningen hjälper gratis med ansökan.</p>`,
  },
  en: {
    slug: 'debt-restructuring',
    nav: 'Debt restructuring',
    card: 'What you would pay each month for five years and what is written off.',
    title: 'Skuldsanering in Sweden 2026: payments and debt written off',
    description: 'Skuldsanering, Swedish debt restructuring, in 2026: work out the monthly payment after the protected amount, the five-year total and the share written off.',
    h1: 'Skuldsanering: debt restructuring in Sweden, worked out',
    intro: 'Calculator for skuldsanering in Sweden: enter your net income and your debts. The calculator shows a likely monthly payment under the plan and how much is written off once it ends.',
    resume: (H) => {
      const b = bsp(H);
      return `In Sweden, skuldsanering (debt restructuring) is granted by Kronofogden, the Swedish Enforcement Authority, under the Debt Restructuring Act (2016:675) to a private individual so indebted that the debts cannot be repaid within a foreseeable time, provided it is reasonable. During a payment plan that normally lasts ${H.num(H.P.skuldsanering.planAr)} years you pay what is left once the protected amount is set aside: the standard amount for you and your children plus a reasonable housing cost, the same benchmark as for wage garnishment. Whatever remains of the debts when the plan is completed is written off. <!--ex-->For a single parent with one child aged ${H.num(H.ex.childAge)}, net pay of ${H.kr(H.ex.netPay)}, rent of ${H.kr(H.ex.housing)} and debts of ${H.kr(SKULDER(H))}, the room to pay is about ${H.kr(b.perManad)} a month, ${H.kr(b.totalt)} over five years, and ${H.pct(b.andelAvskriven, 0)} of the debts is written off.<!--/ex--> The plan can be shorter for weighty reasons, and Kronofogden charges an annual fee for handling the payments.`;
    },
    faqs: (H) => [
      { q: 'How long does Swedish debt restructuring last?', a: `The payment plan normally lasts ${H.num(H.P.skuldsanering.planAr)} years. Kronofogden may set a shorter period for weighty reasons, such as old age or serious illness. If the plan is changed on review it can last up to ${H.num(H.P.skuldsanering.planArMax)} years in total, counted from the first restructuring decision.` },
      { q: 'Which debts does a Swedish skuldsanering cover?', a: 'Debts that existed when Kronofogden decided to open the case are covered, including ones a creditor did not file, provided the creditor knew about the case. New debts taken on after that decision are not covered and must be paid as normal, or Kronofogden can review and in the worst case revoke the restructuring.' },
      { q: 'Can I keep my home during debt restructuring in Sweden?', a: 'Yes, if the housing cost is reasonable for you and your family; it is counted in the protected amount. If you own a home worth more than the loans on it, Kronofogden can require a sale, because all assets are meant to go towards the debts.' },
      { q: 'How long does a Swedish restructuring stay on my credit record?', a: `The entry may be kept by Swedish credit reference agencies for at most ${H.num(H.P.anmarkning.skuldsaneringAr)} years from the decision to open the case, or until the plan ends if that is later. During that time new credit is hard to get. See the page on ${H.a('se-betalningsanmarkning', 'payment remarks in Sweden')}.` },
    ],
    body: (H) => `<h2>Skuldsanering in Sweden: the conditions</h2>
${villkor(H)}
<p>The conditions are in ${H.src('skuldsaneringslag', 'sections 5 to 9 of the Debt Restructuring Act')}. Kronofogden looks in particular at how the debts arose, how old they are, what you have done to pay and how you cooperate. A second restructuring after an earlier one needs special reasons.</p>
<h2>How the payment is worked out</h2>
<p>Under section 33 the plan takes account of all your assets and income, after deducting what you and your family need to live. Kronofogden relies on ${H.src('utsokningsbalk', 'the protected-amount rules of the Enforcement Code')}: the standard amount in ${H.src('kfmfs', 'its regulations')}, ${H.kr(H.P.normalbelopp.ensam)} a month for a single adult in ${H.P.normalbelopp.ar}, plus standard amounts for children and the actual, reasonable housing cost. What is left over is paid to Kronofogden every month and shared among the creditors.</p>
<h2>From application to write-off</h2>
<p>You apply to Kronofogden. If the conditions appear to be met, it decides to open the case and the creditors may comment. Kronofogden then decides on restructuring with a payment plan. During the plan you pay every month and avoid new debts. Once the plan is completed you are released from the rest of the debts it covers.</p>
<p>If your income changes a lot, the plan can be reviewed in either direction. Municipal budget and debt advisers help with the application free of charge.</p>`,
  },
});
