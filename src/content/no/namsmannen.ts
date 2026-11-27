import { defineGuide, type Helpers } from '../../lib/guide-types';

const bsp = (H: Helpers) => H.M.utleggstrekk(H.ex.netPay, { voksne: 1, barnAldre: [H.ex.childAge], bolig: H.ex.housing });
const satser = (H: Helpers) => {
  const s = H.P.livsopphold; const nb = H.lang === 'nb';
  return H.table(
    nb ? ['Hvem', 'Sats per måned'] : ['Who', 'Rate per month'],
    [
      [nb ? 'Enslig skyldner' : 'Single debtor', H.kr(s.enslig)],
      [nb ? 'Gift eller samboende skyldner' : 'Married or cohabiting debtor', H.kr(s.samboende)],
      [nb ? 'Skyldner som forsørger ektefelle eller samboer' : 'Debtor supporting a spouse or partner', H.kr(s.forsorgerPartner)],
      [nb ? 'Barn under 6 år' : 'Child under 6', H.kr(s.barn[0].belop)],
      [nb ? 'Barn 6–10 år' : 'Child aged 6–10', H.kr(s.barn[1].belop)],
      [nb ? 'Barn 11–14 år' : 'Child aged 11–14', H.kr(s.barn[2].belop)],
      [nb ? 'Barn fra 15 år' : 'Child aged 15 or over', H.kr(s.barn[3].belop)],
    ],
    nb ? `Livsoppholdssatser fra ${H.date(s.fra)}; boutgifter kommer i tillegg` : `Living-allowance rates from ${H.date(s.fra)}; housing costs come on top`, ['l', 'r'],
  );
};

