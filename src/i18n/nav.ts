/**
 * Menu par situation (§17.9) : ≤ 7 entrées, ≤ 7 liens par rubrique. Langue locale : les pages de SON pays ; une rubrique
 * d'un seul lien devient un lien direct. Anglais : les pages des quatre pays, préfixées du pays.
 */
import { route, type Locale } from './routes';
import { PAGES, pageById, texte } from '../lib/guides';
import { PAYS, paysDeLangue } from '../lib/pays';
import type { Rubrique } from '../lib/guide-types';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; links: NavLink[] }
const CORE: Record<Locale, Record<string, string>> = {
  en: { home: 'Home', method: 'Method and sources', about: 'About', widget: 'Embed a calculator', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' },
  sv: { home: 'Start', method: 'Metod och källor', about: 'Om oss', contact: 'Kontakt', editorial: 'Redaktionella principer', privacy: 'Integritet', terms: 'Villkor och utgivare', cookies: 'Cookies' },
  nb: { home: 'Start', method: 'Metode og kilder', about: 'Om oss', contact: 'Kontakt', editorial: 'Redaksjonelle prinsipper', privacy: 'Personvern', terms: 'Vilkår og utgiver', cookies: 'Informasjonskapsler' },
  da: { home: 'Forside', method: 'Metode og kilder', about: 'Om os', contact: 'Kontakt', editorial: 'Redaktionelle principper', privacy: 'Privatliv', terms: 'Vilkår og udgiver', cookies: 'Cookies' },
  fi: { home: 'Etusivu', method: 'Laskentatapa ja lähteet', about: 'Tietoa meistä', contact: 'Yhteystiedot', editorial: 'Toimitusperiaatteet', privacy: 'Tietosuoja', terms: 'Käyttöehdot ja julkaisija', cookies: 'Evästeet' },
};
const RUBRIQUES: Record<Rubrique, Record<Locale, [string, string]>> = {
  relief: { en: ['Debt relief', 'Restructuring and free debt advice'], sv: ['Skuldsanering', 'Betalningsplan och vad som skrivs av'], nb: ['Gjeldsordning', 'Betalingsplan og hva som slettes'], da: ['Gældssanering', 'Betalingsplan og hvad der eftergives'], fi: ['Velkajärjestely', 'Maksuohjelma ja velkaneuvonta'] },
  enforcement: { en: ['Enforcement', 'Wage garnishment, court, forced sale'], sv: ['Kronofogden', 'Löneutmätning och betalningsföreläggande'], nb: ['Namsfogden', 'Utleggstrekk og tvangssalg'], da: ['Fogedretten', 'Udlæg og retsafgifter'], fi: ['Ulosotto', 'Palkan ulosmittaus ja suojaosuus'] },
  fees: { en: ['Collection fees', 'What an agency may charge'], sv: ['Inkasso', 'Avgifter, ränta och vad som gäller'], nb: ['Inkasso', 'Salær, gebyrer og rente'], da: ['Inkasso', 'Gebyrer og morarente'], fi: ['Perintä', 'Perintäkulut ja viivästyskorko'] },
  records: { en: ['Credit records', 'Payment remarks and IOUs'], sv: ['Anmärkningar', 'Betalningsanmärkning och skuldebrev'], nb: ['Anmerkninger', 'Betalingsanmerkning'], da: ['RKI', 'Registrering og sletning'], fi: ['Merkinnät', 'Maksuhäiriömerkintä'] },
};
const ORDRE: Rubrique[] = ['relief', 'enforcement', 'fees', 'records'];
/** Libellé d'une page : `nav` de son texte ; en anglais, préfixé du pays. */
export const label = (id: string, lang: Locale) => {
  if (CORE[lang][id]) return CORE[lang][id];
  const p = pageById(id); const x = p && texte(p, lang);
  if (!p || !x) return id;
  return lang === 'en' ? `${PAYS[p.pays].nomEn}: ${x.nav}` : x.nav;
};
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
const pagesDe = (lang: Locale, r: Rubrique) => PAGES.filter((p) => p.rubrique === r && (lang === 'en' || p.pays === paysDeLangue(lang)));
export const navCategories = (lang: Locale): Array<NavCategory & { sub: string }> =>
  ORDRE.map((r) => ({ label: RUBRIQUES[r][lang][0], sub: RUBRIQUES[r][lang][1], links: pagesDe(lang, r).map((p) => link(p.id, lang)) })).filter((c) => c.links.length > 1);
export const navDirect = (lang: Locale): NavLink[] =>
  ORDRE.map((r) => pagesDe(lang, r)).filter((ps) => ps.length === 1).map(([p]) => ({ href: route(p.id, lang), label: RUBRIQUES[p.rubrique][lang][0] }));
const SITE: Record<Locale, string> = { en: 'The site', sv: 'Webbplatsen', nb: 'Nettstedet', da: 'Webstedet', fi: 'Sivusto' };
export const footerColumns = (lang: Locale): NavCategory[] => [
  ...ORDRE.map((r) => ({ label: RUBRIQUES[r][lang][0], links: pagesDe(lang, r).map((p) => link(p.id, lang)) })).filter((c) => c.links.length),
  { label: SITE[lang], links: ['home', 'method', 'about', 'contact', 'editorial', ...(lang === 'en' ? ['widget'] : []), 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) },
];
export const popularLinks = (_lang: Locale): NavLink[] => [];
