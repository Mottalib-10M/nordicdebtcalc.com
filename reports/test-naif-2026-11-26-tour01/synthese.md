# Synthèse : nordicdebtcalc.com, tour 01 (version testée : c28ecbe)

Testeurs neufs (opus), lancés un par un, chacun sur les pages de sa langue et son cas tapé sur un téléphone neuf :
1 Maria, 45 ans, Västerås (sv, löneutmätning, captures 01-08) ; 2 Jonas, 24 ans, Bergen (nb, inkasso, 09-14) ;
3 Pekka, 61 ans, Tampere (fi, ulosotto, 15-21).

| Testeur | Clarté | Facilité | Utilité |
|---|---|---|---|
| 1 | 7 | 6 | 7 |
| 2 | 7 | 7 | 7 |
| 3 | 7 | 7 | 8 |
| Moyenne | 7,0 | 6,7 | 7,3 |

Seuil de l'éditeur : aucune note sous 6 (tenu) et chaque moyenne à 7 ou plus. La Facilité est à 6,7 : **non validé**.

Consigne de l'éditeur : un seul tour, aucune correction après le tour. Chaque ligne est donc « non retenu pour ce tour » ; la raison dit ce qui serait « à corriger ».

| Difficulté | Testeur(s) | Décision |
|---|---|---|
| Le texte sous le résultat garde l'exemple du site (25 000 kr → 6 753 kr ; 30 000 kr → 31 842 kr ; 2 200 € → 613,07 €) et contredit le cas tapé | 1, 2, 3 | non retenu pour ce tour (un seul tour) ; à corriger : préfixer « Exempel / Eksempel / Esimerkki : » ou faire suivre le texte aux chiffres tapés |
| Accueil : la case résultat dit « Fyll i dina egna uppgifter för att se svaret » (sv, nb, fi) alors que des chiffres sont affichés juste dessous, et le texte déplié contredit le verdict (« Knappast » / « räcker inte ») | 1, 2, 3 | non retenu pour ce tour ; à corriger : afficher la durée de l'exemple et aligner texte et verdict |
| L'accueil ne mène pas à la question du visiteur (löneutmätning, inkasso, ulosotto) : les liens arrivent deux écrans plus bas ; cartes « Ulosotto / Ulosotto » sans phrase-action | 2, 3 | non retenu pour ce tour ; à corriger : 3 boutons-questions sous le titre de l'accueil (« Har du fått brev från Kronofogden? → ») |
| sv : résultat 0 kr sans la raison ; « Du behåller (förbehållsbelopp) 23 500 kr » alors que le förbehållsbelopp calculé est 24 787 kr (le montant est plafonné au salaire sans le dire) | 1 | non retenu pour ce tour ; à corriger : deux lignes « Förbehållsbelopp 24 787 kr » et « Lönen är lägre : inget dras », plus un lien « que faire de la lettre » |
| sv : les enfants sont dans le repli « (frivilligt, ifyllda med exempelvärden) » alors qu'ils changent le résultat ; un seul champ « Barnens ålder » pour plusieurs enfants ; « Det här antog vi » au-dessus des valeurs tapées | 1 | non retenu pour ce tour ; à corriger : sortir « Barn som bor hos dig » du repli, un âge par enfant, « Dina uppgifter » une fois modifié |
| Année affichée « 2 026 » (`H.num()` appliqué à l'année : 13 appels dans src/content, sv, no, dk) | 1 | non retenu pour ce tour ; à corriger : écrire l'année sans `H.num` (vérifié dans le code) |
| nb : « Salæret økes med merverdiavgift… avgiftspliktig virksomhet » rend le « høyst 5 559 kr » incertain ; « Lett salær » non expliqué | 2 | non retenu pour ce tour ; à corriger : afficher le maximum avec mva. à côté, « Lett salær (inkassoselskapets gebyr) » |
| nb : pas de coût du retard sous le résultat (la page inkassoselskap l'a) ; bouton « Mer enn 28 dager over fristen » ambigu ; tableau des salaires sans bornes « opptil » | 2 | non retenu pour ce tour ; à corriger : ligne « Betaler du ikke innen 28 dager etter fristen : høyst … » + lien, libellé « Over 28 dager etter fristen i betalingsoppfordringen » |
| fi : « taulukkomaksu… maksaa lisäksi » fait croire à 56 € en plus par mois, alors que la durée de 20 mois suppose les 56 € pris sur la retenue ; on ne sait pas si les vapaakuukaudet sont comptées ; « yhden lapsen huoltajan » alors que la personne à charge est l'épouse | 3 | non retenu pour ce tour ; à corriger après lecture de la source officielle (Ulosottolaitos) : dire d'où sort le taulukkomaksu et si la durée compte les mois libres ; « yhden huollettavan » |
| Exemple « ensamstående förälder med ett barn på 8 år » repris sur des pages où la famille ne joue aucun rôle (inkasso sv, inkassoselskap nb, velkaneuvonta fi) ; exemple skuldsanering à 0 % effacé | 1, 2, 3 | non retenu pour ce tour ; à corriger : un exemple propre à chaque page (personnage unique par site = défaut de factory n° 5) |
| « Ditt val / Valget ditt / Valintasi » et « Glöm det / Glem det / Unohda » incompris (rien n'a été « choisi ») | 1, 2, 3 | non retenu pour ce tour ; à corriger dans les libellés de la trame : « Dina siffror sparas bara i din telefon. Radera dem » |
| En-tête différent selon la page (langues sans ☰ sur l'accueil, EN + ☰ ailleurs), aucune indication de la langue en cours ; nb : trois noms pour la même autorité (namsmannen / utleggstrekk / namsfogden) | 1, 2, 3 | non retenu pour ce tour ; à corriger : ☰ sur toutes les pages, langue courante marquée |
| Éditeur à Clermont-Ferrand et nom anglais « Nordic Debt Calc » : doute sur qui est derrière | 1, 3 | non retenu pour ce tour ; décision de marque laissée à l'éditeur |
