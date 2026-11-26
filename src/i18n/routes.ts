/**
 * Routes du site multi-pays (modèle rentindexer.com). Une page de contenu n'existe que dans la langue de son pays et
 * en anglais ; hreflang, sélecteur de langue et sitemap ne citent que ces langues. x-default : l'anglais, présent
 * pour chaque page. Pages de service dans les cinq langues ; « editorial » et « contact » sont des sections de « about ».
 */
import { makeRouter, type RouteDef } from './routes-core';
import { PAGES } from '../lib/guides';
import { PAYS } from '../lib/pays';
// L'anglais en tête : c'est la langue de repli de makeRouter (une page absente d'une langue retombe sur l'anglais).
export const LOCALES = ['en', 'sv', 'nb', 'da', 'fi'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';
/** Langues construites : l'anglais + la langue de chaque pays qui a au moins une page. Les autres n'ont ni accueil ni pages de service. */
export const LANGUES_ACTIVES: Locale[] = LOCALES.filter((l) => l === 'en' || PAGES.some((p) => PAYS[p.pays].lang === l));
const actives = (paths: RouteDef<Locale>['paths']) => Object.fromEntries(Object.entries(paths).filter(([l]) => LANGUES_ACTIVES.includes(l as Locale))) as RouteDef<Locale>['paths'];
const R = (id: string, en: string, sv: string, nb: string, da: string, fi: string, noindex = false): RouteDef<Locale> => ({ id, paths: actives({ en: `/en/${en}/`, sv: `/sv/${sv}/`, nb: `/nb/${nb}/`, da: `/da/${da}/`, fi: `/fi/${fi}/` }), ...(noindex ? { noindex } : {}) });
export const SERVICE: RouteDef<Locale>[] = [
  R('about', 'about', 'om-oss', 'om-oss', 'kontakt-om-os', 'tietoa'),
  R('method', 'method', 'om-oss-metod', 'metode', 'metode', 'laskentatapa'),
  R('terms', 'legal-notice', 'villkor', 'vilkar', 'vilkaar', 'kayttoehdot', true),
  R('privacy', 'privacy', 'integritetspolicy', 'personvern', 'privatliv', 'tietosuoja', true),
  R('cookies', 'cookies', 'cookies', 'informasjonskapsler', 'cookies', 'evasteet', true),
  { id: 'widget', paths: { en: '/en/widget/' }, noindex: true },
];
export const ROUTES: RouteDef<Locale>[] = [
  { id: 'home', paths: actives({ en: '/en/', sv: '/sv/', nb: '/nb/', da: '/da/', fi: '/fi/' }) },
  ...PAGES.map((p) => ({ id: p.id, paths: { [PAYS[p.pays].lang]: `/${PAYS[p.pays].lang}/${p.local.slug}/`, en: `/en/${PAYS[p.pays].segmentEn}/${p.en.slug}/` } as RouteDef<Locale>['paths'] })),
  ...SERVICE,
];
const core = makeRouter(LOCALES, ROUTES);
export const { NOINDEX_PATHS, altPaths, hasRoute } = core;
const ANCRE: Record<string, string> = { editorial: '#editorial', contact: '#contact' };
/** Chemin d'une route ; une page absente de la langue retombe sur sa version anglaise. */
export function route(id: string, lang: Locale): string {
  if (ANCRE[id]) return `${core.route('about', lang)}${ANCRE[id]}`;
  return core.route(id, lang);
}
