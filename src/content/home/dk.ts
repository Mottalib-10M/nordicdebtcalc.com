import { defineHome, type Helpers } from '../../lib/guide-types';

const GAELD = (H: Helpers) => H.ex.debt * 10;
const bsp = (H: Helpers) => H.M.gaeldssanering({ netto: H.ex.netPay, bolig: H.ex.housing, gaeld: GAELD(H), par: false, barnAldre: [H.ex.childAge] });

export default defineHome({
  pays: 'dk', mini: 'dk-check',
  sources: ['konkursloven', 'gaeldssaneringsbek', 'gaeldssaneringsbek2026', 'renteloven', 'inkassobek', 'nationalbanken', 'retsafgiftsloven', 'retsplejeloven', 'databeskyttelsesloven', 'foraeldelsesloven'],
  texte: {
    title: 'Gæld og inkasso 2026: hvad du må beholde, og hvad du betaler',
    description: 'Gæld i Danmark 2026: beregn rådighedsbeløb og gældssanering, rykkergebyrer, inkassoomkostninger og morarente, retsafgiften i fogedretten og fristen i RKI.',
    h1: 'Gæld: hvor lang tid tager det, og hvad må du beholde?',
    intro: 'Indtast din løn og din gæld. Beregneren viser, hvad der er til overs efter bolig og rådighedsbeløb, og hvor mange år det tager at betale det hele.',
    resume: (H) => {
      const b = bsp(H); const r = H.P.rykker;
      return `Kan du ikke betale din gæld i Danmark, møder du de samme trin: rykkere, inkasso, betalingspåkrav eller udlæg i fogedretten og måske en registrering i RKI. På hvert trin sætter loven grænser. Et rykkergebyr må højst være ${H.kr(r.gebyr)}, og der må højst kræves ${H.num(r.maksAntal)} af dem. Inkassoomkostningerne følger en fast tabel, og morarenten er Nationalbankens udlånsrente plus otte procentpoint, lige nu ${H.pct(H.M.morarente(H.today), 2)} om året. I fogedretten koster et betalingspåkrav eller et udlæg ${H.kr(H.P.retsafgift.udlaeg)} i retsafgift. Private kreditorer kan ikke få en fast del af din løn, men de kan få udlæg i det, du ejer. Er gælden for stor, kan skifteretten give gældssanering: i ${H.num(H.P.gaeldssanering.planAr)} år betaler du det, der er tilbage efter en rimelig boligudgift og et rådighedsbeløb på ${H.kr(H.P.raadighed.enlig)} om måneden plus et beløb pr. barn. <!--ex-->For en enlig forsørger med ét barn, ${H.kr(H.ex.netPay)} i nettoløn og ${H.kr(H.ex.housing)} i boligudgift er der ${H.kr(b.perManed)} til overs om måneden.<!--/ex--> En oplysning i RKI må højst være ${H.num(H.P.rki.ar)} år gammel.`;
    },
    faqs: (H) => [
      { q: 'Hvor begynder jeg, når jeg har meget gæld?', a: 'Lav en liste over al gæld med beløb, kreditor og rente, og regn ud, hvad der er til overs af indkomsten efter bolig og faste udgifter. Kontakt derefter en gratis gældsrådgivning; flere frivillige organisationer og kommuner tilbyder det. Rådgiveren kan hjælpe dig med et budget, med at forhandle afdrag og med en ansøgning om gældssanering.' },
      { q: 'Hvilken gæld skal jeg betale først?', a: 'Betal først det, der truer din bolig og din hverdag: husleje eller boliglån, el og varme. Gæld til det offentlige kan trækkes direkte i din løn, så den bør du også have en aftale om. Kontakt de øvrige kreditorer tidligt, og bed om henstand eller en afdragsordning, før sagen går til inkasso eller fogedretten.' },
      { q: 'Hvornår bliver min gæld forældet?', a: `Den almindelige forældelsesfrist er ${H.num(H.P.foraeldelse.almindeligAr)} år. Fristen er ${H.num(H.P.foraeldelse.erkendtAr)} år, når gælden er skriftligt erkendt eller fastslået ved dom eller andet bindende grundlag, og det samme gælder pengelån. Fristen afbrydes blandt andet, når du erkender gælden, eller når kreditor tager retslige skridt. Mange gamle krav er derfor ikke forældede, selv om de føles gamle.` },
      { q: 'Kan en privat kreditor trække i min løn?', a: `Nej, ikke løbende. Retsplejeloven tillader først udlæg i løn, når der er gået mere end ${H.num(H.P.udlaeg.lonDage)} dage efter lønperiodens udløb, så en privat kreditor kan ikke få en fast del hver måned. Det kan det offentlige derimod, efter egne regler om lønindeholdelse, som denne side ikke regner på.` },
      { q: 'Regner beregnerne renter med?', a: 'Beregneren på denne side viser tiden uden nye renter, så du kan se størrelsesordenen. Siden om inkasso regner morarente dag for dag på et enkelt krav. Har du lån med aftalt rente, tager det i virkeligheden længere tid. Det er en af grundene til, at gældssanering, hvor resten af gælden bortfalder, kan være den eneste vej ud.' },
      { q: 'Gemmer siden det, jeg indtaster?', a: 'Nej. Beregningerne foregår i din browser, og beløbene sendes ikke til nogen server. Et beløb kan gemmes på din egen enhed, så du ikke skal skrive det igen på næste side, og du kan slette det med knappen ved siden af feltet. Webstedet bruger ingen cookies og beder ikke om navn eller e-mailadresse.' },
    ],
    body: (H) => `<h2>Fra rykker til inkasso</h2>
<p>En regning, der ikke bliver betalt, udløser først rykkere og derefter inkasso. Hvad det højst må koste, står i ${H.src('renteloven', 'renteloven')} og i ${H.src('inkassobek', 'bekendtgørelsen om inddrivelsesomkostninger')}, og morarenten følger ${H.src('nationalbanken', 'Nationalbankens udlånsrente')}. Med beregneren for ${H.a('dk-inkasso', 'inkasso')} ser du det højeste beløb for dit krav.</p>
<h2>Fogedretten og det, du må beholde</h2>
<p>Betaler du ikke, kan kreditor gå til ${H.a('dk-fogedretten', 'fogedretten')}. ${H.src('retsafgiftsloven', 'Retsafgiftsloven')} fastsætter afgiften, og ${H.src('retsplejeloven', 'retsplejeloven')} bestemmer, hvad fogeden ikke må tage: det, der er nødvendigt for et beskedent hjem, arbejdsredskaber op til ${H.kr(H.P.udlaeg.redskaber)} og løn, der endnu ikke er udbetalt.</p>
<h2>RKI</h2>
<p>Efter ${H.src('databeskyttelsesloven', 'databeskyttelsesloven')} må en privat kreditor kun indberette en gæld på mere end ${H.kr(H.P.rki.privatGraense)}, som du har erkendt skriftligt, eller hvor kreditor har taget retslige skridt mod dig. Siden om ${H.a('dk-rki', 'RKI')} viser, om din gæld opfylder betingelserne, og hvornår oplysningen senest skal slettes.</p>
<h2>Når gælden ikke kan betales</h2>
<p>Er du insolvent uden udsigt til bedring, kan skifteretten efter ${H.src('konkursloven', 'konkursloven')} afsige kendelse om ${H.a('dk-gaeldssanering', 'gældssanering')}. Afdraget beregnes efter ${H.src('gaeldssaneringsbek', 'bekendtgørelsen om gældssanering')} med ${H.src('gaeldssaneringsbek2026', `satserne for ${H.P.raadighed.ar}`)}: ${H.kr(H.P.raadighed.enlig)} til dig selv, ${H.kr(H.P.raadighed.aegtefaelleTillaeg)} i tillæg for en ægtefælle eller samlever, og et beløb for hvert barn.</p>
<h2>Forældelse</h2>
<p>Gæld forsvinder ikke af sig selv, men den kan blive forældet efter ${H.src('foraeldelsesloven', 'forældelsesloven')}: ${H.num(H.P.foraeldelse.almindeligAr)} år som hovedregel og ${H.num(H.P.foraeldelse.erkendtAr)} år, når der er et skriftligt eller retligt grundlag.</p>
<h2>Om beregnerne</h2>
<p>Hver beregner bygger på lovteksten og satserne, som de står på Retsinformation, med link til kilden. Rådighedsbeløbene reguleres ved årsskiftet og morarenten 1. januar og 1. juli; nye tal lægges ind, når de er offentliggjort. Resultaterne er beregninger, ikke afgørelser: skifteretten, fogedretten eller kreditor afgør din sag.</p>`,
  },
});
