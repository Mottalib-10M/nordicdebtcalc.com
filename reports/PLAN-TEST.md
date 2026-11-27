# nordicdebtcalc.com — plan de test (testeurs naïfs)

Écrit le 2026-11-26 après la relecture. Rien n'a encore été vu dans un navigateur : ce plan est à exécuter tel quel, puis
deux ou trois captures (dont celles des cas) sont à relire à l'œil avant de lancer les testeurs.

## Réglages

- Port : **6431** (`npm run build && npm run preview`, écoute sur `127.0.0.1:6431`).
- `--site=nordicdebtcalc.com` (obligatoire).
- **Un passage de captures par langue** : le site a 5 langues, et `captures.mjs` prend d'abord les pages de la langue `--langue`.
  Cinq passages, cinq dossiers : `--langue=sv-SE`, `--langue=nb-NO`, `--langue=da-DK`, `--langue=fi-FI`, `--langue=en-GB`.
  Les trois testeurs d'un passage lisent la langue de ce passage (le senior aussi).
- Commande type (sous le verrou, après les contrôles navigateur) :
  `bash ~/Documents/GitHub/_trame/test-naif/check-puis-captures.sh <site> 6431 <dossier> --langue=sv-SE --site=nordicdebtcalc.com <chemins…>`

## Gestes (lus dans le HTML produit)

- Champs de nombre : `taper=#outil-<mini>-<champ>=<valeur>` sur une page de contenu, `taper=#accueil-<mini>-<champ>=<valeur>` sur un accueil.
- Choix sans valeur d'avance : boutons, `cliquer=[data-boutons] button:nth-of-type(N)` (le résultat reste en attente tant qu'aucun n'est choisi).
- Choix avec valeur d'avance : `<select>`, geste `choisir=#outil-<mini>-<champ>=<valeur>` ; ils sont dans le repli
  « Ändra andra uppgifter / Endre andre opplysninger / … » : ouvrir d'abord avec `ouvrir=[data-repli]`.
- Chaque page a sa capture « -replis » (tout ouvert) faite par le script.

## Passage 1 — suédois (`--langue=sv-SE`) : le cœur de cible, 45 ans

Persona : Maria, 45 ans, vendeuse à Västerås, à l'aise avec son téléphone, ne connaît rien au droit. Elle vient de recevoir une lettre
de Kronofogden annonçant une löneutmätning. Elle vit seule avec deux enfants de 11 et 14 ans, 23 500 kr net, loyer 9 200 kr.
Sa question : « combien me restera-t-il chaque mois ? »

```
/sv/ /sv/loneutmatning/ /sv/inkasso/ /sv/skuldsanering/ /sv/om-oss-metod/ /sv/integritetspolicy/
--neuf '/sv/loneutmatning/|taper=#outil-se-loneutmatning-netto=23500|taper=#outil-se-loneutmatning-boende=9200|ouvrir=[data-repli]|taper=#outil-se-loneutmatning-barn=2|taper=#outil-se-loneutmatning-alder=11'
```

