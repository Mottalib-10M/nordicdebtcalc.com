import { defineGuide, type Helpers } from '../../lib/guide-types';

const bsp = (H: Helpers) => H.M.ulosotto({ netto: H.ex.netPay, huollettavat: H.ex.children, velka: H.ex.debt });
const taulukko = (H: Helpers) => {
  const fi = H.lang === 'fi'; const P = H.M.suojaosuusKk(0);
  return H.table(
    fi ? ['Nettopalkka kuukaudessa', 'Ulosmitataan'] : ['Net pay per month', 'Garnished'],
    [
      [fi ? `enintään suojaosuus (${H.kr(P, 2)})` : `up to the protected portion (${H.kr(P, 2)})`, fi ? 'ei mitään' : 'nothing'],
      [fi ? `yli suojaosuuden, enintään ${H.kr(2 * P, 2)}` : `above it, up to ${H.kr(2 * P, 2)}`, fi ? 'kaksi kolmasosaa suojaosuuden ylittävästä osasta' : 'two thirds of the part above the protected portion'],
      [fi ? `yli ${H.kr(2 * P, 2)}, enintään ${H.kr(4 * P, 2)}` : `above ${H.kr(2 * P, 2)}, up to ${H.kr(4 * P, 2)}`, fi ? 'kolmasosa nettopalkasta' : 'one third of net pay'],
      [fi ? `yli ${H.kr(4 * P, 2)}` : `above ${H.kr(4 * P, 2)}`, fi ? 'kolmasosa rajaan asti ja neljä viidesosaa ylimenevästä, enintään puolet palkasta' : 'one third up to the limit and four fifths of the rest, never more than half of pay'],
    ],
    fi ? `Velallinen ilman huollettavia, vuosi ${H.P.suojaosuus.vuosi}` : `Debtor with no dependants, ${H.P.suojaosuus.vuosi}`,
  );
};

