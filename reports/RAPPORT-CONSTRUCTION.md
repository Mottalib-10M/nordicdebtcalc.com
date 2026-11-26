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

## Reprise du 2026-11-26 (soir) — Norvège construite

- **Norvège, nb + en** : 6 pages × 2 langues (namsmannen, gjeldsordning, inkasso, inkassoselskap, betalingsanmerkning, tvangssalg),
  accueil `/nb/` (mini `no-check`), pages de service nb activées (phrase « aucun cookie » ajoutée dans privacy nb, da, fi).
  Moteur `src/lib/engine/no.ts` + `no.test.ts` (8 tests), paramètres `src/data/pays-no.json`, 7 minis `src/lib/minis/no-*.ts`.
- **Résultats après la Norvège** : build 50 pages ; vitest 135/135 ; `npm run check:statique` code 0.
- `scripts/sources-primaires.txt` créé : `lovdata.no` déclaré source primaire (check-seo ne le connaissait pas ; c'est le mécanisme
  prévu par `sources_officielles.py`, le contrôle n'est pas modifié).
- **Reste** : Danemark (da + en), Finlande (fi + en), puis comparaison des 4 pays sur `/en/` (l'accueil anglais dit encore que la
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

## Non construit (état du premier passage, voir la reprise ci-dessus)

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
