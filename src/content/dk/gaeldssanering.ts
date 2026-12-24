import { defineGuide, type Helpers } from '../../lib/guide-types';

const GAELD = (H: Helpers) => H.ex.debt * 15;
const bsp = (H: Helpers) => H.M.gaeldssanering({ netto: H.ex.netPay, bolig: H.ex.housing, gaeld: GAELD(H), par: false, barnAldre: [H.ex.childAge] });
// Table d'un millésime de satser ; sans second argument : celui en vigueur le jour du build (H.P.raadighed).
const satser = (H: Helpers, r = H.P.raadighed) => {
  const da = H.lang === 'da';
  return H.table(
    da ? ['Hvem', 'Rådighedsbeløb pr. måned'] : ['Who', 'Disposable amount per month'],
    [
      [da ? 'Skyldneren' : 'The debtor', H.kr(r.enlig)],
      [da ? 'Tillæg, når der er ægtefælle eller samlever' : 'Addition where there is a spouse or partner', H.kr(r.aegtefaelleTillaeg)],
      [da ? 'Barn under 2 år' : 'Child under 2', H.kr(r.barn[0].belob)],
      [da ? 'Barn 2–6 år' : 'Child aged 2–6', H.kr(r.barn[1].belob)],
      [da ? 'Barn 7–17 år' : 'Child aged 7–17', H.kr(r.barn[2].belob)],
    ],
    da ? `Satser for ${r.ar}; boligudgiften trækkes fra for sig` : `Amounts for ${r.ar}; housing is deducted separately`, ['l', 'r'],
  );
};

// L'autre millésime : 2027 tant que 2026 est en vigueur (BEK nr. 1245 af 2.12.2026), puis 2026 pour mémoire.
const andet = (H: Helpers) => {
  const n = H.P.raadighed; const da = H.lang === 'da'; const nyt = n.ar < H.M.DK.raadighed2027.ar;
  const o = nyt ? H.M.DK.raadighed2027 : H.M.DK.raadighed;
  if (nyt) return da
    ? `<h2>Rådighedsbeløb ${o.ar}: gælder fra 1. januar ${o.ar}</h2>
${satser(H, o)}
<p>Satserne for ${o.ar} står i ${H.src(o.src, 'bekendtgørelse nr. 1245 af 2. december 2026')}. Den træder i kraft den 1. januar ${o.ar} og gælder for kendelser om gældssanering, der afsiges efter dette tidspunkt: skyldnerens rådighedsbeløb stiger fra ${H.kr(n.enlig)} til ${H.kr(o.enlig)} om måneden. Beregneren på siden skifter til de nye satser ved årsskiftet.</p>`
    : `<h2>Disposable amounts for ${o.ar}: in force from 1 January ${o.ar}</h2>
${satser(H, o)}
<p>The ${o.ar} amounts are in ${H.src(o.src, 'Executive Order 1245 of 2 December 2026')}. It enters into force on 1 January ${o.ar} and applies to debt relief orders made after that date: the debtor’s disposable amount rises from ${H.kr(n.enlig)} to ${H.kr(o.enlig)} a month. The calculator on this page switches to the new amounts at the turn of the year.</p>`;
  return da
    ? `<h2>Rådighedsbeløb ${o.ar}, året før</h2>
${satser(H, o)}
<p>Satserne for ${o.ar} stod i ${H.src(o.src, 'ændringsbekendtgørelsen for ' + o.ar)} og gjaldt for kendelser afsagt til og med den 31. december ${o.ar}.</p>`
    : `<h2>Disposable amounts for ${o.ar}, the previous year</h2>
${satser(H, o)}
<p>The ${o.ar} amounts were in ${H.src(o.src, 'the amending order for ' + o.ar)} and applied to orders made up to 31 December ${o.ar}.</p>`;
};