export default defineGuide({
  id: 'fi-ulosotto',
  pays: 'fi',
  rubrique: 'enforcement',
  order: 310,
  mini: 'fi-ulosotto',
  related: ['fi-velkajarjestely', 'fi-maksuhairiomerkinta', 'fi-perintatoimisto', 'fi-velkaneuvonta'],
  sources: ['ulosottolaitos', 'vapaakuukaudet', 'ulosottomaksuasetus'],
  local: {
    slug: 'ulosotto',
    nav: 'Palkan ulosmittaus',
    card: 'Paljonko palkasta ulosmitataan ja mitä sinulle jää.',
    title: 'Ulosotto 2026: paljonko palkasta menee ja suojaosuus',
    description: 'Ulosotto 2026: laske, paljonko nettopalkastasi ulosmitataan, mitä suojaosuuden jälkeen jää käteen, mikä on taulukkomaksu ja kauanko velan maksu kestää.',
    h1: 'Ulosotto: paljonko palkastasi ulosmitataan?',
    intro: 'Ulosotto vie palkasta vain osan. Syötä nettopalkkasi, huollettaviesi määrä ja velka: laskuri näyttää kuukausittaisen ulosmittauksen ja sen, mitä sinulle jää.',
    resume: (H) => {
      const s = H.P.suojaosuus; const b = bsp(H);
      return `Ulosotossa palkasta ei koskaan oteta kaikkea. Velalliselle jätetään suojaosuus, joka vuonna ${s.vuosi} on ${H.kr(s.velallinen, 2)} päivässä velalliselle itselleen ja ${H.kr(s.huollettava, 2)} päivässä jokaisesta hänen elatuksensa varassa olevasta. Kuukausi lasketaan ${H.num(s.paivat)} päivän mukaan, joten yksin elävän suojaosuus on ${H.kr(H.M.suojaosuusKk(0), 2)} ja yhden lapsen huoltajan ${H.kr(b.suojaosuus, 2)} kuukaudessa. Jos nettopalkka jää suojaosuuden alle, mitään ei ulosmitata. Jos se ylittää suojaosuuden mutta on enintään kaksi kertaa sen suuruinen, ulosmitataan kaksi kolmasosaa ylittävästä osasta. Sitä suuremmasta palkasta menee kolmasosa, ja hyvin suurista tuloista enemmän, ei kuitenkaan koskaan yli puolta. <!--ex-->Yksinhuoltajalta, jolla on yksi lapsi ja jonka nettopalkka on ${H.kr(H.ex.netPay)}, ulosmitataan ${H.kr(b.maara, 2)} kuukaudessa, ja käteen jää ${H.kr(b.jaa, 2)}. Jokaisesta kertyneestä erästä velalliselta peritään taulukkomaksu, tässä ${H.kr(b.taulukkomaksu, 2)}; laskuri vähentää sen ulosmitatusta määrästä. Tällä tahdilla ${H.kr(H.ex.debt)}:n suuruinen velka on maksettu noin ${H.num(b.kuukaudet)} kuukaudessa, kun korkoja ei oteta huomioon.<!--/ex-->`;
    },
    faqs: (H) => {
      const u = H.P.ulosmittaus;
      return [
        { q: 'Mikä on suojaosuus ulosotossa?', a: `Suojaosuus on se osa nettotuloista, joka velalliselle on aina jätettävä elämiseen. Sen määrä vahvistetaan vuosittain euroina päivää kohden, erikseen velalliselle ja jokaiselle hänen elatuksensa varassa olevalle, kuten puolisolle ja lapsille. Kuukausipalkassa suojaosuus lasketaan ${H.num(H.P.suojaosuus.paivat)} päivältä. Elatusapua saava lapsi tai puoliso, jolla on omat tulot, ei välttämättä kasvata suojaosuutta.` },
        { q: 'Mitä vapaakuukaudet ovat?', a: `Vapaakuukausina palkasta ei ulosmitata mitään. Niitä voi saada, kun palkan ulosmittaus on jatkunut vuoden lähes keskeytyksettä. Tulorajaulosmittauksessa, jossa palkka on enintään kaksi kertaa suojaosuuden suuruinen, annetaan ilman hakemusta ${H.num(u.vapaaTuloraja)} vapaakuukautta vuodessa. Kolmasosan ulosmittauksessa annetaan ilman hakemusta ${H.num(u.vapaaKolmasosa)} vapaakuukausi vuodessa, ja lisää voi hakea ulosottomieheltä.` },
        { q: 'Voiko ulosmittauksen määrää pienentää?', a: 'Kyllä. Ulosottomies voi rajoittaa ulosmittauksen määrää, jos maksukykysi on olennaisesti heikentynyt esimerkiksi sairauden tai työttömyyden vuoksi tai jos maksat elatusapua. Ota yhteyttä asiaasi hoitavaan ulosottomieheen ja esitä selvitys tuloistasi ja menoistasi. Samalla perusteella ei kuitenkaan myönnetä sekä vapaakuukausia että ulosmittauksen rajoitusta.' },
        { q: 'Lasketaanko asumistuki ja muut etuudet mukaan?', a: 'Ulosmittauksen määrää laskettaessa otetaan huomioon velallisen kaikki tulot yhteensä. Ulosottolaitoksen oman esimerkin mukaan palkan lisäksi saatu asumistuki kasvattaa kokonaistuloa, josta ulosmittaus lasketaan, vaikka itse tukea ei ulosmitata. Jos saat palkan ohella etuuksia, lisää ne laskurissa nettopalkkaan, niin tulos vastaa paremmin todellista määrää.' },
        { q: 'Mikä on taulukkomaksu?', a: 'Taulukkomaksu on ulosottomaksu, joka peritään velalliselta velkakohtaisesti jokaisesta ulosottoon kertyneestä suorituksesta. Sen suuruus riippuu suorituksen määrästä. Maksu peritään velalliselta myös silloin, kun velka on ulosottoperinnän aikana maksettu muualle kuin ulosottoon. Laskuri vähentää sen kuukausittaisesta ulosmittauksesta, joten arvioitu kesto on pikemmin liian pitkä kuin liian lyhyt. Oman asiasi maksut näet ulosottolaitokselta.' },
      ];
    },
    body: (H) => {
      const b = bsp(H);
      return `<h2>Ulosotto ja palkka: näin määrä lasketaan</h2>
${taulukko(H)}
<p>Säännöt ovat ulosottokaaren 4 luvussa, ja ${H.src('ulosottolaitos', 'Ulosottolaitos julkaisee vuoden suojaosuuden ja laskentatavan')}. Suojaosuus kasvaa jokaisesta huollettavasta, joten rajat nousevat perheen koon mukana. Esimerkin huoltajalla suojaosuus on ${H.kr(b.suojaosuus, 2)}, ja koska palkka jää alle kaksinkertaisen suojaosuuden, kyse on tulorajaulosmittauksesta.</p>
<h2>Ulosottomaksut</h2>
${H.table(
        H.lang === 'fi' ? ['Peritty erä', 'Taulukkomaksu'] : ['Amount collected', 'Table fee'],
        H.P.taulukkomaksu.map((t: { asti: number; maksu: number }, i: number) => [i === H.P.taulukkomaksu.length - 1 ? `> ${H.kr(H.P.taulukkomaksu[i - 1].asti)}` : `≤ ${H.kr(t.asti)}`, H.kr(t.maksu, 2)]),
        undefined, ['l', 'r'],
      )}
<p>Maksuista säädetään ${H.src('ulosottomaksuasetus', 'ulosottomaksuista annetussa asetuksessa')}. Taulukkomaksu peritään velalliselta jokaisesta erästä; velkoja maksaa omat käsittely- ja tilitysmaksunsa.</p>
<h2>Vapaakuukaudet ja helpotukset</h2>
<p>${H.src('vapaakuukaudet', 'Ulosottolaitoksen ohjeen mukaan')} vapaakuukausia voi saada, kun ulosmittaus on kestänyt vuoden. Pitkään työttömänä olleen palkan ulosmittausta voidaan myös lykätä työn alkaessa. Pyydä helpotusta ajoissa: ulosottomies ei tiedä tilanteesi muutoksista, ellet kerro niistä.</p>
<h2>Kun ulosotto ei riitä</h2>
<p>Jos velat eivät lyhene ulosotossa kohtuullisessa ajassa, selvitä mahdollisuus ${H.a('fi-velkajarjestely', 'velkajärjestelyyn')}. Maksuton ${H.a('fi-velkaneuvonta', 'velkaneuvonta')} auttaa hakemuksessa. Ulosotto näkyy myös luottotiedoissa: katso, milloin ${H.a('fi-maksuhairiomerkinta', 'maksuhäiriömerkintä')} poistuu.</p>`;
    },
  },
  en: {
    slug: 'ulosotto-wage-garnishment',
    nav: 'Wage garnishment',
    card: 'How much of your pay Finnish enforcement takes and what you keep.',
    title: 'Ulosotto in Finland 2026: wage garnishment and what you keep',
    description: 'Ulosotto in Finland 2026: work out how much of your net pay is garnished, what the protected portion leaves you, the table fee and how long repayment takes.',
    h1: 'Ulosotto in Finland: how much of your pay is garnished?',
    intro: 'Ulosotto in Finland takes only part of your pay. Enter net pay, dependants and the debt: the calculator shows the monthly garnishment and what you keep.',
    resume: (H) => {
      const s = H.P.suojaosuus; const b = bsp(H);
      return `Ulosotto, enforcement in Finland, never takes all of a wage. The debtor keeps a protected portion (suojaosuus), which in ${s.vuosi} is ${H.kr(s.velallinen, 2)} a day for the debtor and ${H.kr(s.huollettava, 2)} a day for each dependant. A month counts as ${H.num(s.paivat)} days, so the protected portion is ${H.kr(H.M.suojaosuusKk(0), 2)} for a person living alone and ${H.kr(b.suojaosuus, 2)} for a parent with one child. Net pay under the protected portion is not garnished at all. Pay above it, up to twice the protected portion, loses two thirds of the excess. Higher pay loses one third, and very high pay more, though never over half. <!--ex-->A single parent with one child and net pay of ${H.kr(H.ex.netPay)} has ${H.kr(b.maara, 2)} garnished each month and keeps ${H.kr(b.jaa, 2)}. A table fee is charged to the debtor on every amount collected, here ${H.kr(b.taulukkomaksu, 2)}; the calculator deducts it from the amount garnished. At that pace a debt of ${H.kr(H.ex.debt)} is cleared in about ${H.num(b.kuukaudet)} months, before interest.<!--/ex-->`;
    },
    faqs: (H) => {
      const u = H.P.ulosmittaus;
      return [
        { q: 'What is the protected portion in Finnish enforcement?', a: `It is the part of net income that must always be left to the debtor to live on. The amount is fixed each year in euros per day, separately for the debtor and for each person the debtor supports, such as a spouse and children. For monthly pay it is counted over ${H.num(H.P.suojaosuus.paivat)} days. A dependant with their own income may not raise it.` },
        { q: 'What are payment-free months in Finland?', a: `In a payment-free month nothing is garnished. They are available once wage garnishment has run for a year almost without a break. Where pay is at most twice the protected portion, ${H.num(u.vapaaTuloraja)} such months a year are granted automatically. Under one-third garnishment ${H.num(u.vapaaKolmasosa)} month a year is automatic, and more can be requested from the enforcement officer.` },
        { q: 'Can the garnished amount be reduced in Finland?', a: 'Yes. The enforcement officer can restrict garnishment where your ability to pay has fallen substantially, for example through illness or unemployment, or where you pay child maintenance. Contact the officer handling your case with a statement of income and expenses. Payment-free months and a restriction cannot both be granted on the same grounds.' },
        { q: 'Do benefits count towards Finnish wage garnishment?', a: 'The garnished amount is worked out from all of the debtor’s income together. In the enforcement authority’s own example, housing benefit received alongside pay raises the total on which garnishment is calculated, although the benefit itself is not taken. If you receive benefits with your pay, add them to net pay in the calculator for a closer result.' },
        { q: 'What is the Finnish table fee (taulukkomaksu)?', a: 'It is an enforcement fee charged to the debtor, debt by debt, on every amount that enforcement collects. Its size depends on the amount collected. It is charged to the debtor even when the debt is paid somewhere other than to enforcement while collection is under way. The calculator deducts it from each monthly garnishment, so the estimated duration errs on the long side. The enforcement authority can tell you the fees in your own case.' },
      ];
    },
    body: (H) => {
      const b = bsp(H);
      return `<h2>Ulosotto in Finland: how the amount is calculated</h2>
${taulukko(H)}
<p>The rules are in chapter 4 of the Enforcement Code, and ${H.src('ulosottolaitos', 'the National Enforcement Authority publishes the year’s protected portion and the method')}. The protected portion rises with each dependant, so the bands move up with family size. For the parent in the example it is ${H.kr(b.suojaosuus, 2)}, and because pay is under twice that figure the lowest band applies.</p>
<h2>Enforcement fees</h2>
${H.table(
        ['Amount collected', 'Table fee'],
        H.P.taulukkomaksu.map((t: { asti: number; maksu: number }, i: number) => [i === H.P.taulukkomaksu.length - 1 ? `> ${H.kr(H.P.taulukkomaksu[i - 1].asti)}` : `≤ ${H.kr(t.asti)}`, H.kr(t.maksu, 2)]),
        undefined, ['l', 'r'],
      )}
<p>The fees are laid down in the ${H.src('ulosottomaksuasetus', 'Decree on enforcement fees')}. The table fee is charged to the debtor on each amount; the creditor pays its own handling and remittance fees.</p>
<h2>Payment-free months and relief</h2>
<p>${H.src('vapaakuukaudet', 'According to the enforcement authority’s guidance')}, payment-free months become available after a year of garnishment. For someone who was unemployed for a long time, garnishment can also be deferred when work starts. Ask early: the officer does not know your situation has changed unless you say so.</p>
<h2>When enforcement is not enough</h2>
<p>If the debts are not shrinking within a reasonable time, look into ${H.a('fi-velkajarjestely', 'debt adjustment')}. Free ${H.a('fi-velkaneuvonta', 'debt counselling')} helps with the application. Enforcement also shows on your credit file: see when a ${H.a('fi-maksuhairiomerkinta', 'payment default entry')} is removed.</p>`;
    },
  },
});
