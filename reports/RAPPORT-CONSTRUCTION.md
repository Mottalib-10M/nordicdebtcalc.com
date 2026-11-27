# nordicdebtcalc.com — rapport de construction

État au 2026-11-26 21:20 (local, aucun remote). **Les quatre pays sont construits, en langue locale + anglais, et l'accueil anglais
compare les quatre pays.** Dernier contrôle complet : build **80 pages** (61 indexables) sans erreur ; vitest **168/168** ;
`npm run check:statique` **code 0**.

## Portage D3 + D4 et tour 03 (2026-11-27, après-midi) — VALIDÉ (8,0 / 7,7 / 7,3), arrêt selon le brief

- Tour 03 : version 8bcbb5a, `reports/test-naif-2026-11-27-tour03/` ; Maria sv 8/7/7, Jonas nb 8/8/8, Pekka fi 8/8/7 ;
  `check-test-naif.py` 0 défaut. Restent : valeurs reprises rangées sous « exempelvärden / Eksempel for en enslig forelder… »
  (maquette AVANT-APRES-2 et persona unique de la factory) ; durée fi sans intérêts ; un seul âge pour plusieurs enfants (sv).
- Défauts de factory vus : (a) `mini-etat.ts` `ecrire()` efface la clé pour 0 : « 0 enfant » tapé n'est jamais retenu, la page suivante
  reste un exemple ; (b) une valeur d'exemple non montrée (âge des enfants sur les accueils) échappe à « tout ou exemple » : contourné ici
  par un champ `showIf: () => false` à clé `remember` ; (c) libellé du repli « (exempelvärden) / Det här antog vi » même pour une valeur
  reprise de la mémoire ; (d) `decoupe.py` met les menus des autres langues (08, 14) dans le lot du testeur 1.

