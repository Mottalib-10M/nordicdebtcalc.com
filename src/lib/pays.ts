/**
 * Les quatre pays du site (multi-pays : contournement local, la trame n'a qu'une langue et une monnaie par site).
 * Chaque pays a SA langue, SA monnaie et SON segment anglais ; une page de contenu n'existe que dans la langue de son
 * pays et en anglais (`/sv/inkasso/` ↔ `/en/sweden/debt-collection/`).
 */
export type Pays = 'se' | 'no' | 'dk' | 'fi';
export type LangueLocale = 'sv' | 'nb' | 'da' | 'fi';
export const PAYS_LISTE: Pays[] = ['se', 'no', 'dk', 'fi'];
export interface InfoPays { lang: LangueLocale; currency: 'SEK' | 'NOK' | 'DKK' | 'EUR'; unit: string; segmentEn: string; nom: string; nomEn: string; drapeau: string }
export const PAYS: Record<Pays, InfoPays> = {
  se: { lang: 'sv', currency: 'SEK', unit: 'kr', segmentEn: 'sweden', nom: 'Sverige', nomEn: 'Sweden', drapeau: '#006AA7' },
  no: { lang: 'nb', currency: 'NOK', unit: 'kr', segmentEn: 'norway', nom: 'Norge', nomEn: 'Norway', drapeau: '#BA0C2F' },
  dk: { lang: 'da', currency: 'DKK', unit: 'kr', segmentEn: 'denmark', nom: 'Danmark', nomEn: 'Denmark', drapeau: '#C8102E' },
  fi: { lang: 'fi', currency: 'EUR', unit: '€', segmentEn: 'finland', nom: 'Suomi', nomEn: 'Finland', drapeau: '#002F6C' },
};
export const PAYS_DE_LANGUE: Record<LangueLocale, Pays> = { sv: 'se', nb: 'no', da: 'dk', fi: 'fi' };
/** Pays d'une page dans une langue locale ; `undefined` en anglais (page des quatre pays ou page d'un pays donné par la page). */
export const paysDeLangue = (lang: string): Pays | undefined => PAYS_DE_LANGUE[lang as LangueLocale];
