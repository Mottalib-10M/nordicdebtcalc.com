import { defineGuide, type Helpers } from '../../lib/guide-types';

// Exemple : frais réclamés = un douzième de la dette du personnage (même valeur que l'outil).
const VAADITTU_OSA = 12;
const katot = (H: Helpers) => {
  const p = H.P.perinta; const fi = H.lang === 'fi';
  return H.table(
    fi ? ['Saatavan pääoma', 'Maksuvaatimus', 'Maksusuunnitelma', 'Kulut yhteensä enintään'] : ['Principal', 'Payment demand', 'Payment plan', 'Total costs, at most'],
    [
      ...p.portaat.map((t: { asti: number; vaatimus: number; suunnitelma: number; yhteensa: number }, i: number) => [i === p.portaat.length - 1 ? (fi ? `yli ${H.kr(p.portaat[i - 1].asti)}` : `over ${H.kr(p.portaat[i - 1].asti)}`) : (fi ? `enintään ${H.kr(t.asti)}` : `up to ${H.kr(t.asti)}`), H.kr(t.vaatimus), H.kr(t.suunnitelma), H.kr(t.yhteensa)]),
      [fi ? 'Suoraan ulosottokelpoinen saatava' : 'Directly enforceable debt', H.kr(p.suoraVaatimus), H.kr(p.suoraSuunnitelma), H.kr(p.suoraYhteensa)],
    ],
    fi ? 'Kuluttajasaatavan perintäkulujen enimmäismäärät' : 'Maximum collection costs for consumer debts', ['l', 'r', 'r', 'r'],
  );
};

