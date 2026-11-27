import { defineGuide, type Helpers } from '../../lib/guide-types';

const MANADER = 24;
const bsp = (H: Helpers) => H.M.skuldebrev({ belopp: H.ex.debt, ranta: 0, manader: MANADER, start: `${H.today.slice(0, 4)}-01-01`, konsument: false });
const innehall = (H: Helpers) => {
  const sv = H.lang === 'sv';
  return H.table(sv ? ['Skriv in', 'Exempel'] : ['Include', 'Example'], [
    [sv ? 'Långivare och låntagare' : 'Lender and borrower', sv ? 'namn, personnummer, adress' : 'names, ID numbers, addresses'],
    [sv ? 'Belopp och datum' : 'Amount and date', sv ? 'beloppet som lånas ut och när' : 'the amount lent and when'],
    [sv ? 'Ränta' : 'Interest', sv ? 'räntesats per år, eller ingen ränta' : 'annual rate, or no interest'],
    [sv ? 'Återbetalning' : 'Repayment', sv ? 'belopp per månad och sista betalningsdag' : 'monthly amount and final due date'],
    [sv ? 'Underskrift' : 'Signature', sv ? 'låntagaren skriver under, gärna med vittnen' : 'signed by the borrower, ideally with witnesses'],
  ], undefined, ['l', 'l']);
};

