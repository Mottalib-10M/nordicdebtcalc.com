import { defineGuide, type Helpers } from '../../lib/guide-types';

const steg = (H: Helpers) => {
  const b = H.P.betalningsforelaggande; const sv = H.lang === 'sv';
  return H.table(sv ? ['Steg', 'Vad som händer', 'Kostnad'] : ['Step', 'What happens', 'Cost'], [
    [sv ? 'Ansökan' : 'Application', sv ? 'borgenären ansöker hos Kronofogden' : 'the creditor applies to Kronofogden', H.kr(b.ansokningsavgift)],
    [sv ? 'Föreläggande' : 'Order', sv ? `du delges och får normalt högst ${b.svarstidMaxDagar} dagar att svara` : `you are served and normally get at most ${b.svarstidMaxDagar} days to reply`, '–'],
    [sv ? 'Bestridande' : 'Dispute', sv ? `borgenären kan inom ${b.overflyttningVeckor} veckor begära att målet går till tingsrätten` : `the creditor may ask within ${b.overflyttningVeckor} weeks for the case to go to the district court`, '–'],
    [sv ? 'Utslag' : 'Judgment', sv ? 'om du inte svarar: utslag och anmärkning' : 'if you do not reply: judgment and payment remark', '–'],
    [sv ? 'Utsökning' : 'Enforcement', sv ? 'grundavgift för varje år ärendet pågår' : 'basic fee for each year the case runs', H.kr(b.grundavgiftUtsokning)],
  ], undefined, ['l', 'l', 'r']);
};

