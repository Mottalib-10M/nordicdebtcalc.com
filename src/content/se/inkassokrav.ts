import { defineGuide, type Helpers } from '../../lib/guide-types';

const bsp = (H: Helpers) => H.M.inkassoSteg(H.ex.debt, 4);
const forlopp = (H: Helpers) => {
  const sv = H.lang === 'sv'; const k = H.P.inkasso; const b = H.P.betalningsforelaggande;
  return H.table(sv ? ['Steg', 'Avgift som läggs till', 'Följd'] : ['Step', 'Fee added', 'Consequence'], [
    [sv ? '1. Inkassokrav' : '1. Collection demand', H.kr(k.inkassokrav), sv ? 'ingen anmärkning' : 'no payment remark'],
    [sv ? '2. Betalningsföreläggande' : '2. Order to pay', H.kr(b.ansokningsavgift), sv ? 'ränta senast från delgivningen' : 'interest at the latest from service'],
    [sv ? '3. Utslag' : '3. Judgment', '–', sv ? `anmärkning i upp till ${H.P.anmarkning.privatAr} år` : `payment remark for up to ${H.P.anmarkning.privatAr} years`],
    [sv ? '4. Utsökning' : '4. Enforcement', `${H.kr(b.grundavgiftUtsokning)} ${sv ? 'per år' : 'a year'}`, sv ? 'löneutmätning eller utmätning av egendom' : 'wage garnishment or seizure of property'],
  ], undefined, ['l', 'r', 'l']);
};

