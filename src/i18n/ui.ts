import type { Locale } from './routes';
const en = {
  updatedOn: 'Updated on', editorialPolicy: 'Editorial policy', contactLabel: 'Contact', reviewedBy: 'Checked by',
  skipToContent: 'Skip to content', mainNav: 'Main navigation', breadcrumbLabel: 'Breadcrumb', breadcrumbHome: 'Home', menuOpen: 'Open menu',
  faqTitle: 'Frequently asked questions', relatedCalculators: 'Related pages and calculators', sourcesTitle: 'Sources', writtenBy: 'Written by',
  asOf: 'Figures for', lastUpdated: 'figures checked on',
  footerValidated: 'Sources: statutes on riksdagen.se, lovdata.no, retsinformation.dk and finlex.fi, and the enforcement authorities, cited on every page',
  footerBrowser: 'No account · no email or phone number · instant result · free',
  footerDisclaimer: 'Independent site published by Radif Partners. Not a lawyer, not a debt collector, not an authority and not a lender: we give no individual advice, sell nothing and take no commission. The calculators apply the published 2026 figures, and 2027 figures once adopted; only the decision of the enforcement authority, the court or your creditor is binding.',
  footerPopular: '', notFound: 'This page does not exist.', readMore: 'Read more',
  disclaimer: 'Each result is an estimate from the published rules and does not replace a decision by the authority or legal advice.', publishedBy: 'Site published by', independent: ', independent: not a lawyer, not a debt collector, no commission.', method: 'Method and sources',
  explained: 'Everything explained', countries: 'Countries',
};
type UI = typeof en;
const sv: UI = {
  updatedOn: 'Uppdaterad', editorialPolicy: 'Redaktionella principer', contactLabel: 'Kontakt', reviewedBy: 'Granskad av',
  skipToContent: 'Till innehållet', mainNav: 'Huvudmeny', breadcrumbLabel: 'Brödsmulor', breadcrumbHome: 'Start', menuOpen: 'Öppna menyn',
  faqTitle: 'Vanliga frågor', relatedCalculators: 'Relaterade sidor och räknare', sourcesTitle: 'Källor', writtenBy: 'Skriven av',
  asOf: 'Belopp för', lastUpdated: 'kontrollerade',
  footerValidated: 'Källor: lagtext på riksdagen.se, Kronofogden, Riksbanken och regeringen.se, angivna på varje sida',
  footerBrowser: 'Inget konto · ingen e-post eller telefon · svar direkt · gratis',
  footerDisclaimer: 'Oberoende webbplats som ges ut av Radif Partners. Ingen advokat, ingen inkassobyrå, ingen myndighet och ingen långivare: vi ger ingen personlig rådgivning, säljer ingenting och tar ingen provision. Räknarna använder de publicerade beloppen för 2026, och 2027 när de är beslutade; bindande är bara beslutet från Kronofogden, domstolen eller borgenären.',
  footerPopular: '', notFound: 'Sidan finns inte.', readMore: 'Läs mer',
  disclaimer: 'Resultaten är en uppskattning enligt de publicerade reglerna och ersätter inte ett beslut av myndigheten eller juridisk rådgivning.', publishedBy: 'Utgiven av', independent: ', oberoende: ingen advokat, ingen inkassobyrå, ingen provision.', method: 'Metod och källor',
  explained: 'Allt förklarat', countries: 'Länder',
};
const nb: UI = {
  updatedOn: 'Oppdatert', editorialPolicy: 'Redaksjonelle prinsipper', contactLabel: 'Kontakt', reviewedBy: 'Kontrollert av',
  skipToContent: 'Til innholdet', mainNav: 'Hovedmeny', breadcrumbLabel: 'Brødsmuler', breadcrumbHome: 'Start', menuOpen: 'Åpne menyen',
  faqTitle: 'Vanlige spørsmål', relatedCalculators: 'Relaterte sider og kalkulatorer', sourcesTitle: 'Kilder', writtenBy: 'Skrevet av',
  asOf: 'Satser for', lastUpdated: 'kontrollert',
  footerValidated: 'Kilder: lovtekst på lovdata.no, domstol.no, regjeringen.no og Finanstilsynet, oppgitt på hver side',
  footerBrowser: 'Ingen konto · ingen e-post eller telefon · svar med en gang · gratis',
  footerDisclaimer: 'Uavhengig nettsted utgitt av Radif Partners. Ikke advokat, ikke inkassoselskap, ikke myndighet og ikke långiver: vi gir ingen personlig rådgivning, selger ingenting og tar ingen provisjon. Kalkulatorene bruker de publiserte satsene for 2026, og for 2027 når de er vedtatt; bindende er bare avgjørelsen fra namsfogden, retten eller kreditor.',
  footerPopular: '', notFound: 'Siden finnes ikke.', readMore: 'Les mer',
  disclaimer: 'Resultatene er anslag etter de publiserte reglene og erstatter ikke et vedtak fra myndigheten eller juridisk rådgivning.', publishedBy: 'Utgitt av', independent: ', uavhengig: ikke advokat, ikke inkassoselskap, ingen provisjon.', method: 'Metode og kilder',
  explained: 'Alt forklart', countries: 'Land',
};
const da: UI = {
  updatedOn: 'Opdateret', editorialPolicy: 'Redaktionelle principper', contactLabel: 'Kontakt', reviewedBy: 'Kontrolleret af',
  skipToContent: 'Til indholdet', mainNav: 'Hovedmenu', breadcrumbLabel: 'Brødkrummer', breadcrumbHome: 'Forside', menuOpen: 'Åbn menuen',
  faqTitle: 'Ofte stillede spørgsmål', relatedCalculators: 'Relaterede sider og beregnere', sourcesTitle: 'Kilder', writtenBy: 'Skrevet af',
  asOf: 'Satser for', lastUpdated: 'kontrolleret',
  footerValidated: 'Kilder: lovtekst på retsinformation.dk, Nationalbanken og borger.dk, angivet på hver side',
  footerBrowser: 'Ingen konto · ingen e-mail eller telefon · svar med det samme · gratis',
  footerDisclaimer: 'Uafhængigt websted udgivet af Radif Partners. Ikke advokat, ikke inkassobureau, ikke myndighed og ikke långiver: vi giver ingen personlig rådgivning, sælger intet og tager ingen provision. Beregnerne bruger de offentliggjorte satser for 2026, og for 2027 når de er fastsat; bindende er kun afgørelsen fra fogedretten, skifteretten eller kreditor.',
  footerPopular: '', notFound: 'Siden findes ikke.', readMore: 'Læs mere',
  disclaimer: 'Resultaterne er et skøn efter de offentliggjorte regler og erstatter ikke en afgørelse fra myndigheden eller juridisk rådgivning.', publishedBy: 'Udgivet af', independent: ', uafhængigt: ikke advokat, ikke inkassobureau, ingen provision.', method: 'Metode og kilder',
  explained: 'Alt forklaret', countries: 'Lande',
};
const fi: UI = {
  updatedOn: 'Päivitetty', editorialPolicy: 'Toimitusperiaatteet', contactLabel: 'Yhteystiedot', reviewedBy: 'Tarkistanut',
  skipToContent: 'Siirry sisältöön', mainNav: 'Päävalikko', breadcrumbLabel: 'Murupolku', breadcrumbHome: 'Etusivu', menuOpen: 'Avaa valikko',
  faqTitle: 'Usein kysyttyä', relatedCalculators: 'Aiheeseen liittyvät sivut ja laskurit', sourcesTitle: 'Lähteet', writtenBy: 'Kirjoittanut',
  asOf: 'Luvut vuodelle', lastUpdated: 'tarkistettu',
  footerValidated: 'Lähteet: lait Finlexissä, Ulosottolaitos ja Suomen Pankki, mainittu jokaisella sivulla',
  footerBrowser: 'Ei tiliä · ei sähköpostia eikä puhelinnumeroa · tulos heti · maksuton',
  footerDisclaimer: 'Riippumaton sivusto, jonka julkaisee Radif Partners. Emme ole asianajaja, perintätoimisto, viranomainen emmekä lainanantaja: emme anna henkilökohtaista neuvontaa, emme myy mitään emmekä ota palkkioita. Laskurit käyttävät vuoden 2026 julkaistuja lukuja ja vuoden 2027 lukuja, kun ne on vahvistettu; sitova on vain ulosottoviranomaisen, tuomioistuimen tai velkojan päätös.',
  footerPopular: '', notFound: 'Sivua ei ole.', readMore: 'Lue lisää',
  disclaimer: 'Tulokset ovat arvioita julkaistujen sääntöjen mukaan eivätkä korvaa viranomaisen päätöstä tai oikeudellista neuvontaa.', publishedBy: 'Julkaisija', independent: ', riippumaton: ei asianajaja, ei perintätoimisto, ei palkkioita.', method: 'Laskentatapa ja lähteet',
  explained: 'Kaikki selitettynä', countries: 'Maat',
};
const ALL: Record<Locale, UI> = { en, sv, nb, da, fi };
export function t(lang: Locale): UI { return ALL[lang] ?? en; }
