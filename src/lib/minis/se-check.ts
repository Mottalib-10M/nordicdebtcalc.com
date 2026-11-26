import { loneutmatning, SE } from '../engine/se';
import { T, EX, money, unite, exemple, ages, num } from './_kit';
import type { MiniSpec } from '../mini-types';
const kr = money('se');
export default (l: string): MiniSpec => ({
  title: T(l, 'Hur länge tar det att bli skuldfri?', 'How long until you are debt-free?'),
  cta: '',
  exemple: (v) => exemple(l, T(l, `, nettolön ${kr(v.netto, l)}, skulder ${kr(v.skulder, l)}`, `, net pay ${kr(v.netto, l)}, debts ${kr(v.skulder, l)}`)),
  inputs: [
    { id: 'netto', label: T(l, 'Nettolön per månad', 'Net pay per month'), def: EX.se.netPay, unit: unite('se'), max: 1000000, remember: 'ndc-se-netto' },
    { id: 'skulder', label: T(l, 'Alla skulder tillsammans', 'All debts together'), def: EX.se.debt * 5, unit: unite('se'), max: 100000000 },
    { id: 'boende', label: T(l, 'Hyra per månad', 'Rent per month'), def: EX.se.housing, unit: unite('se'), max: 200000, avance: true },
    { id: 'barn', label: T(l, 'Barn som bor hos dig', 'Children living with you'), def: EX.se.children, max: 10, avance: true },
  ],
  run: (v) => {
    const r = loneutmatning(v.netto, { vuxna: 1, barnAldrar: ages(v.barn, EX.se.childAge), boende: v.boende });
    const manader = r.utmatning > 0 ? Math.ceil(v.skulder / r.utmatning) : Infinity;
    const plan = SE.skuldsanering.planAr * 12;
    const ar = Number.isFinite(manader) ? Math.ceil(manader / 12) : 0;
    return {
      verdict: true,
      head: [T(l, 'Tid att betala allt med det du har över', 'Time to repay everything from what you have left'), Number.isFinite(manader) ? T(l, `${num(ar, l)} år`, `${num(ar, l)} years`) : T(l, 'Går inte: inget betalningsutrymme', 'Not possible: no room to pay')],
      rows: [
        [T(l, 'Över förbehållsbeloppet per månad', 'Above the protected amount each month'), kr(r.utmatning, l)],
        [T(l, 'Kan skuldsanering vara aktuell?', 'Could debt restructuring apply?'), manader > plan ? T(l, 'Möjligen: skulderna räcker längre än fem år', 'Possibly: the debts outlast five years') : T(l, 'Knappast: du kan betala inom fem år', 'Unlikely: you can pay within five years')],
      ],
      note: T(l, 'Räntan på skulderna är inte medräknad. Kronofogden prövar själv om du är insolvent.', 'Interest on the debts is not included. Kronofogden decides whether you are insolvent.'),
      sources: T(l, 'Utsökningsbalken 7 kap. 4–5 §§; KFMFS 2025:1; skuldsaneringslag 7 och 34 §§.', 'Enforcement Code ch. 7 ss. 4–5; KFMFS 2025:1; Debt Restructuring Act ss. 7 and 34.'),
    };
  },
});