export default defineGuide({
  id: 'se-inkassokrav', pays: 'se', rubrique: 'fees', order: 34, mini: 'se-inkassokrav',
  related: ['se-inkasso', 'se-inkassobolag', 'se-betalningsforelaggande', 'se-loneutmatning'],
  sources: ['inkassokostnadslag', 'avgiftsforordning', 'kreditupplysningslag'],
  local: {
    slug: 'inkassokrav',
    nav: 'Inkassokrav: nästa steg',
    card: 'Vad som händer, och vad det kostar, om kravet inte betalas.',
    title: 'Inkassokrav 2026: vad händer om du inte betalar? Alla steg',
    description: 'Inkassokrav 2026: se steg för steg vad som händer om kravet inte betalas, från betalningsföreläggande och utslag till utmätning, och vad varje steg kostar dig.',
    h1: 'Inkassokrav: vad händer om du inte betalar?',
    intro: 'Räknare för inkassokrav: skriv in skulden och välj hur långt ärendet går. Räknaren visar vad som har lagts till och vilka följder steget får.',
    resume: (H) => {
      const b = bsp(H);
      return `Ett inkassokrav är ett brev där en borgenär eller ett inkassobolag kräver betalt för en förfallen skuld. Det är inget beslut och ger ingen betalningsanmärkning, men det är första steget i en kedja. Betalar eller bestrider du inte, kan borgenären ansöka om betalningsföreläggande hos Kronofogden och betala en ansökningsavgift som läggs på skulden. Svarar du inte där, meddelas utslag, och utslaget ger en betalningsanmärkning som får sparas i upp till ${H.num(H.P.anmarkning.privatAr)} år. Därefter kan borgenären begära utsökning: Kronofogden kan utmäta lön eller egendom, och en grundavgift tas ut för varje år ärendet pågår. <!--ex-->För en skuld på ${H.kr(H.ex.debt)} som går hela vägen blir avgifterna minst ${H.kr(b.avgifter)}, innan dröjsmålsräntan räknas in.<!--/ex--> Det billigaste är nästan alltid att agera vid första brevet: betala det som är riktigt och bestrida resten skriftligt, eller be om en avbetalningsplan.`;
    },
    faqs: (H) => [
      { q: 'Hur lång tid har jag på mig att betala ett inkassokrav?', a: 'Kravet ska ge dig en skälig tid att betala eller invända, och sista dagen står i brevet. Lagen anger inget exakt antal dagar för inkassokravet. Hör av dig före den dagen om du inte kan betala hela beloppet, så undviker du ofta att ärendet går vidare.' },
      { q: 'Kan jag få en avbetalningsplan i stället?', a: `Ja, om borgenären går med på det. En fullständig avbetalningsplan får kosta högst ${H.kr(H.P.inkasso.avbetalningsplan)}. Med en plan går ärendet normalt inte vidare till Kronofogden så länge du betalar enligt planen. Missar du en betalning kan hela skulden förfalla på nytt.` },
      { q: 'När blir det en betalningsanmärkning?', a: 'Inte av inkassokravet. Anmärkningen kommer när Kronofogden meddelar utslag eller när skulden lämnas till Kronofogden för indrivning. Därför spelar det stor roll att svara på ett betalningsföreläggande i tid, även om du inte kan betala hela skulden just nu. Ett svar stoppar utslaget.' },
      { q: 'Kan ett inkassokrav vara fel?', a: 'Ja. Skulden kan redan vara betald, beloppet kan vara fel, avgifterna kan överstiga lagens tak eller fordran kan vara preskriberad. Kontrollera brevet och bestrid det som är fel skriftligt. Ett bestritt krav kan inte bli utslag hos Kronofogden utan att en domstol prövar det.' },
    ],
    body: (H) => `<h2>Inkassokrav: kedjan från krav till utmätning</h2>
${forlopp(H)}
<p>Avgifterna kommer från ${H.src('inkassokostnadslag', 'lagen om ersättning för inkassokostnader')} och ${H.src('avgiftsforordning', 'förordningen om avgifter vid Kronofogdemyndigheten')}. Tiden för anmärkningen står i ${H.src('kreditupplysningslag', 'kreditupplysningslagen')}.</p>
<h2>Varför tidiga steg är billigast</h2>
<p>Varje nytt steg lägger till avgifter, och dröjsmålsräntan löper hela tiden, också på de belopp som inte är bestridda. Räntan räknas på skulden och inte på avgifterna. Ett utslag ger dessutom en anmärkning som kan göra det svårt att få lån eller hyra under flera år. Att ringa eller skriva till inkassobolaget innan sista dagen kostar inget och leder ofta till en plan.</p>
<h2>Om du inte kan betala alls</h2>
<p>Har du flera skulder som du inte kan betala, kontakta kommunens budget- och skuldrådgivning. Den är gratis och kan hjälpa dig att se om ${H.a('se-skuldsanering', 'skuldsanering')} är möjlig. Se också vad ${H.a('se-loneutmatning', 'löneutmätning')} skulle lämna kvar av lönen.</p>`,
  },
  en: {
    slug: 'collection-demand',
    nav: 'Collection demand: next steps',
    card: 'What happens in Sweden, and what it costs, if a demand is not paid.',
    title: 'Inkassokrav in Sweden 2026: what happens if you do not pay',
    description: 'Inkassokrav, the Swedish collection demand, in 2026: step by step from order to pay and judgment to enforcement, and what each step adds to the debt you owe.',
    h1: 'Inkassokrav: what happens in Sweden if you do not pay?',
    intro: 'Calculator for inkassokrav in Sweden: enter the debt and choose how far the case goes. The calculator shows what has been added and what the step leads to.',
    resume: (H) => {
      const b = bsp(H);
      return `An inkassokrav (collection demand) is a letter in which a creditor or collection agency in Sweden demands payment of an overdue debt. It is not a decision and does not lead to a payment remark, but it is the first link in a chain. If you neither pay nor dispute, the creditor can apply to Kronofogden, the Swedish Enforcement Authority, for an order to pay, and the application fee is added to the debt. If you do not reply there, a judgment (utslag) follows, and the judgment brings a payment remark that may be kept for up to ${H.num(H.P.anmarkning.privatAr)} years. The creditor can then ask for enforcement: Kronofogden can garnish wages or seize property, and a basic fee is charged for each year the case runs. <!--ex-->For a debt of ${H.kr(H.ex.debt)} that goes all the way, the fees come to at least ${H.kr(b.avgifter)} before late interest.<!--/ex--> Acting on the first letter is almost always cheapest: pay what is correct and dispute the rest in writing, or ask for an instalment plan.`;
    },
    faqs: (H) => [
      { q: 'How long do I have to pay an inkasso demand in Sweden?', a: 'The demand must give you a reasonable time to pay or object, and the last day is in the letter. The law sets no exact number of days for the demand itself. Get in touch before that day if you cannot pay in full; it often stops the case from moving on.' },
      { q: 'Can I get an instalment plan for a Swedish debt?', a: `Yes, if the creditor agrees. A complete instalment plan may cost at most ${H.kr(H.P.inkasso.avbetalningsplan)}. With a plan the case normally does not go to Kronofogden as long as you keep to it. If you miss a payment, the whole remaining debt can fall due again.` },
      { q: 'When does a Swedish payment remark appear?', a: 'Not with the collection demand. The remark comes when Kronofogden issues a judgment or when the debt is passed to Kronofogden for enforcement. That is why replying to an order to pay in time matters so much, even if you cannot pay.' },
      { q: 'Can a Swedish collection demand be wrong?', a: 'Yes. The debt may already be paid, the amount may be wrong, the fees may exceed the legal caps or the claim may be time-barred. Check the letter and dispute in writing what is wrong. A disputed claim cannot become a judgment at Kronofogden without a court looking at it.' },
    ],
    body: (H) => `<h2>Inkassokrav in Sweden: the chain from demand to enforcement</h2>
${forlopp(H)}
<p>The fees come from ${H.src('inkassokostnadslag', 'the Act on compensation for debt-collection costs')} and ${H.src('avgiftsforordning', 'the Ordinance on Enforcement Authority fees')}. The remark period is set by ${H.src('kreditupplysningslag', 'the Credit Information Act')}.</p>
<h2>Why early steps are cheapest</h2>
<p>Each new step adds fees, and late interest keeps running. A judgment also brings a remark that can make borrowing or renting difficult for years. Calling or writing to the agency before the deadline costs nothing and often leads to a plan.</p>
<h2>If you cannot pay at all</h2>
<p>If you have several debts you cannot pay, contact your municipality's free budget and debt advice service. It can help you see whether ${H.a('se-skuldsanering', 'debt restructuring')} is possible. See also what ${H.a('se-loneutmatning', 'wage garnishment')} would leave you from your pay.</p>`,
  },
});
