import { velkajarjestely, suojaosuusKk, plusVuodet, FI } from '../engine/fi';
import { T, EX, money, pct, unite, exemple, moisAnnee } from './_kit';
import { BUILD_TODAY } from '../today';
import type { MiniSpec } from '../mini-types';
const eur = money('fi');
export default (l: string): MiniSpec => ({
  title: T(l, 'Paljonko maksat velkajärjestelyssä?', 'What do you pay in a debt adjustment?'),
  cta: '',
  ensuite: { texte: T(l, 'Talous- ja velkaneuvonta on maksutonta. Käräjäoikeus vahvistaa maksuohjelman.', 'Financial and debt counselling is free of charge. The district court confirms the programme.'), lien: T(l, ['Velkaneuvonta →', '/fi/velkaneuvonta/'], ['Debt counselling →', '/en/finland/velkaneuvonta-debt-counselling/']) as [string, string] },
  exemple: (v) => exemple(l, T(l, `, nettotulot ${eur(v.netto, l)}, velat ${eur(v.velat, l)}`, `, net income ${eur(v.netto, l)}, debts ${eur(v.velat, l)}`)),
  inputs: [
    { id: 'netto', label: T(l, 'Nettotulot kuukaudessa', 'Net income per month'), def: EX.fi.netPay, unit: unite('fi'), max: 100000, remember: 'ndc-fi-netto' },
    { id: 'asuminen', label: T(l, 'Asumismenot kuukaudessa', 'Housing costs per month'), def: EX.fi.housing, unit: unite('fi'), max: 20000 },
    { id: 'muut', label: T(l, 'Muut välttämättömät elinkustannukset', 'Other necessary living costs'), def: suojaosuusKk(EX.fi.children), unit: unite('fi'), max: 20000, decimals: 2, help: T(l, 'Esimerkissä ulosoton suojaosuuden suuruinen; oikea määrä tulee oikeusministeriön asetuksesta.', 'The example uses the enforcement protected portion; the real amount comes from a Ministry of Justice decree.') },
    { id: 'velat', label: T(l, 'Velat yhteensä', 'Total debts'), def: EX.fi.debt * 10, unit: unite('fi'), max: 10000000, remember: 'ndc-fi-velat' },
    { id: 'kesto', label: T(l, 'Maksuohjelman kesto', 'Length of the payment programme'), def: FI.velkajarjestely.vuodet, options: [{ value: String(FI.velkajarjestely.vuodet), label: T(l, 'Kolme vuotta (pääsääntö)', 'Three years (main rule)') }, { value: String(FI.velkajarjestely.esteVuodet), label: T(l, 'Viisi vuotta (esteestä huolimatta)', 'Five years (granted despite an obstacle)') }], avance: true },
  ],
  run: (v) => {
    const r = velkajarjestely({ netto: v.netto, asuminen: v.asuminen, muut: v.muut, velat: v.velat, vuodet: v.kesto });
    return {
      head: [T(l, `Maksat yhteensä ${r.vuodet} vuodessa`, `You pay in total over ${r.vuodet} years`), eur(r.yhteensa, l, 2)],
      rows: [
        [T(l, 'Maksuvara kuukaudessa', 'Payment capacity per month'), eur(r.maksuvara, l, 2)],
        [T(l, 'Velkaa jää maksamatta ohjelman päättyessä', 'Debt left unpaid when the programme ends'), `${eur(r.anteeksi, l, 2)} (${pct(r.osuusAnteeksi, l, 0)})`],
        [T(l, 'Ohjelma päättyy, jos se alkaa nyt', 'Programme ends, if it starts now'), moisAnnee(plusVuodet(BUILD_TODAY, r.vuodet), l)],
      ],
      note: T(l, 'Suuntaa antava: käräjäoikeus vahvistaa maksuohjelman. Jos säilytät omistusasuntosi, ohjelma voi kestää pidempään, enintään kymmenen vuotta.', 'Indicative: the district court confirms the programme. If you keep an owner-occupied home it can run longer, up to ten years.'),
      sources: T(l, 'Laki yksityishenkilön velkajärjestelystä 9, 30 ja 32 §.', 'Act on the Adjustment of the Debts of a Private Individual ss. 9, 30 and 32.'),
    };
  },
});