Attendu (à vérifier sur la capture, pas à dire aux testeurs) : förbehållsbelopp = 6 243 + 2 × 4 672 + 9 200 = 24 787 kr, supérieur au
salaire : rien n'est saisi. Le champ « Barnens ålder » n'accepte qu'un âge pour tous les enfants : c'est une limite de l'outil à noter si le
testeur la relève (l'enfant de 14 ans tombe dans la même tranche 11–14 ans, le résultat est juste ici).

## Passage 2 — norvégien (`--langue=nb-NO`) : le jeune pressé, 24 ans

Persona : Jonas, 24 ans, livreur à Bergen, très à l'aise avec les apps, ferme la page s'il ne comprend pas en quelques secondes.
Il a oublié une facture de salle de sport de 4 800 kr, échue depuis 75 jours ; il a reçu une betalingsoppfordring d'un inkassoselskap
après un rappel payant. Sa question : « combien peuvent-ils me réclamer au maximum ? »

```
/nb/ /nb/inkasso/ /nb/inkassoselskap/ /nb/betalingsanmerkning/ /nb/namsmannen/
--neuf '/nb/inkasso/|taper=#outil-no-inkasso-krav=4800|taper=#outil-no-inkasso-dager=75|cliquer=[data-boutons] button:nth-of-type(1)'
```

Le bouton 1 est « Betalingsoppfordring mottatt », le 2 « Mer enn 28 dager over fristen ». Le repli garde 1 rappel payant (valeur d'avance).
Sur la capture, vérifier que le résultat n'est plus « Velg trinn ».

## Passage 3 — finnois (`--langue=fi-FI`) : le senior méfiant, 61 ans

Persona : Pekka, 61 ans, magasinier à Tampere, téléphone pour WhatsApp et la météo, lit lentement le finnois, se méfie de tout ce qui
demande un e-mail, ne comprend pas les sigles. Une dette de 6 400 € est partie à l'ulosotto ; il gagne 1 850 € net et sa femme est à sa
charge. Sa question : « combien va-t-on me prendre sur ma paie, et pendant combien de temps ? »

```
/fi/ /fi/ulosotto/ /fi/velkaneuvonta/ /fi/maksuhairiomerkinta/ /fi/tietosuoja/ /fi/tietoa/
--neuf '/fi/ulosotto/|taper=#outil-fi-ulosotto-netto=1850|taper=#outil-fi-ulosotto-huollettavat=1|taper=#outil-fi-ulosotto-velka=6400'
```

Attendu : suojaosuus 30 × (33,03 + 9,65) = 1 280,40 € ; retenue = 2/3 × (1 850 − 1 280,40) = 379,73 € par mois.

## Passages 4 et 5 — danois et anglais (mêmes trois profils, cas à taper)

- `--langue=da-DK`, cas : Mette, 45 ans, dette de 12 000 kr échue depuis 90 jours chez un inkassobureau, 3 rykkere :
  `--neuf '/da/inkasso/|taper=#outil-dk-inkasso-fordring=12000|taper=#outil-dk-inkasso-dage=90|cliquer=[data-boutons] button:nth-of-type(1)'`
  (bouton 1 « Inkassobureau eller advokat », bouton 2 « Kreditor selv »). Pages : `/da/ /da/inkasso/ /da/rki/ /da/fogedretten/ /da/gaeldssanering/ /da/kontakt-om-os/`.
- `--langue=en-GB` : l'accueil `/en/` (outil `en-compare` : un choix de pays en boutons, lire les ids dans le HTML avant d'écrire le geste),
  puis `/en/sweden/wage-garnishment/`, `/en/norway/…`, `/en/denmark/…`, `/en/finland/ulosotto-wage-garnishment/`, `/en/widget/`, `/en/method/`.
  Persona du cas : un Britannique de 45 ans installé à Stockholm, mêmes valeurs que Maria sur `/en/sweden/wage-garnishment/`
  (les ids du mini sont les mêmes, `#outil-se-loneutmatning-…`).

## À dire aux testeurs (consigne)

- Quelles captures sont leur cas, et les valeurs tapées (celles ci-dessus).
- Les pages longues sont coupées après 6 écrans (12 pour l'accueil).
- Avant le site, la personne n'a vu que le résultat Google (titre + description de la page de son cas).

## Points à regarder à l'œil sur les captures avant de lancer

- L'en-tête tient-il à 1 024 px dans les 5 langues (les libellés fi sont longs) ?
- Le sélecteur de langue d'une page danoise ne propose que da et en (les pages n'existent pas dans les autres langues).
- L'icône (planche §19.1) n'a jamais été vue.

## Tour 02 (2026-11-27, après portage du correctif D) — gestes mis à jour

- Les Oui / Non et les listes de 5 options au plus sont des boutons `[data-boutons] [data-choix=<valeur>]` (plus de `<select>`).
  Quand une page a deux groupes de boutons aux mêmes valeurs (nb/inkasso : étape 1/2 et purringer 0/1/2), choisir par le texte :
  `cliquer=[data-boutons] button:has-text("…")`.
- `barn`, `alder`, `vuxna` (sv löneutmätning) sont `decisif` : hors du repli, plus de `ouvrir=[data-repli]`.
- Chaque persona commence dans SA langue : `--neuf=<langue-PAYS>` en tête de son bloc (le parcours ne passe pas par `/`) ;
  le bloc contient son cas, puis l'accueil et deux pages de sa langue (c'est son lot, `lot-testeur-K.txt`).

