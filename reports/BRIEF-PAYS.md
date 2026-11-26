# Brief commun aux agents « pays » — nordicdebtcalc.com (site 13, dettes nordiques) — 2026-11-26

Site Astro multi-pays dans `~/Documents/GitHub/a-publier/Mottalib-10M/nordicdebtcalc.com` (abrégé SITE). Une page de contenu
existe dans la langue de SON pays (`local`) ET en anglais (`en`). Monnaie du pays (SEK, NOK, DKK, EUR) partout.

## À lire d'abord (court)
- Plan et paramètres sourcés : `SITE/reports/PLAN-PAGES.md` (ta section pays + la ligne de chaque page : question, outil, textes).
- La page modèle, à imiter en structure et en ton : `SITE/src/content/se/inkasso.ts`, son mini `SITE/src/lib/minis/se-inkasso.ts`,
  son moteur `SITE/src/lib/engine/se.ts` + `se.test.ts`, ses paramètres `SITE/src/data/pays-se.json`.
- Types : `SITE/src/lib/guide-types.ts` (PageDef, HomeDef, Synthese, Helpers), `SITE/src/lib/mini-types.ts` (MiniSpec, MiniInput :
  `choisir`, `avance`, `showIf`, `verdict`, `sources`, `details`), `SITE/src/lib/minis/_kit.ts`, `SITE/src/lib/pays.ts`.
- Personnage d'exemple UNIQUE du site : `SITE/src/data/params-2026.json` → `exemple` (ne le modifie pas) ; tes outils partent de
  `EX.<pays>.netPay / housing / adults / children / childAge / debt`, et leur `exemple` passe par `exemple(l, suite)` de `_kit`.

## Tes fichiers (n'écris QUE ceux-ci ; jamais d'autre fichier du site, jamais `_trame/`)
1. `src/data/pays-<p>.json` : tous les paramètres de ton pays, chacun avec `src` (clé de `sources`), et `sources` : `{ url, label: { <langue>, en }, statut: "lu" | "extrait" }`. 2026 et 2027 seulement si publiés (une proposition n'est pas une loi : `null` ou absent).
2. `src/lib/engine/<p>.ts` (fonctions pures, valeurs lues dans le JSON, jamais en dur) + `src/lib/engine/<p>.test.ts` (cas de
   référence officiels quand il y en a, bornes). Exporte aussi `synthese(jour: string): Synthese` (voir guide-types.ts) pour la
   comparaison des quatre pays de l'accueil anglais.
3. `src/lib/minis/<p>-<sujet>.ts` : un mini-outil par page (+ un pour l'accueil, `<p>-check`). Chaque outil répond à SA question
   (aucun doublon d'un autre outil). Pas de date « du jour » calculée côté client autrement que par `BUILD_TODAY` (lib/today.ts).
   Une date saisie : champs mois + année (options) ou durée en jours/mois. Choix décisif de 2 à 5 options : `choisir: '<invite>', def: 0`
   + options aux valeurs ≠ 0 (rendu en boutons). Oui/non, éligible, procédure : `verdict: true`. Citations de loi JAMAIS dans
   `rows`/`head` : dans `sources` (repli). Montants retenus d'une page à l'autre : `remember: 'ndc-<p>-<champ>'`.
4. `src/content/<p>/<slug-ascii>.ts` : une page par ligne du plan, id = `<p>-<nom du fichier>`, `rubrique` parmi relief / enforcement /
   fees / records (voir plus bas), `local` + `en`.
5. `src/content/home/<p>.ts` : `export default defineHome({...})` — accueil de la langue (`/sv/`, `/nb/`, `/da/`, `/fi/`) : outil
   « quelle procédure me concerne ? » (mini `<p>-check`, qui combine les moteurs : reste après saisie, plan possible ?, frais max),
   texte ≥ 900 mots au total (intro + résumé + corps + FAQ), au moins 3 liens `H.src(...)` vers des textes officiels dans le corps,
   liens `H.a('<id>', …)` vers chaque page du pays. Titre 50–60 caractères, description 150–160, comme les pages.

## Règles de contenu (rigueur d'avocat, MASTERFACTORY §17.4)
- Chaque chiffre vient d'une source officielle lue (URL dans `sources`). Le plan marque LU / EXTRAIT / NON LU : **relis toi-même sur la
  source (WebFetch) toute valeur EXTRAIT ou NON LU avant de l'afficher** ; si tu ne peux pas la lire, ne l'affirme pas (formule sans le
  chiffre, ou supprime l'élément) et note-le dans ton rapport. Aucun fait inventé. Les sites qui refusent la lecture automatique
  (regjeringen.no, politiet.no, finanstilsynet.no, datatilsynet) : essaie la version PDF, lovdata, ou une autre page officielle du même
  organisme ; sinon « non lu ».
- Aucun nombre ≥ 100 écrit en dur dans `src/content/**` : toujours `H.kr(H.P.…)`, `H.num(...)`, `H.pct(...)`, moteur `H.M.…`.
- Chaque page : `title` 50–60 caractères, terme-clé (la requête locale : « Skuldsanering », « Namsmannen »…) en tête, puis l'année ou le
  pays ; jamais le pays ni « Calculator/Räknare » en premier mot. `description` 150–160. `resume` = UN paragraphe ≥ 120 mots qui
  répond à la question avec les chiffres du moteur. FAQ 4 à 8, réponses 40 à 90 mots, questions jamais répétées dans le site (en
  anglais, nomme le pays dans la question). Total ≥ 600 mots par texte. `body` = texte de fond (h2, tableau `H.table`, liens
  `H.src`), il est replié à l'écran.
- Texte vraiment propre au pays : les pages anglaises de pays différents sur le même thème (inkasso SE / NO / DK) ne doivent pas se
  ressembler (≤ 30 % de similarité, contrôlé). Termes locaux expliqués en anglais (« Kronofogden, the Swedish Enforcement Authority »).
- Pas de mots de position (above, below, ovan, nedan, ovenfor, nedenfor, yllä, alla, ci-dessus…) : dis « la räknaren », pas « räknaren nedan ».
- Pas de lien vers d'autres sites du portefeuille, pas de marque d'agence de recouvrement, pas de promesse, pas de conseil individuel.
- Un seul personnage d'exemple : quand le texte donne un exemple chiffré, il part de `H.ex` (le personnage) et du moteur.

## Vérifier (toi-même, avant de rendre)
- `cd SITE && npx vitest run src/lib/engine/<p>.test.ts` vert ; `npx vitest run src/content -t <p>-` vert pour TES pages (l'échec
  « liens internes » sur des pages d'autres pays pas encore écrites n'est pas à toi ; tes `related` ne citent que des pages de ton pays
  ou `se-inkasso`).
- **Ne lance PAS** `npm run build`, `astro build`, `npm run check*`, Playwright ni Chrome : l'agent principal construit le site.
- `npx tsc --noEmit` n'est pas exigé.

## Rapport (court, en français)
Fichiers écrits ; pour chaque paramètre affiché : valeur, source, statut (lu / extrait / non lu) ; ce que tu as relu toi-même sur la
source et ce que tu n'as pas pu lire (donc pas affiché) ; 2027 publié ou non ; doutes juridiques.
