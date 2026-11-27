import { gjeldsordning, plusAr } from '../engine/no';
import { T, EX, money, pct, unite, exemple, ages, moisAnnee } from './_kit';
import { BUILD_TODAY } from '../today';
import type { MiniSpec } from '../mini-types';
const kr = money('no');
export default (l: string): MiniSpec => ({
  title: T(l, 'Hva betaler du i en gjeldsordning?', 'What do you pay in a debt settlement?'),
  cta: '',
  ensuite: { texte: T(l, 'Du søker om gjeldsordning hos namsfogden i kommunen der du bor. Namsfogden og kreditorene fastsetter beløpet.', 'You apply for debt settlement to the namsfogd in the municipality where you live. The namsfogd and the creditors set the amount.') },
  exemple: (v) => exemple(l, T(l, `, nettolønn ${kr(v.netto, l)}, gjeld ${kr(v.gjeld, l)}`, `, net pay ${kr(v.netto, l)}, debts ${kr(v.gjeld, l)}`)),
  inputs: [
    { id: 'netto', label: T(l, 'Nettoinntekt per måned', 'Net income per month'), def: EX.no.netPay, unit: unite('no'), max: 1000000, remember: 'ndc-no-netto' },
    { id: 'gjeld', label: T(l, 'Samlet gjeld', 'Total debts'), def: EX.no.debt * 20, unit: unite('no'), max: 100000000, remember: 'ndc-no-gjeld' },
    { id: 'bolig', label: T(l, 'Boutgifter per måned', 'Housing costs per month'), def: EX.no.housing, unit: unite('no'), max: 200000, remember: 'ndc-no-bolig' },
    { id: 'barn', label: T(l, 'Barn du forsørger', 'Children you support'), def: EX.no.children, max: 10, avance: true, decisif: true, remember: 'ndc-no-barn' },
    { id: 'alder', label: T(l, 'Barnas alder', 'Age of the children'), def: EX.no.childAge, max: 25, avance: true, decisif: true, remember: 'ndc-no-alder' },
  ],
  run: (v) => {
    const r = gjeldsordning({ netto: v.netto, gjeld: v.gjeld, voksne: 1, barnAldre: ages(v.barn, v.alder), bolig: v.bolig });
    return {
      head: [T(l, `Du betaler i alt over ${r.ar} år`, `You pay in total over ${r.ar} years`), kr(r.totalt, l)],
      rows: [
        [T(l, 'Til kreditorene per måned', 'To creditors per month'), kr(r.perManed, l)],
        [T(l, 'Du beholder til livsopphold og bolig', 'You keep for living costs and housing'), kr(r.livsopphold, l)],
        [T(l, 'Gjeld som slettes til slutt', 'Debt written off at the end'), `${kr(r.slettes, l)} (${pct(r.andelSlettet, l, 0)})`],
        [T(l, 'Ferdig, hvis perioden starter nå', 'Finished, if the period opens now'), moisAnnee(plusAr(BUILD_TODAY, r.ar), l)],
      ],
      note: T(l, 'Veiledende: Namsfogden og kreditorene fastsetter beløpet. Bøter og barnebidrag slettes ikke.', 'Indicative: the namsfogd and the creditors set the amount. Fines and child maintenance are not written off.'),
      sources: T(l, 'Gjeldsordningsloven §§ 4-2, 4-3, 4-8 og 5-2; forskrift om livsoppholdssatser §§ 3–4.', 'Debt Settlement Act ss. 4-2, 4-3, 4-8 and 5-2; living-allowance regulation ss. 3–4.'),
    };
  },
});
