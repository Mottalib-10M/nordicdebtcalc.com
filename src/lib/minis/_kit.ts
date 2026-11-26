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
/** Options de mois dans la langue de la page (1–12). */
export const moisOpts = (l: string) => Array.from({ length: 12 }, (_, i) => ({ value: String(i + 1), label: new Intl.DateTimeFormat(l === 'nb' ? 'nb-NO' : l, { month: 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(2026, i, 1))) }));
/** Options d'année de `de` à `a`. */
export const anneeOpts = (de: number, a: number) => Array.from({ length: a - de + 1 }, (_, i) => ({ value: String(de + i), label: String(de + i) }));
/** Date ISO du 1er du mois. */
export const iso = (annee: number, mois: number) => `${annee}-${String(mois).padStart(2, '0')}-01`;
/** « mars 2029 » dans la langue de la page. */
export const moisAnnee = (isoDate: string, l: string) => new Intl.DateTimeFormat(l === 'nb' ? 'nb-NO' : l, { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${isoDate.slice(0, 10)}T00:00:00Z`));
/** Oui / non dans la langue. */
const OUI: Record<string, [string, string]> = { sv: ['Ja', 'Nej'], nb: ['Ja', 'Nei'], da: ['Ja', 'Nej'], fi: ['Kyllä', 'Ei'], en: ['Yes', 'No'] };
export const ouiNon = (l: string) => [{ value: '1', label: (OUI[l] ?? OUI.en)[0] }, { value: '2', label: (OUI[l] ?? OUI.en)[1] }];
/** Âges des enfants : `n` enfants de même âge. */
export const ages = (n: number, age: number) => Array.from({ length: Math.max(0, Math.round(n)) }, () => age);
