import { defineGuide, type Helpers } from '../../lib/guide-types';

const VELAT = (H: Helpers) => H.ex.debt * 10;
const bsp = (H: Helpers) => H.M.velkajarjestely({ netto: H.ex.netPay, asuminen: H.ex.housing, muut: H.M.suojaosuusKk(H.ex.children), velat: VELAT(H) });

export default defineGuide({
  id: 'fi-velkajarjestely',
  pays: 'fi',
  rubrique: 'relief',
  order: 300,
  mini: 'fi-velkajarjestely',
  related: ['fi-velkaneuvonta', 'fi-ulosotto', 'fi-maksuhairiomerkinta', 'fi-perintatoimisto'],
  sources: ['velkajarjestelylaki'],
  local: {
    slug: 'velkajarjestely',
    nav: 'Velkajärjestely',
    card: 'Mitä maksat kolmessa vuodessa ja paljonko velkaa jää maksamatta.',
    title: 'Velkajärjestely 2026: maksuohjelma, kesto ja maksuvara',
    description: 'Velkajärjestely 2026: laske maksuvarasi, paljonko maksat kolmen vuoden maksuohjelmassa ja kuinka suuri osa veloista jää maksamatta. Lain mukaiset kestot.',
    h1: 'Velkajärjestely: paljonko maksat ja kuinka kauan?',
    intro: 'Velkajärjestely perustuu maksuvaraan. Syötä tulosi, asumismenosi, muut välttämättömät menosi ja velkasi: laskuri näyttää, paljonko maksat ohjelman aikana.',
    resume: (H) => {
      const v = H.P.velkajarjestely; const b = bsp(H);
      return `Velkajärjestely on käräjäoikeuden vahvistama maksuohjelma maksukyvyttömälle yksityishenkilölle. Ohjelman aikana velallinen käyttää velkojensa maksuun maksuvaransa eli sen, mitä nettotuloista jää jäljelle välttämättömien elinkustannusten ja asumismenojen jälkeen. Kun ohjelma on noudatettu loppuun, velallinen vapautuu jäljelle jääneestä velasta. Tavallisten velkojen maksuohjelman kesto on ${H.num(v.vuodet)} vuotta. Jos velkajärjestely myönnetään esteestä huolimatta tai velallinen vapautetaan veloista kokonaan, kesto on ${H.num(v.esteVuodet)} vuotta. Omistusasuntonsa säilyttävän velallisen ohjelma voi kestää pidempään, kuitenkin enintään ${H.num(v.asuntoEnintaan)} vuotta. <!--ex-->Esimerkiksi yksinhuoltajalla, jonka nettotulot ovat ${H.kr(H.ex.netPay)}, asumismenot ${H.kr(H.ex.housing)} ja muut välttämättömät menot ${H.kr(H.M.suojaosuusKk(H.ex.children), 2)} kuukaudessa, maksuvara on ${H.kr(b.maksuvara, 2)}. Kolmessa vuodessa hän maksaa ${H.kr(b.yhteensa, 2)}, ja ${H.kr(VELAT(H))}:n veloista jää maksamatta ${H.kr(b.anteeksi, 2)}.<!--/ex--> Luku on suuntaa antava, koska välttämättömien elinkustannusten määrät vahvistetaan oikeusministeriön asetuksella ja käräjäoikeus ratkaisee jokaisen asian erikseen. Hakemus tehdään käräjäoikeudelle, ja ennen sitä kannattaa yrittää sopia veloista suoraan velkojien kanssa.`;
    },
    faqs: (H) => {
      const v = H.P.velkajarjestely;
      return [
        { q: 'Kuka voi saada velkajärjestelyn?', a: 'Velkajärjestely voidaan myöntää yksityishenkilölle, joka on maksukyvytön eikä kohtuudella pysty parantamaan maksukykyään niin, että selviytyisi veloistaan. Maksukyvyttömyyden syy voi olla esimerkiksi sairaus, työttömyys tai muu olosuhteiden muutos. Hakemus tehdään käräjäoikeudelle, joka arvioi edellytykset ja mahdolliset esteet ennen kuin se aloittaa velkajärjestelyn.' },
        { q: 'Mikä voi estää velkajärjestelyn?', a: 'Laissa on luettelo yleisistä esteistä. Este voi olla esimerkiksi se, että velkaantuminen on ollut piittaamatonta ja vastuutonta, että velka on syntynyt rikoksesta tai että velalliselle on jo aiemmin vahvistettu maksuohjelma. Tuomioistuin voi silti myöntää velkajärjestelyn, jos siihen on painavia syitä; silloin maksuohjelma on tavallista pidempi.' },
        { q: 'Voinko pitää asuntoni velkajärjestelyssä?', a: `Omistusasunnon voi tietyin edellytyksin säilyttää. Silloin sinun on kuitenkin maksettava tavallisille veloille vähintään laissa määritelty vähimmäiskertymä, ja maksuohjelma voi kestää yli ${H.num(v.vuodet)} vuotta, kuitenkin enintään ${H.num(v.asuntoEnintaan)} vuotta. Asuntolaina on vakuusvelka, ja se hoidetaan ohjelmassa erikseen omien sääntöjensä mukaan. Tämän sivun laskuri ei laske asunnon säilyttämisen vaikutusta maksuihin.` },
        { q: 'Voiko maksuohjelma pidentyä yksityisen velkojan vuoksi?', a: `Kyllä. Jos velkojana on yksityishenkilö, hän voi pyytää, että maksuohjelma jatkuu hänen osaltaan enintään ${H.num(v.yksityisvelkojaLisa)} vuotta sen jälkeen, kun muiden tavallisten velkojen ohjelma on päättynyt. Tuomioistuin arvioi, onko ohjelman jatkaminen kohtuullista, kun otetaan huomioon velkojan saatavan määrä, hänen taloudellinen asemansa ja velallisen olosuhteet.` },
        { q: 'Mitä maksuvara tarkoittaa?', a: 'Maksuvara on se osa nettotuloistasi, joka jää jäljelle, kun niistä vähennetään välttämättömät elinkustannukset, asumismenot ja elatusvelvollisuudesta johtuvat menot. Välttämättömien elinkustannusten määrät vahvistetaan oikeusministeriön asetuksella. Emme ole voineet tarkistaa tämän vuoden määriä virallisesta lähteestä, joten laskuri pyytää sinua syöttämään menosi itse.' },
      ];
    },
    body: (H) => {
      const v = H.P.velkajarjestely; const b = bsp(H);
      return `<h2>Velkajärjestely: edellytykset laissa</h2>
<p>Säännökset ovat ${H.src('velkajarjestelylaki', 'yksityishenkilön velkajärjestelystä annetussa laissa')}. Lain 9 §:n mukaan velkajärjestely voidaan myöntää maksukyvyttömälle velalliselle, ja 10 §:ssä luetellaan yleiset esteet. Hakemukseen liitetään selvitys tuloista, menoista, varoista ja kaikista veloista.</p>
<h2>Maksuohjelman kesto</h2>
${H.table(
        ['Tilanne', 'Kesto'],
        [
          ['Tavalliset velat, pääsääntö', `${H.num(v.vuodet)} vuotta`],
          ['Velkajärjestely myönnetty esteestä huolimatta tai velallinen vapautuu veloista kokonaan', `${H.num(v.esteVuodet)} vuotta`],
          ['Velallinen säilyttää omistusasuntonsa', `enintään ${H.num(v.asuntoEnintaan)} vuotta`],
          ['Yksityishenkilö velkojana', `enintään ${H.num(v.yksityisvelkojaLisa)} vuotta lisää`],
        ],
      )}
<p>Kestoista säädetään lain 30 ja 31 a §:ssä. Jos velallisella ei sairauden, iän tai muun pysyvän syyn vuoksi ole maksuvaraa, ohjelma voi olla lyhyempi. Käräjäoikeus vahvistaa keston maksuohjelmassa, ja se näkyy päätöksestä, jonka saat tuomioistuimelta. Tarkista päätöksestä myös, mitkä velat kuuluvat ohjelmaan.</p>
<h2>Paljonko maksat</h2>
<p>Maksuohjelmassa maksat kuukausittain maksuvarasi verran. Esimerkissä se on ${H.kr(b.maksuvara, 2)}, jolloin veloista jää ohjelman päättyessä maksamatta ${H.pct(b.osuusAnteeksi, 0)}. Jos tulosi nousevat ohjelman aikana selvästi, voit joutua maksamaan lisäsuorituksia.</p>
<h2>Ennen hakemusta</h2>
<p>Yritä ensin sopia veloista suoraan velkojien kanssa. Maksuton ${H.a('fi-velkaneuvonta', 'talous- ja velkaneuvonta')} auttaa sekä sovinnossa että hakemuksen laatimisessa. Jos velkoja peritään jo ${H.a('fi-ulosotto', 'ulosotossa')}, kerro siitä hakemuksessa. Velkajärjestelystä tulee ${H.a('fi-maksuhairiomerkinta', 'merkintä luottotietoihin')} ohjelman ajaksi.</p>`;
    },
  },
  en: {
    slug: 'velkajarjestely-debt-adjustment',
    nav: 'Debt adjustment',
    card: 'What you pay over a three-year programme in Finland.',
    title: 'Velkajärjestely in Finland 2026: debt adjustment programme',
    description: 'Velkajärjestely in Finland 2026: work out your payment capacity, what you pay over a three-year programme and how much debt is left unpaid, from the statute.',
    h1: 'Velkajärjestely in Finland: what do you pay, and for how long?',
    intro: 'Velkajärjestely in Finland is based on payment capacity. Enter income, housing, other necessary costs and debts to see what you pay over the programme.',
    resume: (H) => {
      const v = H.P.velkajarjestely; const b = bsp(H);
      return `Velkajärjestely is the Finnish debt adjustment for private individuals: a payment programme confirmed by the district court for a person who is insolvent. During the programme the debtor puts their payment capacity towards the debts, that is, what remains of net income after necessary living costs and housing. Once the programme has been completed, the debtor is released from the rest. For ordinary debts the programme lasts ${H.num(v.vuodet)} years. Where adjustment is granted despite an obstacle, or the debtor is released from the debts entirely, it lasts ${H.num(v.esteVuodet)} years. A debtor who keeps an owner-occupied home may have a longer programme, up to ${H.num(v.asuntoEnintaan)} years. <!--ex-->A single parent with net income of ${H.kr(H.ex.netPay)}, housing costs of ${H.kr(H.ex.housing)} and other necessary costs of ${H.kr(H.M.suojaosuusKk(H.ex.children), 2)} a month has a payment capacity of ${H.kr(b.maksuvara, 2)}. Over three years that is ${H.kr(b.yhteensa, 2)}, and of debts of ${H.kr(VELAT(H))}, ${H.kr(b.anteeksi, 2)} is left unpaid.<!--/ex--> The figure is indicative, since the living-cost amounts are set by ministerial decree.`;
    },
    faqs: (H) => {
      const v = H.P.velkajarjestely;
      return [
        { q: 'Who can get debt adjustment in Finland?', a: 'It can be granted to a private individual who is insolvent and cannot reasonably improve their ability to pay enough to cope with the debts. The cause may be illness, unemployment or another change of circumstances. The application goes to the district court, which examines the conditions and any obstacles before opening the adjustment.' },
        { q: 'What can block a Finnish debt adjustment?', a: 'The Act lists general obstacles. Examples are debts run up in a careless and irresponsible way, debt arising from a crime, or a payment programme already confirmed for the debtor earlier. The court may still grant adjustment where there are weighty reasons; the programme is then longer than usual.' },
        { q: 'Can I keep my home in a Finnish debt adjustment?', a: `An owner-occupied home can be kept under certain conditions. You must then pay ordinary creditors at least a statutory minimum, and the programme may run longer than ${H.num(v.vuodet)} years, though never beyond ${H.num(v.asuntoEnintaan)} years. The mortgage is dealt with separately as secured debt. The calculator does not model keeping the home.` },
        { q: 'Can a private creditor extend my Finnish payment programme?', a: `Yes. A creditor who is a private person can ask for the programme to continue for their claim for up to ${H.num(v.yksityisvelkojaLisa)} years after the programme for other ordinary debts has ended. The court weighs the creditor’s claim and financial position against the debtor’s circumstances and decides whether the extension is reasonable.` },
        { q: 'What does payment capacity mean in Finland?', a: 'Payment capacity (maksuvara) is what is left of your net income after necessary living costs, housing costs and maintenance obligations. The amounts for necessary living costs are fixed by a Ministry of Justice decree. We could not read this year’s amounts in the official source, so the calculator asks you to enter your own costs instead.' },
      ];
    },
    body: (H) => {
      const v = H.P.velkajarjestely; const b = bsp(H);
      return `<h2>Velkajärjestely in Finland: the statutory conditions</h2>
<p>The provisions are in the ${H.src('velkajarjestelylaki', 'Act on the Adjustment of the Debts of a Private Individual')}. Under its § 9, adjustment may be granted to an insolvent debtor, and § 10 lists the general obstacles. The application must set out income, expenses, assets and every debt.</p>
<h2>Length of the payment programme</h2>
${H.table(
        ['Situation', 'Length'],
        [
          ['Ordinary debts, main rule', `${H.num(v.vuodet)} years`],
          ['Granted despite an obstacle, or full release from the debts', `${H.num(v.esteVuodet)} years`],
          ['Debtor keeps an owner-occupied home', `up to ${H.num(v.asuntoEnintaan)} years`],
          ['Creditor is a private person', `up to ${H.num(v.yksityisvelkojaLisa)} more years`],
        ],
      )}
<p>The lengths are in §§ 30 and 31 a. Where illness, age or another lasting reason leaves the debtor with no payment capacity, the programme can be shorter.</p>
<h2>What you pay</h2>
<p>Each month you pay your payment capacity. In the example that is ${H.kr(b.maksuvara, 2)}, which leaves ${H.pct(b.osuusAnteeksi, 0)} of the debts unpaid when the programme ends. If your income rises clearly during the programme, additional payments may be due.</p>
<h2>Before applying</h2>
<p>First try to settle directly with your creditors. Free ${H.a('fi-velkaneuvonta', 'financial and debt counselling')} helps with both a settlement and the application. If debts are already being collected through ${H.a('fi-ulosotto', 'enforcement')}, say so in the application. A debt adjustment produces an ${H.a('fi-maksuhairiomerkinta', 'entry on your credit file')} for the length of the programme.</p>`;
    },
  },
});
