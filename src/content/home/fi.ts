import { defineHome, type Helpers } from '../../lib/guide-types';

const VELAT = (H: Helpers) => H.ex.debt * 10;
const bsp = (H: Helpers) => H.M.ulosotto({ netto: H.ex.netPay, huollettavat: H.ex.children, velka: VELAT(H) });

export default defineHome({
  pays: 'fi', mini: 'fi-check',
  sources: ['ulosottolaitos', 'vapaakuukaudet', 'ulosottomaksuasetus', 'velkajarjestelylaki', 'perintalaki', 'luottotietolaki', 'vanhentumislaki', 'korkolaki', 'viitekorko'],
  texte: {
    title: 'Velat ja perintä 2026: mitä palkasta jää ja mitä maksat',
    description: 'Velat Suomessa 2026: laske palkan ulosmittaus ja suojaosuus, velkajärjestelyn maksuohjelma, perintäkulujen katot, viivästyskorko ja maksuhäiriömerkinnän kesto.',
    h1: 'Velat: kuinka kauan maksu kestää ja mitä sinulle jää?',
    intro: 'Laskurit veloille ja perinnälle Suomessa: syötä palkkasi ja velkasi. Laskuri näyttää, paljonko palkasta ulosmitattaisiin kuukaudessa ja kuinka monta vuotta velkojen maksaminen sillä tahdilla kestäisi.',
    resume: (H) => {
      const b = bsp(H); const p = H.P.perinta;
      return `Kun lasku jää Suomessa maksamatta, asia etenee samojen vaiheiden kautta: maksumuistutus, perintätoimiston maksuvaatimus, käräjäoikeuden tuomio ja lopulta ulosotto. Jokaisessa vaiheessa laki asettaa rajat. Perintäkuluja saa kuluttajalta vaatia yhteensä enintään ${H.kr(p.portaat[0].yhteensa)}, ${H.kr(p.portaat[1].yhteensa)} tai ${H.kr(p.portaat[2].yhteensa)} saatavan suuruuden mukaan, ja viivästyskorko on tällä hetkellä ${H.pct(H.M.viivastyskorko(H.today))} vuodessa. Ulosotossa palkasta jätetään aina suojaosuus, joka vuonna ${H.P.suojaosuus.vuosi} on yksin elävälle ${H.kr(H.M.suojaosuusKk(0), 2)} kuukaudessa ja kasvaa jokaisesta huollettavasta. <!--ex-->Yksinhuoltajalta, jolla on yksi lapsi ja jonka nettopalkka on ${H.kr(H.ex.netPay)}, ulosmitataan ${H.kr(b.maara, 2)} kuukaudessa. Jos velkaa on ${H.kr(VELAT(H))}, sen maksaminen kestää tällä tahdilla noin ${H.num(Math.ceil(b.kuukaudet / 12))} vuotta ilman korkoja.<!--/ex--> Kun velat eivät lyhene kohtuullisessa ajassa, käräjäoikeus voi vahvistaa velkajärjestelyn, jonka maksuohjelma kestää tavallisesti ${H.num(H.P.velkajarjestely.vuodet)} vuotta. Maksuhäiriömerkintä poistuu ${H.num(H.P.merkinta.maksunJalkeenKk)} kuukauden kuluessa siitä, kun velka on maksettu, ja muuten viimeistään ${H.num(H.P.merkinta.viranomainenVuodet)} vuodessa.`;
    },
    faqs: (H) => [
      { q: 'Mistä aloitan, kun velkoja on paljon?', a: 'Tee luettelo kaikista veloista: velkoja, määrä, korko ja eräpäivä. Laske sitten, paljonko tuloistasi jää asumisen ja välttämättömien menojen jälkeen. Ota yhteyttä maksuttomaan talous- ja velkaneuvontaan, joka auttaa neuvottelemaan velkojien kanssa ja tarvittaessa hakemaan velkajärjestelyä. Älä ota uutta lainaa vanhojen maksamiseksi ennen kuin olet käynyt tilanteen läpi neuvojan kanssa.' },
      { q: 'Mitkä velat kannattaa maksaa ensin?', a: 'Maksa ensin ne, jotka uhkaavat asumista ja arkea: vuokra tai asuntolaina, sähkö ja muut välttämättömät laskut. Hoida seuraavaksi velat, jotka ovat jo ulosotossa tai menossa käräjäoikeuteen, koska niistä kertyy lisäkuluja ja maksuhäiriömerkintä. Ota muihin velkojiin yhteyttä ajoissa ja pyydä maksuaikaa tai maksusuunnitelmaa.' },
      { q: 'Voiko ulosotto viedä koko palkkani?', a: 'Ei voi. Palkasta jätetään aina suojaosuus, ja sen ylittävästä osasta ulosmitataan vain osa: enintään kaksi kolmasosaa pienistä tuloista, kolmasosa keskisuurista ja enimmilläänkin puolet nettopalkasta. Jos palkkasi jää suojaosuuden alle, siitä ei ulosmitata mitään. Ulosottomies voi lisäksi myöntää vapaakuukausia ja rajoittaa ulosmittausta esimerkiksi sairauden tai työttömyyden vuoksi.' },
      { q: 'Vanheneeko velka itsestään?', a: `Velka vanhenee ${H.num(H.P.vanhentuminen.yleinen)} vuodessa, jos velkoja ei katkaise vanhentumista esimerkiksi muistutuksella, ja tuomion jälkeen aika on ${H.num(H.P.vanhentuminen.tuomio)} vuotta. Käytännössä velkojat katkaisevat vanhentumisen säännöllisesti. Yksityishenkilön velalla on kuitenkin lopullinen takaraja, ${H.num(H.P.vanhentuminen.lopullinen)} vuotta eräpäivästä, jonka jälkeen velkaa ei enää voi periä miltään osin.` },
      { q: 'Laskevatko laskurit korot mukaan?', a: 'Tämän sivun laskuri näyttää ajan ilman uusia korkoja, jotta näet suuruusluokan. Velkaneuvonnan sivulla voit laskea, paljonko yksittäisestä velasta kertyy korkoa kuukaudessa. Todellisuudessa korot pidentävät maksuaikaa, ja siksi velkajärjestely, jossa loppuvelasta vapautuu maksuohjelman jälkeen, voi olla ainoa tie ulos suurista veloista.' },
      { q: 'Tallentaako sivusto syöttämäni tiedot?', a: 'Ei. Laskelmat tehdään selaimessasi, eikä summia lähetetä millekään palvelimelle. Laskuri voi tallentaa yhden summan omalle laitteellesi, jotta sitä ei tarvitse kirjoittaa uudelleen seuraavalla sivulla, ja voit poistaa sen kentän vieressä olevalla painikkeella. Sivusto ei käytä evästeitä eikä pyydä nimeä tai sähköpostiosoitetta.' },
    ],
    body: (H) => `<h2>Laskusta perintään</h2>
<p>Maksamaton lasku siirtyy usein perintätoimistolle. ${H.src('perintalaki', 'Laki saatavien perinnästä')} rajaa, mitä kuluttajalta saa vaatia: sivulla ${H.a('fi-perintatoimisto', 'perintätoimisto')} voit tarkistaa, onko sinulta vaadittu liikaa. Viivästyskorko määräytyy ${H.src('korkolaki', 'korkolain')} ja ${H.src('viitekorko', 'Suomen Pankin ilmoittaman viitekoron')} mukaan.</p>
<h2>Mitä palkasta jää ulosotossa</h2>
<p>Jos velkoja saa tuomion, velka voidaan periä palkasta. ${H.src('ulosottolaitos', 'Ulosottolaitos julkaisee')} vuoden suojaosuuden: ${H.kr(H.P.suojaosuus.velallinen, 2)} päivässä velalliselle ja ${H.kr(H.P.suojaosuus.huollettava, 2)} jokaisesta huollettavasta. Sivun ${H.a('fi-ulosotto', 'ulosotto')} laskuri näyttää ulosmittauksen määrän, ${H.src('ulosottomaksuasetus', 'taulukkomaksun')} ja ${H.src('vapaakuukaudet', 'vapaakuukaudet')}.</p>
<h2>Kun velat eivät lyhene</h2>
<p>Maksukyvytön yksityishenkilö voi hakea ${H.a('fi-velkajarjestely', 'velkajärjestelyä')}. ${H.src('velkajarjestelylaki', 'Laki yksityishenkilön velkajärjestelystä')} määrää maksuohjelman kestoksi tavallisesti ${H.num(H.P.velkajarjestely.vuodet)} vuotta, ja ohjelman jälkeen loppuvelasta vapautuu. Maksuton ${H.a('fi-velkaneuvonta', 'velkaneuvonta')} auttaa hakemuksessa, ja sen sivulla voit laskea velan koron ja vanhentumispäivän ${H.src('vanhentumislaki', 'vanhentumislain')} mukaan.</p>
<h2>Luottotiedot</h2>
<p>Tuomiosta ja ulosotosta tulee ${H.a('fi-maksuhairiomerkinta', 'maksuhäiriömerkintä')}. ${H.src('luottotietolaki', 'Luottotietolain')} mukaan merkintä poistetaan ${H.num(H.P.merkinta.maksunJalkeenKk)} kuukauden kuluessa siitä, kun luottotietoyhtiö saa tiedon velan maksusta, ja muuten ${H.num(H.P.merkinta.velkojaVuodet)} tai ${H.num(H.P.merkinta.viranomainenVuodet)} vuoden kuluttua.</p>
<h2>Tietoa laskureista</h2>
<p>Jokainen laskuri perustuu lakitekstiin ja viranomaisten julkaisemiin määriin, ja lähde on linkitetty. Suojaosuus vahvistetaan vuosittain ja viitekorko tammikuun ja heinäkuun alussa; uudet luvut lisätään, kun ne on julkaistu. Tulokset ovat laskelmia, eivät päätöksiä: ulosottomies, käräjäoikeus tai velkoja ratkaisee asiasi.</p>`,
  },
});