export default defineGuide({
  id: 'no-namsmannen',
  pays: 'no',
  rubrique: 'enforcement',
  order: 110,
  mini: 'no-namsmannen',
  related: ['no-gjeldsordning', 'no-tvangssalg', 'no-inkasso', 'no-betalingsanmerkning'],
  sources: ['dekningsloven', 'livsoppholdsforskrift', 'tvangsfullbyrdelsesloven', 'rettsgebyrloven'],
  local: {
    slug: 'namsmannen',
    nav: 'Utleggstrekk i lønn',
    card: 'Hvor mye namsfogden kan trekke i lønnen, og hva du beholder.',
    title: 'Namsmannen 2026: utleggstrekk i lønn og livsoppholdssatser',
    description: 'Namsmannen 2026: Regn ut hvor mye namsfogden kan trekke i lønnen din. Livsoppholdssatsene fra 1. juli, tillegg for barn, boutgifter og gebyret for utlegg.',
    h1: 'Namsmannen: Hvor mye kan trekkes i lønnen din?',
    intro: 'Skriv inn nettolønn, boutgifter og husstand. Kalkulatoren viser hvor mye namsfogden (tidligere namsmannen) kan trekke i lønnen hver måned.',
    resume: (H) => {
      const s = H.P.livsopphold; const b = bsp(H);
      return `Namsmannen heter fra 1. juli 2026 namsfogden, men oppgaven er den samme: å drive inn krav som ikke blir betalt. Det vanligste tvangsmiddelet er utleggstrekk i lønn. Etter dekningsloven § 2-7 kan namsfogden bare trekke den delen av lønnen som overstiger det du med rimelighet trenger til livsopphold for deg selv og husstanden. Utgangspunktet er livsoppholdssatsene i forskriften: ${H.kr(s.enslig)} i måneden for en enslig skyldner og ${H.kr(s.samboende)} for en som er gift eller samboer, med et tillegg for hvert barn etter alder. Boutgifter holdes utenfor og kommer i tillegg til satsene. <!--ex-->For en enslig forelder med ett barn på ${H.num(H.ex.childAge)} år, ${H.kr(H.ex.netPay)} i nettolønn og ${H.kr(H.ex.housing)} i boutgifter blir trekket ${H.kr(b.trekk)} i måneden, og ${H.kr(b.igjen)} blir igjen. Namsfogden kan gå over eller under satsene etter en konkret vurdering, og må da begrunne avviket. For selve begjæringen om utlegg betaler kreditor et gebyr på ${H.kr(b.gebyr, 2)}.<!--/ex-->`;
    },
    faqs: (H) => [
      { q: 'Er namsfogden det samme som namsmannen?', a: 'Ja. Navnet ble endret til en kjønnsnøytral betegnelse ved en lovendring i 2026, og tvangsfullbyrdelsesloven, dekningsloven og gjeldsordningsloven bruker nå ordet namsfogden. Oppgavene er uendret: namsfogden behandler begjæringer om utlegg, beslutter utleggstrekk for skyldnere som bor i distriktet, og tar imot søknader om gjeldsordning i kommunen der du bor.' },
      { q: 'Hvor lang frist får jeg når kreditor begjærer utlegg?', a: `Namsfogden sender deg begjæringen og setter en frist til en bestemt dato, minst ${H.num(H.P.utlegg.uttalelseUker)} uker etter at brevet ble sendt. Bruk fristen: opplys om inntekt, boutgifter, barn og annen gjeld, og legg ved dokumentasjon. Disse opplysningene avgjør hvor mye som kan trekkes. Svarer du ikke, bygger namsfogden på det som ellers er kjent om økonomien din.` },
      { q: 'Kan utleggstrekket settes ned?', a: 'Ja, du kan be om det. Satsene er et felles utgangspunkt, og forskriften sier at namsfogden kan gå over eller under dem etter en konkret vurdering av hva du trenger til livsopphold. Har du for eksempel høye utgifter på grunn av sykdom, eller endrer inntekten eller boutgiftene seg, sender du dokumentasjon til namsfogden og ber om en ny vurdering av trekket.' },
      { q: 'Hvilke krav dekkes først når flere har trekk i lønnen?', a: 'Dekningsloven setter rekkefølgen: først underholdsbidrag, deretter erstatning etter straffbare handlinger, så bøter, så skatt og offentlige avgifter, og til slutt andre krav, som vanlig forbruksgjeld. Krav med samme prioritet dekkes forholdsmessig etter størrelse. Derfor kan et inkassokrav bli stående uten dekning lenge når du samtidig skylder skatt eller bidrag.' },
      { q: 'Er strøm og forsikring med i livsoppholdssatsen?', a: 'Satsen skal dekke alminnelige forbruksutgifter, blant annet kollektivtransport. Boligutgifter er ikke inkludert og regnes i tillegg. Forskriften sier samtidig at strøm, oppvarming og innboforsikring ikke regnes som boligutgifter. Før derfor opp husleie eller renter og felleskostnader som boutgift, og gjør namsfogden oppmerksom på det hvis strømutgiftene dine er uvanlig høye.' },
    ],
    body: (H) => {
      const b = bsp(H);
      return `<h2>Namsmannen og livsoppholdssatsene</h2>
${satser(H)}
<p>Satsene står i ${H.src('livsoppholdsforskrift', 'forskrift om livsoppholdssatser ved utleggstrekk og gjeldsordning')} og justeres hvert år fra 1. juli i takt med konsumprisindeksen. De gjelder både når namsfogden beslutter utleggstrekk og når det settes opp en ${H.a('no-gjeldsordning', 'gjeldsordning')}.</p>
<h2>Slik regnes utleggstrekket</h2>
<p>${H.src('dekningsloven', 'Dekningsloven § 2-7')} sier at det kan tas utlegg i lønn etter skattetrekk, så langt lønnen overstiger det som med rimelighet trengs til underhold av skyldneren og husstanden. I praksis legger namsfogden sammen satsen for deg, tillegget for barna og boutgiftene, og trekker summen fra nettolønnen. I eksemplet er livsoppholdet ${H.kr(b.totalt)}, og resten, ${H.kr(b.trekk)}, går til kreditorene. Arbeidsgiveren gjennomfører trekket.</p>
<h2>Fra begjæring til trekk</h2>
<p>Kreditor må ha et tvangsgrunnlag, for eksempel en dom, og sende deg et skriftlig varsel. Tidligst ${H.num(H.P.tvangssalg.varselUker)} uker senere kan begjæringen sendes, og etter ${H.src('tvangsfullbyrdelsesloven', 'tvangsfullbyrdelsesloven')} er det namsfogden der du bor som beslutter utleggstrekk. Gebyret for begjæringen er ${H.num(H.P.rettsgebyr.utlegg, 2)} ganger rettsgebyret etter ${H.src('rettsgebyrloven', 'rettsgebyrloven § 14')}; med et rettsgebyr på ${H.kr(H.P.rettsgebyr.R)} i ${H.P.rettsgebyr.ar} blir det ${H.kr(b.gebyr, 2)}. Har du verdier utover lønnen, kan namsfogden i stedet ta pant, og det kan ende med ${H.a('no-tvangssalg', 'tvangssalg')}.</p>`;
    },
  },
  en: {
    slug: 'namsmannen-wage-deduction',
    nav: 'Wage deduction',
    card: 'How much the Norwegian enforcement officer may deduct from pay.',
    title: 'Namsmannen in Norway 2026: wage deduction and what you keep',
    description: 'Namsmannen in Norway 2026: work out how much the enforcement officer may deduct from your pay, using the living-allowance rates, child additions and housing.',
    h1: 'Namsmannen in Norway: how much can be taken from your pay?',
    intro: 'Calculator for namsmannen in Norway: enter net pay, housing costs and household. The calculator shows the monthly wage deduction the enforcement officer may order.',
    resume: (H) => {
      const s = H.P.livsopphold; const b = bsp(H);
      return `Namsmannen, the Norwegian enforcement officer, has been called namsfogden since 1 July 2026; the job is unchanged. The usual enforcement measure is utleggstrekk, a deduction from wages. Under section 2-7 of the Creditors Recovery Act (dekningsloven), only the part of your pay that exceeds what you reasonably need to support yourself and your household may be taken. The starting point is a set of living-allowance rates fixed by regulation: ${H.kr(s.enslig)} a month for a single debtor and ${H.kr(s.samboende)} for a married or cohabiting one, plus an addition for each child by age. Housing costs are not part of the rates and are allowed on top. <!--ex-->For a single parent with one child aged ${H.num(H.ex.childAge)}, net pay of ${H.kr(H.ex.netPay)} and housing costs of ${H.kr(H.ex.housing)}, the deduction comes to ${H.kr(b.trekk)} a month, leaving ${H.kr(b.igjen)}. The officer may depart from the rates either way after an individual assessment and must give reasons. The creditor pays a fee of ${H.kr(b.gebyr, 2)} for the request.<!--/ex-->`;
    },
    faqs: (H) => [
      { q: 'Is namsfogden the same authority as namsmannen in Norway?', a: 'Yes. A 2026 amending Act replaced the word namsmannen with the gender-neutral namsfogden throughout the Enforcement Act, the Creditors Recovery Act and the Debt Settlement Act. The tasks are the same: handling requests for attachment, ordering wage deductions for debtors living in the district, and receiving applications for debt settlement for the municipality where you live.' },
      { q: 'How long do I have to reply to an attachment request in Norway?', a: `The namsfogd sends you the creditor’s request and sets a specific date at least ${H.num(H.P.utlegg.uttalelseUker)} weeks after the letter was sent. Use that time to report your income, housing costs, children and other debts, with documents. Those details decide how much can be deducted. If you stay silent, the officer relies on whatever else is known about your finances.` },
      { q: 'Can a Norwegian wage deduction be reduced?', a: 'You can ask. The rates are a common starting point, and the regulation says they may be departed from, up or down, after an individual assessment of what you need to live on. If you have high costs because of illness, or your income or housing costs change, send the documents to the namsfogd and ask for the deduction to be reviewed.' },
      { q: 'Which debts are paid first from a wage deduction in Norway?', a: 'The Creditors Recovery Act sets the order: maintenance first, then compensation for harm caused by a criminal act, then fines, then tax and public charges, and last all other claims, such as ordinary consumer debt. Claims of equal rank share in proportion to their size. A collection claim can therefore wait a long time if you also owe tax or maintenance.' },
      { q: 'Do the Norwegian living-allowance rates include electricity?', a: 'The rates are meant to cover ordinary consumption, including public transport. Housing costs are excluded and added separately. The regulation also says that electricity, heating and contents insurance do not count as housing costs. So report rent, or mortgage interest and service charges, as housing, and tell the officer if your energy bills are unusually high for your household.' },
    ],
    body: (H) => {
      const b = bsp(H);
      return `<h2>Namsmannen in Norway: the living-allowance rates</h2>
${satser(H)}
<p>The rates are set in the ${H.src('livsoppholdsforskrift', 'regulation on living-allowance rates for wage deduction and debt settlement')} and are adjusted every 1 July in line with consumer prices. The same rates are used when a ${H.a('no-gjeldsordning', 'debt settlement')} is drawn up.</p>
<h2>How the deduction is worked out</h2>
<p>${H.src('dekningsloven', 'Section 2-7 of dekningsloven')} allows attachment of wages after tax to the extent that pay exceeds what is reasonably needed to support the debtor and the household. In practice the officer adds your rate, the additions for children and your housing costs, and subtracts the total from net pay. In the example the allowance is ${H.kr(b.totalt)} and the remaining ${H.kr(b.trekk)} goes to creditors. Your employer makes the deduction.</p>
<h2>From request to deduction</h2>
<p>The creditor needs an enforceable basis and must first send you written notice. The request can be filed ${H.num(H.P.tvangssalg.varselUker)} weeks later at the earliest, and under the ${H.src('tvangsfullbyrdelsesloven', 'Enforcement Act')} only the namsfogd for your home district can order a wage deduction. The request fee is ${H.num(H.P.rettsgebyr.utlegg, 2)} times the court fee unit under ${H.src('rettsgebyrloven', 'section 14 of the Court Fees Act')}; with a unit of ${H.kr(H.P.rettsgebyr.R)} in ${H.P.rettsgebyr.ar} that is ${H.kr(b.gebyr, 2)}. If you own assets, the officer may take a charge over them instead, which can lead to a ${H.a('no-tvangssalg', 'forced sale')}.</p>`;
    },
  },
});
