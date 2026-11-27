import { utleggstrekk } from '../engine/no';
import { T, EX, money, unite, exemple, ages } from './_kit';
import type { MiniSpec } from '../mini-types';
const kr = money('no');
export default (l: string): MiniSpec => ({
  title: T(l, 'Hvor mye kan trekkes i lønnen?', 'How much can be deducted from your pay?'),
  cta: '',
  ensuite: { texte: T(l, 'Har du nødvendige utgifter som ikke er med i satsene, be namsfogden om en konkret vurdering før trekket fastsettes.', 'If you have necessary costs not covered by the rates, ask the namsfogd for an individual assessment before the deduction is set.') },
  exemple: (v) => exemple(l, T(l, `, nettolønn ${kr(v.netto, l)}, boutgifter ${kr(v.bolig, l)}`, `, net pay ${kr(v.netto, l)}, housing ${kr(v.bolig, l)}`)),
  inputs: [
    { id: 'netto', label: T(l, 'Nettolønn per måned', 'Net pay per month'), def: EX.no.netPay, unit: unite('no'), max: 1000000, remember: 'ndc-no-netto' },
    { id: 'bolig', label: T(l, 'Boutgifter per måned (husleie eller renter)', 'Housing costs per month (rent or mortgage interest)'), def: EX.no.housing, unit: unite('no'), max: 200000, remember: 'ndc-no-bolig' },
    { id: 'voksne', label: T(l, 'Husstand', 'Household'), def: 1, options: [{ value: '1', label: T(l, 'Enslig', 'Single') }, { value: '2', label: T(l, 'Gift eller samboer', 'Married or cohabiting') }] },
    { id: 'barn', label: T(l, 'Barn du forsørger', 'Children you support'), def: EX.no.children, max: 10, remember: 'ndc-no-barn' },
    { id: 'alder', label: T(l, 'Barnas alder', 'Age of the children'), def: EX.no.childAge, max: 25, avance: true, showIf: (v) => v.barn > 0, remember: 'ndc-no-alder' },
  ],
  run: (v) => {
    const r = utleggstrekk(v.netto, { voksne: v.voksne === 2 ? 2 : 1, barnAldre: ages(v.barn, v.alder), bolig: v.bolig });
    return {
      head: [T(l, 'Utleggstrekk per måned, veiledende', 'Wage deduction per month, indicative'), kr(r.trekk, l)],
      rows: [
        [T(l, 'Du beholder', 'You keep'), kr(r.igjen, l)],
        [T(l, 'Livsopphold for deg', 'Living allowance for you'), kr(r.voksen, l)],
        [T(l, 'Tillegg for barn', 'Addition for children'), kr(r.barn, l)],
        [T(l, 'Boutgifter som holdes utenfor', 'Housing costs left out'), kr(r.bolig, l)],
        [T(l, 'Gebyr for utleggsbegjæringen', 'Fee for the attachment request'), kr(r.gebyr, l, 2)],
      ],
      note: T(l, 'Satsene er et utgangspunkt: Namsfogden kan gå over eller under dem etter en konkret vurdering. For par er barn og bolig delt likt i beregningen.', 'The rates are a starting point: the namsfogd may go above or under them after an individual assessment. For couples, children and housing are split equally here.'),
      sources: T(l, 'Dekningsloven § 2-7; forskrift om livsoppholdssatser §§ 2–4 (satser fra 1. juli 2026); rettsgebyrloven § 14.', 'Dekningsloven s. 2-7; living-allowance regulation ss. 2–4 (rates from 1 July 2026); Court Fees Act s. 14.'),
    };
  },
});
