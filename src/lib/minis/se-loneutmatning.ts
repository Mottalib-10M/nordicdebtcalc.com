import { loneutmatning } from '../engine/se';
import { T, EX, money, unite, exemple, ages, num } from './_kit';
import type { MiniSpec } from '../mini-types';
const kr = money('se');
export default (l: string): MiniSpec => ({
  title: T(l, 'Hur mycket tar Kronofogden av lönen?', 'How much will Kronofogden take from your pay?'),
  cta: '',
  exemple: (v) => exemple(l, T(l, `, nettolön ${kr(v.netto, l)}, hyra ${kr(v.boende, l)}`, `, net pay ${kr(v.netto, l)}, rent ${kr(v.boende, l)}`)),
  inputs: [
    { id: 'netto', label: T(l, 'Nettolön per månad', 'Net pay per month'), def: EX.se.netPay, unit: unite('se'), max: 1000000, remember: 'ndc-se-netto' },
    { id: 'boende', label: T(l, 'Hyra eller boendekostnad per månad', 'Rent or housing cost per month'), def: EX.se.housing, unit: unite('se'), max: 200000 },
    { id: 'barn', label: T(l, 'Barn som bor hos dig', 'Children living with you'), def: EX.se.children, max: 10, avance: true },
    { id: 'alder', label: T(l, 'Barnens ålder (år)', 'Children’s age (years)'), def: EX.se.childAge, max: 25, avance: true, showIf: (v) => v.barn > 0 },
    { id: 'vuxna', label: T(l, 'Bor du med make, maka eller sambo?', 'Do you live with a spouse or partner?'), def: 2, options: [{ value: '2', label: T(l, 'Nej, ensam', 'No, alone') }, { value: '1', label: T(l, 'Ja', 'Yes') }], avance: true },
    { id: 'andel', label: T(l, 'Din andel av hushållets inkomst (%)', 'Your share of household income (%)'), def: 50, max: 100, avance: true, showIf: (v) => v.vuxna === 1 },
  ],
  run: (v) => {
    const r = loneutmatning(v.netto, { vuxna: v.vuxna === 1 ? 2 : 1, barnAldrar: ages(v.barn, v.alder), boende: v.boende, andel: v.andel / 100 });
    return {
      head: [T(l, 'Kronofogden kan ta per månad', 'Kronofogden can take each month'), kr(r.utmatning, l)],
      rows: [
        [T(l, 'Du behåller (förbehållsbelopp)', 'You keep (protected amount)'), kr(r.kvar, l)],
        [T(l, 'Normalbelopp för dig', 'Standard amount for you'), kr(r.vuxen, l)],
        [T(l, `Normalbelopp för ${num(v.barn, l)} barn`, `Standard amount for ${num(v.barn, l)} child(ren)`), kr(r.barn, l)],
        [T(l, 'Boendekostnad som räknas', 'Housing cost counted'), kr(r.boende, l)],
      ],
      note: T(l, 'Kronofogden prövar om boendekostnaden är skälig och kan räkna med andra kostnader, till exempel umgänge eller sjukvård.', 'Kronofogden checks that the housing cost is reasonable and may add other costs, such as contact with children or healthcare.'),
      sources: T(l, 'Utsökningsbalken 7 kap. 4–5 §§; KFMFS 2025:1 (normalbelopp 2026).', 'Enforcement Code ch. 7 ss. 4–5; KFMFS 2025:1 (2026 standard amounts).'),
    };
  },
});
