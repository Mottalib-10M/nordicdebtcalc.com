import { defineHome, type Helpers } from '../../lib/guide-types';

const GJELD = (H: Helpers) => H.ex.debt * 10;
const bsp = (H: Helpers) => H.M.utleggstrekk(H.ex.netPay, { voksne: 1, barnAldre: [H.ex.childAge], bolig: H.ex.housing });

export default defineHome({
  pays: 'no', mini: 'no-check',
  sources: ['livsoppholdsforskrift', 'dekningsloven', 'gjeldsordningsloven', 'inkassoforskriften', 'inkassoloven', 'forsinkelsesrenteloven', 'kredittopplysningsloven', 'tvangsfullbyrdelsesloven'],
  texte: {
    title: 'Gjeld og inkasso 2026: hva du beholder og hva du betaler',
    description: 'Gjeld i Norge 2026: Regn ut utleggstrekk og livsopphold, gjeldsordning, inkassosalær og forsinkelsesrente, og se når en betalingsanmerkning skal slettes.',
    h1: 'Gjeld: Hvor lang tid tar det, og hva får du beholde?',
    intro: 'Skriv inn lønnen og gjelden din. Kalkulatoren viser hva som er til overs etter livsoppholdssatsen, og hvor mange år det tar å betale alt.',
    resume: (H) => {
      const b = bsp(H); const k = H.P.inkasso;
      return `Den som ikke klarer å betale gjelden sin i Norge, møter de samme trinnene: purring, inkassovarsel, betalingsoppfordring fra et inkassoselskap, forliksråd eller namsfogd, og til slutt utlegg. På hvert trinn setter loven grenser. Et purregebyr er høyst ${H.kr(H.M.purregebyr())}, inkassosalæret har faste tak som bygger på en inkassosats på ${H.kr(k.sats)}, og forsinkelsesrenten er ${H.pct(H.M.forsinkelsesrente(H.today), 2)} i året fra ${H.today >= '2027-01-01' ? '1. januar 2027' : '1. juli 2026'}. Ved utleggstrekk får du alltid beholde det du med rimelighet trenger til livsopphold: Utgangspunktet er ${H.kr(H.P.livsopphold.enslig)} i måneden for en enslig, pluss tillegg for barn og boutgifter. <!--ex-->For en enslig forelder med ett barn, ${H.kr(H.ex.netPay)} i nettolønn og ${H.kr(H.ex.housing)} i boutgifter er ${H.kr(b.trekk)} til overs hver måned. Med ${H.kr(GJELD(H))} i gjeld tar det mer enn fem år å betale, og da kan gjeldsordning være aktuelt: en periode på normalt ${H.num(H.P.gjeldsordning.planAr)} år, der resten slettes til slutt.<!--/ex--> En betalingsanmerkning skal bort når kravet er gjort opp, og senest etter ${H.num(H.P.anmerkning.ar)} år.`;
    },
    faqs: (H) => [
      { q: 'Hvor begynner jeg når jeg har mye gjeld?', a: 'Lag en liste over all gjeld med beløp, kreditor og rente, og regn ut hva som er til overs av lønnen etter livsopphold og boutgifter. Ta så kontakt med økonomi- og gjeldsrådgivningen i kommunen. Kommunen har etter gjeldsordningsloven plikt til å hjelpe deg med å prøve å komme fram til en ordning med kreditorene.' },
      { q: 'Hvilken gjeld bør jeg betale først?', a: 'Betal først det som truer boligen og hverdagen: husleie eller boliglån, strøm og krav som allerede er hos namsfogden. Barnebidrag, bøter og skatt har dessuten prioritet foran vanlig forbruksgjeld når det trekkes i lønnen. Kontakt de andre kreditorene tidlig og be om utsettelse eller en avdragsordning før saken går til inkasso.' },
      { q: 'Kan namsfogden ta bilen og sparepengene mine?', a: 'Namsfogden kan ta utlegg i eiendeler med verdi, også penger på konto, når kreditor har et tvangsgrunnlag. Dekningsloven verner det du trenger til livsopphold i en periode og vanlig innbo. Lønn trekkes bare for den delen som overstiger livsoppholdet. Opplys alltid namsfogden om utgiftene dine når du får begjæringen og kan uttale deg.' },
      { q: 'Hva gjør jeg når jeg får brev fra namsfogden?', a: `Les brevet med en gang og noter fristen. Gjelder det en begjæring om utlegg, har du minst ${H.num(H.P.utlegg.uttalelseUker)} uker på å uttale deg. Send inn opplysninger om inntekt, boutgifter og hvem du forsørger, og si fra dersom du er uenig i kravet. Fristen er din mulighet til å påvirke hvor mye som trekkes.` },
      { q: 'Regner kalkulatorene med renter på gjelden?', a: 'Kalkulatoren på denne siden viser tiden uten nye renter, slik at du får et omtrentlig bilde. Siden om inkasso regner forsinkelsesrente dag for dag på ett enkelt krav. Har du lån med avtalt rente, vil den virkelige tiden være lengre. Det er en av grunnene til at gjeldsordning, der rentene stanser, kan være eneste vei ut.' },
      { q: 'Lagrer nettstedet det jeg skriver inn?', a: 'Nei. Beregningene gjøres i nettleseren din, og beløpene sendes ikke til noen server. Et beløp kan lagres på din egen enhet, slik at du slipper å skrive det på nytt på neste side, og du kan slette det med knappen ved siden av feltet. Nettstedet bruker ingen informasjonskapsler og ber ikke om navn eller e-post.' },
    ],
    body: (H) => `<h2>Fra ubetalt regning til inkasso</h2>
<p>En regning som ikke blir betalt, ender som regel hos et inkassoselskap. Hva det høyst kan koste, står i ${H.src('inkassoforskriften', 'inkassoforskriften')}, og renten følger ${H.src('forsinkelsesrenteloven', 'forsinkelsesrenteloven')}. Med kalkulatoren for ${H.a('no-inkasso', 'inkasso')} regner du ut salær, gebyr og rente på kravet ditt. Siden om ${H.a('no-inkassoselskap', 'inkassoselskap')} viser fristene som ${H.src('inkassoloven', 'inkassoloven')} gir deg, og dagen da salæret dobles.</p>
<h2>Hva du alltid får beholde</h2>
<p>Går kravet videre til namsfogden, kan det bli trekk i lønnen. ${H.src('dekningsloven', 'Dekningsloven')} verner det du med rimelighet trenger til livsopphold, og ${H.src('livsoppholdsforskrift', 'forskriften om livsoppholdssatser')} setter utgangspunktet: ${H.kr(H.P.livsopphold.enslig)} for en enslig og ${H.kr(H.P.livsopphold.samboende)} for en som er gift eller samboer, pluss tillegg for barn. Boutgifter kommer i tillegg. Siden om ${H.a('no-namsmannen', 'namsmannen')} regner ut trekket for din husstand.</p>
<h2>Når boligen står på spill</h2>
<p>Har kreditor pant i boligen, kan saken ende med ${H.a('no-tvangssalg', 'tvangssalg')}. ${H.src('tvangsfullbyrdelsesloven', 'Tvangsfullbyrdelsesloven')} gir deg faste frister til å betale eller uttale deg før tingretten beslutter salg, og gebyrene tas av kjøpesummen.</p>
<h2>Når gjelden ikke lar seg betale</h2>
<p>Er du varig ute av stand til å betale, kan du søke ${H.a('no-gjeldsordning', 'gjeldsordning')} etter ${H.src('gjeldsordningsloven', 'gjeldsordningsloven')}. I ${H.num(H.P.gjeldsordning.planAr)} år betaler du det som er til overs etter livsopphold, og resten av gjelden slettes når perioden er over.</p>
<h2>Betalingsanmerkninger</h2>
<p>Rettslig inndriving kan gi en ${H.a('no-betalingsanmerkning', 'betalingsanmerkning')}. Etter ${H.src('kredittopplysningsloven', 'kredittopplysningsloven')} skal den ikke brukes lenger enn ${H.num(H.P.anmerkning.ar)} år, og ikke i det hele tatt når kravet er gjort opp.</p>
<h2>Om kalkulatorene</h2>
<p>Hver kalkulator bygger på lovteksten og satsene slik de står på Lovdata, med lenke til kilden. Livsoppholdssatsene justeres 1. juli hvert år, og forsinkelsesrenten 1. januar og 1. juli; nye tall legges inn når de er kunngjort. Resultatene er beregninger, ikke avgjørelser: Namsfogden, retten eller kreditor avgjør saken din.</p>`,
  },
});