```
--langue=sv-SE --site=nordicdebtcalc.com
--neuf=sv-SE '/sv/loneutmatning/|taper=#outil-se-loneutmatning-netto=23500|taper=#outil-se-loneutmatning-boende=9200|taper=#outil-se-loneutmatning-barn=2|taper=#outil-se-loneutmatning-alder=11' /sv/ /sv/skuldsanering/ /sv/om-oss-metod/
--neuf=nb-NO '/nb/inkasso/|taper=#outil-no-inkasso-krav=4800|taper=#outil-no-inkasso-dager=75|cliquer=[data-boutons] button:has-text("Betalingsoppfordring mottatt")' /nb/ /nb/inkassoselskap/ /nb/betalingsanmerkning/
--neuf=fi-FI '/fi/ulosotto/|taper=#outil-fi-ulosotto-netto=1850|taper=#outil-fi-ulosotto-velka=6400' /fi/ /fi/velkaneuvonta/ /fi/tietoa/
```

Attendu : sv 0 kr en gros avec « Inget dras: lönen är lägre än förbehållsbeloppet », förbehållsbelopp 24 787 kr ; nb résultat chiffré
(plus « Velg trinn ») ; fi 379,73 € par mois (huollettavat = 1 déjà affiché, non retapé).

## Tour 03 (2026-11-27, après portage D3 + D4) — gestes

- Maria clique aussi « Nej, ensam » (`[data-choix="2"]`, seul groupe de boutons de la page) : elle vit seule.
- Mémoire « tout ou exemple » (D4) : Maria tape ensuite ses dettes (60 000 kr en tout) sur l'accueil, puis ouvre skuldsanering :
  salaire, loyer, enfants, âge et dettes viennent tous d'elle, la page doit montrer SON résultat (pas d'« Exempel »).
  Jonas (inkassoselskap : montant repris, jours d'exemple) et Pekka (accueil : dettes totales inconnues) doivent voir la page
  annoncée comme exemple, avec leurs valeurs reprises.
- Pekka retape huollettavat = 1 (déjà affiché ; avertissement seulement depuis D4) pour que la valeur soit retenue.

```
--langue=sv-SE --site=nordicdebtcalc.com
--neuf=sv-SE '/sv/loneutmatning/|taper=#outil-se-loneutmatning-netto=23500|taper=#outil-se-loneutmatning-boende=9200|taper=#outil-se-loneutmatning-barn=2|taper=#outil-se-loneutmatning-alder=11|cliquer=[data-choix="2"]' '/sv/|taper=#accueil-se-check-skulder=60000' /sv/skuldsanering/ /sv/om-oss-metod/
--neuf=nb-NO '/nb/inkasso/|taper=#outil-no-inkasso-krav=4800|taper=#outil-no-inkasso-dager=75|cliquer=[data-boutons] button:has-text("Betalingsoppfordring mottatt")' /nb/ /nb/inkassoselskap/ /nb/betalingsanmerkning/
--neuf=fi-FI '/fi/ulosotto/|taper=#outil-fi-ulosotto-netto=1850|taper=#outil-fi-ulosotto-huollettavat=1|taper=#outil-fi-ulosotto-velka=6400' /fi/ /fi/velkaneuvonta/ /fi/tietoa/
```