export default defineGuide({
  id: 'fi-perintatoimisto',
  pays: 'fi',
  rubrique: 'fees',
  order: 320,
  mini: 'fi-perinta',
  related: ['fi-maksuhairiomerkinta', 'fi-velkaneuvonta', 'fi-ulosotto', 'fi-velkajarjestely'],
  sources: ['perintalaki'],
  local: {
    slug: 'perintatoimisto',
    nav: 'Perintäkulut',
    card: 'Paljonko perintätoimisto saa enintään periä kuluja.',
    title: 'Perintätoimisto 2026: perintäkulujen enimmäismäärät',
    description: 'Perintätoimisto 2026: tarkista, saako sinulta vaatia näin paljon perintäkuluja. Enimmäismäärät maksumuistutukselle, maksuvaatimukselle ja koko perinnälle.',
    h1: 'Perintätoimisto: saako sinulta periä näin paljon?',
    intro: 'Perintätoimisto ei saa laskuttaa mitä tahansa. Syötä laskun pääoma ja sinulta vaaditut perintäkulut: laskuri näyttää lain enimmäismäärän ja ylityksen.',
    resume: (H) => {
      const p = H.P.perinta; const k = H.M.perintakulut(H.ex.debt);
      return `Perintätoimisto saa periä kuluttajalta perintäkuluja vain laissa säädettyihin enimmäismääriin asti. Kirjallisesta maksumuistutuksesta saa vaatia enintään ${H.kr(p.muistutus)}. Maksuvaatimuksesta saa vaatia enintään ${H.kr(p.portaat[0].vaatimus)}, jos saatavan pääoma on enintään ${H.kr(p.portaat[0].asti)}, enintään ${H.kr(p.portaat[1].vaatimus)}, jos pääoma on enintään ${H.kr(p.portaat[1].asti)}, ja enintään ${H.kr(p.portaat[2].vaatimus)} sitä suuremmista saatavista. Lisäksi koko perinnälle on katto: samasta saatavasta saa vaatia perintäkuluja yhteensä enintään ${H.kr(p.portaat[0].yhteensa)}, ${H.kr(p.portaat[1].yhteensa)} tai ${H.kr(p.portaat[2].yhteensa)} pääoman suuruuden mukaan. Suoraan ulosottokelpoisesta saatavasta kokonaiskulut saavat olla enintään ${H.kr(p.suoraYhteensa)}. <!--ex-->Jos sinulta on vaadittu ${H.kr(H.ex.debt)}:n laskusta perintäkuluja ${H.kr(H.ex.debt / VAADITTU_OSA)}, enimmäismäärä ${H.kr(k.yhteensa)} ylittyy ${H.kr(H.M.liikaa(H.ex.debt / VAADITTU_OSA, H.ex.debt))}:lla, eikä sitä osaa tarvitse maksaa.<!--/ex--> Maksumuistutuksen saa lähettää maksullisena vasta, kun eräpäivästä on kulunut vähintään ${H.num(p.vahimmaisPaivat)} päivää. Enimmäismäärät koskevat vain vapaaehtoista perintää, joten viivästyskorko ja mahdolliset oikeudenkäyntikulut lasketaan niiden lisäksi. Vertaa siis kirjeessä olevia perintäkuluja kattoon ja jätä korko vertailusta pois.`;
    },
    faqs: (H) => {
      const p = H.P.perinta;
      return [
        { q: 'Kuinka usein perintätoimisto saa lähettää maksullisen kirjeen?', a: `Kirjeiden välillä on oltava aikaa. Maksullisen maksumuistutuksen saa lähettää vasta, kun eräpäivästä on kulunut vähintään ${H.num(p.vahimmaisPaivat)} päivää, eikä maksuvaatimusta saa lähettää ennen kuin edellisen muistutuksen lähettämisestä on kulunut vähintään ${H.num(p.vahimmaisPaivat)} päivää. Liian tiheään lähetetyistä kirjeistä ei tarvitse maksaa kuluja, joten tarkista päivämäärät.` },
        { q: 'Mitä maksusuunnitelma saa maksaa?', a: `Jos sovit perintätoimiston kanssa velan maksamisesta erissä, suunnitelmasta saa periä enintään ${H.kr(p.portaat[0].suunnitelma)}, kun pääoma on enintään ${H.kr(p.portaat[0].asti)} tai suunnitelmassa on enintään neljä erää. Suuremmista saatavista ja pidemmistä suunnitelmista enimmäismäärä on ${H.kr(p.portaat[1].suunnitelma)} tai ${H.kr(p.portaat[2].suunnitelma)}. Pyytämästäsi maksuajan pidennyksestä saa periä enintään ${H.kr(p.pidennys)}.` },
        { q: 'Mikä on suoraan ulosottokelpoinen saatava?', a: `Se on saatava, joka voidaan periä ulosotossa ilman tuomiota, kuten monet julkiset maksut. Koska velkojan ei tarvitse hakea tuomiota, perintäkulujen katto on matalampi: maksuvaatimuksesta saa vaatia enintään ${H.kr(p.suoraVaatimus)} ja koko perinnästä yhteensä enintään ${H.kr(p.suoraYhteensa)}. Valitse laskurissa tämä vaihtoehto, jos lasku on esimerkiksi terveydenhuollon asiakasmaksu.` },
        { q: 'Mitä teen, jos kuluja on vaadittu liikaa?', a: 'Kiistä ylimenevä osa kirjallisesti perintätoimistolle ja kerro, mihin lain enimmäismäärään vetoat. Maksa pääoma, korko ja lain sallimat kulut, niin korko lakkaa kertymästä maksetulle osalle. Perintätoimisto ei saa jatkaa selvästi riitautetun saatavan vapaaehtoista perintää. Jos asia ei ratkea, voit ottaa yhteyttä kuluttajaneuvontaan.' },
        { q: 'Sisältyvätkö oikeudenkäyntikulut samaan kattoon?', a: 'Eivät. Enimmäismäärät koskevat vapaaehtoista perintää eli muistutuksia, maksuvaatimuksia ja maksusuunnitelmia. Jos velkoja vie asian käräjäoikeuteen, sinulle voi tulla maksettavaksi lisäksi oikeudenkäyntikuluja, ja ulosotossa peritään vielä ulosottomaksut. Myös viivästyskorko kertyy erikseen. Siksi lasku kannattaa hoitaa tai riitauttaa ennen kuin se etenee tuomioistuimeen.' },
      ];
    },
    body: (H) => {
      const p = H.P.perinta;
      return `<h2>Perintätoimisto ja perintäkulujen katot</h2>
${katot(H)}
<p>Enimmäismääristä säädetään ${H.src('perintalaki', 'saatavien perinnästä annetun lain 10 a ja 10 d §:ssä')}. Ne koskevat kuluttajasaatavia eli tilanteita, joissa yritys perii saatavaa kuluttajalta. Kirjallisesta maksumuistutuksesta saa vaatia enintään ${H.kr(p.muistutus)} riippumatta saatavan suuruudesta.</p>
<h2>Kirjeiden aikarajat</h2>
<p>Lain 5 §:n mukaan maksuvaatimusta ei saa esittää ennen kuin maksumuistutuksen lähettämisestä on kulunut vähintään ${H.num(p.vahimmaisPaivat)} päivää. Sama vähimmäisaika koskee uusia maksuvaatimuksia, ja maksuajan pidennyksen on oltava vähintään yhtä pitkä. Tarkista kirjeiden päivämäärät: jos väli on lyhyempi, kuluja ei saa vaatia.</p>
<h2>Näin tarkistat laskun</h2>
<p>Laske yhteen kaikki samasta laskusta vaaditut perintäkulut ja vertaa summaa taulukon viimeiseen sarakkeeseen. Viivästyskorko ei kuulu perintäkuluihin, joten jätä se pois. Jos summa ylittää katon, ylimenevää osaa ei tarvitse maksaa. Katto koskee yhtä saatavaa: jos sinulla on samalta velkojalta useita laskuja, kullakin on oma kattonsa.</p>
<h2>Jos lasku jää maksamatta</h2>
<p>Velkoja voi hakea käräjäoikeudesta tuomion, minkä jälkeen velka voidaan periä ${H.a('fi-ulosotto', 'ulosotossa')} ja siitä tulee ${H.a('fi-maksuhairiomerkinta', 'maksuhäiriömerkintä')}. Sivulta ${H.a('fi-velkaneuvonta', 'velkaneuvonta')} näet, mitä velka maksaa korkoina kuukaudessa ja milloin se vanhenee.</p>`;
    },
  },
  en: {
    slug: 'collection-agency-costs',
    nav: 'Collection costs',
    card: 'The most a Finnish collection agency may charge a consumer.',
    title: 'Perintätoimisto in Finland 2026: maximum collection costs',
    description: 'Perintätoimisto in Finland 2026: check whether a collection agency may charge you this much. Statutory maximums per reminder, per demand and for the whole case.',
    h1: 'Perintätoimisto in Finland: may they charge you this much?',
    intro: 'Collection costs from a perintätoimisto in Finland: a collection agency cannot charge what it likes. Enter the invoice principal and the costs claimed to see the statutory maximum.',
    resume: (H) => {
      const p = H.P.perinta; const k = H.M.perintakulut(H.ex.debt);
      return `A perintätoimisto, a Finnish collection agency, may charge a consumer collection costs only up to the maximums in the Debt Collection Act. A written payment reminder may cost at most ${H.kr(p.muistutus)}. A payment demand may cost at most ${H.kr(p.portaat[0].vaatimus)} where the principal is no more than ${H.kr(p.portaat[0].asti)}, at most ${H.kr(p.portaat[1].vaatimus)} where it is no more than ${H.kr(p.portaat[1].asti)}, and at most ${H.kr(p.portaat[2].vaatimus)} for larger debts. There is also a ceiling for the whole case: total collection costs on one debt may not exceed ${H.kr(p.portaat[0].yhteensa)}, ${H.kr(p.portaat[1].yhteensa)} or ${H.kr(p.portaat[2].yhteensa)}, depending on the principal. For a directly enforceable debt the total is capped at ${H.kr(p.suoraYhteensa)}. <!--ex-->If you have been asked for ${H.kr(H.ex.debt / VAADITTU_OSA)} in costs on an invoice of ${H.kr(H.ex.debt)}, the maximum of ${H.kr(k.yhteensa)} is exceeded by ${H.kr(H.M.liikaa(H.ex.debt / VAADITTU_OSA, H.ex.debt))}, which you need not pay.<!--/ex--> A reminder may carry a fee only once at least ${H.num(p.vahimmaisPaivat)} days have passed since the due date.`;
    },
    faqs: (H) => {
      const p = H.P.perinta;
      return [
        { q: 'How often may a Finnish collection agency send a paid letter?', a: `There must be time between letters. A reminder may carry a fee only once at least ${H.num(p.vahimmaisPaivat)} days have passed since the due date, and a payment demand may not be sent until at least ${H.num(p.vahimmaisPaivat)} days after the previous reminder was sent. You do not owe costs for letters sent too close together.` },
        { q: 'What may a payment plan cost in Finland?', a: `If you agree with the agency to pay in instalments, the plan may cost at most ${H.kr(p.portaat[0].suunnitelma)} where the principal is no more than ${H.kr(p.portaat[0].asti)} or the plan has four instalments or fewer. For larger debts and longer plans the maximum is ${H.kr(p.portaat[1].suunnitelma)} or ${H.kr(p.portaat[2].suunnitelma)}. An extension of time at your request may cost at most ${H.kr(p.pidennys)}.` },
        { q: 'What is a directly enforceable debt in Finland?', a: `It is a debt that can be collected through enforcement without a court judgment, as many public charges can. Because the creditor needs no judgment, the ceiling is lower: at most ${H.kr(p.suoraVaatimus)} for a payment demand and ${H.kr(p.suoraYhteensa)} in total for the whole case. Choose this option in the calculator if the bill is, for instance, a public healthcare fee.` },
        { q: 'What should I do if a Finnish agency has overcharged me?', a: 'Dispute the excess in writing with the agency and say which statutory maximum you rely on. Pay the principal, the interest and the costs the law allows, so that interest stops on the part paid. An agency may not continue out-of-court collection of a clearly disputed claim. If the matter is not resolved, you can contact the consumer advisory service.' },
        { q: 'Are court costs inside the Finnish collection cost ceiling?', a: 'No. The maximums cover out-of-court collection: reminders, payment demands and payment plans. If the creditor takes the matter to the district court, legal costs can be added, and enforcement charges its own fees. Late-payment interest also accrues separately. It is therefore worth settling the bill before it reaches court.' },
      ];
    },
    body: (H) => {
      const p = H.P.perinta;
      return `<h2>Perintätoimisto in Finland: the cost ceilings</h2>
${katot(H)}
<p>The amounts are in ${H.src('perintalaki', 'sections 10 a and 10 d of the Debt Collection Act')}. They apply to consumer debts, that is, where a business collects from a consumer. A written reminder may cost at most ${H.kr(p.muistutus)} whatever the size of the debt.</p>
<h2>Time limits between letters</h2>
<p>Under § 5 of the Act, a payment demand may not be made until at least ${H.num(p.vahimmaisPaivat)} days after the reminder was sent. The same minimum applies to repeat demands, and an extension of time must be at least as long. Check the dates on the letters: if the gap is shorter, the cost may not be claimed.</p>
<h2>How to check the bill</h2>
<p>Add up all collection costs claimed on the same invoice and compare the total with the last column of the table. Late interest is not a collection cost, so leave it out. Anything over the ceiling need not be paid. The ceiling applies per debt: several invoices from the same creditor each have their own.</p>
<h2>If the bill stays unpaid</h2>
<p>The creditor can obtain a judgment from the district court, after which the debt can be collected through ${H.a('fi-ulosotto', 'enforcement')} and leads to a ${H.a('fi-maksuhairiomerkinta', 'payment default entry')}. The page on ${H.a('fi-velkaneuvonta', 'debt counselling')} shows what the debt costs in interest each month and when it lapses.</p>`;
    },
  },
});
