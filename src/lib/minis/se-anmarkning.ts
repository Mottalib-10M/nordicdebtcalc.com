import { anmarkningGallras } from '../engine/se';
import { T, exemple, moisOpts, anneeOpts, iso, moisAnnee } from './_kit';
import { BUILD_TODAY } from '../today';
import type { MiniSpec } from '../mini-types';
export default (l: string): MiniSpec => ({
  title: T(l, 'När försvinner anmärkningen?', 'When will the payment remark go?'),
  cta: '',
  ensuite: { texte: T(l, 'Finns anmärkningen kvar efter det datumet, be kreditupplysningsföretaget ta bort den med hänvisning till kreditupplysningslagen 8 §.', 'If the remark is still there after that date, ask the credit reference agency to remove it, citing section 8 of the Credit Information Act.') },
  exemple: exemple(l, T(l, ', utslag hos Kronofogden för åtta månader sedan', ', Kronofogden judgment eight months ago')),
  inputs: [
    { id: 'typ', label: T(l, 'Vad gäller anmärkningen?', 'What is the remark about?'), choisir: T(l, 'Välj typ av anmärkning', 'Choose the type of remark'), def: 0, options: [{ value: '1', label: T(l, 'Obetald skuld eller utslag', 'Unpaid debt or judgment') }, { value: '2', label: T(l, 'Skuldsanering', 'Debt restructuring') }, { value: '3', label: T(l, 'F-skuldsanering (företagare)', 'F-restructuring (business owners)') }] },
    { id: 'm', label: T(l, 'Månad (skulden eller beslutet om att inleda)', 'Month (debt event or decision to open)'), def: 3, options: moisOpts(l), dateExemple: { joursAvant: 240, partie: 'm' } },
    { id: 'a', label: T(l, 'År', 'Year'), def: 2026, options: anneeOpts(2018, 2027), dateExemple: { joursAvant: 240, partie: 'a' } },
  ],
  run: (v) => {
    if (!v.typ) return { head: ['', ''], rows: [], vide: true };
    const r = anmarkningGallras(v.typ as 1 | 2 | 3, iso(v.a, v.m));
    const borta = r.datum <= BUILD_TODAY;
    return {
      verdict: true,
      ensuite: borta ? { texte: T(l, 'Ser du anmärkningen ändå, be kreditupplysningsföretaget ta bort den nu med hänvisning till kreditupplysningslagen 8 §.', 'If you still see the remark, ask the credit reference agency to remove it now, citing section 8 of the Credit Information Act.') } : undefined,
      reponse: borta ? T(l, 'Ska redan vara borttagen', 'Should already be gone') : T(l, 'Finns kvar i dag', 'Still on file today'),
      head: [T(l, 'Ska vara borttagen senast', 'Must be deleted by'), moisAnnee(r.datum, l)],
      rows: [[T(l, 'Längsta tid', 'Maximum period'), T(l, `${r.ar} år`, `${r.ar} years`)]],
      note: v.typ === 1 ? T(l, 'Att betala skulden tar inte bort en anmärkning från ett utslag; tiden räknas ändå från händelsen.', 'Paying the debt does not remove a remark from a judgment; the period still runs from the event.') : T(l, 'Löper betalningsplanen längre, tas uppgiften bort när planen slutar.', 'If the payment plan runs longer, the entry goes when the plan ends.'),
      sources: T(l, 'Kreditupplysningslag (1973:1173) 8 §.', 'Credit Information Act (1973:1173) s. 8.'),
    };
  },
});
