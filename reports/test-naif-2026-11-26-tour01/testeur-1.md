# Test naïf : Maria, Västerås, löneutmätning (tour 01, pages suédoises 01 à 08)

J'ai ouvert dans l'ordre les 55 captures 01- à 08- et rien d'autre.

**En bref :** sur son propre cas (08), Maria obtient sa réponse en gros caractères : **« Kronofogden kan ta per månad 0 kr »** et **« Du behåller (förbehållsbelopp) 23 500 kr »**. Mais la page ne lui dit jamais *pourquoi* c'est 0, ni quoi faire de la lettre qu'elle vient de recevoir. Or cette lettre annonce justement une saisie. Et si elle n'avait pas ouvert le repli « frivilligt », le calcul aurait gardé « 1 barn, 8 år » et lui aurait donné un faux montant.

---

## 1. Concept

**Après 5 s, sur /sv/loneutmatning/ (là où mène son résultat Google)** : le titre **« Löneutmätning: hur mycket får du behålla? »** répond mot pour mot à sa question. Elle comprend tout de suite : « je tape mon salaire et mon loyer, on me dit ce qu'il me reste ». Le titre est clair et colle à ce que promettait Google.

**Après 5 s, si elle arrive par l'accueil (01)** : « Skulder: hur lång tid tar det… » parle de *combien de temps pour rembourser*. Ce n'est pas sa question. Le formulaire demande « Alla skulder tillsammans », un chiffre qu'elle ne connaît pas forcément. Le mot löneutmätning n'apparaît qu'en lien plus bas, dans le bloc « Kronofogden ». Elle peut croire qu'elle s'est trompée de site.

**Après 2 min** : elle comprend que c'est un ensemble de calculateurs sur les dettes en Suède (saisie, inkasso, skuldsanering), « oberoende: ingen advokat, ingen inkassobyrå, ingen provision ». C'est pour quelqu'un qui a des dettes ou qui a reçu un courrier. Le bénéfice concret, c'est un chiffre mensuel tout de suite, avec les montants officiels de 2026.

Une chose l'inquiète : l'éditeur est à « Clermont-Ferrand, France » (07), et le nom du site est en anglais, « Nordic Debt Calc ». Ça ne bloque pas, mais elle se demande qui est derrière.

## 2. « Tout le monde peut-il comprendre ? »

**Verdict : oui pour le chiffre, non pour ce qu'il veut dire.** La saisie est simple et le grand chiffre se voit tout de suite. Ça décroche à cinq endroits :
- le mot **förbehållsbelopp**, utilisé partout et jamais expliqué en une phrase simple près du résultat ;
- **« Barnens ålder (år) »** : un seul champ pour deux enfants. Elle tape 11 ou 14 ?
- **« Det här antog vi: »** (« voici ce que nous avons supposé ») reste affiché alors que ce sont ses propres valeurs ;
- le résultat **0 kr** n'est pas expliqué ;
- le texte sous le calculateur parle toujours de l'exemple (« ett barn på 8 år, 25 000 kr… 6 753 kr ») et jamais de son cas.

## 3. Parcours écran par écran

- **01-accueil-1 / suite1** : *Compris :* le principe « Skriv in din lön och dina skulder ». *Coince :*
  - le bloc résultat se contredit. Il affiche « Tid att betala allt med det du har över » puis **« Fyll i dina egna uppgifter för att se svaret. »**, juste au-dessus de « Över förbehållsbeloppet per månad **6 753 kr** » et « Knappast: du kan betala inom fem år ». Elle ne sait pas si un résultat est affiché ou non ;
  - « Kronofogden prövar själv om du är insolvent » : le mot « insolvent » est trop juridique pour elle ;
  - il n'y a pas de ☰ dans l'en-tête de l'accueil (EN NB DA FI à la place), alors que les autres pages en ont un.