export default defineGuide({
  id: 'dk-gaeldssanering',
  pays: 'dk',
  rubrique: 'relief',
  order: 200,
  mini: 'dk-gaeldssanering',
  related: ['dk-rki', 'dk-fogedretten', 'dk-inkasso'],
  sources: ['konkursloven', 'gaeldssaneringsbek', 'gaeldssaneringsbek2026', 'gaeldssaneringsbek2027', 'borgerGaeldssanering'],
  local: {
    slug: 'gaeldssanering',
    nav: 'Gældssanering',
    card: 'Hvad du betaler i tre år, og hvor meget gæld der bortfalder.',
    title: 'Gældssanering 2026: afdrag i 3 år og hvad der bortfalder',
    description: 'Gældssanering 2026: beregn dit månedlige afdrag ud fra nettoindkomst, bolig og rådighedsbeløb, hvad du betaler på tre år, og hvor meget gæld der bortfalder.',
    h1: 'Gældssanering: hvad skal du betale, og hvad slipper du for?',
    intro: 'Beregner for gældssanering: indtast indkomst, boligudgift og samlet gæld. Beregneren viser afdraget hver måned, og hvor meget gæld der bortfalder efter tre år.',
    resume: (H) => {
      const g = H.P.gaeldssanering; const r = H.P.raadighed; const b = bsp(H);
      return `Gældssanering er skifterettens afgørelse (en kendelse) om, at din gæld sættes ned eller bortfalder. Du kan få den, hvis du er insolvent, altså ikke kan betale din gæld og ikke har udsigt til at kunne det inden for de nærmeste år, og hvis kendelsen vil give en varig forbedring af din økonomi. Afdragsperioden er ${H.num(g.planAr)} år. I den tid betaler du det, der er tilbage af husstandens nettoindkomst, når en rimelig boligudgift og rådighedsbeløbet er trukket fra. Rådighedsbeløbet er i ${r.ar} ${H.kr(r.enlig)} om måneden for dig selv, med et tillæg på ${H.kr(r.aegtefaelleTillaeg)}, hvis du har ægtefælle eller samlever, og et beløb for hvert barn efter alder. <!--ex-->For en enlig forsørger med ét barn på ${H.num(H.ex.childAge)} år, ${H.kr(H.ex.netPay)} i nettoindkomst, ${H.kr(H.ex.housing)} i boligudgift og ${H.kr(GAELD(H))} i gæld bliver afdraget ${H.kr(b.perManed)} om måneden, ${H.kr(b.ialt)} i alt, og ${H.kr(b.bortfalder)} bortfalder.<!--/ex--> Det koster ikke noget at søge.`;
    },
    faqs: (H) => {
      const g = H.P.gaeldssanering;
      return [
        { q: 'Hvem kan få gældssanering?', a: 'Du skal kunne vise, at du er insolvent, og at en gældssanering vil føre til en varig forbedring af dine økonomiske forhold. Skifteretten ser også på, hvor gammel gælden er, hvordan den er opstået, og hvad du har gjort for at betale af. Er din indkomst og dine udgifter uafklarede, kan du normalt ikke få en kendelse endnu.' },
        { q: 'Hvornår siger skifteretten nej til gældssanering?', a: 'Konkursloven nævner tilfælde, hvor skifteretten normalt ikke kan afsige kendelse. Det gælder blandt andet, når din økonomi er uafklaret, og når en væsentlig del af gælden er stiftet på en uforsvarlig måde. Retten kan også afvise at indlede sagen, hvis der ikke er rimelig udsigt til en kendelse, eller hvis du udebliver fra mødet i skifteretten.' },
        { q: 'Kan afdragsperioden blive længere end tre år?', a: `Ja, i to situationer. Perioden kan forlænges, når det er nødvendigt, for at du kan beholde din bolig eller aktiver, du har brug for. Og hvis den væsentligste del af gælden er studiegæld, og du ikke har gæld fra erhvervsvirksomhed, kan perioden sættes op, dog højst til ${H.num(g.maksStudieAr)} år. Ellers er den ${H.num(g.planAr)} år.` },
        { q: 'Hvad sker der med gæld, som er sikret ved pant?', a: 'En gældssanering omfatter gæld, der er stiftet, før sagen blev indledt. Gæld med pant er undtaget, så langt pantet dækker den: har banken pant i din bolig, skal den del af lånet, som boligens værdi kan dække, fortsat betales. Den del, der ligger ud over pantets værdi, behandles som anden gæld og kan sættes ned.' },
        { q: 'Kan en gældssanering blive ophævet?', a: 'Ja. Skifteretten kan efter anmodning fra en kreditor ophæve kendelsen, hvis det viser sig, at du har handlet svigagtigt under sagen, eller hvis du groft forsømmer dine pligter efter kendelsen, for eksempel ved ikke at betale afdragene. Bliver kendelsen ophævet, lever den gamle gæld op igen. Betal derfor afdragene først hver måned.' },
      ];
    },
    body: (H) => {
      const g = H.P.gaeldssanering; const b = bsp(H);
      return `<h2>Gældssanering: betingelserne i konkursloven</h2>
<p>Reglerne står i ${H.src('konkursloven', 'konkurslovens afsnit om gældssanering')}. Efter § 197 kan skifteretten afsige kendelse, når du kan vise, at du er insolvent, og når kendelsen må forventes at give en varig forbedring af din økonomi. Du søger hos skifteretten, og ifølge ${H.src('borgerGaeldssanering', 'borger.dk')} koster det ikke noget at søge.</p>
<h2>Sådan beregnes afdraget</h2>
${satser(H)}
${andet(H)}
<p>Fremgangsmåden følger af ${H.src('gaeldssaneringsbek', 'bekendtgørelsen om gældssanering')}: fra din og din ægtefælles månedlige nettoindkomst trækkes en rimelig nettoboligudgift, udgifter til børn og samvær og rådighedsbeløbet. Resten er afdraget, som dog aldrig kan overstige din egen nettoindkomst. Satserne reguleres hvert år; tallene for ${H.P.raadighed.ar} står i ${H.src(H.P.raadighed.src, 'ændringsbekendtgørelsen')}. I eksemplet er rådighedsbeløbet ${H.kr(b.raadighed)}.</p>
<h2>Tre år, og så er resten væk</h2>
<p>Afdragsperioden begynder den første i måneden, efter at kendelsen er blevet endelig, og varer ${H.num(g.planAr)} år. Når den er slut, kan kreditorerne ikke kræve resten; i eksemplet bortfalder ${H.pct(b.andelBortfald, 0)} af gælden. Oplysning om en endeligt godkendt gældssanering må ikke videregives af et kreditoplysningsbureau; se siden om ${H.a('dk-rki', 'RKI')}.</p>
<h2>Før du søger</h2>
<p>Saml årsopgørelser, lønsedler, budget og en liste over alle kreditorer. Kører der allerede en sag i ${H.a('dk-fogedretten', 'fogedretten')}, så oplys det i ansøgningen. Og tjek med beregneren for ${H.a('dk-inkasso', 'inkasso')}, om de gebyrer, der er lagt på gælden, holder sig inden for lovens lofter.</p>`;
    },
  },
  en: {
    slug: 'gaeldssanering-debt-relief',
    nav: 'Debt relief',
    card: 'What you pay over three years in Denmark and how much debt lapses.',
    title: 'Gældssanering in Denmark 2026: three-year debt relief sums',
    description: 'Gældssanering in Denmark 2026: work out the monthly instalment from net income, housing and the disposable amount, the three-year total and debt that lapses.',
    h1: 'Gældssanering in Denmark: what do you pay, and what lapses?',
    intro: 'Calculator for gældssanering in Denmark: enter income, housing cost and total debts. The calculator shows the monthly instalment and how much debt lapses after three years.',
    resume: (H) => {
      const g = H.P.gaeldssanering; const r = H.P.raadighed; const b = bsp(H);
      return `Gældssanering is an order by the Danish bankruptcy court (skifteretten) reducing or cancelling your debts. It is open to you if you are insolvent, meaning you cannot pay and have no prospect of doing so in the coming years, and if the order would bring a lasting improvement in your finances. The instalment period is ${H.num(g.planAr)} years. During it you pay what is left of the household’s net income after a reasonable housing cost and a fixed disposable amount (rådighedsbeløb). In ${r.ar} that amount is ${H.kr(r.enlig)} a month for you, with ${H.kr(r.aegtefaelleTillaeg)} added if you have a spouse or cohabiting partner, plus an amount per child by age. <!--ex-->For a single parent with one child aged ${H.num(H.ex.childAge)}, net income of ${H.kr(H.ex.netPay)}, housing of ${H.kr(H.ex.housing)} and debts of ${H.kr(GAELD(H))}, the instalment is ${H.kr(b.perManed)} a month, ${H.kr(b.ialt)} in all, and ${H.kr(b.bortfalder)} lapses.<!--/ex--> Applying costs nothing.`;
    },
    faqs: (H) => {
      const g = H.P.gaeldssanering;
      return [
        { q: 'Who can get gældssanering in Denmark?', a: 'You must show that you are insolvent and that debt relief would lead to a lasting improvement in your financial situation. The bankruptcy court also looks at how old the debt is, how it arose and what you have done to pay it down. If your income and expenses are still unsettled, an order cannot normally be made yet.' },
        { q: 'When does a Danish court refuse debt relief?', a: 'The Bankruptcy Act lists situations in which an order cannot normally be made, among them unsettled finances and a substantial part of the debt having been incurred irresponsibly. The court can also decline to open the case if there is no reasonable prospect of an order, or if you fail to attend the meeting at the court.' },
        { q: 'Can the Danish instalment period exceed three years?', a: `Yes, in two situations. It can be longer where that is necessary for you to keep your home or assets you need. And where most of the debt is student debt and none comes from business activity, the period can be extended, to no more than ${H.num(g.maksStudieAr)} years. Otherwise it is ${H.num(g.planAr)} years.` },
        { q: 'What happens to mortgage debt in a Danish debt relief?', a: 'Debt relief covers debts incurred before the case was opened. Secured claims are excluded to the extent the security covers them: if the bank holds a mortgage on your home, the part of the loan that the value of the home can cover must still be paid. The part beyond that value is treated like other debt and can be reduced.' },
        { q: 'Can a Danish debt relief order be revoked?', a: 'Yes. At a creditor’s request the court can revoke the order if it emerges that you acted fraudulently during the case, or if you grossly neglect your duties under the order, for example by not paying the instalments. If the order is revoked, the old debts revive. Pay the instalment first each month.' },
      ];
    },
    body: (H) => {
      const g = H.P.gaeldssanering; const b = bsp(H);
      return `<h2>Gældssanering in Denmark: the statutory test</h2>
<p>The rules are in the ${H.src('konkursloven', 'debt relief part of the Bankruptcy Act (konkursloven)')}. Under § 197 the court may make an order where you show that you are insolvent and the order can be expected to improve your situation lastingly. You apply to the bankruptcy court, and according to ${H.src('borgerGaeldssanering', 'borger.dk')}, the official citizen portal, applying is free.</p>
<h2>How the instalment is worked out</h2>
${satser(H)}
${andet(H)}
<p>The method follows the ${H.src('gaeldssaneringsbek', 'Executive Order on debt relief')}: from your and your spouse’s monthly net income, a reasonable net housing cost, costs for children and contact, and the disposable amount are deducted. What remains is the instalment, which can never exceed your own net income. The amounts are adjusted each year; those for ${H.P.raadighed.ar} are in the ${H.src(H.P.raadighed.src, 'amending order')}. In the example the disposable amount is ${H.kr(b.raadighed)}.</p>
<h2>Three years, then the rest is gone</h2>
<p>The period starts on the first day of the month after the order becomes final and lasts ${H.num(g.planAr)} years. Once it ends, creditors cannot claim the remainder; in the example ${H.pct(b.andelBortfald, 0)} of the debt lapses. A finally approved debt relief may not be disclosed by a credit reference agency; see the page on ${H.a('dk-rki', 'RKI')}.</p>
<h2>Before you apply</h2>
<p>Gather tax assessments, payslips, a budget and a list of every creditor. If a case is already running at the ${H.a('dk-fogedretten', 'bailiff’s court')}, say so in the application. And use the ${H.a('dk-inkasso', 'Danish collection calculator')} to check that the fees added to your debts stay within the statutory caps.</p>`;
    },
  },
});
