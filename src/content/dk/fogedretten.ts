import { defineGuide, type Helpers } from '../../lib/guide-types';

const afgifter = (H: Helpers) => {
  const r = H.P.retsafgift; const da = H.lang === 'da';
  return H.table(
    da ? ['Sag', 'Retsafgift'] : ['Case', 'Court fee'],
    [
      [da ? 'Betalingspåkrav' : 'Payment order (betalingspåkrav)', H.kr(r.betalingspaakrav)],
      [da ? 'Anmodning om udlæg' : 'Request for a levy (udlæg)', H.kr(r.udlaeg)],
      [da ? 'Anmodning om tvangsauktion' : 'Request for a forced auction', H.kr(r.auktion)],
      [da ? 'Yderligere, når auktionen ender med hammerslag' : 'Added when the auction ends with a sale', H.kr(r.hammerslag)],
      [da ? 'Ansøgning om gældssanering' : 'Application for debt relief', H.kr(H.P.gaeldssanering.afgift)],
    ],
    undefined, ['l', 'r'],
  );
};

export default defineGuide({
  id: 'dk-fogedretten',
  pays: 'dk',
  rubrique: 'enforcement',
  order: 210,
  mini: 'dk-fogedretten',
  related: ['dk-inkasso', 'dk-rki', 'dk-gaeldssanering'],
  sources: ['retsafgiftsloven', 'retsplejeloven'],
  local: {
    slug: 'fogedretten',
    nav: 'Fogedretten',
    card: 'Retsafgiften for påkrav, udlæg og auktion, og hvad du må beholde.',
    title: 'Fogedretten 2026: retsafgift, udlæg og hvad du må beholde',
    description: 'Fogedretten 2026: se retsafgiften for betalingspåkrav, udlæg og tvangsauktion, og hvad fogeden ikke må tage: et beskedent hjem, arbejdsredskaber og ny løn.',
    h1: 'Fogedretten: hvad koster sagen, og hvad må du beholde?',
    intro: 'Indkaldt til fogedretten? Vælg, hvad kreditor har bedt om. Beregneren viser retsafgiften, der lægges oven i gælden, og de grænser, loven sætter.',
    resume: (H) => {
      const r = H.P.retsafgift; const u = H.P.udlaeg;
      return `Fogedretten er den afdeling af byretten, der hjælper en kreditor med at få sit krav inddrevet. Tre sagstyper fylder mest, og hver har sin retsafgift. Et betalingspåkrav koster ${H.kr(r.betalingspaakrav)}, en anmodning om udlæg koster ${H.kr(r.udlaeg)}, og en tvangsauktion koster ${H.kr(r.auktion)} ved anmodningen og yderligere ${H.kr(r.hammerslag)}, hvis den ender med hammerslag. Kreditor lægger afgiften ud og kræver den normalt af dig sammen med gælden. Ved udlæg vurderer fogeden, hvor stor en del af din formue der er nødvendig for at dække kravet, men retsplejeloven beskytter en del: der kan ikke foretages udlæg i det, der er nødvendigt for at opretholde et beskedent hjem, og heller ikke i arbejdsredskaber til en værdi af op til ${H.kr(u.redskaber)}. Løn, der endnu ikke er udbetalt, kan først tages, når der er gået mere end ${H.num(u.lonDage)} dage efter lønperiodens udløb. Fogedretten kan fastsætte en afdragsordning på højst ${H.num(u.afdragManeder)} måneder uden kreditors samtykke, og et udlæg i løsøre, altså dine ting, bortfalder efter ${H.num(u.bortfaldAr)} år.`;
    },
    faqs: (H) => {
      const u = H.P.udlaeg;
      return [
        { q: 'Skal jeg møde op, når fogedretten indkalder mig?', a: 'Ja. Fogedretten kan indkalde dig til mødet og kræve, at du møder personligt. Bliver du væk uden gyldig grund, selv om indkaldelsen er forkyndt for dig på lovlig vis, kan fogedretten bestemme, at politiet skal hente dig. Kan du ikke komme den dag, så kontakt fogedretten i god tid og aftal et andet tidspunkt.' },
        { q: 'Hvad sker der på mødet i fogedretten?', a: 'Fogeden spørger til din økonomi: indkomst, udgifter, bolig, bil og andre værdier. Du har pligt til at svare sandt. Ejer du noget af værdi ud over det, der er beskyttet, kan fogeden foretage udlæg i det. Ejer du ikke noget, noteres det, og sagen slutter uden udlæg. Kreditor kan senere bede om et nyt møde i fogedretten.' },
        { q: 'Kan fogeden tage min løn?', a: `Ikke den løn, du mangler at få udbetalt for den igangværende periode: udlæg kan først ske, når der er gået mere end ${H.num(u.lonDage)} dage efter udløbet af den periode, lønnen er optjent i. Private kreditorer kan derfor ikke få en fast del af din løn hver måned. Penge, der allerede står på din konto, er ikke beskyttet på samme måde.` },
        { q: 'Kan jeg få en afdragsordning i fogedretten?', a: `Ja. Tilbyder du at betale gælden i afdrag, kan fogedretten godkende en afdragsordning og undlade udlæg, så længe du overholder den. Uden kreditors samtykke kan ordningen højst vare ${H.num(u.afdragManeder)} måneder. Springer du et afdrag over, kan kreditor bede fogedretten genoptage sagen. Tilbyd derfor kun et beløb, du faktisk kan betale hver måned.` },
        { q: 'Hvor længe gælder et udlæg i mine ting?', a: `Et udlæg i løsøre, bortset fra registrerede skibe og luftfartøjer, bortfalder ${H.num(u.bortfaldAr)} år efter at det blev foretaget. Fristen afbrydes blandt andet, hvis kreditor inden da beder om tvangsauktion. Et udlæg i fast ejendom, som er tinglyst, følger andre regler og bortfalder ikke på den måde.` },
      ];
    },
    body: (H) => {
      const u = H.P.udlaeg;
      return `<h2>Fogedretten: retsafgifterne</h2>
${afgifter(H)}
<p>Beløbene står i ${H.src('retsafgiftsloven', 'retsafgiftsloven')}, §§ 12, 13, 16 og 17. Afgiften er den samme, uanset hvor stor gælden er. Ud over afgiften kan fogedretten pålægge dig at betale kreditors udgifter til sagen.</p>
<h2>Det, fogeden ikke må tage</h2>
<p>Efter ${H.src('retsplejeloven', 'retsplejelovens § 509')} kan der ikke foretages udlæg i ting, der er nødvendige for at opretholde et beskedent hjem og en beskeden levefod for dig og din husstand; det gælder ikke fast ejendom. Ting til en værdi af op til ${H.kr(u.redskaber)}, som er nødvendige for dit eller husstandens arbejde eller uddannelse, er også beskyttet. § 511 beskytter løn, der endnu ikke er udbetalt.</p>
<h2>Fra betalingspåkrav til udlæg</h2>
<p>Et betalingspåkrav er kreditors genvej til et grundlag for udlæg, når der ikke er uenighed om kravet. Gør du indsigelse inden for den frist, der står i påkravet, fortsætter sagen som en almindelig retssag. Gør du ingenting, kan kreditor bede om udlæg. Retslige skridt som disse er også det, der kan føre til en registrering i ${H.a('dk-rki', 'RKI')}.</p>
<h2>Når gælden er for stor</h2>
<p>Fogedretten løser ikke en uoverskuelig gæld; den flytter kun værdier fra dig til kreditor. Kan du ikke betale inden for en overskuelig årrække, så se på ${H.a('dk-gaeldssanering', 'gældssanering')}, som behandles af skifteretten. Og kontrollér med beregneren for ${H.a('dk-inkasso', 'inkasso')}, at gebyrerne på kravet er lovlige, før du erkender beløbet i fogedretten.</p>`;
    },
  },
  en: {
    slug: 'fogedretten-bailiffs-court',
    nav: 'Bailiff’s court',
    card: 'Court fees for payment orders, levies and auctions in Denmark.',
    title: 'Fogedretten in Denmark 2026: court fees and what you keep',
    description: 'Fogedretten in Denmark 2026: the court fee for a payment order, a levy or a forced auction, and what the bailiff may not take: a modest home, tools, new pay.',
    h1: 'Fogedretten in Denmark: what does the case cost, and what do you keep?',
    intro: 'Calculator for fogedretten in Denmark: choose what the creditor has asked for. The calculator shows the court fee added to the debt and the limits the law sets.',
    resume: (H) => {
      const r = H.P.retsafgift; const u = H.P.udlaeg;
      return `Fogedretten, the bailiff’s division of the Danish district court, helps a creditor enforce a claim. Three kinds of case dominate, each with a fixed court fee. A payment order (betalingspåkrav) costs ${H.kr(r.betalingspaakrav)}, a request for a levy on your assets (udlæg) costs ${H.kr(r.udlaeg)}, and a forced auction costs ${H.kr(r.auktion)} on the request plus ${H.kr(r.hammerslag)} if it ends with a sale. The creditor advances the fee and normally claims it from you with the debt. In a levy the bailiff decides how much of your property is needed to cover the claim, but the Administration of Justice Act protects part of it: no levy may be made on what is necessary to keep a modest home, nor on work tools worth up to ${H.kr(u.redskaber)}. Pay not yet paid out can be taken only once more than ${H.num(u.lonDage)} days have passed since the end of the pay period, so Denmark has no monthly wage garnishment for private debts. The court can set an instalment plan of up to ${H.num(u.afdragManeder)} months without the creditor’s consent, and a levy on movables lapses after ${H.num(u.bortfaldAr)} year.`;
    },
    faqs: (H) => {
      const u = H.P.udlaeg;
      return [
        { q: 'Must I attend when the Danish bailiff’s court summons me?', a: 'Yes. The court can summon you to the hearing and order you to attend in person. If you stay away without a lawful excuse although the summons was properly served, the court can order the police to bring you in. If you cannot come that day, contact the court in good time and arrange another date.' },
        { q: 'What happens at a fogedret hearing in Denmark?', a: 'The bailiff asks about your finances: income, expenses, home, car and other assets. You must answer truthfully. If you own something of value beyond what is protected, a levy can be made on it. If you own nothing, that is recorded and the case ends without a levy. The creditor can ask for a new hearing later.' },
        { q: 'Can a Danish bailiff take my wages?', a: `Not the pay you have yet to receive for the current period: a levy is possible only once more than ${H.num(u.lonDage)} days have passed after the end of the period in which the pay was earned. Private creditors therefore cannot take a fixed share of your pay every month. Money already in your account is not protected in the same way.` },
        { q: 'Can I get an instalment plan at the Danish bailiff’s court?', a: `Yes. If you offer to pay the debt in instalments, the court can approve a plan and refrain from a levy for as long as you keep to it. Without the creditor’s consent the plan can last ${H.num(u.afdragManeder)} months at most. If you miss an instalment, the creditor can ask for the case to be resumed.` },
        { q: 'How long does a levy on my belongings last in Denmark?', a: `A levy on movables, other than registered ships and aircraft, lapses ${H.num(u.bortfaldAr)} year after it was made. The period is interrupted if, among other things, the creditor asks for a forced auction before then. A registered levy on real property follows other rules and does not lapse in that way.` },
      ];
    },
    body: (H) => {
      const u = H.P.udlaeg;
      return `<h2>Fogedretten in Denmark: the court fees</h2>
${afgifter(H)}
<p>The amounts are in sections 12, 13, 16 and 17 of the ${H.src('retsafgiftsloven', 'Court Fees Act (retsafgiftsloven)')}. The fee is the same whatever the size of the debt. In addition the court can order you to pay the creditor’s costs of the case.</p>
<h2>What the bailiff may not take</h2>
<p>Under ${H.src('retsplejeloven', 'section 509 of the Administration of Justice Act')}, no levy may be made on assets needed to maintain a modest home and a modest standard of living for you and your household; real property is not covered by that protection. Assets worth up to ${H.kr(u.redskaber)} that are necessary for your or your household’s work or education are protected too. The rule in § 511 protects pay that has not yet been paid out.</p>
<h2>From payment order to levy</h2>
<p>A payment order is the creditor’s short route to an enforceable basis where the claim is undisputed. If you object within the deadline stated in the order, the case continues as an ordinary lawsuit. If you do nothing, the creditor can request a levy. Legal steps of this kind are also what can lead to an entry in ${H.a('dk-rki', 'RKI')}.</p>
<h2>When the debt is too large</h2>
<p>The bailiff’s court does not solve unmanageable debt; it only moves assets from you to the creditor. If you cannot pay within a foreseeable number of years, look at ${H.a('dk-gaeldssanering', 'gældssanering')}, which is handled by the bankruptcy court. And check the fees on the claim with the ${H.a('dk-inkasso', 'collection calculator')} before you accept the amount in court.</p>`;
    },
  },
});
