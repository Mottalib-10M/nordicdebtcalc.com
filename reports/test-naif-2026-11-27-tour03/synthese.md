# Synthèse : nordicdebtcalc.com, tour 03 (version testée : 8bcbb5a, correctifs D3 + D4 portés)

Testeurs neufs (opus), lancés un par un, chacun parti dans SA langue sur un téléphone neuf avec son cas tapé :
1 Maria, 45 ans, Västerås (sv, löneutmätning puis ses dettes tapées sur l'accueil, captures 01-06) ; 2 Jonas, 24 ans, Bergen
(nb, inkasso, 07-12) ; 3 Pekka, 61 ans, Tampere (fi, ulosotto, 13-18). Menu capturé une fois par langue (02, 08, 14).

| Testeur | Clarté | Facilité | Utilité |
|---|---|---|---|
| 1 | 8 | 7 | 7 |
| 2 | 8 | 8 | 8 |
| 3 | 8 | 8 | 7 |
| Moyenne | 8,0 | 7,7 | 7,3 |

Tour 02 : 8,0 / 7,3 / 6,7. Seuil : aucune note sous 6, chaque moyenne à 7 ou plus : **validé**.

Consigne du brief : un seul tour, aucune correction après le tour. Chaque ligne est « non retenu pour ce tour » ; la raison dit ce qui serait à faire.

| Difficulté | Testeur(s) | Décision |
|---|---|---|
| sv : 0 kr contre la lettre de Kronofogden ; l'étape suivante répond mais en 8 lignes sous le détail | 1 | non retenu pour ce tour (un seul tour) ; à faire : une ligne courte sous le verdict, sans démarche nouvelle |
| sv : un seul âge pour deux enfants (11 et 14 ans) | 1 | non retenu pour ce tour ; un âge par enfant change l'écran : maquette d'abord |
| Valeurs reprises de la mémoire rangées sous « exempelvärden / Det här antog vi » ou citées dans « Eksempel for en enslig forelder… » (sv skuldsanering, nb inkassoselskap, fi accueil et velkaneuvonta) | 1, 2, 3 | non retenu pour ce tour ; libellé du repli = maquette AVANT-APRES-2 non validée ; phrase d'exemple à persona unique = défaut de factory n° 5 |
| sv : trois tons pour un même cas (« Går inte » à l'accueil, « 100 % skrivs av » sur skuldsanering) | 1 | non retenu pour ce tour ; à revoir dans les textes des deux outils |
| nb : phrase sur la TVA du salær qui fait douter du « høyst » | 2 | non retenu pour ce tour ; à faire : trancher depuis la FAQ déjà sourcée |
| nb : maximum après 28 jours non chiffré sous le résultat ; « Over 28 dager etter fristen » difficile à situer | 2 | non retenu pour ce tour ; à faire : ligne « høyst … kr etter 28 dager » (moteur existant) |
| nb : accueil sans résultat ni bouton EN visible (codes de langue dans le menu ☰) | 2 | non retenu pour ce tour ; accueil gardé tel quel (consigne) ; le ☰ est maintenant visible partout |
| fi : 20 mois sans intérêts ni mois libres ; deux montants « ce qui reste » ; taulukkomaksu compris comme un supplément | 3 | non retenu pour ce tour ; rattachement du taulukkomaksu non écrit sur la source lue : ne rien affirmer de plus |
| fi : « yhden lapsen huoltajan » alors que la personne à charge est l'épouse | 3 | non retenu pour ce tour ; « yhden huollettavan » dans le résumé |
| fi velkaneuvonta : « tuomio » préréglé à Ei, prescription 2029 trompeuse pour une dette en ulosotto | 3 | non retenu pour ce tour ; à faire : `decisif` + aide sur « tuomio » |
