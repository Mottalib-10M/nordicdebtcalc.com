import { inkassoKostnad, purregebyr } from '../engine/no';
import { T, EX, money, pct, unite, exemple } from './_kit';
import { BUILD_TODAY } from '../today';
import type { MiniSpec } from '../mini-types';
const kr = money('no');
export default (l: string): MiniSpec => ({
  title: T(l, 'Hva kan inkasso koste deg?', 'What can debt collection cost you?'),
  cta: '',
  ensuite: { texte: T(l, 'Betal før det har gått 28 dager etter fristen i betalingsoppfordringen, ellers kan salæret dobles. Er du uenig i kravet, si fra skriftlig til inkassoselskapet.', 'Pay before 28 days have passed after the deadline in the payment demand, or the fee can double. If you dispute the claim, tell the agency in writing.'), lien: T(l, ['Når blir salæret doblet? →', '/nb/inkassoselskap/'], ['When does the fee double? →', '/en/norway/collection-agency-deadlines/']) as [string, string] },
  exemple: (v) => exemple(l, T(l, `, krav på ${kr(v.krav, l)}, ${v.dager} dager etter forfall`, `, claim of ${kr(v.krav, l)}, ${v.dager} days overdue`)),
  inputs: [
    { id: 'krav', label: T(l, 'Hovedkrav (ubetalt beløp)', 'Principal (unpaid amount)'), def: EX.no.debt, unit: unite('no'), max: 100000000, remember: 'ndc-no-krav' },
    { id: 'dager', label: T(l, 'Dager siden forfall', 'Days since the due date'), def: 60, max: 3650 },
    { id: 'tungt', label: T(l, 'Hvor langt har saken kommet?', 'How far has the case gone?'), choisir: T(l, 'Velg trinn', 'Choose a stage'), def: 0, options: [{ value: '1', label: T(l, 'Betalingsoppfordring mottatt', 'Payment demand received') }, { value: '2', label: T(l, 'Over 28 dager etter fristen i betalingsoppfordringen', 'Over 28 days past the payment demand deadline') }] },
    { id: 'purr', label: T(l, 'Purringer eller varsler med gebyr før inkasso', 'Reminders or notices with a fee before collection'), def: 1, options: [{ value: '0', label: '0' }, { value: '1', label: '1' }, { value: '2', label: '2' }], avance: true },
  ],
  run: (v) => {
    if (!v.tungt) return { head: ['', ''], rows: [], vide: true };
    const r = inkassoKostnad({ krav: v.krav, dager: v.dager, tungt: v.tungt === 2, purringer: v.purr, dag: BUILD_TODAY });
    return {
      head: [T(l, 'Å betale i dag, høyst', 'To pay today, at most'), kr(r.totalt, l)],
      rows: [
        [T(l, 'Hovedkrav', 'Principal'), kr(v.krav, l)],
        [v.tungt === 2 ? T(l, 'Tungt salær (inkassoselskapets gebyr), høyst', 'Heavy fee (the agency’s charge), at most') : T(l, 'Lett salær (inkassoselskapets gebyr), høyst', 'Light fee (the agency’s charge), at most'), kr(r.salaer, l, 2)],
        [T(l, `Gebyr for varsler (${kr(purregebyr(), l)} per varsel)`, `Notice fees (${kr(purregebyr(), l)} per notice)`), kr(r.gebyr, l)],
        [T(l, `Forsinkelsesrente ${pct(r.rentesats, l, 2)}`, `Late interest at ${pct(r.rentesats, l, 2)}`), kr(r.rente, l, 2)],
      ],
      note: T(l, 'Maksimalsatser for forbrukere. Salæret økes med merverdiavgift når kravet ikke stammer fra avgiftspliktig virksomhet.', 'Maximum rates for consumers. The fee is increased by VAT when the claim does not arise from VAT-liable business.'),
      sources: T(l, 'Inkassoforskriften §§ 1-1 til 1-3, 2-2 og 2-3; forsinkelsesrenteloven § 3.', 'Inkassoforskriften ss. 1-1 to 1-3, 2-2 and 2-3; Late Payment Interest Act s. 3.'),
    };
  },
});
