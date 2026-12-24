import { skuldsanering, plusAr, normalbeloppAr } from '../engine/se';
import { T, EX, money, pct, unite, exemple, ages, moisAnnee } from './_kit';
import { BUILD_TODAY } from '../today';
import type { MiniSpec } from '../mini-types';
const kr = money('se');
export default (l: string): MiniSpec => ({
  title: T(l, 'Vad betalar du under skuldsaneringen?', 'What would you pay under debt restructuring?'),
  cta: '',
  ensuite: { texte: T(l, 'Du ansöker om skuldsanering hos Kronofogden. Den kommunala budget- och skuldrådgivningen hjälper gratis med ansökan.', 'You apply for debt restructuring to Kronofogden. The free municipal budget and debt advice service helps with the application.') },
  exemple: (v) => exemple(l, T(l, `, nettolön ${kr(v.netto, l)}, skulder ${kr(v.skulder, l)}`, `, net pay ${kr(v.netto, l)}, debts ${kr(v.skulder, l)}`)),
  inputs: [
    { id: 'netto', label: T(l, 'Nettoinkomst per månad', 'Net income per month'), def: EX.se.netPay, unit: unite('se'), max: 1000000, remember: 'ndc-se-netto' },
    { id: 'skulder', label: T(l, 'Alla skulder tillsammans', 'All debts together'), def: EX.se.debt * 10, unit: unite('se'), max: 100000000, remember: 'ndc-se-skulder' },
    { id: 'boende', label: T(l, 'Hyra eller boendekostnad per månad', 'Rent or housing cost per month'), def: EX.se.housing, unit: unite('se'), max: 200000, avance: true, remember: 'ndc-se-boende' },
    { id: 'barn', label: T(l, 'Barn som bor hos dig', 'Children living with you'), def: EX.se.children, max: 10, avance: true, decisif: true, remember: 'ndc-se-barn' },
    { id: 'alder', label: T(l, 'Barnens ålder (år)', 'Children’s age (years)'), def: EX.se.childAge, max: 25, avance: true, decisif: true, remember: 'ndc-se-alder' },
  ],
  run: (v) => {
    const r = skuldsanering({ netto: v.netto, skulder: v.skulder, vuxna: 1, barnAldrar: ages(v.barn, v.alder), boende: v.boende });
    return {
      head: [T(l, 'Att betala per månad i fem år', 'To pay each month for five years'), kr(r.perManad, l)],
      rows: [
        [T(l, 'Totalt under planen', 'Total over the plan'), kr(r.totalt, l)],
        [T(l, 'Skrivs av vid planens slut', 'Written off when the plan ends'), kr(r.avskrivs, l)],
        [T(l, 'Andel som skrivs av', 'Share written off'), pct(r.andelAvskriven, l, 0)],
        [T(l, 'Planen slutar, om beslut i dag', 'Plan ends, if decided today'), moisAnnee(plusAr(BUILD_TODAY, r.ar), l)],
      ],
      alert: r.perManad === 0 ? T(l, 'Inget betalningsutrymme: Kronofogden kan bestämma en plan med noll kronor i månaden.', 'No room to pay: Kronofogden can set a plan at zero per month.') : undefined,
      note: T(l, 'Uppskattning med förbehållsbeloppet som riktmärke. Kronofogden prövar om du är kvalificerat insolvent och om skuldsanering är skälig.', 'Estimate using the protected amount as the benchmark. Kronofogden decides whether you are insolvent and whether restructuring is reasonable.'),
      sources: T(l, `Skuldsaneringslag (2016:675) 7, 9, 33 och 34 §§; ${normalbeloppAr().namn}.`, `Debt Restructuring Act (2016:675) ss. 7, 9, 33 and 34; ${normalbeloppAr().namn}.`),
    };
  },
});
