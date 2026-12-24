import { inkassoKostnad } from '../engine/dk';
import { T, EX, money, pct, unite, exemple } from './_kit';
import { BUILD_TODAY } from '../today';
import type { MiniSpec } from '../mini-types';
const kr = money('dk');
export default (l: string): MiniSpec => ({
  title: T(l, 'Hvad må inkasso højst koste?', 'What is the most collection may cost?'),
  cta: '',
  ensuite: { texte: T(l, 'Tjek brevet: kræves der mere end beløbet her, ligger det over lovens grænser.', 'Check the letter: anything claimed above this amount is over the statutory limits.') },
  exemple: (v) => exemple(l, T(l, `, krav på ${kr(v.fordring, l)}, ${v.dage} dage efter forfald`, `, claim of ${kr(v.fordring, l)}, ${v.dage} days overdue`)),
  inputs: [
    { id: 'fordring', label: T(l, 'Ubetalt beløb', 'Unpaid amount'), def: EX.dk.debt, unit: unite('dk'), max: 100000000, remember: 'ndc-dk-fordring' },
    { id: 'dage', label: T(l, 'Dage siden forfaldsdagen', 'Days since the due date'), def: 60, max: 3650 },
    { id: 'hvem', label: T(l, 'Hvem inddriver gælden?', 'Who is collecting the debt?'), choisir: T(l, 'Vælg, hvem der inddriver gælden', 'Choose who is collecting the debt'), def: 0, options: [{ value: '1', label: T(l, 'Inkassobureau eller advokat', 'Collection agency or lawyer') }, { value: '2', label: T(l, 'Kreditor selv', 'The creditor itself') }] },
    { id: 'rykkere', label: T(l, 'Rykkere med gebyr', 'Reminders with a fee'), def: 3, options: [{ value: '0', label: '0' }, { value: '1', label: '1' }, { value: '2', label: '2' }, { value: '3', label: '3' }], avance: true },
  ],
  run: (v) => {
    if (!v.hvem) return { head: ['', ''], rows: [], vide: true };
    const r = inkassoKostnad({ fordring: v.fordring, dage: v.dage, egen: v.hvem === 2, rykkere: v.rykkere, dag: BUILD_TODAY });
    return {
      head: [T(l, 'Højst at betale i dag', 'To pay today, at most'), kr(r.ialt, l)],
      rows: [
        [T(l, 'Krav', 'Claim'), kr(v.fordring, l)],
        [T(l, 'Rykkergebyrer', 'Reminder fees'), kr(r.rykker, l)],
        ...(r.inkassogebyr ? [[T(l, 'Inkassogebyr ved overdragelse', 'Fee for handing over to collection'), kr(r.inkassogebyr, l)] as [string, string]] : []),
        [T(l, 'Inkassoomkostninger, højst', 'Collection costs, at most'), kr(r.omkostninger, l, r.omkostninger % 1 ? 2 : 0)],
        [T(l, `Morarente ${pct(r.rentesats, l, 2)}`, `Late interest at ${pct(r.rentesats, l, 2)}`), kr(r.rente, l, 2)],
      ],
      note: v.hvem === 2 ? T(l, 'Satserne, når kreditor selv inddriver, er inklusive moms og gælder krav opstået fra 1. juli 2024.', 'The amounts for in-house collection include VAT and apply to claims that arose on or after 1 July 2024.') : T(l, 'Satserne er uden moms; moms kan kun lægges til, hvis kreditor ikke er momsregistreret. De gælder krav opstået fra 1. juli 2024.', 'The amounts exclude VAT; VAT may only be added if the creditor is not VAT-registered. They apply to claims that arose on or after 1 July 2024.'),
      sources: T(l, 'Renteloven §§ 3, 5 og 9 b; bekendtgørelse om udenretlige inddrivelsesomkostninger, bilag 1 og 2.', 'Renteloven ss. 3, 5 and 9 b; Executive Order on out-of-court collection costs, annexes 1 and 2.'),
    };
  },
});
