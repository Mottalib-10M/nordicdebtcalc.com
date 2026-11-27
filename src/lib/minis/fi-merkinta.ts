import { merkintaPoistuu, FI } from '../engine/fi';
import { T, exemple, moisOpts, anneeOpts, iso, moisAnnee } from './_kit';
import { BUILD_TODAY } from '../today';
import type { MiniSpec } from '../mini-types';
export default (l: string): MiniSpec => ({
  title: T(l, 'Milloin maksuhäiriömerkintä poistuu?', 'When does the payment default entry go?'),
  cta: '',
  ensuite: { texte: T(l, 'Kun velka on maksettu, pyydä velkojaa ilmoittamaan maksusta luottotietoyhtiölle.', 'Once the debt is paid, ask the creditor to report the payment to the credit reference agency.') },
  exemple: exemple(l, T(l, ', merkintä tehty kahdeksan kuukautta sitten', ', entry recorded eight months ago')),
  inputs: [
    { id: 'tyyppi', label: T(l, 'Mistä merkintä on tullut?', 'Where did the entry come from?'), choisir: T(l, 'Valitse merkinnän laji', 'Choose the type of entry'), def: 0, options: [{ value: '1', label: T(l, 'Velkojan ilmoittama', 'Reported by the creditor') }, { value: '2', label: T(l, 'Tuomio tai ulosotto', 'Judgment or enforcement') }, { value: '3', label: T(l, 'Konkurssi', 'Bankruptcy') }] },
    { id: 'maksettu', label: T(l, 'Onko velka maksettu?', 'Has the debt been paid?'), def: 2, options: [{ value: '1', label: T(l, 'Kyllä', 'Yes') }, { value: '2', label: T(l, 'Ei', 'No') }], showIf: (v) => v.tyyppi !== 3 },
    { id: 'm', label: T(l, 'Kuukausi, jolloin merkintä tehtiin', 'Month the entry was recorded'), def: 3, options: moisOpts(l), dateExemple: { joursAvant: 240, partie: 'm' } },
    { id: 'a', label: T(l, 'Vuosi', 'Year'), def: 2026, options: anneeOpts(2019, 2027), dateExemple: { joursAvant: 240, partie: 'a' } },
  ],
  run: (v) => {
    if (!v.tyyppi) return { head: ['', ''], rows: [], vide: true };
    const r = merkintaPoistuu(v.tyyppi as 1 | 2 | 3, iso(v.a, v.m));
    const maksettu = r.maksuPoistaa && v.maksettu === 1;
    return {
      verdict: true,
      ensuite: !maksettu && r.pvm <= BUILD_TODAY ? { texte: T(l, 'Jos merkintä näkyy vielä, pyydä tiedot kirjallisesti siltä luottotietoyhtiöltä, joka rekisteriä ylläpitää, ja tarkista, että merkintä on poistettu.', 'If the entry still shows, ask in writing for your data from the credit reference agency that keeps the register, and check that the entry has gone.') } : undefined,
      reponse: maksettu ? T(l, 'Poistetaan maksun jälkeen', 'Removed after payment') : r.pvm <= BUILD_TODAY ? T(l, 'Pitäisi olla jo poistettu', 'Should already be gone') : T(l, 'Voi vielä näkyä', 'May still appear'),
      head: maksettu ? [T(l, 'Merkintä poistetaan', 'The entry is removed'), T(l, `${FI.merkinta.maksunJalkeenKk} kuukauden kuluessa maksutiedon saapumisesta`, `within ${FI.merkinta.maksunJalkeenKk} month of the payment being reported`)] : [T(l, 'Merkintä poistuu viimeistään', 'The entry goes at the latest'), moisAnnee(r.pvm, l)],
      rows: [
        [T(l, 'Pisin säilytysaika', 'Longest retention period'), T(l, `${r.vuodet} vuotta`, `${r.vuodet} years`)],
      ],
      note: v.tyyppi === 3 ? T(l, 'Konkurssitieto poistetaan kuukauden kuluessa siitä, kun se on poistettu konkurssirekisteristä, ja viimeistään viiden vuoden kuluttua konkurssin alkamisesta.', 'Bankruptcy data goes within a month of its removal from the bankruptcy register, and five years after the bankruptcy began at the latest.') : T(l, 'Maksun jälkeen kuukausi lasketaan siitä, kun luottotietoyhtiö saa tiedon suorituksesta. Pyydä velkojaa ilmoittamaan maksusta.', 'After payment, the month runs from when the credit reference agency is told. Ask the creditor to report the payment.'),
      sources: T(l, 'Luottotietolaki 18 § (laki 331/2022).', 'Credit Information Act s. 18 (Act 331/2022).'),
    };
  },
});
