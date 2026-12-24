import { loneutmatning, SE, normalbeloppAr } from '../engine/se';
import { T, EX, money, unite, exemple, ages, num } from './_kit';
import type { MiniSpec } from '../mini-types';
const kr = money('se');
export default (l: string): MiniSpec => ({
  title: T(l, 'Hur länge tar det att bli skuldfri?', 'How long until you are debt-free?'),
  cta: '',
  ensuite: { texte: T(l, 'Räcker det inte inom fem år kan skuldsanering bli aktuell: du ansöker hos Kronofogden, och den kommunala budget- och skuldrådgivningen hjälper gratis med ansökan.', 'If five years are not enough, debt restructuring may apply: you apply to Kronofogden, and the free municipal budget and debt advice service helps with the application.'), lien: T(l, ['Skuldsanering →', '/sv/skuldsanering/'], ['Debt restructuring →', '/en/sweden/debt-restructuring/']) as [string, string] },
  exemple: (v) => exemple(l, T(l, `, nettolön ${kr(v.netto, l)}, skulder ${kr(v.skulder, l)}`, `, net pay ${kr(v.netto, l)}, debts ${kr(v.skulder, l)}`)),
  inputs: [
    { id: 'netto', label: T(l, 'Nettolön per månad', 'Net pay per month'), def: EX.se.netPay, unit: unite('se'), max: 1000000, remember: 'ndc-se-netto' },
    { id: 'skulder', label: T(l, 'Alla skulder tillsammans', 'All debts together'), def: EX.se.debt * 5, unit: unite('se'), max: 100000000, remember: 'ndc-se-skulder' },
    { id: 'boende', label: T(l, 'Hyra per månad', 'Rent per month'), def: EX.se.housing, unit: unite('se'), max: 200000, avance: true, decisif: true, remember: 'ndc-se-boende' },
    { id: 'barn', label: T(l, 'Barn som bor hos dig', 'Children living with you'), def: EX.se.children, max: 10, avance: true, decisif: true, remember: 'ndc-se-barn' },
    // shortcut: âge des enfants jamais montré sur l'accueil (gardé tel quel, sans maquette) ; repris s'il a été tapé sur une autre
    // page (testeur 1, tour 03 : 49 kr ici contre 0 kr sur löneutmätning, âge 8 ans d'exemple caché), sinon 8 ans comme avant.
    { id: 'alder', label: T(l, 'Barnens ålder (år)', 'Age of the children (years)'), def: EX.se.childAge, max: 25, showIf: () => false, remember: 'ndc-se-alder' },
  ],
  run: (v) => {
    const r = loneutmatning(v.netto, { vuxna: 1, barnAldrar: ages(v.barn, v.alder), boende: v.boende });
    const manader = r.utmatning > 0 ? Math.ceil(v.skulder / r.utmatning) : Infinity;
    const plan = SE.skuldsanering.planAr * 12;
    const ar = Number.isFinite(manader) ? Math.ceil(manader / 12) : 0;
    return {
      verdict: true,
      reponse: Number.isFinite(manader) ? T(l, `${num(ar, l)} år att betala allt`, `${num(ar, l)} years to repay everything`) : T(l, 'Går inte: inget betalningsutrymme', 'Not possible: no room to pay'),
      head: [T(l, 'Kan skuldsanering vara aktuell?', 'Could debt restructuring apply?'), manader > plan ? T(l, 'Möjligen, skulderna räcker längre än fem år', 'Possibly, the debts outlast five years') : T(l, 'Knappast, du kan betala inom fem år', 'Unlikely, you can pay within five years')],
      rows: [
        [T(l, 'Över förbehållsbeloppet per månad', 'Above the protected amount each month'), kr(r.utmatning, l)],
      ],
      note: T(l, 'Räntan på skulderna är inte medräknad. Kronofogden prövar själv om du är insolvent.', 'Interest on the debts is not included. Kronofogden decides whether you are insolvent.'),
      sources: T(l, `Utsökningsbalken 7 kap. 4–5 §§; ${normalbeloppAr().namn}; skuldsaneringslag 7 och 34 §§.`, `Enforcement Code ch. 7 ss. 4–5; ${normalbeloppAr().namn}; Debt Restructuring Act ss. 7 and 34.`),
    };
  },
});
