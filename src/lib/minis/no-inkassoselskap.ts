import { tungtOm } from '../engine/no';
import { T, EX, money, unite, exemple, num } from './_kit';
import type { MiniSpec } from '../mini-types';
const kr = money('no');
export default (l: string): MiniSpec => ({
  title: T(l, 'Når blir salæret doblet?', 'When does the fee double?'),
  cta: '',
  ensuite: { texte: T(l, 'Betal eller kom med innsigelser innen fristen i betalingsoppfordringen. Betaler du ikke innen 28 dager etter fristen, kan salæret dobles.', 'Pay or raise objections within the deadline in the payment demand. If you do not pay within 28 days after the deadline, the fee can double.') },
  exemple: (v) => exemple(l, T(l, `, krav på ${kr(v.krav, l)}, betalingsoppfordring sendt for ${v.dager} dager siden`, `, claim of ${kr(v.krav, l)}, payment demand sent ${v.dager} days ago`)),
  inputs: [
    { id: 'krav', label: T(l, 'Hovedkrav', 'Principal'), def: EX.no.debt, unit: unite('no'), max: 100000000, remember: 'ndc-no-krav' },
    { id: 'dager', label: T(l, 'Dager siden betalingsoppfordringen ble sendt', 'Days since the payment demand was sent'), def: 20, max: 3650 },
  ],
  run: (v) => {
    const r = tungtOm(v.dager, v.krav);
    return {
      head: r.tungt ? [T(l, 'Tungt salær gjelder nå, høyst', 'The heavy fee applies now, at most'), kr(r.tung, l, 2)] : [T(l, 'Dager igjen før tungt salær', 'Days left before the heavy fee'), num(r.dagerIgjen, l)],
      rows: [
        [T(l, 'Lett salær, høyst', 'Light fee, at most'), kr(r.lett, l, 2)],
        [T(l, 'Tungt salær, høyst', 'Heavy fee, at most'), kr(r.tung, l, 2)],
        [T(l, 'Det koster å vente', 'Cost of waiting'), kr(r.tung - r.lett, l, 2)],
      ],
      note: T(l, 'Regnet med lovens korteste frist på 14 dager i betalingsoppfordringen. Står det en lengre frist i brevet, regner du 28 dager fra den.', 'Based on the shortest statutory deadline of 14 days in the payment demand. If the letter gives longer, count 28 days from that date.'),
      sources: T(l, 'Inkassoloven §§ 9 og 10; inkassoforskriften §§ 2-2 og 2-3.', 'Inkassoloven ss. 9 and 10; inkassoforskriften ss. 2-2 and 2-3.'),
    };
  },
});