- **01-accueil-suite2 / suite3 / suite4** : les blocs de liens « Kronofogden → Löneutmätning » sont clairs. C'est par là qu'elle trouverait sa page. Les questions fréquentes sont bien formulées : « Vad gör jag om jag får ett brev från Kronofogden? » est exactement sa situation, mais la réponse est cachée dans un repli tout en bas.
- **01-accueil-replis-1 à suite3** : deux problèmes.
  - Une contradiction avec l'écran du haut. Le texte dit « Med 150 000 kr i skulder räcker det inte på kort tid, och då kan skuldsanering bli aktuell », alors que le calculateur disait « Knappast: du kan betala inom fem år ».
  - Une coquille : **« under 2 026 »**, l'année est découpée comme un montant. Ça fait amateur.
- **02-menu-1** : clair et court (Kronofogden / Inkasso / Anmärkningar / Skuldsanering). « Löneutmätning » est trouvable en 1 tap. Les sous-titres comme « Löneutmätning och betalningsföreläggande » aident.
- **03-sv-loneutmatning-1 / suite1** : le meilleur écran. La question du formulaire est en gras, il n'y a que deux champs, et le résultat est énorme (« Kronofogden kan ta per månad **6 753 kr** »). Le détail « Du behåller / Normalbelopp för dig / för 1 barn / Boendekostnad som räknas » est lisible. *Coince :* l'exemple pré-rempli « 1 barn, 8 år » peut passer pour son résultat si elle ne lit pas la petite bannière grise « Exempel för… ».
- **03-…-suite2 à suite4** : le texte juridique « utsökningsbalken 7 kap. 4–5 §§ » ne lui parle pas. La question « Hur länge pågår en löneutmätning? » est utile.
- **03-…-replis** :
  - la liste déroulante affiche « Nej, ensam » deux fois (valeur + options) ;
  - la coquille revient deux fois : « för **2 026** » et « normalbeloppen **2 026** » ;
  - le tableau des normalbelopp par âge est utile, mais il arrive tard.
- **04-sv-inkasso** : clair pour quelqu'un qui a une facture. Ce n'est pas son sujet. *Incohérence :* l'exemple parle d'un « ensamstående förälder med ett barn på 8 år » sur une page de frais d'inkasso où la famille ne joue aucun rôle. C'est déroutant.
- **05-sv-skuldsanering** : l'exemple affiche « Skrivs av vid planens slut **0 kr** », « Andel som skrivs av **0 %** ». Une skuldsanering qui n'efface rien, ça casse l'idée même de la page dès le premier coup d'œil. Hors de son sujet.
- **06-sv-om-oss-metod** : rassurant (« Inget du skriver lämnar din webbläsare », « En beräkning är en uppskattning »), mais la longue liste de lois est illisible pour elle. Elle ne la lira pas.
- **07-sv-integritetspolicy** : court et compréhensible. « Clermont-Ferrand, France » et « CNIL i Frankrike » l'étonnent sur un site suédois.
- **08-…-1 / suite1 (son cas)** : elle a tapé 23 500 et 9 200. Elle a dû **ouvrir le repli « frivilligt »** pour mettre 2 enfants. Elle hésite sur « Barnens ålder (år) » : un seul champ, elle tape 11, et son aîné de 14 ans n'a nulle part où aller.

  Résultat : **« Kronofogden kan ta per månad 0 kr »**, « Du behåller (förbehållsbelopp) 23 500 kr », Normalbelopp för dig 6 243, för 2 barn 9 344, Boendekostnad 9 200.

  Sa réaction : soulagement, puis doute. « Mais j'ai une lettre qui dit le contraire. Le site se trompe ? Kronofogden se trompe ? Je dois faire quoi ? » Rien ne lui répond. Le libellé « Du behåller (förbehållsbelopp) 23 500 kr » est aussi trompeur : son förbehållsbelopp réel fait 24 787 kr (6 243 + 9 344 + 9 200), donc plus que son salaire. C'est précisément ce qui explique le 0, et ce n'est dit nulle part.
