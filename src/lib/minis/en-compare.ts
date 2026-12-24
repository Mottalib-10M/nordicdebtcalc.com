/** Outil de l'accueil anglais : les chiffres clés d'un pays (synthese() de son moteur). Seul outil multi-pays du site.
 *  Un pays apparaît dès que son moteur exporte `synthese` (les moteurs non écrits n'en ont pas). */
import { MOTEURS } from '../engine/index';
import { PAYS, PAYS_LISTE, type Pays } from '../pays';
import { money, pct, num } from './_kit';
import { BUILD_TODAY } from '../today';
import type { MiniSpec } from '../mini-types';
import type { Synthese } from '../guide-types';
const actifs = PAYS_LISTE.filter((p) => 'synthese' in MOTEURS[p]);
const NOTE: Record<Pays, string> = {
  se: `Sweden: the standard amount (normalbelopp) for ${MOTEURS.se.normalbeloppAr().ar}. Reasonable housing costs and amounts for children are protected on top; Kronofogden takes the rest of your net pay.`,
  no: 'Norway: the living-allowance rate. Housing costs and additions for children come on top, and the enforcement officer may depart from the rate after an individual assessment.',
  dk: 'Denmark: the disposable amount used in debt relief, with housing deducted separately. Private creditors cannot garnish wages month by month in Denmark.',
  fi: 'Finland: the protected portion over a 30-day month. Above it only part of your pay is taken, never more than half.',
};
export default (l: string): MiniSpec => ({
  title: 'Compare the Nordic debt rules',
  cta: '',
  ensuite: { texte: 'Open the pages of the country whose rules apply to you: each one has its own calculator.' },
  exemple: 'Example for a single adult without children',
  inputs: [
    { id: 'pays', label: 'Country whose rules apply', choisir: 'Choose a country', def: 0, options: actifs.map((p, i) => ({ value: String(i + 1), label: PAYS[p].nomEn })) },
  ],
  run: (v) => {
    const p = actifs[v.pays - 1];
    if (!p) return { head: ['', ''], rows: [], vide: true };
    const s = (MOTEURS[p] as unknown as { synthese: (j: string) => Synthese }).synthese(BUILD_TODAY);
    return {
      head: ['Kept by a single adult each month, before housing', money(p)(s.minimumSeul, l, s.minimumSeul % 1 ? 2 : 0)],
      rows: [
        ['Normal length of a debt relief plan', `${num(s.dureePlan, l)} years`],
        ['Longest life of a payment-default entry', `${num(s.dureeFichage, l)} years`],
        ['Statutory late-payment interest today', pct(s.tauxRetard, l, 2)],
      ],
      note: NOTE[p],
      sources: 'Each figure comes from the statute or regulation linked on the country pages; see “Method and sources”.',
    };
  },
});
