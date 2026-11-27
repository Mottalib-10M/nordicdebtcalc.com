import { defineGuide, type Helpers } from '../../lib/guide-types';

const ALKU = '2026-03-01';

export default defineGuide({
  id: 'fi-maksuhairiomerkinta',
  pays: 'fi',
  rubrique: 'records',
  order: 330,
  mini: 'fi-merkinta',
  related: ['fi-perintatoimisto', 'fi-ulosotto', 'fi-velkajarjestely', 'fi-velkaneuvonta'],
  sources: ['luottotietolaki'],
  local: {
    slug: 'maksuhairiomerkinta',
    nav: 'Maksuhäiriömerkintä',
    card: 'Milloin merkintä poistuu ja miten velan maksu vaikuttaa.',
    title: 'Maksuhäiriömerkintä 2026: milloin merkintä poistuu?',
    description: 'Maksuhäiriömerkintä 2026: katso, milloin merkintä viimeistään poistuu luottotiedoista. Kaksi tai kolme vuotta, tai kuukausi sen jälkeen, kun velka on maksettu.',
    h1: 'Maksuhäiriömerkintä: milloin se poistuu?',
    intro: 'Maksuhäiriömerkintä ei ole pysyvä. Valitse merkinnän laji ja ajankohta ja kerro, onko velka maksettu: laskuri näyttää, milloin merkintä poistuu.',
    resume: (H) => {
      const m = H.P.merkinta;
      return `Maksuhäiriömerkintä on luottotietorekisteriin talletettu tieto siitä, että velka on jäänyt maksamatta. Luottotietolain 18 §:ssä säädetään, kuinka kauan merkintä saa olla rekisterissä. Velkojan ilmoittama tai velallisen itse tunnustama maksuhäiriö poistetaan ${H.num(m.velkojaVuodet)} vuoden kuluessa siitä, kun tieto talletettiin. Viranomaisen toteama maksuhäiriö, esimerkiksi tuomio, ja ulosottotieto poistetaan viimeistään ${H.num(m.viranomainenVuodet)} vuoden kuluttua tallettamisesta. Maaliskuussa 2026 tehty tuomioon perustuva merkintä poistuu siis viimeistään ${H.date(H.M.merkintaPoistuu(2, ALKU).pvm)}. Tärkein sääntö on kuitenkin tämä: kun luottotietoyhtiö saa tiedon siitä, että saatava on maksettu, merkintä on poistettava ${H.num(m.maksunJalkeenKk)} kuukauden kuluessa. Velan maksaminen siis poistaa merkinnän nopeasti, eikä määräajan loppua tarvitse odottaa. Konkurssia koskeva tieto säilyy pidempään, enintään ${H.num(m.konkurssiVuodet)} vuotta konkurssin alkamisesta. Velkajärjestelytieto poistuu kuukauden kuluessa siitä, kun vastaava merkintä on poistettu velkajärjestelyrekisteristä. Pyydä siksi velkojaa ilmoittamaan maksusta heti, kun olet maksanut velan kokonaan.`;
    },
    faqs: (H) => {
      const m = H.P.merkinta;
      return [
        { q: 'Poistuuko maksuhäiriömerkintä, kun maksan velan?', a: `Kyllä. Lain mukaan maksuhäiriötieto poistetaan ${H.num(m.maksunJalkeenKk)} kuukauden kuluessa siitä, kun luottotietoyhtiö on saanut tiedon saatavan suorittamisesta. Sääntö koskee sekä velkojan ilmoittamia että viranomaisen toteamia maksuhäiriöitä ja ulosottotietoja. Varmista, että velkoja tai ulosottomies ilmoittaa maksusta, ja tarkista omat luottotietosi muutaman viikon kuluttua.` },
        { q: 'Miksi merkintäni säilyy kolme vuotta eikä kahta?', a: `Aika riippuu siitä, kuka maksuhäiriön on todennut. Velkojan ilmoittama tai sinun tunnustamasi häiriö säilyy ${H.num(m.velkojaVuodet)} vuotta. Jos häiriön on todennut viranomainen, esimerkiksi käräjäoikeus tuomiolla, tai kyse on ulosottotiedosta, aika on enintään ${H.num(m.viranomainenVuodet)} vuotta tallettamisesta. Aika lasketaan rekisteriin tallettamisesta, ei laskun eräpäivästä.` },
        { q: 'Kuinka kauan velkajärjestely näkyy luottotiedoissa?', a: 'Velkajärjestelytieto poistetaan kuukauden kuluessa siitä, kun vastaava merkintä on poistettu velkajärjestelyrekisteristä, eli käytännössä maksuohjelman päätyttyä. Jos maksuohjelma on määrätty raukeamaan velallisen omasta pyynnöstä, tieto poistetaan kolmen kuukauden kuluessa siitä, kun velallinen osoittaa luottotietoyhtiölle ohjelman rauenneen. Merkintä ei siis jää roikkumaan vuosiksi ohjelman jälkeen.' },
        { q: 'Miten näen omat luottotietoni?', a: 'Sinulla on oikeus tarkastaa, mitä tietoja sinusta on talletettu luottotietorekisteriin. Pyydä tiedot kirjallisesti suoraan siltä luottotietoyhtiöltä, joka rekisteriä ylläpitää. Jos merkintä on virheellinen, vanhentunut tai velka on maksettu, vaadi yhtiötä korjaamaan tai poistamaan tieto. Jos yhtiö ei suostu, voit viedä asian tietosuojavaltuutetun käsiteltäväksi.' },
        { q: 'Tuleeko perintäkirjeestä maksuhäiriömerkintä?', a: 'Ei vielä. Maksumuistutus tai perintätoimiston maksuvaatimus ei yksinään aiheuta merkintää. Merkintä syntyy vasta, kun laissa säädetyt edellytykset täyttyvät, esimerkiksi kun velasta annetaan tuomio, velallinen on ulosotossa todettu varattomaksi tai velkoja saa ilmoittaa pitkään viivästyneen kulutusluoton. Reagoi siksi kirjeisiin ennen kuin asia etenee käräjäoikeuteen.' },
      ];
    },
    body: (H) => {
      const m = H.P.merkinta;
      return `<h2>Maksuhäiriömerkintä: säilytysajat laissa</h2>
${H.table(
        ['Merkinnän laji', 'Poistetaan'],
        [
          ['Velkojan ilmoittama tai velallisen tunnustama maksuhäiriö', `${H.num(m.velkojaVuodet)} vuoden kuluessa tallettamisesta`],
          ['Viranomaisen toteama maksuhäiriö ja ulosottotieto', `viimeistään ${H.num(m.viranomainenVuodet)} vuoden kuluttua tallettamisesta`],
          ['Velka maksettu', `${H.num(m.maksunJalkeenKk)} kuukauden kuluessa maksutiedon saapumisesta`],
          ['Konkurssi', `viimeistään ${H.num(m.konkurssiVuodet)} vuoden kuluttua konkurssin alkamisesta`],
          ['Velkajärjestely', 'kuukauden kuluessa siitä, kun merkintä on poistettu velkajärjestelyrekisteristä'],
        ],
      )}
<p>Ajoista säädetään ${H.src('luottotietolaki', 'luottotietolain 18 §:ssä')}, sellaisena kuin se tuli voimaan joulukuussa 2022. Samalla tuli voimaan sääntö, jonka mukaan maksettu velka poistaa merkinnän kuukaudessa.</p>
<h2>Ulosotto ja merkintä</h2>
<p>Ulosottotieto poistetaan heti, jos ulosottomies peruuttaa ilmoituksen, joka koski pitkäkestoista tai aiheetonta ulosottoa, tai jos ulosottoperuste kumotaan. Muuten se säilyy enintään kolme vuotta tai siihen asti, kun velka on maksettu. Katso sivulta ${H.a('fi-ulosotto', 'ulosotto')}, kuinka nopeasti velka lyhenee, kun palkkaa ulosmitataan.</p>
<h2>Miten merkinnän voi välttää</h2>
<p>Maksa lasku tai sovi maksuajasta ennen kuin velkoja vie asian käräjäoikeuteen. Tarkista samalla, että ${H.a('fi-perintatoimisto', 'perintäkulut')} ovat lain rajoissa. Jos velkoja on paljon, ${H.a('fi-velkaneuvonta', 'velkaneuvonta')} auttaa laatimaan suunnitelman, ja viime kädessä ${H.a('fi-velkajarjestely', 'velkajärjestely')} voi olla ratkaisu.</p>`;
    },
  },
  en: {
    slug: 'payment-default-entry',
    nav: 'Payment default entry',
    card: 'When a Finnish payment default entry is removed, and how paying helps.',
    title: 'Maksuhäiriömerkintä in Finland 2026: when is it removed?',
    description: 'Maksuhäiriömerkintä in Finland 2026: see when a payment default entry must be removed. Two or three years by statute, or one month after the debt is paid.',
    h1: 'Maksuhäiriömerkintä in Finland: when does it go?',
    intro: 'Maksuhäiriömerkintä in Finland is not permanent. Choose the type of entry and its date, and say whether the debt is paid, to see when the entry is removed.',
    resume: (H) => {
      const m = H.P.merkinta;
      return `A maksuhäiriömerkintä is an entry in the Finnish credit information register showing that a debt went unpaid. Section 18 of the Credit Information Act (luottotietolaki) decides how long it may stay. A default reported by the creditor, or acknowledged by the debtor, is removed within ${H.num(m.velkojaVuodet)} years of being recorded. A default established by an authority, such as a court judgment, and enforcement data are removed no later than ${H.num(m.viranomainenVuodet)} years after being recorded. <!--ex-->An entry based on a judgment recorded in March 2026 therefore goes by ${H.date(H.M.merkintaPoistuu(2, ALKU).pvm)} at the latest.<!--/ex--> The most important rule is another one: once the credit reference agency is told that the claim has been paid, the entry must be removed within ${H.num(m.maksunJalkeenKk)} month. Paying the debt thus clears the entry quickly, without waiting for the period to run out. Bankruptcy data stays longer, up to ${H.num(m.konkurssiVuodet)} years from the start of the bankruptcy. Debt-adjustment data goes within a month of the matching entry being removed from the debt adjustment register.`;
    },
    faqs: (H) => {
      const m = H.P.merkinta;
      return [
        { q: 'Is a Finnish payment default entry removed when I pay?', a: `Yes. By law the entry is removed within ${H.num(m.maksunJalkeenKk)} month of the credit reference agency receiving information that the claim has been paid. The rule covers defaults reported by creditors as well as those established by authorities and enforcement data. Make sure the creditor or the enforcement officer reports the payment, and check your file a few weeks later.` },
        { q: 'Why does my Finnish entry last three years rather than two?', a: `The period depends on who established the default. One reported by the creditor or acknowledged by you lasts ${H.num(m.velkojaVuodet)} years. If an authority established it, for example a district court by judgment, or it is enforcement data, the period is up to ${H.num(m.viranomainenVuodet)} years. Time runs from the recording in the register, not from the invoice due date.` },
        { q: 'How long does a Finnish debt adjustment show on a credit file?', a: 'Debt-adjustment data is removed within a month of the matching entry being taken off the debt adjustment register, in practice once the payment programme has ended. If the programme was ordered to lapse at the debtor’s own request, the data goes within three months of the debtor showing the agency that it has lapsed. The entry does not linger for years afterwards.' },
        { q: 'How do I see my own credit data in Finland?', a: 'You have the right to check what has been recorded about you in a credit information register. Ask the credit reference agency directly. If an entry is wrong, out of date or the debt has been paid, demand correction or removal. If the agency refuses, you can take the matter to the Data Protection Ombudsman.' },
        { q: 'Does a collection letter cause a default entry in Finland?', a: 'Not yet. A payment reminder or a collection agency’s demand alone creates no entry. One arises only when the statutory conditions are met, for instance when a judgment is given on the debt, enforcement finds nothing to collect, or a creditor may report a long-overdue consumer credit. So react to the letters before the matter reaches the district court.' },
      ];
    },
    body: (H) => {
      const m = H.P.merkinta;
      return `<h2>Maksuhäiriömerkintä in Finland: the statutory retention periods</h2>
${H.table(
        ['Type of entry', 'Removed'],
        [
          ['Default reported by the creditor or acknowledged by the debtor', `within ${H.num(m.velkojaVuodet)} years of recording`],
          ['Default established by an authority, and enforcement data', `no later than ${H.num(m.viranomainenVuodet)} years after recording`],
          ['Debt paid', `within ${H.num(m.maksunJalkeenKk)} month of the payment being reported`],
          ['Bankruptcy', `no later than ${H.num(m.konkurssiVuodet)} years after it began`],
          ['Debt adjustment', 'within a month of removal from the debt adjustment register'],
        ],
      )}
<p>The periods are in ${H.src('luottotietolaki', 'section 18 of the Credit Information Act')} as in force since December 2022, when the rule that a paid debt clears the entry within a month also took effect.</p>
<h2>Enforcement and the entry</h2>
<p>Enforcement data is removed at once if the enforcement officer withdraws a notice concerning long-running or unfounded enforcement, or if the basis for enforcement is overturned. Otherwise it stays for up to three years or until the debt is paid. The page on ${H.a('fi-ulosotto', 'ulosotto')} shows how fast a debt shrinks through garnishment.</p>
<h2>How to avoid an entry</h2>
<p>Pay the bill or agree more time before the creditor goes to the district court. Check at the same time that the ${H.a('fi-perintatoimisto', 'collection costs')} are within the statutory limits. With many debts, ${H.a('fi-velkaneuvonta', 'debt counselling')} helps to draw up a plan, and ultimately ${H.a('fi-velkajarjestely', 'debt adjustment')} may be the answer.</p>`;
    },
  },
});