- **08-…-suite2** : « Ditt val stannar bara på den här enheten… **Glöm det** ». « Ditt val », c'est quoi ? Elle n'a rien « choisi », elle a tapé des chiffres. « Glöm det » ressemble à « laisse tomber ». Juste en dessous, le texte reprend l'exemple de quelqu'un d'autre : « ensamstående förälder med ett barn på 8 år, 25 000 kr… 6 753 kr ». Ça contredit son 0 kr sous ses yeux.
- **08-…-replis** : même chose. Le tableau s'arrête à « Barn 7–10 år » dans la capture, donc elle ne peut pas vérifier le montant pour 11 ou 14 ans sans faire défiler plus loin.

## 4. Chaque fonction

| Fonction | Trouvée | Comprise | Utile pour elle | Évidence /5 |
|---|---|---|---|---|
| Calculateur löneutmätning (03/08) | oui, via Google, le menu ou l'accueil | oui | **oui, c'est sa question** | 4 |
| Repli « Ändra andra uppgifter (frivilligt…) » | oui | à moitié : « frivilligt » l'invite à l'ignorer, alors qu'il change tout pour elle | indispensable | 2 |
| Champ « Barnens ålder (år) » | oui | non, pour 2 enfants d'âges différents | oui | 2 |
| Résultat 0 kr + détail | oui | le chiffre oui, la raison non | oui | 3 |
| « Glöm det » / mémorisation | oui | non | faible | 1 |
| Calculateur accueil (durée pour devenir skuldfri) | oui | à moitié (message contradictoire) | non | 2 |
| Inkasso | via menu | oui | non | 4 |
| Skuldsanering | via menu | l'exemple à 0 % efface le sens | plus tard, peut-être | 3 |
| Vanliga frågor | oui | oui | oui (« brev från Kronofogden », « Hur länge pågår ») | 3 |
| Källor / Metod | oui | non (jargon de loi) | rassure de loin | 2 |
| Menu ☰ | oui sur les sous-pages, absent sur l'accueil | oui | oui | 3 |

## 5. Enchaînement et navigation

- Le bon chemin est court : Google → /sv/loneutmatning/ → 2 champs → résultat. Le fil d'Ariane « Start / Löneutmätning » et le menu sont simples.
- **L'en-tête change d'une page à l'autre** : accueil, metod et integritetspolicy montrent EN NB DA FI sans ☰ ; les pages de calcul montrent EN + ☰. Elle peut chercher le menu sur l'accueil sans le trouver.
- Après le résultat, **il n'y a aucune « prochaine étape »** pour quelqu'un qui a reçu une lettre (vérifier le beslut, contacter Kronofogden, demander un nouveau calcul). Les « Relaterade sidor » proposent Skuldsanering, Betalningsföreläggande, Inkasso… mais rien du genre « Jag har fått ett beslut om löneutmätning ».
- Le pied de page « Om webbplatsen, juridisk information och alla sidor » est replié et peu engageant.

## 6. Difficultés classées

1. **08, résultat 0 kr sans explication** (grave)
   - *Vécu :* « Le site dit 0, ma lettre dit saisie. Qui croire ? Je fais quoi ? »
   - *Reco :* afficher sous le 0 une phrase de cas et une action.
   - *Texte :* « Din lön (23 500 kr) är lägre än det du har rätt att behålla (24 787 kr). Då ska Kronofogden inte ta något. Har du fått ett beslut om löneutmätning? Ring Kronofogden (0771-73 73 00) och be dem räkna om med dina barn och din hyra. »
2. **08, « Du behåller (förbehållsbelopp) 23 500 kr »** (faux libellé)
   - *Vécu :* elle croit que son förbehållsbelopp est 23 500, alors que c'est 24 787.
   - *Reco :* deux lignes séparées.
   - *Texte :* « Du får behålla minst: 24 787 kr » puis « Du behåller hela lönen: 23 500 kr ».
