import { gaeldssanering, plusAr, raadighedAr } from '../engine/dk';
import { T, EX, money, pct, unite, exemple, ages, moisAnnee } from './_kit';
import { BUILD_TODAY } from '../today';
import type { MiniSpec } from '../mini-types';
const kr = money('dk');
export default (l: string): MiniSpec => ({
  title: T(l, 'Hvad betaler du i en gældssanering?', 'What do you pay under debt relief?'),
  cta: '',
  ensuite: { texte: T(l, 'Du søger om gældssanering hos skifteretten, som fastsætter afdraget.', 'You apply for debt relief to the bankruptcy court (skifteretten), which sets the instalment.') },
  exemple: (v) => exemple(l, T(l, `, nettoindkomst ${kr(v.netto, l)}, gæld ${kr(v.gaeld, l)}`, `, net income ${kr(v.netto, l)}, debts ${kr(v.gaeld, l)}`)),
  inputs: [
    { id: 'netto', label: T(l, 'Din nettoindkomst pr. måned', 'Your net income per month'), def: EX.dk.netPay, unit: unite('dk'), max: 1000000, remember: 'ndc-dk-netto' },
    { id: 'gaeld', label: T(l, 'Samlet gæld', 'Total debts'), def: EX.dk.debt * 15, unit: unite('dk'), max: 100000000, remember: 'ndc-dk-gaeld' },
    { id: 'bolig', label: T(l, 'Nettoboligudgift pr. måned', 'Net housing cost per month'), def: EX.dk.housing, unit: unite('dk'), max: 200000, remember: 'ndc-dk-bolig' },
    { id: 'par', label: T(l, 'Ægtefælle eller samlever?', 'Spouse or cohabiting partner?'), def: 1, options: [{ value: '1', label: T(l, 'Nej', 'No') }, { value: '2', label: T(l, 'Ja', 'Yes') }] },
    { id: 'partner', label: T(l, 'Partnerens nettoindkomst pr. måned', 'Partner’s net income per month'), def: 0, unit: unite('dk'), max: 1000000, showIf: (v) => v.par === 2 },
    { id: 'barn', label: T(l, 'Hjemmeboende børn', 'Children living with you'), def: EX.dk.children, max: 10, avance: true, decisif: true, remember: 'ndc-dk-barn' },
    { id: 'alder', label: T(l, 'Børnenes alder', 'Age of the children'), def: EX.dk.childAge, max: 17, avance: true, decisif: true, remember: 'ndc-dk-alder' },
  ],
  run: (v) => {
    const r = gaeldssanering({ netto: v.netto, partnerNetto: v.partner, bolig: v.bolig, gaeld: v.gaeld, par: v.par === 2, barnAldre: ages(v.barn, v.alder) });
    return {
      head: [T(l, `Du betaler i alt over ${r.ar} år`, `You pay in total over ${r.ar} years`), kr(r.ialt, l)],
      rows: [
        [T(l, 'Afdrag pr. måned', 'Instalment per month'), kr(r.perManed, l)],
        [T(l, 'Rådighedsbeløb for husstanden', 'Disposable amount for the household'), kr(r.raadighed, l)],
        [T(l, 'Gæld, der bortfalder', 'Debt that lapses'), `${kr(r.bortfalder, l)} (${pct(r.andelBortfald, l, 0)})`],
        [T(l, 'Færdig, hvis kendelsen bliver endelig nu', 'Finished, if the order became final now'), moisAnnee(plusAr(BUILD_TODAY, r.ar), l)],
      ],
      note: T(l, 'Vejledende: skifteretten fastsætter afdraget. Rimelige udgifter til transport, samvær og særlige behov kan trækkes fra oveni.', 'Indicative: the bankruptcy court sets the instalment. Reasonable costs for transport, contact with children and special needs can be deducted as well.'),
      sources: T(l, `Konkursloven § 216, stk. 4; bekendtgørelse nr. 1133 af 2022 §§ 3, 5, 6 og 11 med satser for ${raadighedAr().ar}.`, `Konkursloven s. 216(4); Executive Order 1133/2022 ss. 3, 5, 6 and 11 with the ${raadighedAr().ar} amounts.`),
    };
  },
});
