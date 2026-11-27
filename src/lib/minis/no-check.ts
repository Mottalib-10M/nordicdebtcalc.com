import { utleggstrekk, NO } from '../engine/no';
import { T, EX, money, unite, exemple, ages, num } from './_kit';
import type { MiniSpec } from '../mini-types';
const kr = money('no');
export default (l: string): MiniSpec => ({
  title: T(l, 'Hvor lang tid tar det å bli gjeldfri?', 'How long until you are out of debt?'),
  cta: '',
  ensuite: { texte: T(l, 'Tar det mer enn fem år, kan gjeldsordning være aktuelt. Du søker hos namsfogden i kommunen der du bor.', 'If it takes more than five years, debt settlement may apply. You apply to the namsfogd in the municipality where you live.'), lien: T(l, ['Gjeldsordning →', '/nb/gjeldsordning/'], ['Debt settlement →', '/en/norway/gjeldsordning-debt-settlement/']) as [string, string] },
  exemple: (v) => exemple(l, T(l, `, nettolønn ${kr(v.netto, l)}, gjeld ${kr(v.gjeld, l)}`, `, net pay ${kr(v.netto, l)}, debts ${kr(v.gjeld, l)}`)),
  inputs: [
    { id: 'netto', label: T(l, 'Nettolønn per måned', 'Net pay per month'), def: EX.no.netPay, unit: unite('no'), max: 1000000, remember: 'ndc-no-netto' },
    { id: 'gjeld', label: T(l, 'All gjeld til sammen', 'All debts together'), def: EX.no.debt * 10, unit: unite('no'), max: 100000000, remember: 'ndc-no-gjeld' },
    { id: 'bolig', label: T(l, 'Boutgifter per måned', 'Housing costs per month'), def: EX.no.housing, unit: unite('no'), max: 200000, avance: true, decisif: true, remember: 'ndc-no-bolig' },
    { id: 'barn', label: T(l, 'Barn som bor hos deg', 'Children living with you'), def: EX.no.children, max: 10, avance: true, decisif: true, remember: 'ndc-no-barn' },
    // shortcut: âge des enfants jamais montré sur l'accueil (gardé tel quel, sans maquette) ; repris s'il a été tapé sur une autre
    // page (testeur 1, tour 03 : 49 kr ici contre 0 kr sur löneutmätning, âge 8 ans d'exemple caché), sinon 8 ans comme avant.
    { id: 'alder', label: T(l, 'Barnas alder', 'Age of the children'), def: EX.no.childAge, max: 25, showIf: () => false, remember: 'ndc-no-alder' },
  ],
  run: (v) => {
    const r = utleggstrekk(v.netto, { voksne: 1, barnAldre: ages(v.barn, v.alder), bolig: v.bolig });
    const maneder = r.trekk > 0 ? Math.ceil(v.gjeld / r.trekk) : 0;
    const ar = Math.ceil(maneder / 12);
    const lang = maneder === 0 || maneder > NO.gjeldsordning.planAr * 12;
    return {
      verdict: true,
      reponse: maneder ? T(l, `${num(ar, l)} år før alt er betalt`, `${num(ar, l)} years to repay everything`) : T(l, 'Går ikke: ingenting til overs', 'Not possible: nothing left over'),
      head: [T(l, 'Kan gjeldsordning være aktuelt?', 'Could debt settlement apply?'), lang ? T(l, 'Kanskje, det tar mer enn fem år å betale', 'Possibly, the debts outlast five years') : T(l, 'Neppe, du kan betale innen fem år', 'Unlikely, you can pay within five years')],
      rows: [
        [T(l, 'Til overs etter livsopphold og bolig, per måned', 'Above the living allowance each month'), kr(r.trekk, l)],
      ],
      note: T(l, 'Renter på gjelden er ikke med. Namsfogden vurderer selv om du er varig ute av stand til å betale.', 'Interest on the debts is not included. The namsfogd (enforcement officer) decides whether you are permanently unable to pay.'),
      sources: T(l, 'Dekningsloven § 2-7; forskrift om livsoppholdssatser §§ 3–4; gjeldsordningsloven §§ 1-3 og 4-2.', 'Dekningsloven s. 2-7; living-allowance regulation ss. 3–4; Debt Settlement Act ss. 1-3 and 4-2.'),
    };
  },
});