3. **03/08, repli « (frivilligt, ifyllda med exempelvärden) »** (risque de faux résultat)
   - *Vécu :* « frivilligt » veut dire « je peux sauter ». Si elle saute, le calcul suppose 1 enfant de 8 ans et elle voit un montant prélevé faux.
   - *Reco :* sortir « Barn som bor hos dig » du repli (c'est le facteur décisif) ou ne mettre aucune valeur par défaut.
   - *Texte :* « Barn som bor hos dig (viktigt för resultatet) ».
4. **08, un seul champ « Barnens ålder (år) » pour 2 enfants**
   - *Vécu :* 11 ou 14 ? Elle tape un âge au hasard.
   - *Reco :* un champ d'âge par enfant, qui apparaît selon le nombre d'enfants.
   - *Texte :* « Ålder barn 1 », « Ålder barn 2 ».
5. **08, « Det här antog vi: » au-dessus de ses propres valeurs**
   - *Vécu :* « Ils ont supposé ? Mais c'est moi qui l'ai tapé. »
   - *Reco :* changer le titre une fois les valeurs modifiées.
   - *Texte :* « Dina uppgifter: ».
6. **08-suite2, texte et « Glöm det »**
   - *Vécu :* « Ditt val » et « Glöm det » sont incompris, et le texte en dessous cite l'exemple à 6 753 kr qui contredit son 0.
   - *Reco :* adapter le texte au calcul de l'utilisatrice ou le présenter clairement comme un exemple. Renommer le lien.
   - *Texte :* « Dina siffror sparas bara i din telefon. Radera dem ».
7. **01, bloc résultat de l'accueil contradictoire**
   - *Vécu :* « Fyll i dina egna uppgifter för att se svaret » à côté de chiffres déjà calculés, puis « Knappast » contredit par le texte en dessous.
   - *Reco :* toujours afficher la durée calculée et aligner le texte sur le résultat.
   - *Texte :* « Med exemplet: skuldfri om ca 2 år ».
8. **Partout, coquille « 2 026 » et exemples hors sujet**
   - *Vécu :* « 2 026 » fait bâcler. L'exemple « barn på 8 år » sur Inkasso et le « 0 % skrivs av » sur Skuldsanering font douter du sérieux.
   - *Reco :* afficher l'année sans espace (2026). Retirer la famille de l'exemple Inkasso. Choisir un exemple Skuldsanering où une partie de la dette est effacée.

## 7. À garder

- Le titre de /sv/loneutmatning/, qui reprend sa question mot pour mot, et le résultat Google qui y mène.
- Seulement deux champs visibles, avec « kr » dans le champ.
- Le gros chiffre « Kronofogden kan ta per månad », suivi du détail ligne par ligne (normalbelopp pour toi, pour les enfants, logement). C'est vérifiable et rassurant.
- La disparition de la bannière « Exempel för… » dès qu'elle tape ses chiffres.
- « Det här antog vi » comme idée : montrer les hypothèses même quand le repli est fermé. Il faut seulement changer le libellé une fois les chiffres saisis.
- « Belopp för 2026, kontrollerade 26 november 2026 » et « ingen advokat, ingen inkassobyrå, ingen provision » : ça donne confiance.
- La question fréquente « Vad gör jag om jag får ett brev från Kronofogden? », à remonter près du résultat.
- La politique de confidentialité courte (« Det du skriver stannar i din webbläsare »).

## 8. Notes

Clarté : 7/10
Facilité : 6/10
Utilité : 7/10

---
Je n'ai pas évalué les montants juridiques eux-mêmes (normalbelopp 2026, tranche d'âge 11–14 ans), seulement ce qu'elle voit. Le numéro de téléphone de Kronofogden proposé en difficulté 1 est à vérifier avant de le mettre sur le site.