export default defineGuide({
  id: 'se-betalningsforelaggande', pays: 'se', rubrique: 'enforcement', order: 25, mini: 'se-forelaggande',
  related: ['se-inkassokrav', 'se-betalningsanmarkning', 'se-loneutmatning', 'se-inkasso'],
  sources: ['forelaggandelag', 'avgiftsforordning', 'rantelag'],
  local: {
    slug: 'betalningsforelaggande',
    nav: 'Betalningsföreläggande',
    card: 'Sista dag att bestrida och vad ett utslag kostar.',
    title: 'Betalningsföreläggande 2026: sista dag att bestrida',
    description: 'Betalningsföreläggande 2026: räkna ut sista dagen att bestrida hos Kronofogden, vad ansökningsavgiften och räntan lägger till och vad som händer vid utslag.',
    h1: 'Betalningsföreläggande: hur lång tid har du på dig?',
    intro: 'Räknare för betalningsföreläggande: skriv in beloppet och dagen då du fick brevet från Kronofogden. Räknaren visar sista dagen att svara och vad ett utslag skulle kosta.',
    resume: (H) => {
      const b = H.P.betalningsforelaggande;
      return `Ett betalningsföreläggande är borgenärens ansökan hos Kronofogden om att få en skuld fastställd utan rättegång, enligt lagen (1990:746) om betalningsföreläggande och handräckning. Kronofogden delger dig ansökan och förelägger dig att svara inom en viss tid, som enligt 25 § inte utan särskilda skäl får vara längre än ${H.num(b.svarstidMaxDagar)} dagar. Den exakta sista dagen står i brevet. Bestrider du inom tiden kan Kronofogden inte meddela utslag: borgenären får i stället inom ${H.num(b.overflyttningVeckor)} veckor begära att målet går över till tingsrätten. Svarar du inte meddelar Kronofogden snarast utslag enligt ansökan. Då läggs ansökningsavgiften på ${H.kr(b.ansokningsavgift)} till skulden, dröjsmålsräntan löper senast från delgivningen, och utslaget ger en betalningsanmärkning. Om borgenären sedan begär verkställighet tillkommer en grundavgift på ${H.kr(b.grundavgiftUtsokning)} för varje år ärendet pågår, som borgenären betalar till staten och som Kronofogden kan kräva tillbaka av dig.`;
    },
    faqs: (H) => [
      { q: 'Hur bestrider jag ett betalningsföreläggande?', a: 'Svara Kronofogden inom tiden i brevet, skriftligt eller digitalt, och säg att du bestrider kravet. Ange gärna skälet, till exempel att skulden redan är betald, att beloppet är fel eller att du aldrig har beställt varan. Ett bestridande behöver inte vara långt men måste komma fram i tid.' },
      { q: 'Vad händer om jag missar sista dagen?', a: 'Då meddelar Kronofogden utslag enligt ansökan, och utslaget gäller som en dom. Du kan ansöka om återvinning inom en månad från utslaget och få målet prövat på nytt. Under tiden kan utslaget verkställas och en betalningsanmärkning registreras, så vänta inte med ansökan.' },
      { q: 'Kostar det något att bestrida?', a: 'Nej, det kostar inget att bestrida hos Kronofogden. Går målet vidare till tingsrätten kan den som förlorar få betala motpartens rättegångskostnader, men i mål om små belopp är de kostnader som kan krävas begränsade. Läs brevet från tingsrätten noga om det kommer.' },
      { q: 'Måste jag betala hela kravet för att slippa utslag?', a: `Betalar du hela beloppet med ränta och avgift före sista dagen återkallar borgenären normalt ansökan. Är du bara oense om en del, till exempel en inkassoavgift över ${H.kr(H.P.inkasso.inkassokrav)}, kan du betala resten och bestrida just den delen, med en kort förklaring.` },
    ],
    body: (H) => `<h2>Betalningsföreläggande: steg för steg</h2>
${steg(H)}
<p>Reglerna står i ${H.src('forelaggandelag', 'lagen om betalningsföreläggande och handräckning')} och avgifterna i ${H.src('avgiftsforordning', 'förordningen om avgifter vid Kronofogdemyndigheten')}. Räntan följer ${H.src('rantelag', 'räntelagen')}.</p>
<h2>Delgivningen avgör tiden</h2>
<p>Tiden att svara börjar när du är delgiven, alltså när du har fått handlingarna på ett sätt som lagen godtar, till exempel genom att skriva under ett delgivningskvitto. Brevet anger hur många dagar du har och vilken som är sista dagen. Räknaren lägger till antalet dagar från den dag du skriver in.</p>
<h2>Bestrida eller betala</h2>
<p>Är skulden riktig är det oftast billigast att betala innan utslaget, eftersom du då slipper anmärkningen och de avgifter som kommer senare. Är den inte riktig ska du bestrida. Kronofogden prövar inte vem som har rätt: det gör tingsrätten om borgenären vill gå vidare.</p>
<p>Kom ihåg att ett utslag ger en ${H.a('se-betalningsanmarkning', 'betalningsanmärkning')} som kan finnas kvar i flera år. Har du bestritt men borgenären inte begär att målet går till tingsrätten inom tiden, avskrivs målet hos Kronofogden. Du får besked om vad som händer i varje steg, och du kan alltid fråga Kronofogden om hur långt ärendet har kommit.</p>`,
  },
  en: {
    slug: 'order-to-pay',
    nav: 'Order to pay',
    card: 'The last day to dispute and what a judgment costs.',
    title: 'Betalningsföreläggande in Sweden 2026: deadline and fees',
    description: 'Betalningsföreläggande, the Swedish order to pay, in 2026: the last day to dispute at Kronofogden, the fee and interest added, and what a judgment means.',
    h1: 'Betalningsföreläggande: how long do you have to reply in Sweden?',
    intro: 'Calculator for betalningsföreläggande in Sweden: enter the amount and the day you received the letter from Kronofogden. The calculator shows the last day to reply and what a judgment would cost.',
    resume: (H) => {
      const b = H.P.betalningsforelaggande;
      return `A betalningsföreläggande (order to pay) is a creditor's application to Kronofogden, the Swedish Enforcement Authority, to have a debt confirmed without a court case, under the Act on orders to pay and assistance (1990:746). Kronofogden serves you with the application and orders you to reply within a set time, which under section 25 may not exceed ${H.num(b.svarstidMaxDagar)} days without special reasons. The exact last day is in the letter. If you dispute in time, Kronofogden cannot issue a judgment: the creditor may instead ask within ${H.num(b.overflyttningVeckor)} weeks for the case to go to the district court. If you do not reply, Kronofogden promptly issues a judgment (utslag) in line with the application. The application fee of ${H.kr(b.ansokningsavgift)} is then added to the debt, late interest runs at the latest from service, and the judgment leads to a payment remark. If the creditor then seeks enforcement, a basic fee of ${H.kr(b.grundavgiftUtsokning)} applies for each year the case runs, paid by the creditor to the state and recoverable from you.`;
    },
    faqs: (H) => [
      { q: 'How do I dispute a Swedish order to pay?', a: 'Reply to Kronofogden within the time in the letter, on paper or online, and say that you dispute the claim. Give a reason if you can, for example that the debt is already paid, the amount is wrong or you never ordered the goods. A dispute need not be long, but it must arrive in time.' },
      { q: 'What if I miss the deadline at Kronofogden?', a: 'Kronofogden then issues a judgment in line with the application, and it has the force of a court ruling. You can apply for the case to be reopened (återvinning) within one month of the judgment. Meanwhile the judgment can be enforced and a payment remark recorded.' },
      { q: 'Does disputing an order to pay in Sweden cost anything?', a: 'No, disputing at Kronofogden is free. If the case goes on to the district court, the losing side may have to pay the other side’s legal costs, but in small claims the costs that can be charged are limited. Read any letter from the court carefully.' },
      { q: 'Must I pay the whole claim to avoid a Swedish judgment?', a: `If you pay the full amount with interest and the fee before the deadline, the creditor normally withdraws the application. If you only disagree with part of it, such as a collection fee above ${H.kr(H.P.inkasso.inkassokrav)}, you can pay the rest and dispute that part alone.` },
    ],
    body: (H) => `<h2>Betalningsföreläggande in Sweden: step by step</h2>
${steg(H)}
<p>The rules are in ${H.src('forelaggandelag', 'the Act on orders to pay and assistance')} and the fees in ${H.src('avgiftsforordning', 'the Ordinance on Enforcement Authority fees')}. Interest follows ${H.src('rantelag', 'the Interest Act')}.</p>
<h2>Service sets the clock</h2>
<p>The time to reply starts when you are served, meaning you have received the papers in a way the law accepts, for example by signing a receipt. The letter states how many days you have and which day is the last. The calculator adds that number of days to the date you enter.</p>
<h2>Dispute or pay</h2>
<p>If the debt is correct, paying before the judgment is usually cheapest, since you avoid the remark and the fees that come later. If it is not correct, dispute it. Kronofogden does not decide who is right: the district court does, if the creditor wants to go on.</p>
<p>Remember that a judgment leads to a ${H.a('se-betalningsanmarkning', 'payment remark')} that can stay for years.</p>`,
  },
});
