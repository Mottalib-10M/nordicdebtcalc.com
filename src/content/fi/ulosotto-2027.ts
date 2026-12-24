import { defineGuide, type Helpers } from '../../lib/guide-types';

// Page de l'année suivante (MASTERFACTORY IV.8.4) : seulement les données 2027 publiées par Ulosottolaitos, comparées à 2026.
const D27 = '2027-01-01';
const D26 = '2026-01-01';
const S27 = (H: Helpers) => H.M.suojaosuusVuosi(D27);
const S26 = (H: Helpers) => H.M.suojaosuusVuosi(D26);
const bsp = (H: Helpers) => ({ u27: H.M.ulosmittaus(H.ex.netPay, H.ex.children, D27), u26: H.M.ulosmittaus(H.ex.netPay, H.ex.children, D26) });
const vertailu = (H: Helpers) => {
  const fi = H.lang === 'fi';
  const rivi = (n: number) => {
    const a = H.M.suojaosuusKk(n, D26); const b = H.M.suojaosuusKk(n, D27);
    return [fi ? (n === 0 ? 'velallinen yksin' : `velallinen + ${n} huollettava${n > 1 ? 'a' : ''}`) : (n === 0 ? 'debtor alone' : `debtor + ${n} dependant${n > 1 ? 's' : ''}`), H.kr(a, 2), H.kr(b, 2), `+${H.kr(b - a, 2)}`];
  };
  return H.table(
    fi ? ['Kotitalous', 'Suojaosuus 2026 / kk', 'Suojaosuus 2027 / kk', 'Muutos'] : ['Household', 'Protected 2026 / month', 'Protected 2027 / month', 'Change'],
    [0, 1, 2, 3].map(rivi),
    fi ? 'Suojaosuus kuukaudessa (30 päivää), Ulosottolaitoksen luvut' : 'Protected portion per month (30 days), National Enforcement Authority figures',
    ['l', 'r', 'r', 'r'],
  );
};
const rajat = (H: Helpers) => {
  const fi = H.lang === 'fi';
  const rivi = (n: number) => { const P = H.M.suojaosuusKk(n, D27); return [fi ? (n === 0 ? 'yksin' : `${n} huollettava${n > 1 ? 'a' : ''}`) : (n === 0 ? 'alone' : `${n} dependant${n > 1 ? 's' : ''}`), H.kr(P, 2), H.kr(2 * P, 2), H.kr(4 * P, 2)]; };
  return H.table(
    fi ? ['Huollettavat', 'Ei ulosmittausta, kun palkka enintään', 'Kaksi kolmasosaa ylityksestä enintään', 'Kolmasosa palkasta enintään'] : ['Dependants', 'Nothing taken up to', 'Two thirds of the excess up to', 'One third of pay up to'],
    [0, 1, 2, 3].map(rivi),
    fi ? 'Ulosmittauksen rajat 1.1.2027 alkaen' : 'Garnishment bands from 1 January 2027',
    ['l', 'r', 'r', 'r'],
  );
};

