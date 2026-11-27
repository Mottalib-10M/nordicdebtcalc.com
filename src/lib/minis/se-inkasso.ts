import { inkassoKostnad } from '../engine/se';
import { T, EX, money, pct, unite, exemple } from './_kit';
import { BUILD_TODAY } from '../today';
import type { MiniSpec } from '../mini-types';
const kr = money('se');
const JN = (l: string) => [{ value: '1', label: T(l, 'Ja', 'Yes') }, { value: '0', label: T(l, 'Nej', 'No') }];
export default (l: string): MiniSpec => ({
  title: T(l, 'Vad kostar fakturan nu?', 'What does the bill cost now?'),
  cta: '',
  ensuite: { texte: T(l, 'Betala hela beloppet, eller bestrid skriftligt hos inkassobolaget den del du anser är fel. Ett krav som du bestrider går inte vidare till utslag utan domstol.', 'Pay the full amount, or dispute in writing to the agency the part you think is wrong. A claim you dispute cannot reach a judgment without a court.') },
  exemple: (v) => exemple(l, T(l, `, skuld ${kr(v.belopp, l)}, ${v.dagar} dagar sen`, `, debt ${kr(v.belopp, l)}, ${v.dagar} days late`)),
  inputs: [
    { id: 'belopp', label: T(l, 'Obetalt belopp', 'Unpaid amount'), def: EX.se.debt, unit: unite('se'), max: 10000000, remember: 'ndc-se-skuld' },
    { id: 'dagar', label: T(l, 'Dagar sedan förfallodagen', 'Days since the due date'), def: 60, max: 3650 },
    { id: 'pam', label: T(l, 'Avtalad påminnelseavgift?', 'Reminder fee agreed in the contract?'), def: 1, options: JN(l), avance: true },
    { id: 'plan', label: T(l, 'Avbetalningsplan upprättad?', 'Instalment plan drawn up?'), def: 0, options: JN(l), avance: true },
  ],
  run: (v) => {
    const r = inkassoKostnad({ belopp: v.belopp, dagar: v.dagar, paminnelse: v.pam === 1, inkassokrav: true, plan: v.plan === 1, dag: BUILD_TODAY });
    return {
      head: [T(l, 'Att betala i dag, högst', 'To pay today, at most'), kr(r.totalt, l)],
      rows: [
        [T(l, 'Ursprunglig skuld', 'Original debt'), kr(v.belopp, l)],
        [T(l, 'Avgifter (påminnelse, inkassokrav, plan)', 'Fees (reminder, demand, plan)'), kr(r.avgifter, l)],
        [T(l, `Dröjsmålsränta ${pct(r.ranteSats, l)}`, `Late interest at ${pct(r.ranteSats, l)}`), kr(r.ranta, l)],
      ],
      note: T(l, 'Högsta belopp en inkassobyrå får kräva av en konsument. Ränta från förfallodagen när den var bestämd i förväg.', 'The most a collection agency may charge a consumer. Interest runs from the due date when it was fixed in advance.'),
      sources: T(l, 'Lag (1981:739) 2–4 §§; räntelag (1975:635) 3, 6, 9 §§.', 'Act 1981:739 ss. 2–4; Interest Act 1975:635 ss. 3, 6, 9.'),
    };
  },
});
