# Synthèse : nordicdebtcalc.com, tour 02 (version testée : 6736e5a, correctif D porté)

Testeurs neufs (opus), lancés un par un, chacun parti dans SA langue sur un téléphone neuf (`--neuf=<langue-PAYS>`) avec son cas tapé :
1 Maria, 45 ans, Västerås (sv, löneutmätning, captures 01-05) ; 2 Jonas, 24 ans, Bergen (nb, inkasso, 06-09) ;
3 Pekka, 61 ans, Tampere (fi, ulosotto, 10-13). Menu capturé une fois (02, page suédoise).

| Testeur | Clarté | Facilité | Utilité |
|---|---|---|---|
| 1 | 8 | 7 | 6 |
| 2 | 8 | 7 | 7 |
| 3 | 8 | 8 | 7 |
| Moyenne | 8,0 | 7,3 | 6,7 |

Tour 01 : 7,0 / 6,7 / 7,3. Seuil : aucune note sous 6 (tenu), chaque moyenne à 7 ou plus : l'Utilité est à 6,7, **non validé**.

Consigne du brief : un seul tour, aucune correction après le tour. Chaque ligne est « non retenu pour ce tour » ; la raison dit ce qui serait à faire.

| Difficulté | Testeur(s) | Décision |
|---|---|---|
| Mémoire partielle entre pages : l'accueil et la page suivante reprennent le salaire (ou le montant) mais gardent les autres valeurs d'exemple (loyer 8 000, 1 enfant, dette 30 000 €, 20 jours) et affichent un résultat qui contredit le cas tapé (« 5 253 kr », « 8 vuotta ulosotossa », « 23 dager igjen ») | 1, 2, 3 | non retenu pour ce tour (un seul tour) ; à faire : retenir aussi loyer, enfants, dette (clés `remember` communes) ou taire le verdict tant qu'un champ reste à l'exemple |
| En-tête différent sur l'accueil et les pages de service (quatre codes de langue, pas de ☰) ; impression de page plus large que l'écran à l'accueil | 1, 2, 3 | non retenu pour ce tour ; à vérifier (check-layout à 0 sur 4 largeurs : la « bande » vient peut-être de la capture) ; ☰ sur toutes les pages |
| sv : 0 kr contredit la lettre de Kronofogden, rien ne dit quoi faire de l'écart ; « Nästa steg » (recalcul si changement) ne colle pas au cas 0 kr | 1 | non retenu pour ce tour ; à faire : `out.ensuite` propre au cas 0 kr, à tirer d'une source Kronofogden lue (aucun numéro de téléphone sans source) |
| nb : le maximum « s'il attend » (tungt salær) n'est pas chiffré sous le résultat ; doute sur la TVA du salær | 2 | non retenu pour ce tour ; à faire : ligne « høyst … kr etter 28 dager » (moteur existant), réponse TVA depuis la FAQ déjà sourcée |
| fi : durée de 20 mois sans les intérêts ni les mois libres ; taulukkomaksu « jokaisesta tilityksestä » non compris | 3 | non retenu pour ce tour ; à faire : libellé « Ulosottomaksu (taulukkomaksu) » ; le texte dit déjà que la durée le déduit et n'a pas les intérêts. Le rattachement du taulukkomaksu à la retenue n'est pas écrit sur ulosottolaitos.fi (vérifié le 27/11) : ne rien affirmer de plus |
| fi : « yhden lapsen huoltajan » dans l'exemple alors que la personne à charge est l'épouse | 3 | non retenu pour ce tour ; à faire : « yhden huollettavan » dans le résumé (persona unique du site = défaut de factory n° 5) |
| sv : un seul âge pour plusieurs enfants ; bouton « sambo » sans choix enfoncé avec « Exempel: Nej, ensam » | 1 | non retenu pour ce tour ; un âge par enfant = changement d'écran (maquette d'abord) ; boutons non enfoncés = choix de la trame D |
| nb : guide inkassoselskap « 1 200 / 2 400 kr i eksemplet » contre 600 / 1 200 au calcul ; cellule « Korteste frist » vide ; « tre ting » n'en cite qu'une | 2 | non retenu pour ce tour ; à corriger dans le texte (dire le montant de l'exemple, remplir la cellule) |
| fi velkaneuvonta : « tuomio » préréglé à Ei et prescription 2029 trompeuse pour une dette en ulosotto ; lien « Velkajärjestely → » après « velkaneuvonta on maksutonta » | 3 | non retenu pour ce tour ; à faire : `decisif` + aide sur « tuomio », lien libellé vers la page velkaneuvonta |
| Éditeur français, contact par e-mail seulement, logo « kr » sur un site en euros | 1, 3 | non retenu pour ce tour ; décision de marque laissée à l'éditeur |
