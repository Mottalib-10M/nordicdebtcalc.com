import { skuldebrev } from '../engine/se';
import { T, EX, money, unite, exemple, moisAnnee, iso, moisOpts, anneeOpts } from './_kit';
import type { MiniSpec } from '../mini-types';
const kr = money('se');
export default (l: string): MiniSpec => ({
  title: T(l, 'Månadsbelopp och preskription för ett skuldebrev', 'Monthly payment and limitation date of an IOU'),
  cta: '',
  sansEnsuite: 'Lån mellan privatpersoner : l’outil donne une mensualité et une date de prescription ; aucune démarche n’en découle (rien de sourcé à proposer).',
  exemple: (v) => exemple(l, T(l, `, lån på ${kr(v.belopp, l)} från en vän`, `, a loan of ${kr(v.belopp, l)} from a friend`)),
  inputs: [
    { id: 'belopp', label: T(l, 'Lånebelopp', 'Amount lent'), def: EX.se.debt, unit: unite('se'), max: 100000000 },
    { id: 'ranta', label: T(l, 'Ränta per år', 'Interest a year'), def: 0, unit: '%', max: 40, decimals: 2 },
    { id: 'manader', label: T(l, 'Antal månader', 'Number of months'), def: 24, max: 600 },
    { id: 'm', label: T(l, 'Månad för lånet', 'Month of the loan'), def: 1, options: moisOpts(l), avance: true, dateExemple: { joursAvant: 0, partie: 'm' } },
    { id: 'a', label: T(l, 'År', 'Year'), def: 2026, options: anneeOpts(2016, 2027), avance: true, dateExemple: { joursAvant: 0, partie: 'a' } },
  ],
  run: (v) => {
    const r = skuldebrev({ belopp: v.belopp, ranta: v.ranta / 100, manader: v.manader, start: iso(v.a, v.m), konsument: false });
    return {
      head: [T(l, 'Att betala per månad', 'To pay each month'), kr(r.manad, l, 2)],
      rows: [
        [T(l, 'Ränta totalt', 'Total interest'), kr(r.totalRanta, l, 2)],
        [T(l, 'Preskriberas, om inget avbrott', 'Time-barred, if not interrupted'), moisAnnee(`${Number(iso(v.a, v.m).slice(0, 4)) + r.ar}${iso(v.a, v.m).slice(4)}`, l)],
      ],
      note: T(l, 'Mellan privatpersoner gäller tio år. En betalning, ett skriftligt krav eller att gäldenären erkänner skulden bryter preskriptionen och startar en ny period.', 'Between private persons the period is ten years. A payment, a written demand or an acknowledgement by the debtor interrupts it and starts a new period.'),
      sources: T(l, 'Preskriptionslag (1981:130) 2 och 5 §§.', 'Limitation Act (1981:130) ss. 2 and 5.'),
    };
  },
});
