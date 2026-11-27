import { defineGuide, type Helpers } from '../../lib/guide-types';

const ERAPAIVA = '2026-03-01';
const bsp = (H: Helpers) => H.M.velka({ maara: H.ex.debt, korko: H.M.viivastyskorko(H.today), erapaiva: ERAPAIVA, tuomio: false });

export default defineGuide({
  id: 'fi-velkaneuvonta',
  pays: 'fi',
  rubrique: 'relief',
  order: 305,
  mini: 'fi-velkaneuvonta',
  related: ['fi-velkajarjestely', 'fi-perintatoimisto', 'fi-ulosotto', 'fi-maksuhairiomerkinta'],
  sources: ['vanhentumislaki', 'korkolaki', 'viitekorko', 'velkaneuvontalaki'],
  local: {
    slug: 'velkaneuvonta',
    nav: 'Velkaneuvonta',
    card: 'Mitä velka maksaa kuussa, milloin se vanhenee ja mitä otat mukaan neuvontaan.',
    title: 'Velkaneuvonta 2026: velan korko ja vanhentuminen laskurilla',
    description: 'Velkaneuvonta 2026: laske ennen neuvontaa, paljonko velastasi kertyy viivästyskorkoa kuussa ja milloin velka vanhenee. Kolme, viisi ja kaksikymmentä vuotta.',
    h1: 'Velkaneuvonta: mitä velkasi maksaa ja milloin se vanhenee?',
    intro: 'Velkaneuvonta alkaa velkojen listaamisesta. Syötä velan määrä, korko ja eräpäivä: laskuri näyttää kuukausittaisen koron ja sen, milloin velka vanhenee.',
    resume: (H) => {
      const v = H.P.vanhentuminen; const b = bsp(H);
      return `Velkaneuvonta auttaa, kun velkoja on enemmän kuin pystyt hoitamaan, ja talous- ja velkaneuvonta on asiakkaalle maksutonta. Ennen ensimmäistä tapaamista kannattaa selvittää jokaisesta velasta kaksi asiaa: mitä se maksaa ja voiko se olla vanhentunut. <!--ex-->Viivästyskorko on korkolain mukaan viitekorko lisättynä seitsemällä prosenttiyksiköllä, tällä hetkellä ${H.pct(H.M.viivastyskorko(H.today))} vuodessa. ${H.kr(H.ex.debt)}:n velasta se tekee ${H.kr(b.korkoKk, 2)} kuukaudessa. Velka vanhenee ${H.num(v.yleinen)} vuodessa eräpäivästä, jos vanhentumista ei katkaista: maaliskuussa 2026 erääntynyt lasku vanhenisi ${H.date(b.vanhenee)}.<!--/ex--> Käytännössä velkoja katkaisee vanhentumisen muistutuksilla, ja jokainen katkaisu aloittaa uuden kolmen vuoden vanhentumisajan. Jos velasta on annettu lainvoimainen tuomio, vanhentumisaika on ${H.num(v.tuomio)} vuotta. Yksityishenkilön velka vanhenee kuitenkin lopullisesti viimeistään ${H.num(v.lopullinen)} vuoden kuluttua eräpäivästä, tai ${H.num(v.lopullinenYksityinen)} vuoden kuluttua, jos velkoja on yksityishenkilö. Lopullista vanhentumista ei voi katkaista. Ota nämä tiedot mukaan neuvontaan jokaisesta velastasi erikseen.`;
    },
    faqs: (H) => {
      const v = H.P.vanhentuminen;
      return [
        { q: 'Mitä otan mukaan velkaneuvontaan?', a: 'Ota mukaan luettelo kaikista veloistasi: velkojan nimi, alkuperäinen määrä, jäljellä oleva määrä, korko ja viimeisin perintäkirje. Lisää tiedot tuloistasi, asumismenoistasi ja muista välttämättömistä menoistasi sekä mahdolliset ulosoton päätökset. Mitä tarkempi luettelo on, sitä nopeammin neuvoja näkee, riittääkö maksusopimus vai kannattaako hakea velkajärjestelyä.' },
        { q: 'Miten velan vanhentuminen katkeaa?', a: 'Vanhentuminen katkeaa, kun velkoja muistuttaa velasta tai vaatii sen maksua, kun maksat velkaa tai sen korkoa, kun tunnustat velan tai kun sovitte maksujärjestelystä. Katkaisussa velka on yksilöitävä. Vanhentuminen katkeaa myös, kun velkoja nostaa kanteen tai hakee velkaa ulosotossa. Jokaisesta katkaisusta alkaa uusi samanpituinen vanhentumisaika.' },
        { q: 'Mitä lopullinen vanhentuminen tarkoittaa?', a: `Lopullinen vanhentuminen on takaraja, jota katkaisutoimet eivät siirrä. Yksityishenkilön sopimukseen perustuva rahavelka vanhenee viimeistään, kun eräpäivästä on kulunut ${H.num(v.lopullinen)} vuotta. Jos velkojakin on yksityishenkilö, aika on ${H.num(v.lopullinenYksityinen)} vuotta. Hyvin vanhoja velkoja kannattaa siksi käydä neuvojan kanssa läpi yksitellen ja tarkistaa jokaisen alkuperäinen eräpäivä.` },
        { q: 'Pitääkö vanhentunut velka maksaa?', a: 'Vanhentunutta velkaa ei tarvitse maksaa, eikä velkoja saa periä sitä. Jos saat vanhentuneesta velasta perintäkirjeen, ilmoita velkojalle tai perintätoimistolle kirjallisesti, että velka on vanhentunut. Älä maksa osasuoritusta tai allekirjoita maksusopimusta ennen kuin vanhentuminen on selvitetty: neuvoja auttaa tarkistamaan päivämäärät ja katkaisutoimet.' },
        { q: 'Voiko korko olla viivästyskorkoa korkeampi?', a: 'Laskurin oletuskorko on korkolain mukainen viivästyskorko, jota sovelletaan, kun muusta ei ole pätevästi sovittu. Luotoissa sopimuksen mukainen korko voi olla toinen, joten tarkista luvut omasta sopimuksestasi tai perintäkirjeestä ja syötä oikea korko laskuriin. Viitekorko vahvistetaan puolivuosittain, tammikuun ja heinäkuun alussa, ja viivästyskorko muuttuu sen mukana.' },
      ];
    },
    body: (H) => {
      const v = H.P.vanhentuminen; const b = bsp(H);
      return `<h2>Velkaneuvonta: aloita velkaluettelosta</h2>
<p>${H.src('velkaneuvontalaki', 'Talous- ja velkaneuvonnasta annetun lain')} mukaan neuvonta on asiakkaalle maksutonta. Neuvoja käy kanssasi läpi tulosi ja velkasi, auttaa neuvottelemaan velkojien kanssa ja tarvittaessa laatimaan hakemuksen ${H.a('fi-velkajarjestely', 'velkajärjestelyyn')}. Hyvä pohja on luettelo, jossa jokaisesta velasta näkyy määrä, korko ja eräpäivä.</p>
<h2>Mitä velka maksaa</h2>
<p>${H.src('korkolaki', 'Korkolain 4 §:n')} mukaan viivästyskorko on seitsemän prosenttiyksikköä yli ${H.src('viitekorko', 'Suomen Pankin ilmoittaman viitekoron')}. Esimerkin velasta korkoa kertyy ${H.kr(b.korkoKk, 2)} kuukaudessa eli ${H.kr(b.korkoKk * 12, 2)} vuodessa. Koron lisäksi velkaa kasvattavat ${H.a('fi-perintatoimisto', 'perintäkulut')}, joilla on laissa enimmäismäärät.</p>
<h2>Milloin velka vanhenee</h2>
${H.table(
        ['Tilanne', 'Vanhentumisaika'],
        [
          ['Yleinen vanhentumisaika eräpäivästä tai viimeisestä katkaisusta', `${H.num(v.yleinen)} vuotta`],
          ['Velasta on lainvoimainen tuomio', `${H.num(v.tuomio)} vuotta`],
          ['Lopullinen vanhentuminen eräpäivästä', `${H.num(v.lopullinen)} vuotta`],
          ['Lopullinen vanhentuminen, velkoja yksityishenkilö', `${H.num(v.lopullinenYksityinen)} vuotta`],
        ],
      )}
<p>Vanhentumisajoista säädetään ${H.src('vanhentumislaki', 'velan vanhentumisesta annetussa laissa')}. Laskuri näyttää päivän, jona velka vanhenisi ilman katkaisua, ja lopullisen takarajan.</p>
<h2>Seuraavat askeleet</h2>
<p>Jos velka on jo ${H.a('fi-ulosotto', 'ulosotossa')}, katso, paljonko palkastasi ulosmitataan. Tarkista myös, milloin ${H.a('fi-maksuhairiomerkinta', 'maksuhäiriömerkintä')} poistuu, kun velka on maksettu.</p>`;
    },
  },
  en: {
    slug: 'velkaneuvonta-debt-counselling',
    nav: 'Debt counselling',
    card: 'What a Finnish debt costs per month and when it becomes time-barred.',
    title: 'Velkaneuvonta in Finland 2026: debt interest and time-bar',
    description: 'Velkaneuvonta in Finland 2026: before debt counselling, work out the late interest your debt adds each month and when it lapses: three, five or twenty years.',
    h1: 'Velkaneuvonta in Finland: what does your debt cost, and when does it lapse?',
    intro: 'Velkaneuvonta in Finland starts with a list of debts. Enter the amount, the rate and the due date to see the monthly interest and the limitation date.',
    resume: (H) => {
      const v = H.P.vanhentuminen; const b = bsp(H);
      return `Velkaneuvonta, Finnish financial and debt counselling, helps when you owe more than you can manage, and it is free for the client. Before the first meeting it pays to find out two things about each debt: what it costs and whether it may be time-barred. Late-payment interest under the Interest Act is the reference rate plus seven percentage points, currently ${H.pct(H.M.viivastyskorko(H.today))} a year. <!--ex-->On a debt of ${H.kr(H.ex.debt)} that is ${H.kr(b.korkoKk, 2)} a month. A debt lapses ${H.num(v.yleinen)} years after the due date unless limitation is interrupted: an invoice due in March 2026 would lapse on ${H.date(b.vanhenee)}.<!--/ex--> In practice creditors interrupt limitation with reminders, and each interruption starts a new three-year period. Once a final court judgment has been given, the period is ${H.num(v.tuomio)} years. A private individual’s debt nevertheless lapses for good no later than ${H.num(v.lopullinen)} years after the due date, or ${H.num(v.lopullinenYksityinen)} years if the creditor is a private person. That final limit cannot be interrupted.`;
    },
    faqs: (H) => {
      const v = H.P.vanhentuminen;
      return [
        { q: 'What should I bring to debt counselling in Finland?', a: 'Bring a list of all your debts: creditor, original amount, amount outstanding, interest rate and the latest collection letter. Add details of your income, housing costs and other necessary expenses, and any enforcement decisions. The more precise the list, the sooner the counsellor can see whether a payment agreement is enough or debt adjustment is worth applying for.' },
        { q: 'How is limitation of a debt interrupted in Finland?', a: 'Limitation is interrupted when the creditor reminds you of the debt or demands payment, when you pay the debt or its interest, when you acknowledge it, or when you agree a payment arrangement. The debt must be identified. It is also interrupted when the creditor sues or applies for enforcement. Each interruption starts a new period of the same length.' },
        { q: 'What does final limitation mean in Finland?', a: `It is a backstop that interruption does not move. A natural person’s contract-based money debt lapses no later than ${H.num(v.lopullinen)} years after the due date. If the creditor is also a natural person, the period is ${H.num(v.lopullinenYksityinen)} years. Very old debts are therefore worth going through one by one with a counsellor, checking each original due date.` },
        { q: 'Do I have to pay a time-barred debt in Finland?', a: 'A time-barred debt need not be paid, and the creditor may not collect it. If you receive a collection letter for such a debt, tell the creditor or the agency in writing that it has lapsed. Do not make a part payment or sign a payment agreement until limitation has been checked: a counsellor can help verify the dates.' },
        { q: 'Can the interest be higher than Finnish statutory late interest?', a: 'The calculator’s default rate is the statutory late-payment rate, which applies where nothing else has been validly agreed. For loans the contractual rate may differ, so check your agreement or the collection letter and enter the right rate. The reference rate is fixed twice a year, at the start of January and of July, and the late rate moves with it.' },
      ];
    },
    body: (H) => {
      const v = H.P.vanhentuminen; const b = bsp(H);
      return `<h2>Velkaneuvonta in Finland: start with a list of debts</h2>
<p>Under the ${H.src('velkaneuvontalaki', 'Act on Financial and Debt Counselling')}, counselling is free for the client. A counsellor goes through your income and debts with you, helps negotiate with creditors and, where needed, prepares the application for ${H.a('fi-velkajarjestely', 'debt adjustment')}. A good basis is a list showing the amount, interest and due date of each debt.</p>
<h2>What the debt costs</h2>
<p>Under ${H.src('korkolaki', 'section 4 of the Interest Act')}, late interest is seven percentage points above the ${H.src('viitekorko', 'reference rate announced by the Bank of Finland')}. On the example debt that is ${H.kr(b.korkoKk, 2)} a month, or ${H.kr(b.korkoKk * 12, 2)} a year. Besides interest, ${H.a('fi-perintatoimisto', 'collection costs')} add to the debt, within statutory maximums.</p>
<h2>When the debt lapses</h2>
${H.table(
        ['Situation', 'Limitation period'],
        [
          ['General period from the due date or the last interruption', `${H.num(v.yleinen)} years`],
          ['Final court judgment on the debt', `${H.num(v.tuomio)} years`],
          ['Final limitation from the due date', `${H.num(v.lopullinen)} years`],
          ['Final limitation, creditor a private person', `${H.num(v.lopullinenYksityinen)} years`],
        ],
      )}
<p>The periods are in the ${H.src('vanhentumislaki', 'Act on the Limitation of Debts')}. The calculator shows the day the debt would lapse without interruption, and the final backstop.</p>
<h2>Next steps</h2>
<p>If the debt is already in ${H.a('fi-ulosotto', 'enforcement')}, see how much of your pay is garnished. Check too when a ${H.a('fi-maksuhairiomerkinta', 'payment default entry')} goes once the debt is paid.</p>`;
    },
  },
});