export default defineGuide({
  id: 'se-skuldebrev', pays: 'se', rubrique: 'records', order: 50, mini: 'se-skuldebrev',
  related: ['se-inkasso', 'se-betalningsforelaggande', 'se-inkassobolag', 'se-betalningsanmarkning'],
  sources: ['preskriptionslag', 'rantelag'],
  local: {
    slug: 'skuldebrev',
    nav: 'Skuldebrev mellan privatpersoner',
    card: 'Månadsbelopp, ränta och när ett privat lån preskriberas.',
    title: 'Skuldebrev 2026: månadsbelopp, ränta och preskription',
    description: 'Skuldebrev 2026: räkna ut månadsbelopp och ränta för ett lån mellan privatpersoner, och när fordran preskriberas om inget krav skickas. Vad som ska stå med.',
    h1: 'Skuldebrev: vad ska låntagaren betala, och hur länge gäller det?',
    intro: 'Räknare för skuldebrev: skriv in lånebeloppet, räntan och antalet månader. Räknaren visar månadsbeloppet och när fordran preskriberas om inget händer.',
    resume: (H) => {
      const b = bsp(H);
      return `Ett skuldebrev är ett skriftligt löfte att betala tillbaka ett lån, till exempel mellan vänner eller släktingar. Det behöver ingen särskild form, men det bör ange vem som lånar ut och vem som lånar, beloppet, räntan, hur och när lånet ska betalas tillbaka, och låntagarens underskrift. Med ett skuldebrev blir det lättare att visa att det var ett lån och inte en gåva, och att få hjälp av Kronofogden om pengarna inte kommer tillbaka. <!--ex-->Ett lån på ${H.kr(H.ex.debt)} utan ränta som ska betalas på ${H.num(MANADER)} månader ger ${H.kr(b.manad)} i månaden.<!--/ex--> Fordran preskriberas enligt preskriptionslagen efter ${H.num(H.P.preskription.allmanAr)} år från tillkomsten om ingenting görs. Tiden bryts av en betalning, ett skriftligt krav eller att låntagaren erkänner skulden, och då börjar en ny period. Räntan får avtalas fritt mellan privatpersoner; saknas avtal om ränta gäller räntelagens regler när betalningen är försenad.`;
    },
    faqs: (H) => [
      { q: 'Måste ett skuldebrev bevittnas?', a: 'Nej, ett skuldebrev gäller utan vittnen. Vittnen och en kopia till var och en gör det dock lättare att bevisa att lånet finns och vad som avtalades. Det viktiga är att låntagaren skriver under och att beloppet och villkoren går att läsa utan tvekan.' },
      { q: 'När preskriberas ett privat lån?', a: `Efter ${H.num(H.P.preskription.allmanAr)} år räknat från att fordran uppkom, om inget avbrott sker. Ett skriftligt krav, en betalning eller att låntagaren erkänner skulden avbryter preskriptionen, och en ny tioårsperiod börjar. Skicka därför ett skriftligt krav i god tid innan tiden går ut.` },
      { q: 'Vilken ränta får jag ta på ett privat lån?', a: 'Mellan privatpersoner får ni själva avtala räntan. Skriv räntan per år i skuldebrevet, eller skriv att lånet är räntefritt. Betalar låntagaren för sent och ni inte har avtalat något annat, gäller räntelagens dröjsmålsränta från förfallodagen, alltså referensräntan plus åtta procentenheter, beräknad på det försenade beloppet.' },
      { q: 'Vad gör jag om lånet inte betalas tillbaka?', a: 'Skicka först ett skriftligt krav med en sista dag att betala. Betalas det ändå inte, kan du ansöka om betalningsföreläggande hos Kronofogden med skuldebrevet som underlag. Bestrider låntagaren, kan tingsrätten pröva saken. Ett tydligt skuldebrev gör den prövningen mycket enklare.' },
    ],
    body: (H) => `<h2>Det här bör stå i skuldebrevet</h2>
${innehall(H)}
<h2>Preskription och avbrott</h2>
<p>${H.src('preskriptionslag', 'Preskriptionslagen')} ger en allmän preskriptionstid på ${H.num(H.P.preskription.allmanAr)} år. För en fordran som en näringsidkare har på en konsument för en vara eller tjänst är tiden ${H.num(H.P.preskription.konsumentAr)} år, men det gäller inte vanliga lån mellan privatpersoner. Preskriptionen avbryts när låntagaren betalar, betalar ränta eller på annat sätt erkänner skulden, när långivaren skickar ett skriftligt krav, eller när långivaren väcker talan eller ansöker hos Kronofogden.</p>
<h2>Ränta vid försening</h2>
<p>Har ni bestämt en förfallodag i skuldebrevet, löper ${H.src('rantelag', 'dröjsmålsränta enligt räntelagen')} från den dagen om låntagaren betalar för sent, om ni inte avtalat en annan ränta. Ränta som ni avtalat för lånet gäller under hela lånetiden.</p>
<p>Går ärendet till Kronofogden, se sidan om ${H.a('se-betalningsforelaggande', 'betalningsföreläggande')}. Förvara originalet säkert och ge låntagaren en kopia. Skriv ett kvitto för varje betalning, eller låt betalningarna gå via bank så att de syns. Ett daterat och undertecknat skuldebrev är ofta det enda som visar att pengarna ska betalas tillbaka om parterna senare minns olika.</p>`,
  },
  en: {
    slug: 'promissory-note',
    nav: 'IOU between individuals',
    card: 'Monthly payment, interest and when a private loan becomes time-barred in Sweden.',
    title: 'Skuldebrev in Sweden 2026: IOU payments and limitation date',
    description: 'Skuldebrev, the Swedish IOU, in 2026: the monthly payment and total interest of a private loan, and when the claim becomes time-barred if nothing happens.',
    h1: 'Skuldebrev: what a Swedish IOU costs and how long it lasts',
    intro: 'Calculator for skuldebrev in Sweden: enter the amount lent, the interest and the number of months. The calculator shows the monthly payment and when the claim becomes time-barred if nothing happens.',
    resume: (H) => {
      const b = bsp(H);
      return `A skuldebrev is a written promise to repay a loan, for example between friends or relatives in Sweden. It needs no special form, but it should name the lender and the borrower and state the amount, the interest, how and when the loan is to be repaid, and carry the borrower's signature. With an IOU it is easier to show that the money was a loan and not a gift, and to get help from Kronofogden, the Swedish Enforcement Authority, if it is not repaid. <!--ex-->A loan of ${H.kr(H.ex.debt)} without interest, repaid over ${H.num(MANADER)} months, means ${H.kr(b.manad)} a month.<!--/ex--> Under the Limitation Act the claim becomes time-barred ${H.num(H.P.preskription.allmanAr)} years after it arose if nothing is done. The period is interrupted by a payment, a written demand or an acknowledgement of the debt, and a new period then starts. Private persons may agree any interest rate; without an agreed rate, the Interest Act applies once payment is late.`;
    },
    faqs: (H) => [
      { q: 'Does a Swedish IOU need witnesses?', a: 'No, a skuldebrev is valid without witnesses. Witnesses and a copy for each party do make it easier to prove that the loan exists and what was agreed. What matters most is that the borrower signs and that the amount and terms can be read without doubt.' },
      { q: 'When does a private loan become time-barred in Sweden?', a: `After ${H.num(H.P.preskription.allmanAr)} years from when the claim arose, unless the period is interrupted. A written demand, a payment or an acknowledgement by the borrower interrupts it and a new ten-year period begins. Send a written demand well before the time runs out.` },
      { q: 'What interest can I charge on a private loan in Sweden?', a: 'Between private persons you are free to agree the rate. Write the annual rate in the IOU. If the borrower pays late and you agreed nothing else, the Interest Act’s late interest applies from the due date: the reference rate plus eight percentage points.' },
      { q: 'What if a private loan is not repaid in Sweden?', a: 'First send a written demand with a last day to pay. If it is still not paid, you can apply to Kronofogden for an order to pay, using the IOU as evidence. If the borrower disputes it, the district court can decide. A clear IOU makes that much simpler.' },
    ],
    body: (H) => `<h2>Skuldebrev in Sweden: what the IOU should contain</h2>
${innehall(H)}
<h2>Limitation and interruption</h2>
<p>${H.src('preskriptionslag', 'The Limitation Act')} sets a general period of ${H.num(H.P.preskription.allmanAr)} years. For a claim a business has on a consumer for goods or services the period is ${H.num(H.P.preskription.konsumentAr)} years, but that does not apply to ordinary loans between private persons. The period is interrupted when the borrower pays, pays interest or otherwise acknowledges the debt, when the lender sends a written demand, or when the lender sues or applies to Kronofogden.</p>
<h2>Interest when payment is late</h2>
<p>If the IOU sets a due date, ${H.src('rantelag', 'late interest under the Interest Act')} runs from that day if the borrower pays late, unless you agreed another rate. Interest you agreed for the loan applies throughout its term.</p>
<p>If the matter goes to Kronofogden, see the page on the ${H.a('se-betalningsforelaggande', 'order to pay')}.</p>`,
  },
});
