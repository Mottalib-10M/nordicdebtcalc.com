import { defineGuide, type Helpers } from '../../lib/guide-types';

const VARSEL = '2026-09-01';
const bsp = (H: Helpers) => H.M.tvangssalg('eiendom', VARSEL);
const gebyr = (H: Helpers) => {
  const g = H.P.rettsgebyr; const nb = H.lang === 'nb'; const R = g.R;
  return H.table(
    nb ? ['Hva som selges', 'Ved begjæringen', 'Når salg besluttes', 'I alt'] : ['What is sold', 'On the request', 'When the sale is ordered', 'Total'],
    [
      [nb ? 'Bolig og annen fast eiendom' : 'Home and other real property', H.kr(g.tvangssalgEiendom[0] * R, 2), H.kr(g.tvangssalgEiendom[1] * R, 2), H.kr((g.tvangssalgEiendom[0] + g.tvangssalgEiendom[1]) * R, 2)],
      ...([[g.tvangssalgLosore, nb ? 'Løsøre, begjæring til og med 31. desember 2026' : 'Movables, request up to December 31, 2026'], [g.tvangssalgLosore2027, nb ? 'Løsøre, begjæring fra 1. januar 2027' : 'Movables, request from January 1, 2027']] as Array<[number[], string]>).map(([s, navn]) => [navn, H.kr(s[0] * R, 2), H.kr(s[1] * R, 2), H.kr((s[0] + s[1]) * R, 2)]),
    ],
    nb ? `Gebyr etter rettsgebyrloven § 14, rettsgebyr ${H.kr(R)} i ${g.ar}` : `Fees under section 14 of the Court Fees Act, fee unit ${H.kr(R)} in ${g.ar}`, ['l', 'r', 'r', 'r'],
  );
};

