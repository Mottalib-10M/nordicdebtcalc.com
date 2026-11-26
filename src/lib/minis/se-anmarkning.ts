import { anmarkningGallras } from '../engine/se';
import { T, exemple, moisOpts, anneeOpts, iso, moisAnnee } from './_kit';
import { BUILD_TODAY } from '../today';
import type { MiniSpec } from '../mini-types';
export default (l: string): MiniSpec => ({
  title: T(l, 'När försvinner anmärkningen?', 'When will the payment remark go?'),
  cta: '',
  exemple: exemple(l, T(l, ', utslag hos Kronofogden i mars 2026', ', Kronofogden judgment in March 2026')),
  inputs: [
    { id: 'typ', label: T(l, 'Vad gäller anmärkningen?', 'What is the remark about?'), choisir: T(l, 'Välj typ av anmärkning', 'Choose the type of remark'), def: 0, options: [{ value: '1', label: T(l, 'Obetald skuld eller utslag', 'Unpaid debt or judgment') }, { value: '2', label: T(l, 'Skuldsanering', 'Debt restructuring') }, { value: '3', label: T(l, 'F-skuldsanering (företagare)', 'F-restructuring (business owners)') }] },
    { id: 'm', label: T(l, 'Månad (skulden eller beslutet om att inleda)', 'Month (debt event or decision to open)'), def: 3, options: moisOpts(l) },
    { id: 'a', label: T(l, 'År', 'Year'), def: 2026, options: anneeOpts(2018, 2027) },
  ],
  run: (v) => {
    if (!v.typ) return { head: ['', ''], rows: [], vide: true };
    const r = anmarkningGallras(v.typ as 1 | 2 | 3, iso(v.a, v.m));
    const borta = r.datum <= BUILD_TODAY;
    return {
      verdict: true,
      head: [T(l, 'Ska vara borttagen senast', 'Must be deleted by'), moisAnnee(r.datum, l)],
      rows: [[T(l, 'Längsta tid', 'Maximum period'), T(l, `${r.ar} år`, `${r.ar} years`)], [T(l, 'Läget i dag', 'Status today'), borta ? T(l, 'Ska redan vara borttagen', 'Should already be gone') : T(l, 'Finns kvar', 'Still on file')]],
      note: v.typ === 1 ? T(l, 'Att betala skulden tar inte bort en anmärkning från ett utslag; tiden räknas ändå från händelsen.', 'Paying the debt does not remove a remark from a judgment; the period still runs from the event.') : T(l, 'Löper betalningsplanen längre, tas uppgiften bort när planen slutar.', 'If the payment plan runs longer, the entry goes when the plan ends.'),
      sources: T(l, 'Kreditupplysningslag (1973:1173) 8 §.', 'Credit Information Act (1973:1173) s. 8.'),
    };
  },
});