- Fichiers de trame (base banc-D 6910dfa, trame `_trame` d85355f) : le site était identique à la base pour tous, donc version trame ;
  `tests/trame-2026-11-26c.test.ts` fusionné (type `unknown` de la trame). `src/lib/exemple-page.ts` du site remplacé par celui de la
  trame (même rendu, `libelleDp`) ; scripts de page de ContentPage / HomePage retirés (`annoncerSaisie` cache l'exemple). `<Exemple enLigne>`
  n'est pas utilisable ici : le résumé passe en chaîne à `<Clamp text=…>`, d'où `exempleEnLigne()` de la trame (forme prévue pour `set:html`).
- Étape suivante par issue (test 27 §2, 25 rouges) : se-anmarkning, se-inkassobolag, dk-rki, fi-merkinta, no-anmerkning ; textes repris des
  pages (FAQ, corps) déjà relues. sv löneutmätning, cas 0 kr : comparer le förbehållsbelopp du beslut, demander un nouveau calcul avec
  kvitton, överklaga till tingsrätten dans le délai du beslut (phrases déjà sur la page).
- Mémoire (D4) : clés communes `ndc-<pays>-{boende|bolig, barn, alder, skulder|gjeld|gaeld|velat, huollettavat}`, `dk-rki.belob` →
  `ndc-dk-fordring`. Accueils sv / nb / dk : champ `alder` non montré (`showIf: () => false`) repris de la mémoire, sinon 8 ans comme avant
  (l'âge d'exemple caché donnait 49 kr sur l'accueil contre 0 kr sur löneutmätning, vu sur capture, commit 8bcbb5a).
- En-tête téléphone : au plus un code de langue dans la barre, les autres en tête du menu ☰ (☰ visible sur accueils et pages de service).
- Vérifié sur captures (passage 2, sortie 0) : Maria, accueil après ses dettes = son cas (« Går inte: inget betalningsutrymme », 0 kr),
  skuldsanering = son cas (0 kr, 60 000 kr effacés) ; Jonas, inkassoselskap = montant repris, page annoncée comme exemple ; Pekka, accueil
  fi annoncé comme exemple, verdict tu (plus de « 8 vuotta »).
- Capture de l'accueil pour l'éditeur : `reports/accueil-sv-tour03-1.png`, `-suite1.png` (accueil non modifié).

## Test naïf, tour 02 (2026-11-27, après portage D) — NON VALIDÉ (Utilité 6,7 < 7), arrêt selon le brief

- Version testée 6736e5a ; dossier `reports/test-naif-2026-11-27-tour02/`. Notes C/F/U : Maria sv 8/7/6, Jonas nb 8/7/7, Pekka fi 8/8/7 ;
  moyennes 8,0 / 7,3 / 6,7 (tour 01 : 7,0 / 6,7 / 7,3). `check-test-naif.py` : 1 défaut (Utilité).
- Passage navigateur : 1er passage en échec (check-saisie : âge des enfants démonté quand « barn » est vidé, champ désormais hors du
  repli) → `showIf` retiré (6736e5a) ; 2e passage à 0, captures dans la langue de chaque persona (`--neuf=sv-SE/nb-NO/fi-FI`).
- Reproches restants : mémoire partielle entre pages (accueil et page suivante mêlent la valeur gardée et l'exemple : 5 253 kr,
  8 vuotta, 23 dager) ; en-tête sans ☰ sur accueil et pages de service ; 0 kr sv sans démarche face à la lettre de Kronofogden.

## Portage du correctif D (2026-11-27)

- Fusion trois voies des fichiers de trame (base banc-D 6bc88c2, trame `_trame` 386eb58) : composants, libellés, format, NumberField,
  Exemple.astro, tests 2026-11-27, 13 scripts ; `mini-specs.ts` garde le registre par glob + cache `DEJA` ; `check-url-propre.mjs`
  prend la version trame (`onglet-neuf.mjs`, même correctif que le site). `check:statique` + check-charte, check-reste-autre-site,
  relever-statique. Commit 9525e91 ; statique à 0, vitest 203/203.
- 29 specs : `ensuite` (démarches déjà écrites dans les pages) ou `sansEnsuite` (se-skuldebrev) ; `reponse` sur les 9 outils à verdict ;
  `decisif` sur enfants / logement / ménage repliés (sv löneutmätning : barn, alder, vuxna) ; `dateExemple` sur 8 outils à date.
- sv löneutmätning : 0 kr expliqué en gros (« Inget dras: lönen är lägre än förbehållsbeloppet »), ligne förbehållsbelopp non plafonnée.
- Année « 2 026 » : `H.num` retiré sur `normalbelopp.ar` (11 appels).
- fi taulukkomaksu : ulosottolaitos.fi/tietoa-ulosotosta/ulosottomaksut (lu le 27/11) dit « Velalliselta peritään taulukkomaksu
  velkakohtaisesti jokaisesta kertyneestä suorituksesta », sans dire s'il est pris sur la retenue ; la loi 34/1995 (opendata) non plus.
  « lisäksi » et « otetaan kertyneestä summasta ennen kuin … tilitetään » retirés ; la page et l'outil disent que le calcul le déduit.
- Exemple du résumé : phrases marquées `<!--ex-->` dans 24 fichiers, étiquetées « Exempel: » DANS le paragraphe citable et cachées à la
  1re saisie (`trame:saisie`). Le bloc `<Exemple>` séparé faisait tomber 28 pages sous 120 mots (§21, check-seo) : défaut de factory.
- Chapeaux « Terme: … » (31) réécrits « Räknare för … : » / « Calculator for … : » (nouveau check-motcle).
- Accueils : les liens par sujet remontés juste sous l'outil.

## Test naïf, tour 01 (2026-11-27) — NON VALIDÉ (Facilité 6,7 < 7), arrêt selon la consigne

- Version testée : c28ecbe. Dossier : `reports/test-naif-2026-11-26-tour01/` (captures, testeur-1..3.md, synthese.md, version.txt).
- Notes (Clarté / Facilité / Utilité) : Maria sv 45 ans 7/6/7 ; Jonas nb 24 ans 7/7/7 ; Pekka fi 61 ans 7/7/8.
  Moyennes 7,0 / 6,7 / 7,3. Aucune note sous 6. `check-test-naif.py` : 1 défaut (Facilité).
- Reproches principaux : (1) le texte sous le résultat garde l'exemple du site et contredit le cas tapé (les trois) ;
  (2) l'accueil ne mène pas à la question du visiteur, et sa case résultat dit « remplis tes données » à côté de chiffres
  affichés ; (3) sv : le 0 kr n'est pas expliqué, le förbehållsbelopp affiché est plafonné au salaire (23 500 au lieu de
  24 787) et les enfants sont cachés dans un repli « frivilligt ». À vérifier sur la source : le taulukkomaksu fi
  (« lisäksi » contre une durée qui le prend sur la retenue). Coquille vérifiée : année « 2 026 » (`H.num` sur l'année).
- Reprise : les 2 passages de la nuit sortaient à 1 (31 pages « ne charge pas »). Cause : un onglet Chromium planté
  (mémoire saturée) n'est jamais remplacé dans `check-url-propre.mjs`, donc toutes les pages suivantes tombent. Corrigé dans
  le site (onglet neuf après un échec), 3 passages de plus, le dernier à 0 (journal `logs/passage5.log`).
- Aucune correction après le tour (consigne de l'éditeur) : la synthèse dit ce qui serait « à corriger ».

## Construit

- Suède (sv) 8 pages, Norvège (nb) 6, Danemark (da) 4, Finlande (fi) 5 : 23 pages de contenu × 2 langues = 46, chacune avec son mini-outil.
- Accueils `/sv/`, `/nb/`, `/da/`, `/fi/` (minis `<pays>-check`) et `/en/` : tableau comparatif + outil `en-compare` (minimum laissé,
  durée du plan, durée du fichage, taux de retard), une section et la liste des pages par pays. L'accueil anglais se compose seul à partir
  de `synthese()` de chaque moteur (`src/content/home/en.ts`).
- Pages de service dans les 5 langues (phrase « aucun cookie » dans chaque page de confidentialité), `/en/widget/`, `/embed/sweden-debt/`.
- Par pays : `src/data/pays-<p>.json`, `src/lib/engine/<p>.ts` + tests, `src/lib/minis/<p>-*.ts`, `src/content/<p>/*.ts`, `src/content/home/<p>.ts`.

## Relecture avant test (2026-11-26, nuit)

Sources brutes rangées dans `reports/sources-brut/` (XML retsinformation, XML opendata.finlex, CSV Suomen Pankki, SFS riksdagen, HTML lovdata,
ulosottolaitos, gaeldst). Plan de test : `reports/PLAN-TEST.md`.

### Confirmé sur la source officielle (lu mot pour mot)

| Point | Phrase lue | Source |
|---|---|---|
| DK « date de fin » des versions lues | Le champ `EndDate` du XML n'est pas une abrogation : retsplejeloven LBK 1298/2025 porte `EndDate 2026-11-26` (aujourd'hui), BEK 719/2024 `EndDate` = lendemain de sa publication. Les versions remplacées portent `Status: Historic` (LBK 743/2002, lov 502/2018, lov 522/2007) ; LBK 459/2014, LBK 289/2024, LBK 1238/2015, LBK 1298/2025, lov 425/2021 portent `Status: Valid`. Datatilsynet cite « Lovbekendtgørelse nr. 289 af 8. marts 2024 » comme loi en vigueur. | retsinformation.dk/eli/lta/…/xml ; datatilsynet.dk/regler-og-vejledning/lovgivning |
| DK rykkergebyr | « højst 100 kr. for hver rykkerskrivelse, dog højst for 3 skrivelser … mindst 10 dages mellemrum » ; « inkassogebyr på højst 100 kr. » ; « tillæg på 8 pct. » ; 30 jours après la demande | renteloven §§ 3, 5, 9 b, eli/lta/2014/459 |
| DK RKI | « mere end 1.000 kr. … skriftlige erkendelse … eller … retslige skridt » ; « endelig godkendt gældssanering må dog ikke videregives » ; « mere end 5 år gamle » ; « overstiger 7.500 kr. » ; « tidligst … 4 uger » | databeskyttelsesloven §§ 16, 17, 20, 21, eli/lta/2024/289 |
| DK forældelse | « Forældelsesfristen er 3 år » ; « 10 år … anerkendt skriftligt eller fastslået ved forlig, dom, betalingspåkrav påtegnet af fogedretten » ; prêt bancaire 10 ans | forældelsesloven §§ 3, 5, 6, eli/lta/2015/1238 |
| DK retsafgift | « For betalingspåkrav betales 750 kr. » (forfait, sans palier) ; udlæg 750 ; auktion 1.500 + 1.500 | lov 425/2021 §§ 12, 13, 16, 17 |
| DK gældssanering | « Afdragsperioden udgør 3 år » ; dette d'études « højst … 6 år » | konkursloven § 216 stk. 4, eli/lta/2024/1162 |
| DK betalingspåkrav (affirmations sans chiffre) | påtegning = « samme bindende virkning som en dom » (§ 477 e stk. 3) ; objection → procès sur la base du påkrav (§ 477 f) ; « Fogedretten træffer bestemmelse om betaling af omkostninger » (§ 503) | retsplejeloven, eli/lta/2025/1298 |
| DK lønindeholdelse | « Har du gæld til det offentlige, kan vi trække i din løn … Det kalder vi lønindeholdelse. » | gaeldst.dk/borger/forstaa-gaeld/vi-kan-traekke-en-del-af-din-indkomst |
| FI viitekorko | 2026, 1.1.–30.6 et 1.7.–31.12 : viitekorko 2,50 ; viivästyskorko 9,50 | Suomen Pankki, tableau « Korkolain mukainen viitekorko ja viivästyskorot » (CSV du rapport) ; korkolaki 4 § et 12 § (@20200576) |
| FI velkaneuvonta | « Talous- ja velkaneuvonta on asiakkaille maksutonta. » | laki 813/2017 1 § (consolidé au 15.12.2023) |
| FI perintäkulut | 5 € ; 14 / 24 / 50 € ; plan 20 / 30 / 50 € ; 60 / 120 / 210 € ; 51 € ; 14 jours ; contestation = arrêt du recouvrement (4 b §) | laki 513/1999, **dernière version @20220299** (consolidée au 29.4.2022), identique à la version 2018 lue à la construction |
| FI maksuhäiriömerkintä | 2 ans, 3 ans, 1 mois après paiement, 5 ans (faillite), 3 mois (programme caduc) | luottotietolaki 18 §, **version @20260041** (consolidée au 16.1.2026) |
| FI loi 41/2026 | Modifie 13 § 5 mom. et 19 § 6 mom. (information du débiteur à la première inscription ; avis en cas de refus de crédit) ; en vigueur le 20.11.2026. Ne change aucune durée affichée. | opendata.finlex.fi …/act/statute/2026/41 |
| FI vanhentuminen | 3 ans (4 §) ; 5 ans après jugement (13 §) | laki 728/2003 @20160324 : c'est la dernière version de l'API |
| FI affirmations sans chiffre | lisäsuoritukset (35 a §) ; obstacles du 10 § ; tietosuojavaltuutettu (luottotietolaki 35 §) | laki 57/1993 @20220389 ; luottotietolaki |
| FI suojaosuus | « In 2026 … € 33.03 … and € 9.65 per day » ; 990,90 € / 1 280,40 € | ulosottolaitos.fi (relu) |
| SE prisbasbelopp | « 59 200 kronor … för år 2026 » ; « 59 600 kronor … för år 2027 » | SFS 2025:872 et SFS 2026:1779, data.riksdagen.se (la source du JSON pointe maintenant sur l'ordonnance) |
| NO affirmations sans chiffre | innbo insaisissable (dekningsloven § 2-3 a) ; contrôle par Datatilsynet (kredittopplysningsloven §§ 28, 29) ; nouvelle betalingsoppfordring après six mois (inkassoloven § 11) ; 4 ans de plus si nouveaux rettslige skritt (§ 22) ; un mois après stevning ; > 8 ans « helt særegne tilfeller » ; oppgjørsdag à trois mois de la présentation du bud (tvangsfullbyrdelsesloven § 11-27) | lovdata.no |

### Corrigé

- FI velkajärjestely, exemple d'obstacle : « ilmeisen kevytmielistä » (ancienne rédaction) → « piittaamatonta ja vastuutonta » (10 § 7 kohta en vigueur), fi et en.
- NO tvangssalg : l'enchère est tenue par « namsmyndigheten » (mot de la loi, § 11-12), pas « namsfogden ».
- NO pied de page : citait domstol.no, regjeringen.no et Finanstilsynet, qui ne sont la source d'aucun chiffre → « lover og forskrifter på lovdata.no ».
- Accueil anglais : la phrase « Every figure … was read » précise maintenant la version (novembre 2026) et dit que, là où une règle n'a pas pu être lue, la page le dit et ne donne pas de chiffre. Elle est vraie après cette relecture : plus aucun chiffre affiché n'a le statut « extrait ».
- `pays-fi.json` : trois statuts « extrait » → « lu » ; lien du viitekorko vers le tableau de Suomen Pankki.
- Textes nb, da, fi relus comme par un natif (trois relecteurs séparés) : 106 corrections nb (dont « oversatt » pour « oversittet », « Start » → « Forside », « netto lønn » → « nettolønn »), 76 da (jargon de retsplejeloven : « tilsige », « fredet », « fordring » → « indkalde », « beskyttet », « krav »), 54 fi (génitifs manquants après un montant, « 1 vuotta »). Les pages de service de chaque langue parlent bien du bon pays et de la bonne monnaie.

### Retiré

- DK page RKI : le développé du sigle « Ribers Kredit Information », ajouté de mémoire par le relecteur, est retiré (non lu).

### Reste à relire par un humain

- DK : effacement RKI après paiement (vilkår de Datatilsynet, toujours non lu : la page le dit) ; påkravsskrivelse de 10 jours (inkassoloven, non lue).
  Lu ce soir mais pas encore écrit dans la page : objection à un betalingspåkrav « inden 14 dage fra forkyndelsen » (§ 477 e), plafond de 100.000 kr. (§ 477 a) — la page dit « le délai indiqué dans le påkrav », ce qui reste exact.
- DK : une loi modificative postérieure à une version consolidée « Valid » ne peut pas être listée sans le moteur de recherche de retsinformation (l'API interne a été refusée par le classifieur) ; renteloven est consolidée en 2014.
- NO : « Stortinget vedtok en ny inkassolov i mai 2026 » — lu à la construction, pas relu ce soir.
- Minis `dk-rki` : « fire uger » et « Fem år » écrits en lettres dans la note (conformes aux paramètres, mais ne suivraient pas un changement).
- Un vrai locuteur natif reste souhaitable pour nb, da, fi (les trois relecteurs sont des agents) ; ton encore juridique en nb.
- Le widget n'embarque que l'outil suédois (titré « Swedish debt calculator », cohérent).
- Slugs renommés : `/sv/om-oss-metod/` (H1 « Metod och källor »), `/sv/integritetspolicy/`, `/da/kontakt-om-os/` (H1 « Om Nordic Debt Calc ») se lisent bien ; un Danois écrirait plutôt `om-os`. Les liens de pied de page mènent aux bonnes pages (vérifié dans le HTML).

## Ce qui reste

- **À relire sur la source** : fait le 2026-11-26 (nuit), voir « Relecture avant test » ci-dessus ; ce qui reste y est listé.
- **2027** : rien de publié n'a été trouvé pour NO (rettsgebyr proposé seulement), DK (rådighedsbeløb), FI (suojaosuus, viitekorko), SE
  (normalbelopp). Aucune valeur 2027 n'est affichée hors prisbasbelopp SE. À guetter fin novembre – décembre.
- Testeurs naïfs, `check:navigateur`, captures, vérification de l'icône à l'œil : reportés (brief). Le widget n'embarque que l'outil suédois.
- Les textes nb, da et fi ont été relus par trois agents relecteurs (voir ci-dessus), pas par un humain.
- Registre `_trame/icones-drapeau.txt` : ligne `nordicdebtcalc.com se ND` inchangée (le brief interdit de l'éditer).

### Finlande — paramètres (lus le 2026-11-26 soir, sauf mention)

| Paramètre | Valeur | Source |
|---|---|---|
| Suojaosuus 2026 | 33,03 €/jour + 9,65 €/jour par personne à charge ; mois de 30 jours (990,90 € seul) | ulosottolaitos.fi (lu) |
| Saisie sur salaire | ≤ P : rien ; P–2P : 2/3 de l'excédent ; 2P–4P : 1/3 du salaire ; > 4P : 1/3 de 4P + 4/5 du surplus, ≤ 1/2 | ulosottolaitos.fi (lu) ; les 4 exemples officiels sont des tests du moteur |
| Vapaakuukaudet | après 1 an ; 3 par an d'office (tulorajaulosmittaus) ; 1 par an d'office (1/3) | ulosottolaitos.fi (lu) |
| Taulukkomaksu | 2,50 … 210 € selon le montant perçu ; käsittelymaksu 10 / 5 € ; tilitysmaksu 1,45 % | asetus 35/1995 §§ 2, 3, 3 a (lu sur opendata.finlex.fi, version 2021) |
| Velkajärjestely | 3 ans ; 5 ans (accordé malgré un obstacle / libération totale) ; ≤ 10 ans si logement gardé ; + 2 ans créancier particulier | laki 57/1993 §§ 9, 10, 30, 31 a, 32 (lu sur opendata, texte consolidé au 27.6.2025) |
| Perintäkulut (consommateur) | muistutus 5 € ; maksuvaatimus 14 / 24 / 50 € ; plan 20 / 30 / 50 € ; pidennys 5 € ; **total 60 / 120 / 210 € ; 51 € si directement exécutoire** ; 14 jours entre les lettres | laki 513/1999 §§ 5, 10 a, 10 b, **10 d** (lu sur opendata, version 2018 ; dernière modification listée : 299/2022) |
| Maksuhäiriömerkintä | créancier / reconnue : 2 ans ; autorité, ulosotto : 3 ans au plus ; **1 mois après l'information du paiement** ; faillite 5 ans | luottotietolaki 18 § dans la rédaction de la loi 331/2022, en vigueur le 1.12.2022 (lue sur opendata) |
| Vanhentuminen | 3 ans ; 5 ans après jugement ; définitive 20 ans (25 si créancier particulier) | laki 728/2003 §§ 4, 8, 10, 11, 13, 13 a (lu sur opendata, version 2016) |
| Viivästyskorko | viitekorko 2,5 % + 7 points = 9,5 % | korkolaki 4 § ; Suomen Pankki — **non relu ce soir** (statut « extrait » dans le JSON) |
| Velkaneuvonta gratuite | — | laki 813/2017 1 § — **non relue ce soir** |

Écarts avec le plan : le plafond total des perintäkulut est au **10 d §** (le plan disait 10 c §). finlex.fi ne se lit pas avec WebFetch
(application JavaScript) : lecture par l'API ouverte `opendata.finlex.fi/finlex/avoindata/v1/akn/fi/act/statute-consolidated/<année>/<n°>`,
dont les versions consolidées sont parfois anciennes (luottotietolaki arrêtée à 2020 : la loi modificative 331/2022 a été lue à part).

Non lu, donc non affiché (Finlande) : montants des « välttämättömät elinkustannukset » de la velkajärjestely (asetus du ministère) —
l'outil demande la valeur au lecteur et la page le dit ; suojaosuus 2027 ; viitekorko du 1.1.2027 ; HE 259/2026 (proposition) ; frais de
justice de la demande ; durée du titre exécutoire (15/20 ans). Affirmé sans relecture (connaissance générale) : exemples d'obstacles du
10 § (dette née d'un délit, endettement léger), lisäsuoritukset, conditions d'inscription d'un défaut (luottotietolaki 13 §), recours au
tietosuojavaltuutettu, interdiction de recouvrer une créance clairement contestée.

## Reprise du 2026-11-26 (soir) — Norvège construite

- **Norvège, nb + en** : 6 pages × 2 langues (namsmannen, gjeldsordning, inkasso, inkassoselskap, betalingsanmerkning, tvangssalg),
  accueil `/nb/` (mini `no-check`), pages de service nb activées (phrase « aucun cookie » ajoutée dans privacy nb, da, fi).
  Moteur `src/lib/engine/no.ts` + `no.test.ts` (8 tests), paramètres `src/data/pays-no.json`, 7 minis `src/lib/minis/no-*.ts`.
- **Résultats après la Norvège** : build 50 pages ; vitest 135/135 ; `npm run check:statique` code 0.
- `scripts/sources-primaires.txt` créé : `lovdata.no` déclaré source primaire (check-seo ne le connaissait pas ; c'est le mécanisme
  prévu par `sources_officielles.py`, le contrôle n'est pas modifié).
- **Reste (à ce stade)** : Danemark (da + en), Finlande (fi + en), puis comparaison des 4 pays sur `/en/` (l'accueil anglais dit encore que la
  Norvège n'est pas couverte tant que cette étape n'est pas faite). Un agent neuf reprend avec `reports/BRIEF-PAYS.md` et imite `src/content/no/`.

### Norvège — paramètres (tous lus sur lovdata.no le 2026-11-26)

| Paramètre | Valeur | Source |
|---|---|---|
| Livsopphold (depuis le 1.7.2026) | enslig 11 388 ; gift/samboende 9 644 ; forsørger ektefelle 19 288 ; enfants 3 645 / 4 835 / 6 102 / 7 020 kr ; logement en plus ; satser fravikelige | forskrift 2014-06-13-724 §§ 2–4 (mod. FOR-2026-06-24-1259) |
| Utleggstrekk | part au-delà du nécessaire ; ordre des créances ; délai de réponse ≥ 3 semaines ; namsfogden du domicile | dekningsloven §§ 2-7, 2-8 ; tvangsfullbyrdelsesloven §§ 7-3, 7-6 |
| Rettsgebyr 2026 | R = 1 345 kr ; utlegg 0,69 R ; tvangssalg løsøre 1,25 + 2,2 R ; bien immobilier (ch. 11) **1,1 + 6,3 R** | rettsgebyrloven §§ 1 (note), 14 |
| Gjeldsordning | 5 ans ; tvungen ≤ 10 ans (> 8 exceptionnel) ; standstill 4 mois ; nouvelle demande : 5 ans ; amendes et pensions payées en entier | gjeldsordningsloven §§ 1-3, 1-4, 3-4, 3-5, 4-2, 4-3, 4-8, 4-12, 5-2 |
| Inkasso | sats 750 kr ; purring/inkassovarsel 1/20 (38 kr arrondi) ; betalingsoppfordring 3/20 (113 kr) ; salær lett 0,25–7,2, tungt double après 28 jours ; + 1,5 sats si plan > 4 échéances ; ×1,5 hors consommateur | inkassoforskriften §§ 1-1 à 1-3, 2-1 à 2-4 |
| Délais d'inkasso | inkassovarsel et betalingsoppfordring ≥ 14 jours ; pas de frais si objections raisonnables | inkassoloven §§ 8–11, 17 |
| Forsinkelsesrente | 12,25 % depuis le 1.7.2026 ; standardkompensasjon 430 kr (B2B) | forsinkelsesrenteloven §§ 3, 3 a (notes de lovdata : forskrift 25.6.2026 nr. 1372) |
| Betalingsanmerkning | 4 ans ; plus utilisée dès le règlement ; + 4 ans si nouveaux rettslige skritt ; 1 mois après stevning ; préavis 14 jours | kredittopplysningsloven §§ 10, 11, 20–22, 24 |
| Tvangssalg | varsel 2 semaines ; 1 mois pour répondre ; oppgjør 3 mois ; bud ≥ 6 semaines ; objections 2 semaines ; anke 1 mois ; frais prélevés d'abord | tvangsfullbyrdelsesloven §§ 4-18, 11-3, 11-7, 11-12, 11-26, 11-27, 11-29, 11-34, 11-36 |

Écarts avec le plan : (1) le plan donnait 1,25 R + 2,2 R pour le tvangssalg ; c'est le tarif du løsøre (ch. 8). Pour un logement (ch. 11)
la loi dit 1,1 R + 6,3 R : la page affiche les deux. (2) Le tvangssalg d'un bien immobilier se demande au tingrett, pas au namsfogd.
(3) « Namsfogden » remplace « namsmannen » dans les lois depuis le 1.7.2026 (LOV-2026-06-19-45) : les pages gardent le mot-clé
« namsmannen » en titre et expliquent le changement.

Non lu, donc non affiché (Norvège) : taux de TVA (le salær « majoré de la TVA » est dit sans chiffre) ; forsinkelsesrente du 1er semestre
2026 (l'outil n'applique que le taux du jour) ; durée maximale d'un utleggstrekk ; gratuité de la demande de gjeldsordning ; rettsgebyr 2027
(proposé, pas adopté) ; date d'entrée en vigueur de la nouvelle inkassolov (« Kongen bestemmer » : dit tel quel). Affirmé sans relecture
ce soir (connaissance générale, à relire) : Datatilsynet autorité de contrôle de la kredittopplysningsloven ; insaisissabilité de l'innbo ordinaire.

## Reprise du 2026-11-26 (soir) — Danemark construit

- **Danemark, da + en** : 4 pages × 2 langues (gældssanering, RKI, inkasso, fogedretten), accueil `/da/` (mini `dk-check`), pages de
  service da activées. Moteur `src/lib/engine/dk.ts` + `dk.test.ts` (7 tests), `src/data/pays-dk.json`, 5 minis `dk-*.ts`.
- **Résultats après le Danemark** : build 64 pages ; vitest 150/150 ; `npm run check:statique` code 0.
- Changements hors pays : `ServicePage.astro` liste, sur une page méthode locale, les sources du pays de la langue seulement (les 4 pays
  restent sur `/en/method/`) — sinon check-unique jugeait `/da/metode/` trop proche de `/en/method/` ; slug da de « about » =
  `kontakt-om-os` (check-simulateurs ne connaît pas `om-os`) ; `retsinformation.dk` et `nationalbanken.dk` ajoutés à `scripts/sources-primaires.txt`.
- **Reste** : Finlande (fi + en), puis comparaison des 4 pays sur `/en/`.

### Danemark — paramètres (lus le 2026-11-26)

| Paramètre | Valeur | Source |
|---|---|---|
| Rådighedsbeløb gældssanering 2026 | 7 900 kr ; + 5 500 (ægtefælle/samlever) ; enfants 2 160 / 2 770 / 3 970 ; transport au-delà de 970 kr | BEK 1431/2025 (montants) lue avec BEK 1133/2022 §§ 3–6, 11 (à quoi ils s'appliquent) — retsinformation XML |
| Gældssanering | insolvable + amélioration durable ; 3 ans ; plus long pour garder le logement ; ≤ 6 ans si dette d'études ; gages exclus ; révocation § 229 ; demande gratuite | konkursloven §§ 197, 199, 205, 216 stk. 4, 229 ; borger.dk |
| RKI | privé : > 1 000 kr au même créancier + reconnaissance écrite ou action ; public : > 7 500 kr, préavis 4 semaines ; 5 ans ; gældssanering jamais transmise | databeskyttelsesloven §§ 16, 17, 20 stk. 3, 21 stk. 3 (LBK 289/2024) |
| Rykkergebyr / inkassogebyr | 100 kr × 3 au plus, 10 jours d'écart ; 100 kr | renteloven § 9 b (LBK 459/2014) |
| Inkassoomkostninger | bilag 1 (hors moms) 500 … 7 700 + 1 % ; bilag 2 (moms comprise) 350 … 5 100 + 0,67 % ; créances nées depuis le 1.7.2024 | BEK 719/2024 |
| Morarente | udlånsrente + 8 points : 9,75 % au 1.1.2026 (1,75 %), **10,00 %** au 1.7.2026 (2,00 %) ; intérêt dès l'échéance ou 30 jours après la demande | renteloven §§ 3, 5 ; flux XML officiel de la Nationalbank (udlånsrente : 1,75 % depuis le 6.6.2025, 2,00 % le 12.6.2026, 2,25 % le 11.9.2026) |
| Retsafgift | betalingspåkrav 750 ; udlæg 750 ; auktion 1 500 + 1 500 | retsafgiftsloven (lov 425/2021) §§ 12, 13, 16, 17 ; la loi 1793/2023 n'a modifié que le § 8 (lu) |
| Udlæg | foyer modeste protégé ; outils ≤ 3 000 kr ; salaire après 7 jours ; plan ≤ 10 mois ; udlæg sur meubles caduc après 1 an ; comparution, police | retsplejeloven (LBK 1298/2025) §§ 493, 494, 507, 509, 511, 525, 526 |
| Forældelse | 3 ans ; 10 ans si reconnaissance écrite / jugement ; prêt 10 ans | forældelsesloven §§ 3, 5, 6 — **lu par l'agent de recherche du matin, pas relu ce soir** |

À relire (Danemark) : les métadonnées de retsinformation donnent une date de fin à deux versions consolidées que j'ai lues — renteloven
LBK 459/2014 (fin 18.11.2025) et databeskyttelsesloven LBK 289/2024 (fin 22.3.2025). Une version consolidée plus récente existe donc ;
je n'ai pas pu la trouver sans moteur de recherche. Les montants affichés (100 kr, 1 000 kr, 7 500 kr, 5 ans, 8 points) viennent de ces
versions : à confirmer sur la version en vigueur. Les pages lient les versions lues.

Non lu, donc non affiché (Danemark) : vilkår de Datatilsynet (effacement RKI après paiement : la page dit qu'on n'a pas pu le lire) ;
barème de lønindeholdelse (dettes publiques) ; inkassoloven (påkravsskrivelse de 10 jours) ; délai et plafond du betalingspåkrav
(la page dit « le délai indiqué dans le påkrav ») ; kompensationsbeløb B2B ; rådighedsbeløb 2027 (bekendtgørelse non trouvée) ; morarente
au 1.1.2027 (dépendra de l'udlånsrente du 1.1 ; 2,25 % aujourd'hui, non projeté). Affirmé sans relecture (connaissance générale) : le
créancier avance la retsafgift et la réclame au débiteur ; le fogedret peut allouer des dépens ; betalingspåkrav non contesté = titre
pour udlæg, contestation = procès ordinaire ; recouvrement public par lønindeholdelse.

## Historique — « non construit » après la Suède (périmé : tout ce bloc est fait depuis, voir le haut du rapport)

- **Norvège (nb), Danemark (da), Finlande (fi)** : aucune page. Ces langues sont désactivées automatiquement par
  `LANGUES_ACTIVES` dans `src/i18n/routes.ts` : ni accueil, ni pages de service, ni hreflang, ni sélecteur de
  langue. Elles réapparaissent dès qu'un fichier `src/content/<pays>/*.ts` existe. Il faudra alors vérifier les
  textes nb/da/fi de `service.ts`, qui sont déjà écrits mais ne sont pas contrôlés, et en particulier la phrase
  « aucun cookie » des pages privacy nb/da/fi, qui manque.
- **Norvège** : les livsoppholdssatser au 1.7.2026 n'ont été vus que dans des extraits de recherche (11 388 / 19 288 /
  9 644 kr). regjeringen.no renvoie 403 à WebFetch, et `curl` a été refusé par le classifieur. Ces valeurs sont
  **NON LUES** et ne sont affichées nulle part.
- Les autres points DK/FI listés dans `prep-site` restent à lire. Il s'agit des points marqués EXTRAIT ou NON LU :
  vilkår Datatilsynet, morarente au 1.1.2026, retsafgift, suojaosuus, forsinkelsesrente.
- La comparaison des quatre pays sur `/en/` attend `synthese()` dans les moteurs no, dk et fi (la Suède l'a déjà).
- L'icône n'a pas été vérifiée à l'œil : le brief interdit les captures. La planche du §19.1 est à faire par l'éditeur.
- La ligne du registre `_trame/icones-drapeau.txt` reste `nordicdebtcalc.com se ND`, telle que new-site.py l'a
  écrite. Elle devrait passer à `propre`, mais le brief n'autorise pas cette écriture.

## Suède — paramètres sourcés (lus sur la source officielle)

| Paramètre | Valeur | Source |
|---|---|---|
| Inkasso : påminnelse / inkassokrav / plan / förseningsersättning | 60 / 180 / 170 / 450 kr | lag 1981:739, 4 § et 4 a § (riksdagen) |
| Dröjsmålsränta | referensränta + 8 pp, 2,00 % au 1.1 et au 1.7.2026 | räntelag 6 § ; Riksbanken |
| Normalbelopp 2026 | 6 243 / 10 314 kr ; enfants 3 336 / 4 004 / 4 672 / 5 339 kr | KFMFS (PDF Kronofogden) |
| Skuldsanering | 5 ans (7 au maximum ; F : 3) | skuldsaneringslag 34 § et 51 § |
| Betalningsföreläggande | 300 kr ; grundavgift 600 kr/an ; ≤ 14 jours ; 4 semaines | lag 1990:746, 25 § et 34 § ; förordning 1992:1094 |
| Betalningsanmärkning | 3 ans ; skuldsanering 5 ans (F : 3) ou fin du plan | kreditupplysningslag 8 § |
| Preskription | 10 ans / 3 ans (consommateur) | preskriptionslag 2 § |
| Prisbasbelopp 2027 | 59 600 kr | regeringen.se, communiqué du 24.9.2026 (lu). 2026 : 59 200 kr, déduit de « +0,7 % » et non lu en clair |

Valeurs non publiées : le normalbelopp 2027 (KFMFS 2027 pas encore paru au 26.11.2026) et le montant de la
redevance annuelle de skuldsanering, qui n'est pas dans la loi. Ni l'une ni l'autre n'est affichée.

## Défauts de la fabrique (à remonter dans `_trame`)

1. `_template/src/layouts/BaseLayout.astro` (vers la l. 52) : le hreflang émet `href=".../undefined"` pour une
   langue où la page n'existe pas. Correctif local : `LOCALES.filter((l) => alts[l])`.
2. Même fichier (vers les l. 146–151) : le sélecteur de langue pointe vers `undefined` pour les pages partielles.
   Correctif local : il ne garde que les langues présentes dans `alts`, ou dans `LANGUES_ACTIVES`.
3. `new-site.py` écrit `astro.config.mjs` comme si chaque page existait dans toutes les langues. Le sitemap listait
   donc des liens hreflang vides. Correctif local : `item.links` filtré sur `pair.paths[l]`.
4. `new-site.py` et `src/lib/format.ts` n'ont qu'une seule `CURRENCY` par site. Correctif local : `formatMoney`
   prend la monnaie en 4ᵉ paramètre ; `formatEcart` reste en monnaie unique.
5. Un seul personnage d'exemple par site : le test trame-2026-11-26 ne vérifie que la forme de l'objet. Contournement
   local : `exemple.valeurs` est indexé par pays.
6. Le `start_url` du manifeste écrit par `new-site.py` vaut `locales[0]`, sans tenir compte de la langue par défaut.
7. `gen-legal-pages` ne connaît ni sv, ni nb, ni da, ni fi. Les pages légales sont donc écrites à la main dans
   `src/content/service.ts`.
8. La regex SERVICE de `check-seo.py` (l. 54–105) et celle de `check-trame.py` (l. 55–85) ignorent le slug suédois
   `metod` : `/sv/metod/` était jugé comme un guide de 1 200 mots. Contournement : slug `om-oss-metod`.
   `check-trame` FOOTER_LINKS ignore aussi `integritet` (seul `integritetspolicy` passe) : slug renommé.
9. Le `DISCLAIMER` de `check-trame.py` accepte « does not replace » mais refuse « do not replace » (pluriel).
10. Les sous-agents par pays n'ont pas pu être lancés (« Concurrent subagent limit reached (20) »). C'est un défaut
    d'organisation : avec une seule session, un site de 4 pays ne tient pas.
11. `check-simulateurs.py` l. 32 (regex SERVICE) ne connaît pas le slug danois `om-os` (check-seo l. 100 et check-trame l. 74/97 le
    connaissent) : `/da/om-os/` était compté comme page de contenu sans simulateur. Contournement : slug `kontakt-om-os`, puis
    check-motcle (qui a encore une autre liste) a exigé le terme du titre dans un H2. Quatre contrôles, quatre listes de slugs de service.
12. `scripts/sources-officielles.txt` ignore lovdata.no, retsinformation.dk, nationalbanken.dk, ulosottolaitos.fi, suomenpankki.fi,
    kronofogden.se : un accueil nb avec 8 liens vers Lovdata était jugé « 0 source officielle ». Corrigé par `scripts/sources-primaires.txt`.
13. `check-unique.py` : les pages « méthode » de deux langues se ressemblaient à 49 % à cause de la liste des sources retombant sur le
    libellé anglais (`label[lang] ?? label.en`). Corrigé dans `ServicePage.astro` (sources du pays de la langue seulement).
14. `check-regles.py` règle « trame » : l'accueil est comparé aux builds locaux des autres sites, dont nordicestatecalc.com qui a copié
    cette ossature (61 % de blocs communs, seuil 60) ; le résultat change d'une minute à l'autre selon l'état du voisin. Corrigé en
    donnant à l'accueil anglais une structure propre (ol, h3, listes par pays) ; le voisin devra faire de même.
15. `check-trame.py` refuse 6 FAQ sur une page « secondaire » (3 à 5) alors que le brief et `content.test.ts` en acceptent 4 à 8.
16. finlex.fi (nouveau site) et retsinformation.dk sont des applications JavaScript : WebFetch n'y lit que le menu. Voies qui marchent :
    `retsinformation.dk/eli/lta/<année>/<n°>/xml` et l'API `opendata.finlex.fi` ; à écrire dans le brief des agents.
17. `_template/scripts/check-url-propre.mjs` (l. ~95, boucle des pages) : un seul onglet pour tout le sitemap ; après
    « Page crashed » ou « frame was detached » (mémoire saturée sous la file du verrou), l'onglet mort fait échouer toutes les
    pages suivantes, et le second essai réutilise le même onglet. Contournement local : `page` recréé après tout échec.
    check-contraste, check-saisie et check-layout ont la même forme (non touchés, ils sont passés).
18. `captures.mjs` signale « écran inchangé » (et sort à 1) quand on tape la valeur déjà proposée par défaut : le cas Pekka
    (1 personne à charge = valeur d'avance) a dû être tapé sans ce geste.
19. Le texte d'exemple sous un mini et les libellés « Ditt val / Glöm det » viennent de la trame : les trois testeurs les relèvent.
