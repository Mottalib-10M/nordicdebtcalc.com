import { gaeldssanering, DK } from '../engine/dk';
import { T, EX, money, unite, exemple, ages, num } from './_kit';
import type { MiniSpec } from '../mini-types';
const kr = money('dk');
export default (l: string): MiniSpec => ({
  title: T(l, 'Hvor lang tid tager det at blive gældfri?', 'How long until you are free of debt?'),
  cta: '',
  ensuite: { texte: T(l, 'Kan du ikke betale inden for tre år, kan gældssanering komme på tale. Du søger hos skifteretten.', 'If you cannot pay within three years, debt relief may apply. You apply to the bankruptcy court (skifteretten).'), lien: T(l, ['Gældssanering →', '/da/gaeldssanering/'], ['Debt relief →', '/en/denmark/gaeldssanering-debt-relief/']) as [string, string] },
  exemple: (v) => exemple(l, T(l, `, nettoløn ${kr(v.netto, l)}, gæld ${kr(v.gaeld, l)}`, `, net pay ${kr(v.netto, l)}, debts ${kr(v.gaeld, l)}`)),
  inputs: [
    { id: 'netto', label: T(l, 'Nettoløn pr. måned', 'Net pay per month'), def: EX.dk.netPay, unit: unite('dk'), max: 1000000, remember: 'ndc-dk-netto' },
    { id: 'gaeld', label: T(l, 'Samlet gæld', 'All debts together'), def: EX.dk.debt * 10, unit: unite('dk'), max: 100000000, remember: 'ndc-dk-gaeld' },
    { id: 'bolig', label: T(l, 'Boligudgift pr. måned', 'Housing cost per month'), def: EX.dk.housing, unit: unite('dk'), max: 200000, avance: true, decisif: true, remember: 'ndc-dk-bolig' },
    { id: 'barn', label: T(l, 'Hjemmeboende børn', 'Children living with you'), def: EX.dk.children, max: 10, avance: true, decisif: true, remember: 'ndc-dk-barn' },
    // shortcut: âge des enfants jamais montré sur l'accueil (gardé tel quel, sans maquette) ; repris s'il a été tapé sur une autre
    // page (testeur 1, tour 03 : 49 kr ici contre 0 kr sur löneutmätning, âge 8 ans d'exemple caché), sinon 8 ans comme avant.
    { id: 'alder', label: T(l, 'Børnenes alder', 'Age of the children'), def: EX.dk.childAge, max: 17, showIf: () => false, remember: 'ndc-dk-alder' },
  ],
  run: (v) => {
    const r = gaeldssanering({ netto: v.netto, bolig: v.bolig, gaeld: v.gaeld, par: false, barnAldre: ages(v.barn, v.alder) });
    const maneder = r.perManed > 0 ? Math.ceil(v.gaeld / r.perManed) : 0;
    const lang = maneder === 0 || maneder > DK.gaeldssanering.planAr * 12;
    return {
      verdict: true,
      reponse: maneder ? T(l, `${num(Math.ceil(maneder / 12), l)} år om at betale alt`, `${num(Math.ceil(maneder / 12), l)} years to repay everything`) : T(l, 'Kan ikke lade sig gøre: intet til overs', 'Not possible: nothing left over'),
      head: [T(l, 'Kan gældssanering komme på tale?', 'Could debt relief apply?'), lang ? T(l, 'Måske, det tager mere end tre år at betale', 'Possibly, the debts outlast three years') : T(l, 'Næppe, du kan betale inden for tre år', 'Unlikely, you can pay within three years')],
      rows: [
        [T(l, 'Til overs efter bolig og rådighedsbeløb', 'Left after housing and the disposable amount'), kr(r.perManed, l)],
      ],
      note: T(l, 'Renter er ikke regnet med. Skifteretten afgør, om du er insolvent, og om dine forhold taler for gældssanering.', 'Interest is not included. The bankruptcy court decides whether you are insolvent and whether your circumstances support debt relief.'),
      sources: T(l, 'Konkursloven §§ 197 og 216; bekendtgørelse om gældssanering §§ 3, 6 og 11.', 'Konkursloven ss. 197 and 216; Executive Order on debt relief ss. 3, 6 and 11.'),
    };
  },
});
