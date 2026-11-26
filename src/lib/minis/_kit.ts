/** Petits outils communs aux mini-outils (fichier ignoré par le registre : préfixe « _ »). */
import { formatMoney, formatPercent, formatNumber, displayDate } from '../format';
import { PAYS, type Pays } from '../pays';
import { EX } from '../engine/params';
import { P } from '../engine/params';
import { LANG_TAGS } from '../../data/site-config';
export { EX };
/** Texte local ou anglais : `T(l, 'Skuld', 'Debt')`. */
export const T = <A>(l: string, local: A, en: A) => (l === 'en' ? en : local);
/** Montant dans la monnaie du pays de l'outil, au format de la langue de la page. */
export const money = (pays: Pays) => (x: number, l: string, d = 0) => formatMoney(x, d, l, PAYS[pays].currency);
export const pct = (x: number, l: string, d = 1) => formatPercent(x, d, l);
export const num = (x: number, l: string, d = 0) => formatNumber(x, d, l);
export const dateLongue = (iso: string, l: string) => displayDate(iso, LANG_TAGS[l as keyof typeof LANG_TAGS] ?? 'en-GB');
/** Unité des champs montant : « kr » ou « € ». */
export const unite = (pays: Pays) => PAYS[pays].unit;
/** Phrase d'exemple du site (« Example for a single parent with one child aged 8 ») + précisions propres à l'outil. */
export const exemple = (l: string, suite = '') => `${(P.exemple.description as Record<string, string>)[l] ?? P.exemple.description.en}${suite}`;
/** Jour de référence (AAAA-MM-JJ) → nombre de jours depuis l'époque, et retour : pour les dates saisies en AAAAMMJJ. */
export const jourDe = (aaaammjj: number) => { const s = String(aaaammjj); return `${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6, 8)}`; };
