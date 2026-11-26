# nordicdebtcalc.com — rapport de construction

État au 2026-11-26 20:30, commit `a047260` (local, aucun remote).

## Construit

- **Suède complète, sv + en** : 8 pages × 2 langues (inkasso, inkassobolag, inkassokrav, betalningsföreläggande,
  löneutmätning, skuldsanering, betalningsanmärkning, skuldebrev), chacune avec son mini-outil.
- Accueils `/sv/` (mini `se-check`) et `/en/`. L'accueil anglais ne couvre que la Suède : il dit en clair que la
  Norvège, le Danemark et la Finlande ne sont pas encore couverts, sans donner de chiffre pour eux.
- Pages de service sv + en (about, method, terms, privacy, cookies). Page `/en/widget/` et iframe `/embed/sweden-debt/`.
- Icône propre (plein cadre marine, triangle jaune, « kr » blanc), `gen-icons.mjs` lancé. Copie dans
  `_trame/icones-propres/nordicdebtcalc.com.svg`. Les anciens fichiers sont gardés dans `reports/icone-avant/`.
- **Résultats** : build 32 pages, sans erreur ; vitest 115/115 ; `npm run check:statique` sort en code 0.

## Non construit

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

## Paramètres sourcés (lus sur la source officielle)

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
