/**
 * Une page de contenu = UN fichier dans `src/content/<pays>/<slug>.ts`. Il porte le texte dans la langue du pays
 * (`local`) et en anglais (`en`), la FAQ, les sources et le mini-outil ; routes, menus, sitemap, hreflang et schémas
 * le lisent seuls.
 */
import type { Pays } from './pays';
import type { Exemple } from './engine/params';

export type Lang = 'en' | 'sv' | 'nb' | 'da' | 'fi';
/** Rubrique du menu (≤ 7 liens par rubrique) : remise de dettes, exécution forcée, frais de recouvrement, fichage. */
export type Rubrique = 'relief' | 'enforcement' | 'fees' | 'records';
export interface FAQ { q: string; a: string }

/** Outils d'écriture passés au texte : liens, nombres et montants au format de la langue, MONNAIE DU PAYS, moteur. */
export interface Helpers {
  lang: Lang;
  pays: Pays;
  /** Lien interne vers une page du site (id). */
  a: (id: string, text: string) => string;
  /** Montant dans la monnaie du pays (SEK, NOK, DKK, EUR), au format de la langue de la page. */
  kr: (n: number, decimals?: number) => string;
  num: (n: number, decimals?: number) => string;
  /** 0.1 → « 10 % » / « 10% ». */
  pct: (x: number, decimals?: number) => string;
  date: (iso: string) => string;
  table: (headers: string[], rows: Array<Array<string | number>>, caption?: string, align?: Array<'l' | 'r'>) => string;
  /** Lien vers une source officielle du pays (clé de `sources` dans `data/pays-<pays>.json`). */
  src: (key: string, text?: string) => string;
  /** Paramètres du pays de la page (`data/pays-<pays>.json`). */
  P: any; // eslint-disable-line @typescript-eslint/no-explicit-any
  /** Moteur du pays de la page (`lib/engine/<pays>.ts`). */
  M: any; // eslint-disable-line @typescript-eslint/no-explicit-any
  /** Le personnage d'exemple du site, valeurs du pays de la page. */
  ex: Exemple;
  today: string;
}

export interface PageText {
  slug: string;
  /** Libellé court du menu (≤ 28 caractères). */
  nav: string;
  card: string;
  /** 50 à 60 caractères, terme-clé en tête, année comprise (RECETTE §11). */
  title: string;
  /** 150 à 160 caractères. */
  description: string;
  h1: string;
  intro: string | ((h: Helpers) => string);
  /** Bloc citable : UN paragraphe d'au moins 120 mots (RECETTE §21). */
  resume: (h: Helpers) => string;
  faqs: (h: Helpers) => FAQ[];
  /** Texte de fond (replié dans <Fond>) ; `<!--mini:kind-->` insère un second mini-outil. */
  body: (h: Helpers) => string;
}

export interface PageDef {
  id: string;
  pays: Pays;
  rubrique: Rubrique;
  order: number;
  /** Le mini-outil de la page (`src/lib/minis/<mini>.ts`). */
  mini: string;
  /** Valeurs données par la page à l'outil. */
  outil?: Record<string, number>;
  related: string[];
  /** Clés de `sources` du pays. */
  sources: string[];
  local: PageText;
  en: PageText;
}
export const defineGuide = (g: PageDef): PageDef => g;

/** Accueil d'une langue locale (`/sv/`, `/nb/`, `/da/`, `/fi/`) : `src/content/home/<pays>.ts`. Page pilier : ≥ 800 mots
 *  (index), ≥ 3 liens vers des textes officiels dans le corps, un outil propre (« quelle procédure me concerne ? »). */
export interface HomeDef {
  pays: Pays;
  mini: string;
  outil?: Record<string, number>;
  sources: string[];
  texte: Omit<PageText, 'slug' | 'nav' | 'card'>;
}
export const defineHome = (h: HomeDef): HomeDef => h;
/** Chiffres clés d'un pays pour la comparaison de l'accueil anglais : chaque moteur exporte `synthese()`. */
export interface Synthese {
  /** Minimum laissé à un adulte seul par mois en cas de saisie sur salaire (monnaie du pays), et sa source (clé). */
  minimumSeul: number; minimumSrc: string;
  /** Durée normale du plan de remise de dettes, en années. */
  dureePlan: number; dureePlanSrc: string;
  /** Durée maximale d'une inscription de défaut de paiement pour un particulier, en années. */
  dureeFichage: number; dureeFichageSrc: string;
  /** Taux d'intérêt de retard légal en vigueur au jour du build (0.1 = 10 %). */
  tauxRetard: number; tauxRetardSrc: string;
}
