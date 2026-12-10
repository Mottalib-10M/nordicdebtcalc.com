/** Configuration centrale du site (générée par new-site.py). */
export const SITE_URL = "https://nordicdebtcalc.com";
export const SITE_NAMES: Record<string, string> = {"sv": "Nordic Debt Calc", "nb": "Nordic Debt Calc", "da": "Nordic Debt Calc", "fi": "Nordic Debt Calc", "en": "Nordic Debt Calc"};
// Partie du nom affichée en couleur dans l'en-tête (RECETTE §10.3), « » pour aucune.
export const BRAND_ACCENT = "calc";
export const LANG_TAGS: Record<string, string> = {"sv": "sv-SE", "nb": "nb-NO", "da": "da-DK", "fi": "fi-FI", "en": "en"};
export const OG_LOCALES: Record<string, string> = {"sv": "sv_SE", "nb": "nb_NO", "da": "da_DK", "fi": "fi_FI", "en": "en_GB"};
export const LOCALE_TAG = 'sv-SE';
export const CURRENCY = 'SEK';
export const YEAR = 2026;
/** Année de création du site — signal d'ancienneté (RECETTE §8.0). */
export const SITE_FOUNDED = '2026-11-26';
// Date du dernier commit qui touche le contenu, écrite par scripts/date-maj.mjs avant chaque build (MASTERFACTORY IV.8.2).
export { date as LAST_UPDATED } from './date-maj.json';
export const AUTHOR_NAME = 'Radif Partners';
export const AUTHOR_ROLE: Record<string, string> = {"sv": "Utgivare av oberoende räknare om skulder och indrivning i Sverige: skuldsanering, förbehållsbelopp, inkassoavgifter, dröjsmålsränta och betalningsanmärkning", "nb": "Utgiver av uavhengige kalkulatorer om gjeld og inkasso i Norge: gjeldsordning, utleggstrekk, inkassosalær, forsinkelsesrente og betalingsanmerkning", "da": "Udgiver af uafhængige beregnere om gæld og inkasso i Danmark: gældssanering, rådighedsbeløb, rykker- og inkassogebyrer, morarente og RKI", "fi": "Riippumattomien velka- ja perintälaskurien julkaisija Suomessa: ulosoton suojaosuus, velkajärjestely, perintäkulut, viivästyskorko ja maksuhäiriömerkintä", "en": "Publisher of independent debt and collection calculators for Sweden, Norway, Denmark and Finland: debt restructuring, protected income, collection fees, late-payment interest and credit records"};
export const AUTHOR_DESC: Record<string, string> = {"sv": "Radif Partners läser själv lagtexten bakom varje räknare: skuldsaneringslagen, utsökningsbalken, inkassokostnadslagen, räntelagen och kreditupplysningslagen på riksdagen.se, samt Kronofogdens föreskrifter om normalbelopp. Utifrån dessa regler räknar din webbläsare ut vad du får behålla, vad en inkassoavgift får kosta och när en anmärkning försvinner. Vi prövar inga enskilda ärenden, ger ingen juridisk rådgivning och förmedlar inga lån.", "nb": "Radif Partners leser selv regelverket bak hver kalkulator: gjeldsordningsloven, dekningsloven, inkassoloven med forskrift og forsinkelsesrenteloven på lovdata.no, samt namsmannens satser for livsopphold. Ut fra disse reglene regner nettleseren din ut hva du får beholde, hva inkasso kan koste og når en anmerkning slettes. Vi vurderer ingen enkeltsaker, gir ingen juridisk rådgivning og formidler ingen lån.", "da": "Radif Partners læser selv reglerne bag hver beregner: konkurslovens regler om gældssanering, renteloven, inkassoloven med bekendtgørelse, retsafgiftsloven og reglerne om kreditoplysningsbureauer på retsinformation.dk. Ud fra dem regner din browser ud, hvad du må beholde, hvad et rykker- eller inkassogebyr højst må koste, og hvornår en RKI-registrering slettes. Vi vurderer ingen enkeltsager, giver ingen juridisk rådgivning og formidler ingen lån.", "fi": "Radif Partners lukee itse jokaisen laskurin taustalla olevan lain: ulosottokaaren, velkajärjestelylain, saatavien perintälain, korkolain ja luottotietolain Finlexistä sekä vuosittaisen asetuksen suojaosuudesta. Niiden perusteella selaimesi laskee, mitä palkasta jää, mitä perintä saa maksaa ja milloin merkintä poistuu. Emme arvioi yksittäistapauksia, emme anna oikeudellista neuvontaa emmekä välitä lainoja.", "en": "Radif Partners reads the law behind every calculator itself, country by country: the Swedish Debt Restructuring Act and Enforcement Code, the Norwegian Debt Settlement Act and debt-collection regulations, the Danish Bankruptcy Act and Interest Act, the Finnish Enforcement Code and Debt Collection Act, plus each enforcement authority's yearly living allowances. From those rules your browser works out what you may keep, what collection may cost and when a credit record is deleted. We review no individual case, give no legal advice and broker no loans."};
/** Sujets sur lesquels l'editeur est competent (schema.org knowsAbout). Ce sont les
 *  themes reellement traites par le site, pas une liste de mots-cles : un sujet
 *  declare ici sans page qui le couvre est une declaration fausse. */