export default defineGuide({
  id: 'no-tvangssalg',
  pays: 'no',
  rubrique: 'enforcement',
  order: 115,
  mini: 'no-tvangssalg',
  related: ['no-namsmannen', 'no-gjeldsordning', 'no-betalingsanmerkning', 'no-inkasso'],
  sources: ['tvangsfullbyrdelsesloven', 'rettsgebyrloven'],
  local: {
    slug: 'tvangssalg',
    nav: 'Tvangssalg',
    card: 'Fristene fra varsel til oppgjør, og hva tvangssalget koster.',
    title: 'Tvangssalg 2026: frister, gebyr og gangen i saken for bolig',
    description: 'Tvangssalg 2026: Se lovens frister fra varsel til oppgjørsdag og hva begjæringen koster i rettsgebyr. For bolig og løsøre, etter tvangsfullbyrdelsesloven.',
    h1: 'Tvangssalg: Hvor lang tid tar det, og hva koster det?',
    intro: 'Varsel om tvangssalg? Velg hva som skal selges, og når varselet ble sendt. Kalkulatoren viser lovens korteste frister og gebyrene som følger med saken.',
    resume: (H) => {
      const t = H.P.tvangssalg; const g = H.P.rettsgebyr; const b = bsp(H);
      return `Et tvangssalg av bolig går gjennom faste trinn i tvangsfullbyrdelsesloven. Kreditor, som regel banken med pant i boligen, må først sende deg et skriftlig varsel. Tidligst ${H.num(t.varselUker)} uker senere kan begjæringen sendes til tingretten der eiendommen ligger. Retten sender deg begjæringen og gir deg ${H.num(t.uttalelseManeder)} måned til å uttale deg; betaler du kravet med renter og kostnader innen den fristen, stanser saken. Ellers avgjør retten om salget skal skje gjennom en medhjelper, vanligvis en eiendomsmegler, eller på auksjon. Kjøpesummen skal betales på en oppgjørsdag ${H.num(t.oppgjorManeder)} måneder etter at budet ble lagt fram. <!--ex-->Med varsel ${H.date(VARSEL)} kan oppgjøret altså tidligst komme ${H.date(b.oppgjor)}, og i praksis senere. For begjæringen betales ${H.num(g.tvangssalgEiendom[0], 1)} ganger rettsgebyret og ${H.num(g.tvangssalgEiendom[1], 1)} ganger når salget besluttes, i alt ${H.kr(b.gebyr, 2)} i ${g.ar}.<!--/ex--> Rettsgebyret og medhjelperens godtgjørelse dekkes først av kjøpesummen.`;
    },
    faqs: (H) => {
      const t = H.P.tvangssalg;
      return [
        { q: 'Kan jeg stanse et tvangssalg?', a: `Ja, så lenge salget ikke er gjennomført. Betaler du kravet med renter og kostnader innen fristen på ${H.num(t.uttalelseManeder)} måned etter at retten sendte deg begjæringen, blir det ikke noe salg. Du kan også bruke fristen til å komme med innvendinger mot kravet eller framgangsmåten. Kommer du til enighet med kreditor, kan kreditor selv trekke begjæringen.` },
        { q: 'Hvem bestemmer om boligen selges på auksjon?', a: 'Tingretten. Loven sier at retten velger salgsmåte ut fra hva som antas å gi størst utbytte. Som regel oppnevnes en medhjelper som selger boligen på det åpne markedet, omtrent som ved et vanlig salg med visning og budrunde. Auksjon brukes når det ventes å gi mer, og holdes da av namsmyndigheten.' },
        { q: 'Hvor lenge er et bud bindende ved tvangssalg?', a: `Retten kan bare ta hensyn til bud som binder budgiveren i minst ${H.num(t.budUker)} uker. Med rettens samtykke kan kortere bindingstid godtas. Den lange fristen skyldes at budet først skal legges fram for partene og deretter godkjennes (stadfestes) av retten. Som eier får du melding om budet og kan komme med innvendinger før stadfestelsen.` },
        { q: 'Kan jeg klage på at et bud blir stadfestet?', a: `Du kan først komme med innvendinger mot stadfestelsen; de må ha kommet fram til tingretten innen ${H.num(t.innsigelseUker)} uker etter at meldingen om budet ble sendt. Når retten har avgjort saken ved kjennelse, er ankefristen ${H.num(t.ankeManeder)} måned fra den dagen. Kjøperen må tidligst betale to uker etter at stadfestelsen er rettskraftig (endelig).` },
        { q: 'Hva skjer med pengene etter et tvangssalg?', a: 'Rettsgebyret og medhjelperens godtgjørelse dekkes først av kjøpesummen. Resten fordeles mellom dem som har pant og andre rettigheter i eiendommen, etter prioritet. Blir det noe til overs, går det til deg. Dekker ikke salget hele gjelden, skylder du fortsatt resten, og den kan drives inn på vanlig måte, for eksempel ved utleggstrekk.' },
      ];
    },
    body: (H) => {
      const t = H.P.tvangssalg; const b = bsp(H);
      return `<h2>Tvangssalg av bolig: gangen i saken</h2>
<p>Reglene står i ${H.src('tvangsfullbyrdelsesloven', 'tvangsfullbyrdelsesloven')}. Varselet etter § 4-18 kan tidligst sendes på forfallsdagen og må si at kreditor vil be om tvangsfullbyrdelse hvis du ikke betaler. Begjæringen går til tingretten (§ 11-3), og etter § 11-7 får du ${H.num(t.uttalelseManeder)} måned til å uttale deg. Regnet fra et varsel ${H.date(VARSEL)} gir det ${H.date(b.begjaering)} som første mulige dag for begjæringen og ${H.date(b.uttalelse)} som den tidligste dagen fristen din går ut.</p>
<h2>Hva tvangssalget koster</h2>
${gebyr(H)}
<p>Gebyrene følger av ${H.src('rettsgebyrloven', 'rettsgebyrloven § 14')} og regnes i rettsgebyr. Kreditor legger ut, men beløpene tas av kjøpesummen før noen kreditor får betalt. I tillegg kommer medhjelperens godtgjørelse. Det er derfor mye å spare på å løse saken før retten beslutter salg.</p>
<h2>Løsøre</h2>
<p>For bil, båt og annet løsøre er gebyrene lavere, og saken følger et annet kapittel i loven. Varselfristen på ${H.num(t.varselUker)} uker er den samme. Fra 1. januar 2027 går gebyret for begjæringen ned fra ${H.num(H.P.rettsgebyr.tvangssalgLosore[0], 2)} til ${H.num(H.P.rettsgebyr.tvangssalgLosore2027[0], 2)} ganger rettsgebyret (<a href="https://lovdata.no/dokument/LTI/lov/2026-12-21-107" rel="noopener" target="_blank">lov 21. desember 2026 nr. 107</a>). Tabellen og kalkulatoren regner med rettsgebyret for ${H.P.rettsgebyr.ar}; satsen for 2027 sto ikke på Lovdata 30. desember 2026.</p>
<h2>Før det går så langt</h2>
<p>Ta kontakt med kreditor straks du får varselet, og be om en betalingsavtale. Er gjelden for stor til at det hjelper, kan en søknad om ${H.a('no-gjeldsordning', 'gjeldsordning')} stanse tvangssalget mens gjeldsforhandlingen pågår. Har du i stedet fått varsel om trekk i lønn, se siden om ${H.a('no-namsmannen', 'namsmannen')}.</p>`;
    },
  },
  en: {
    slug: 'forced-sale',
    nav: 'Forced sale',
    card: 'Statutory deadlines and court fees for a forced sale in Norway.',
    title: 'Tvangssalg in Norway 2026: forced sale deadlines and fees',
    description: 'Tvangssalg in Norway 2026: the statutory deadlines from notice to settlement day and the court fees for a forced sale of a home or movables, step by step.',
    h1: 'Tvangssalg in Norway: how long does it take and what does it cost?',
    intro: 'Calculator for tvangssalg in Norway: choose what is being sold and when the notice was sent. The calculator shows the shortest statutory deadlines and the fees.',
    resume: (H) => {
      const t = H.P.tvangssalg; const g = H.P.rettsgebyr; const b = bsp(H);
      return `Tvangssalg, the forced sale of a home in Norway, follows fixed steps in the Enforcement Act. The creditor, usually the bank holding the mortgage, must first send you written notice. No sooner than ${H.num(t.varselUker)} weeks later it may file a request with the district court (tingrett) where the property lies. The court forwards the request and gives you ${H.num(t.uttalelseManeder)} month to respond; if you pay the claim with interest and costs within that time, the case ends. Otherwise the court decides whether to sell through an assistant, normally an estate agent, or by auction. The price must be paid on a settlement day ${H.num(t.oppgjorManeder)} months after the bid was presented. <!--ex-->With notice on ${H.date(VARSEL)}, settlement can come on ${H.date(b.oppgjor)} at the earliest, and later in practice. The fee is ${H.num(g.tvangssalgEiendom[0], 1)} court fee units for the request and ${H.num(g.tvangssalgEiendom[1], 1)} more when the sale is ordered, ${H.kr(b.gebyr, 2)} in all in ${g.ar}.<!--/ex--> The court fee and the assistant’s remuneration are paid first out of the price.`;
    },
    faqs: (H) => {
      const t = H.P.tvangssalg;
      return [
        { q: 'Can a forced sale in Norway be stopped?', a: `Yes, as long as the sale has not been completed. If you pay the claim with interest and costs within the ${H.num(t.uttalelseManeder)}-month period after the court sent you the request, there is no sale. You can also use that time to object to the claim or to the procedure. If you reach an agreement, the creditor can withdraw its request.` },
        { q: 'Who decides whether a Norwegian home goes to auction?', a: 'The district court. The Act says the court chooses the method of sale according to what is expected to give the highest proceeds. It usually appoints an assistant who sells on the open market, much like an ordinary sale with viewings and bidding. Auction is used when it is expected to yield more and is held by the enforcement authority.' },
        { q: 'How long is a bid binding in a Norwegian forced sale?', a: `The court may only consider bids that bind the bidder for at least ${H.num(t.budUker)} weeks; a shorter period needs the court’s consent. The long period exists because the bid must first be put to the parties and then confirmed by the court. As owner you are told about the bid and may object before confirmation.` },
        { q: 'Can I appeal the confirmation of a bid in Norway?', a: `You can first object to confirmation; objections must reach the district court within ${H.num(t.innsigelseUker)} weeks after notice of the bid was sent. Once the court has given its order, the time limit for appeal is ${H.num(t.ankeManeder)} month from the day it was made. The buyer’s duty to pay starts two weeks after the confirmation is final at the earliest.` },
        { q: 'Where does the money go after a forced sale in Norway?', a: 'The court fee and the assistant’s remuneration are covered first from the purchase price. The rest is shared among holders of mortgages and other rights in the property by priority. Any surplus goes to you. If the sale does not cover the whole debt, you still owe the balance, which can be enforced in the ordinary way, for example by wage deduction.' },
      ];
    },
    body: (H) => {
      const t = H.P.tvangssalg; const b = bsp(H);
      return `<h2>Tvangssalg in Norway: how the case runs</h2>
<p>The rules are in the ${H.src('tvangsfullbyrdelsesloven', 'Enforcement Act (tvangsfullbyrdelsesloven)')}. The notice under section 4-18 can be sent on the due date at the earliest and must say that enforcement will be requested if you do not pay. The request goes to the district court (section 11-3), and section 11-7 gives you ${H.num(t.uttalelseManeder)} month to respond. Counting from a notice dated ${H.date(VARSEL)}, the first possible day for the request is ${H.date(b.begjaering)} and your deadline cannot end before ${H.date(b.uttalelse)}.</p>
<h2>What a forced sale costs</h2>
${gebyr(H)}
<p>The fees come from ${H.src('rettsgebyrloven', 'section 14 of the Court Fees Act')} and are counted in court fee units. The creditor advances them, but they are taken from the price before any creditor is paid, together with the assistant’s remuneration. Settling the matter before the court orders a sale therefore saves a good deal.</p>
<h2>Movables</h2>
<p>For a car, a boat and other movable property the fees are lower and a different chapter of the Act applies. The ${H.num(t.varselUker)}-week notice period is the same. From January 1, 2027 the fee for the request falls from ${H.num(H.P.rettsgebyr.tvangssalgLosore[0], 2)} to ${H.num(H.P.rettsgebyr.tvangssalgLosore2027[0], 2)} court fee units (<a href="https://lovdata.no/dokument/LTI/lov/2026-12-21-107" rel="noopener" target="_blank">Act LOV-2026-12-21-107</a>). The table and the calculator use the ${H.P.rettsgebyr.ar} fee unit; the 2027 unit was not on Lovdata on December 30, 2026.</p>
<h2>Before it goes that far</h2>
<p>Contact the creditor as soon as the notice arrives and ask for a payment arrangement. If the debt is too large for that, an application for ${H.a('no-gjeldsordning', 'debt settlement')} can halt enforcement while negotiations are open. If the notice concerns a deduction from pay instead, see the page on ${H.a('no-namsmannen', 'namsmannen')}.</p>`;
    },
  },
});
