import { defineGuide, type Helpers } from '../../lib/guide-types';

const DAGE = 60;
const bsp = (H: Helpers, egen = false) => H.M.inkassoKostnad({ fordring: H.ex.debt, dage: DAGE, egen, rykkere: 3, dag: H.today });
const tabel = (H: Helpers) => {
  const k = H.P.inkasso; const da = H.lang === 'da';
  return H.table(
    da ? ['Krav til og med', 'Inkassobureau eller advokat (uden moms)', 'Kreditor selv (inkl. moms)'] : ['Claim up to', 'Agency or lawyer (excl. VAT)', 'Creditor itself (incl. VAT)'],
    k.trin.map((t: { til: number; fremmed: number; egen: number }) => [H.kr(t.til), H.kr(t.fremmed), H.kr(t.egen)]),
    da ? `Højeste inkassoomkostninger for krav opstået fra ${H.date(k.fraDato)}` : `Maximum collection costs for claims that arose from ${H.date(k.fraDato)}`, ['l', 'r', 'r'],
  );
};

export default defineGuide({
  id: 'dk-inkasso',
  pays: 'dk',
  rubrique: 'fees',
  order: 220,
  mini: 'dk-inkasso',
  related: ['dk-rki', 'dk-fogedretten', 'dk-gaeldssanering'],
  sources: ['renteloven', 'inkassobek', 'nationalbanken'],
  local: {
    slug: 'inkasso',
    nav: 'Hvad inkasso koster',
    card: 'Rykkergebyrer, inkassoomkostninger og morarente: lovens lofter.',
    title: 'Inkasso 2026: rykkergebyr, inkassoomkostninger og morarente',
    description: 'Inkasso 2026: beregn, hvad en ubetalt regning højst må koste med rykkergebyrer, inkassogebyr, inkassoomkostninger og morarente. Satserne fra bekendtgørelsen.',
    h1: 'Inkasso: hvad må en ubetalt regning højst koste?',
    intro: 'Er en regning gået til inkasso? Indtast beløbet og antal dage siden forfald. Beregneren viser det højeste beløb, kreditor kan kræve af dig i dag.',
    resume: (H) => {
      const r = H.P.rykker; const f = bsp(H); const e = bsp(H, true);
      return `Inkasso i Danmark er reguleret i renteloven, som lægger loft over alt det, en kreditor må lægge oven i en ubetalt regning. For hver rykker kan der højst kræves ${H.kr(r.gebyr)}, og kun for ${H.num(r.maksAntal)} rykkere om samme krav, sendt med mindst ${H.num(r.mellemrumDage)} dages mellemrum. Sendes sagen til inkasso, kan der kræves et inkassogebyr på højst ${H.kr(r.inkassogebyr)}. <!--ex-->Derudover kan kreditor kræve rimelige og relevante inkassoomkostninger, og deres størrelse står i en tabel: for et krav på ${H.kr(H.ex.debt)} højst ${H.kr(f.omkostninger)} uden moms, når et inkassobureau eller en advokat inddriver, og højst ${H.kr(e.omkostninger)} inklusive moms, når kreditor selv gør det. Endelig løber der morarente, altså rente for forsinket betaling: Nationalbankens udlånsrente plus otte procentpoint, i øjeblikket ${H.pct(f.rentesats, 2)} om året. Et krav på ${H.kr(H.ex.debt)}, der er ${DAGE} dage forsinket, kan dermed højst koste ${H.kr(f.ialt)} hos et inkassobureau med tre rykkere.<!--/ex--> Alt derudover kan du afvise at betale.`;
    },
    faqs: (H) => {
      const r = H.P.rykker; const m = H.P.morarente;
      return [
        { q: 'Hvor mange rykkergebyrer må kreditor tage?', a: `Højst ${H.num(r.maksAntal)} for det samme krav, og hvert gebyr må højst være ${H.kr(r.gebyr)}. Der kan kun kræves gebyr for rykkere, som er sendt med mindst ${H.num(r.mellemrumDage)} dages mellemrum, og rykkeren skal være sendt med rimelig grund. Får du en fjerde rykker med gebyr, eller to rykkere med få dages mellemrum, kan du afvise det overskydende.` },
        { q: 'Fra hvornår løber morarenten?', a: `Fra forfaldsdagen, hvis den var fastsat i forvejen, for eksempel på fakturaen. Er der ikke aftalt en forfaldsdag, skal der først betales rente, når der er gået ${H.num(m.pakravDage)} dage efter den dag, kreditor sendte eller fremsatte en anmodning om betaling. Renten beregnes af selve kravet, ikke af gebyrer og omkostninger.` },
        { q: 'Skal jeg betale moms af inkassoomkostningerne?', a: 'Kun hvis kreditor ikke er momsregistreret. Beløbene for inddrivelse gennem inkassobureau eller advokat er fastsat uden moms, og moms kan kun medregnes, når kreditor ikke selv kan trække den fra. Satserne for kreditors egen inddrivelse omfatter eventuel moms. Står der moms på opgørelsen fra et inkassobureau, så spørg, om kreditor er momsregistreret.' },
        { q: 'Gælder satserne også for gammel gæld?', a: `De satser, beregneren bruger, gælder for inddrivelsesomkostninger, hvor betalingskravet er opstået den ${H.date(H.P.inkasso.fraDato)} eller senere. For krav, der er opstået før den dato, gælder de tidligere regler, og dem viser vi ikke. Er din gæld ældre, kan du bede inkassobureauet oplyse, hvilken tabel beløbet er beregnet efter.` },
        { q: 'Hvad gør jeg, hvis jeg er uenig i kravet?', a: 'Skriv til kreditor eller inkassobureauet, at du gør indsigelse, og forklar hvorfor. Betal den del, du er enig i, så renten stopper på den. Kreditor kan kun kræve omkostninger for inddrivelse, der er rimelig og relevant, og kan ikke kræve dem, når forsinkelsen ikke skyldes dig. Er I uenige, må kreditor få sagen afgjort i retten.' },
      ];
    },
    body: (H) => {
      const f = bsp(H); const m = H.P.morarente;
      return `<h2>Inkasso: lofterne for omkostninger</h2>
${tabel(H)}
<p>Tabellen stammer fra ${H.src('inkassobek', 'bekendtgørelsen om udenretlige inddrivelsesomkostninger')}. Over det øverste trin lægges der ${H.pct(H.P.inkasso.overFremmed, 0)} af det overskydende beløb til, når et inkassobureau eller en advokat inddriver. Kravet er hovedstolen, altså det oprindelige beløb, med renter indtil forfaldsdagen, men uden morarente.</p>
<h2>Rykkergebyr og inkassogebyr</h2>
<p>Gebyrerne står i ${H.src('renteloven', 'rentelovens § 9 b')}. De kan kun kræves, når der var rimelig grund til at sende rykkeren eller overdrage sagen til inkasso. Er du forbruger, kan reglerne ikke fraviges til skade for dig.</p>
<h2>Morarenten</h2>
<p>Efter rentelovens § 5 er renten en referencesats med et tillæg på otte procentpoint. Referencesatsen er ${H.src('nationalbanken', 'Nationalbankens officielle udlånsrente')} pr. 1. januar og 1. juli. Den var ${H.pct(m.udlaansrente[1].rente, 2)} den 1. juli 2026, så morarenten er ${H.pct(f.rentesats, 2)} i andet halvår. I eksemplet giver ${DAGE} dage ${H.kr(f.rente, 2)} i rente.</p>
<h2>Hvis du ikke betaler</h2>
<p>Næste skridt er som regel et betalingspåkrav eller en anmodning om udlæg i ${H.a('dk-fogedretten', 'fogedretten')}, og så kommer retsafgiften oveni. Retslige skridt er også en af betingelserne for, at gælden kan ende i ${H.a('dk-rki', 'RKI')}.</p>`;
    },
  },
  en: {
    slug: 'debt-collection-fees',
    nav: 'Collection costs',
    card: 'Reminder fees, collection costs and late interest: the Danish caps.',
    title: 'Inkasso in Denmark 2026: reminder fees and collection costs',
    description: 'Inkasso in Denmark 2026: work out the most an unpaid bill can cost with reminder fees, the handover fee, capped collection costs and statutory late interest.',
    h1: 'Inkasso in Denmark: what is the most an unpaid bill can cost?',
    intro: 'Calculator for inkasso in Denmark: enter the amount and the days since it fell due. The calculator shows the most a creditor may ask you to pay today.',
    resume: (H) => {
      const r = H.P.rykker; const f = bsp(H); const e = bsp(H, true);
      return `Inkasso, debt collection in Denmark, is governed by the Interest Act (renteloven), which caps everything a creditor may add to an unpaid bill. Each reminder letter may carry a fee of at most ${H.kr(r.gebyr)}, for no more than ${H.num(r.maksAntal)} reminders on the same claim, sent at least ${H.num(r.mellemrumDage)} days apart. Handing the case to collection allows one further fee of at most ${H.kr(r.inkassogebyr)}. <!--ex-->The creditor may also claim reasonable and relevant collection costs, set by a table: for a claim of ${H.kr(H.ex.debt)}, at most ${H.kr(f.omkostninger)} before VAT when an agency or lawyer collects, and at most ${H.kr(e.omkostninger)} including VAT when the creditor collects itself. Finally, late interest runs at Danmarks Nationalbank’s lending rate plus eight percentage points, currently ${H.pct(f.rentesats, 2)} a year. A claim of ${H.kr(H.ex.debt)} that is ${DAGE} days late can thus cost at most ${H.kr(f.ialt)} with an agency and three reminders.<!--/ex--> You can refuse anything beyond that.`;
    },
    faqs: (H) => {
      const r = H.P.rykker; const m = H.P.morarente;
      return [
        { q: 'How many reminder fees may a Danish creditor charge?', a: `At most ${H.num(r.maksAntal)} for the same claim, each of no more than ${H.kr(r.gebyr)}. A fee is only allowed for reminders sent at least ${H.num(r.mellemrumDage)} days apart, and the reminder must have been sent with reasonable cause. A fourth reminder fee, or two reminders a few days apart, can be refused.` },
        { q: 'From when does Danish late interest run?', a: `From the due date, if it was fixed in advance, for instance on the invoice. Where no due date was agreed, interest is payable only once ${H.num(m.pakravDage)} days have passed since the creditor sent or made a request for payment. Interest is calculated on the claim itself, not on fees and costs.` },
        { q: 'Is VAT added to Danish collection costs?', a: 'Only if the creditor is not VAT-registered. The amounts for collection through an agency or lawyer are set before VAT, and VAT may be included only where the creditor cannot deduct it. The amounts for the creditor’s own collection include any VAT. If an agency statement shows VAT, ask whether the creditor is VAT-registered.' },
        { q: 'Do the Danish collection caps apply to old debts?', a: `The amounts in the calculator apply to collection costs where the payment claim arose on ${H.date(H.P.inkasso.fraDato)} or later. Earlier rules apply to claims that arose before that date, and we do not show them. If your debt is older, ask the agency which table the amount was taken from.` },
        { q: 'What if I dispute a collection claim in Denmark?', a: 'Write to the creditor or the agency that you object, and say why. Pay the part you accept, so interest stops on it. A creditor may only claim costs for collection that is reasonable and relevant, and cannot claim them where the delay was not your doing. A genuine dispute has to be settled in court.' },
      ];
    },
    body: (H) => {
      const f = bsp(H); const m = H.P.morarente;
      return `<h2>Inkasso in Denmark: the cost ceilings</h2>
${tabel(H)}
<p>The table comes from the ${H.src('inkassobek', 'Executive Order on out-of-court collection costs')}. Beyond the top bracket, ${H.pct(H.P.inkasso.overFremmed, 0)} of the excess is added for collection through an agency or lawyer. The claim means the principal with interest up to the due date, not late interest.</p>
<h2>Reminder and handover fees</h2>
<p>The fees are in ${H.src('renteloven', 'section 9 b of the Interest Act')}. They may be charged only where the reminder was sent, or the case was handed over, with reasonable cause. For consumers the rules cannot be varied to the debtor’s disadvantage.</p>
<h2>Late interest</h2>
<p>Under section 5 the rate is a reference rate plus eight per cent. The reference rate is ${H.src('nationalbanken', 'Danmarks Nationalbank’s official lending rate')} on 1 January and 1 July. It stood at ${H.pct(m.udlaansrente[1].rente, 2)} on 1 July 2026, so late interest is ${H.pct(f.rentesats, 2)} for the second half of the year. In the example, ${DAGE} days produce ${H.kr(f.rente, 2)}.</p>
<h2>If you do not pay</h2>
<p>The next step is usually a payment order or a request for a levy at the ${H.a('dk-fogedretten', 'bailiff’s court')}, which adds a court fee. Legal steps are also one of the conditions for the debt to reach ${H.a('dk-rki', 'RKI')}.</p>`;
    },
  },
});