export const KNOWS_ABOUT: Record<string, string[]> = {"sv": ["Skuldsanering enligt skuldsaneringslagen", "Förbehållsbelopp och normalbelopp vid löneutmätning", "Ersättning för inkassokostnader", "Dröjsmålsränta enligt räntelagen", "Betalningsföreläggande hos Kronofogden", "Betalningsanmärkning och kreditupplysning", "Skuldebrev och preskription"], "nb": ["Gjeldsordning etter gjeldsordningsloven", "Utleggstrekk og livsoppholdssatser", "Inkassosalær og purregebyr", "Forsinkelsesrente", "Betalingsanmerkning", "Tvangssalg"], "da": ["Gældssanering efter konkursloven", "Rådighedsbeløb", "Rykkergebyr og inkassoomkostninger", "Morarente efter renteloven", "RKI og kreditoplysningsbureauer", "Fogedretten og udlæg"], "fi": ["Ulosoton suojaosuus ja palkan ulosmittaus", "Yksityishenkilön velkajärjestely", "Perintäkulujen enimmäismäärät", "Viivästyskorko", "Maksuhäiriömerkinnät", "Talous- ja velkaneuvonta"], "en": ["Debt restructuring in Sweden, Norway, Denmark and Finland", "Protected income under wage garnishment in the Nordic countries", "Statutory caps on debt-collection fees", "Late-payment interest rates", "Credit records and payment remarks", "Enforcement authorities: Kronofogden, namsmannen, fogedretten, Ulosottolaitos"]};
export const CONTACT_EMAIL = "contact@nordicdebtcalc.com";
export const THEME_COLOR = '#0B4F8A';
export const LOGO_SYMBOL = 'ND';
export const BING_VERIFY_CODE = '';
export const GOOGLE_VERIFY_CODE = '';
/** Régime : 'none' pour tous les sites (RECETTE §15.6, décision de l'éditeur du 2026-10-06) :
 *  aucun bandeau ; Clarity chargé en mode sans cookie (consentv2 denied) ; GA4 avec cookies si GA4_ID.
 *  'opt-in' / 'notice' ne servent plus qu'aux sites anciens qui les portent encore. */
export const CONSENT_MODE: 'opt-in' | 'notice' | 'none' = 'none';
/** Propriété Google Analytics 4 (décision de l'éditeur du 2026-10-17, RECETTE §15.6) : GA4 normal,
 *  avec cookies _ga / _ga_<ID> (390 jours), sans bandeau, publicité refusée. Créée par
 *  `seo-platform/scripts/create-ga4.ts accounts/372759688` (RECETTE §15.3, étape 15), puis
 *  pages légales régénérées : `python3 scripts/gen-legal-pages.py .`. Vide = pas de GA4. */
export const GA4_ID = 'G-8DQSHDWBX7';
/** Projet Microsoft Clarity (compte amradif), chargé sans cookie. Vide = aucune mesure. */
export const CLARITY_ID = 'zkwwli5tz7';
export const INDEXNOW_KEY = '4a840356db73427623f30a1a2ad9198b';

/* ------------------------------------------------------------------------- *
 * IDENTITÉ LÉGALE — À COMPLÉTER AVANT LA MISE EN LIGNE
 * Ces champs alimentent la mention légale du pays, la politique de confidentialité,
 * la page contact et le schema Organization. Un champ vide s'affiche en jaune
 * sur le site. Contrôle : `npm run check:legal`.
 * ------------------------------------------------------------------------- */
export interface LegalHosting { name: string; address: string; phone: string; url: string }
export interface LegalIdentity {
  entityName: string; legalForm: string; street: string; postalCode: string; city: string;
  country: string; phone: string; registerLabel: string; registerNumber: string;
  vatLabel: string; vatNumber: string; jurisdiction: string;
  supervisoryAuthority: string; supervisoryAuthorityUrl: string; hosting: LegalHosting;
}
export const LEGAL: LegalIdentity = {
  entityName: "Radif Partners",  // raison sociale (portefeuille : Radif Partners)
  legalForm: '',             // ex. entreprise individuelle, SASU, GmbH, eenmanszaak
  street: "49 rue du Ressort",
  postalCode: "63000",
  city: "Clermont-Ferrand",
  country: "France",
  phone: '',                 // ligne de contact publiée
  registerLabel: "SIREN",
  registerNumber: '',
  vatLabel: "VAT",
  vatNumber: '',             // laisser vide si non assujetti
  jurisdiction: "France",
  supervisoryAuthority: "Commission nationale de l'informatique et des libertés (CNIL)",
  supervisoryAuthorityUrl: "https://www.cnil.fr",
  hosting: { name: 'GitHub, Inc. (GitHub Pages)', address: '88 Colin P Kelly Jr Street, San Francisco, CA 94107, United States', phone: '', url: 'https://pages.github.com' },
};

/** Champs sans lesquels le site ne doit pas être mis en ligne. */
export const LEGAL_REQUIRED: Array<keyof LegalIdentity> = ['entityName', 'street', 'postalCode', 'city']; // legalForm vide à dessein, convention du portefeuille (2026-11-13)

/** Profils publics de l'auteur (schema.org sameAs). Laisser vide si aucun. */
export const AUTHOR_SAME_AS: string[] = [];

/** Rythme de revue éditoriale annoncé sur le site, en mois. */
export const REVIEW_CYCLE_MONTHS = 12;