export default defineGuide({
  id: 'fi-ulosotto-2027',
  pays: 'fi',
  rubrique: 'enforcement',
  order: 311,
  mini: 'fi-ulosotto-2027',
  related: ['fi-ulosotto', 'fi-velkajarjestely', 'fi-velkaneuvonta'],
  sources: ['ulosottolaitos', 'vapaakuukaudet'],
  local: {
    slug: 'ulosotto-2027',
    nav: 'Ulosotto 2027',
    card: 'Vuoden 2027 suojaosuus ja paljonko samasta palkasta jää enemmän.',
    title: 'Ulosotto 2027: suojaosuus 33,78 € ja paljonko palkasta jää',
    description: 'Ulosotto 2027: suojaosuus nousee 33,78 euroon päivässä ja 9,87 euroon huollettavaa kohden. Laske, paljonko nettopalkastasi ulosmitataan 1.1.2027 alkaen.',
    h1: 'Ulosotto 2027: uusi suojaosuus ja ulosmittauksen määrä',
    intro: 'Ulosotto jättää vuonna 2027 palkasta enemmän, koska suojaosuus nousee vuodenvaihteessa. Syötä nettopalkkasi ja huollettavien määrä: laskuri näyttää ulosmittauksen 1.1.2027 alkaen ja vertaa sitä vuoteen 2026.',
    resume: (H) => {
      const s = S27(H); const v = S26(H); const b = bsp(H);
      return `Ulosottolaitos on julkaissut vuoden ${s.vuosi} suojaosuuden. Se on ${H.kr(s.velallinen, 2)} päivässä velalliselle itselleen, kun se vuonna ${v.vuosi} on ${H.kr(v.velallinen, 2)}, ja ${H.kr(s.huollettava, 2)} päivässä jokaisesta huollettavasta aiemman ${H.kr(v.huollettava, 2)} sijaan. Kuukausipalkassa summat kerrotaan ${H.num(s.paivat)} päivällä, joten yksin elävän suojaosuus nousee ${H.kr(H.M.suojaosuusKk(0, D26), 2)}:sta ${H.kr(H.M.suojaosuusKk(0, D27), 2)}:een. Uusia määriä sovelletaan palkkaan, joka maksetaan 1.1.2027 tai sen jälkeen, eikä niitä tarvitse hakea erikseen. Koska kaikki ulosmittauksen rajat lasketaan suojaosuudesta, myös kahden ja neljän suojaosuuden rajat siirtyvät ylöspäin. <!--ex-->Yhden lapsen yksinhuoltajalta, jonka nettopalkka on ${H.kr(H.ex.netPay)}, ulosmitataan vuonna 2027 ${H.kr(b.u27.maara, 2)} kuukaudessa, kun samasta palkasta vuonna 2026 meni ${H.kr(b.u26.maara, 2)}. Käteen jää siis ${H.kr(b.u26.maara - b.u27.maara, 2)} enemmän joka kuukausi.<!--/ex--> Muutos tuntuu eniten pienissä palkoissa, joissa ulosmitataan kaksi kolmasosaa suojaosuuden ylittävästä osasta. Suurissa palkoissa, joista menee kolmasosa, ulosmitattava määrä pysyy samana, mutta raja, jonka jälkeen ulosmittaus kasvaa, siirtyy hieman ylemmäs.`;
    },
    faqs: (H) => {
      const s = S27(H);
      return [
        { q: 'Mikä on suojaosuus vuonna 2027?', a: `Ulosottolaitoksen mukaan suojaosuus on 1.1.2027 alkaen ${H.kr(s.velallinen, 2)} päivässä velalliselle ja ${H.kr(s.huollettava, 2)} päivässä jokaista huollettavaa kohden. Kuukaudessa se tekee yksin elävälle ${H.kr(H.M.suojaosuusKk(0, D27), 2)} ja velalliselle, jolla on yksi huollettava, ${H.kr(H.M.suojaosuusKk(1, D27), 2)}. Jokainen seuraava huollettava, esimerkiksi lapsi tai tuloton puoliso, lisää kuukausimäärää ${H.kr(s.huollettava * s.paivat, 2)}.` },
        { q: 'Pitääkö uutta suojaosuutta hakea?', a: 'Ei tarvitse. Suojaosuus vahvistetaan vuosittain, ja vuoden 2027 määriä sovelletaan kaikkiin palkan ulosmittauksiin 1.1.2027 alkaen. Tarkista kuitenkin, että maksukiellossa oleva huollettavien määrä on oikein: jos perheesi on kasvanut tai huollettava on muuttanut pois, ilmoita siitä ulosottomiehelle, koska väärä määrä muuttaa koko laskelman.' },
        { q: 'Kuinka paljon enemmän palkasta jää vuonna 2027?', a: 'Se riippuu palkan suuruudesta. Pienessä palkassa, joka on enintään kaksi kertaa suojaosuuden suuruinen, ulosmittaus pienenee kaksi kolmasosaa suojaosuuden noususta. Kolmasosan ulosmittauksessa määrä ei muutu, vaikka rajat siirtyvät. Hyvin suurissa palkoissa ulosmittaus pienenee hieman, koska neljän suojaosuuden raja nousee. Laskuri näyttää muutoksen omalla palkallasi ja omalla huollettavien määrälläsi.' },
        { q: 'Muuttuvatko vapaakuukaudet vuonna 2027?', a: 'Vapaakuukausien säännöt eivät muutu. Tulorajaulosmittauksessa annetaan edelleen kolme vapaakuukautta vuodessa ja kolmasosan ulosmittauksessa yksi, kun ulosmittaus on jatkunut vuoden. Suojaosuuden nousu voi kuitenkin siirtää palkkasi alemmalle tasolle, jolloin vapaakuukausia tulee enemmän. Lisää vapaakuukausia ja ulosmittauksen rajoitusta voi edelleen hakea ulosottomieheltä esimerkiksi sairauden tai työttömyyden perusteella.' },
      ];
    },
    body: (H) => {
      const b = bsp(H);
      return `<h2>Ulosotto ja suojaosuus 2026 ja 2027 rinnakkain</h2>
${vertailu(H)}
<p>${H.src('ulosottolaitos', 'Ulosottolaitos julkaisee')} suojaosuuden päivää kohden ja kuukausimäärät velallisille, joilla on enintään kolme huollettavaa. Taulukon kuukausiluvut ovat samat kuin Ulosottolaitoksen omassa luettelossa. Nousu on jokaisessa kotitaloudessa noin kaksi prosenttia, ja euroissa se on suurempi perheille, koska jokaisen huollettavan osuus kasvaa erikseen.</p>
<h2>Ulosmittauksen rajat 1.1.2027 alkaen</h2>
${rajat(H)}
<p>Kun nettopalkka on yli neljä kertaa suojaosuuden suuruinen, ulosmitataan kolmasosa tähän rajaan asti ja neljä viidesosaa sen ylittävästä osasta, kuitenkin enintään puolet palkasta. Esimerkin yksinhuoltajan palkka jää kahden suojaosuuden rajan alle, joten hänen ulosmittauksensa pienenee ${H.kr(b.u26.maara - b.u27.maara, 2)} kuukaudessa.</p>
<h2>Mitä velallisen kannattaa tehdä vuodenvaihteessa</h2>
<p>Vertaa tammikuun palkkalaskelmaa laskurin tulokseen. Jos ulosmitattu määrä ei pienene, vaikka palkkasi on pysynyt samana, kysy palkanmaksajalta, onko uusi suojaosuus otettu käyttöön. ${H.src('vapaakuukaudet', 'Vapaakuukausien ja rajoitusten säännöt')} pysyvät ennallaan. Vuoden 2026 laskuri, taulukkomaksut ja velan kesto löytyvät sivulta ${H.a('fi-ulosotto', 'ulosotto')}.</p>`;
    },
  },
  en: {
    slug: 'ulosotto-2027-protected-portion',
    nav: 'Ulosotto 2027',
    card: 'The 2027 Finnish protected portion and how much more of the same pay you keep.',
    title: 'Ulosotto in Finland 2027: protected portion €33.78 a day',
    description: 'Ulosotto in Finland 2027: the protected portion rises to €33.78 a day plus €9.87 per dependant. See how much of your pay is garnished from 1 January 2027.',
    h1: 'Ulosotto in Finland 2027: the new protected portion',
    intro: 'Ulosotto in Finland leaves more of your pay in 2027, as the protected portion rises at the turn of the year. Enter net pay and dependants: the calculator shows garnishment from 1 January 2027 next to 2026.',
    resume: (H) => {
      const s = S27(H); const v = S26(H); const b = bsp(H);
      return `The Finnish National Enforcement Authority has published the protected portion for ${s.vuosi}. It is ${H.kr(s.velallinen, 2)} a day for the debtor, up from ${H.kr(v.velallinen, 2)} in ${v.vuosi}, and ${H.kr(s.huollettava, 2)} a day for each dependant instead of ${H.kr(v.huollettava, 2)}. For monthly pay the daily amounts are multiplied by ${H.num(s.paivat)}, so a person living alone sees the protected portion rise from ${H.kr(H.M.suojaosuusKk(0, D26), 2)} to ${H.kr(H.M.suojaosuusKk(0, D27), 2)}. The new amounts apply to pay made on or after 1 January 2027, with no application needed. Every garnishment band is a multiple of the protected portion, so the two-times and four-times limits move up too. <!--ex-->A single parent with one child and net pay of ${H.kr(H.ex.netPay)} has ${H.kr(b.u27.maara, 2)} garnished a month in 2027, against ${H.kr(b.u26.maara, 2)} from the same pay in 2026, which leaves ${H.kr(b.u26.maara - b.u27.maara, 2)} more each month.<!--/ex--> The change matters most for low pay, where two thirds of the amount above the protected portion is taken.`;
    },
    faqs: (H) => {
      const s = S27(H);
      return [
        { q: 'What is the Finnish protected portion in 2027?', a: `According to the National Enforcement Authority it is ${H.kr(s.velallinen, 2)} a day for the debtor and ${H.kr(s.huollettava, 2)} a day for each dependant from 1 January 2027. Per month that is ${H.kr(H.M.suojaosuusKk(0, D27), 2)} for a person living alone and ${H.kr(H.M.suojaosuusKk(1, D27), 2)} with one dependant.` },
        { q: 'Do I have to apply for the new protected portion in Finland?', a: 'No. The protected portion is set each year, and the 2027 amounts apply to every wage garnishment from 1 January 2027. Do check that the number of dependants on the garnishment order is right: if your family has grown, tell the enforcement officer.' },
        { q: 'How much more of my pay do I keep in Finland in 2027?', a: 'It depends on the level of pay. On low pay, up to twice the protected portion, garnishment falls by two thirds of the rise in the protected portion. Under one-third garnishment the amount does not change even though the bands move. The calculator shows the change for your own pay.' },
        { q: 'Do payment-free months change in Finland in 2027?', a: 'The rules on payment-free months stay the same: three a year under the lowest band and one under one-third garnishment, once garnishment has run for a year. A higher protected portion can, however, move your pay into the lower band, which brings more payment-free months.' },
      ];
    },
    body: (H) => {
      const b = bsp(H);
      return `<h2>Ulosotto in Finland: protected portion 2026 and 2027 side by side</h2>
${vertailu(H)}
<p>${H.src('ulosottolaitos', 'The National Enforcement Authority publishes')} the protected portion per day and the monthly amounts for debtors with up to three dependants. The monthly figures in the table match the authority’s own list.</p>
<h2>Garnishment bands from 1 January 2027</h2>
${rajat(H)}
<p>Above four times the protected portion, one third is taken up to that limit and four fifths of the rest, but never more than half of pay. The single parent in the example stays under twice the protected portion, so the garnishment falls by ${H.kr(b.u26.maara - b.u27.maara, 2)} a month.</p>
<h2>What to check at the turn of the year</h2>
<p>Compare your January payslip with the calculator. If the amount taken does not fall although your pay is unchanged, ask the employer whether the new protected portion has been applied. ${H.src('vapaakuukaudet', 'The rules on payment-free months and restrictions')} are unchanged. The 2026 calculator, the table fees and the time to clear a debt are on the ${H.a('fi-ulosotto', 'Finnish wage garnishment')} page.</p>`;
    },
  },
});
