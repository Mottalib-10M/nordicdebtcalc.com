# Plan de pages et paramètres — Dettes nordiques SE NO DK FI (site n° 13) — 2026-11-26

Liste fermée (§2.0.2, §3, §9.3). Un seul site, langues `sv`, `nb`, `da`, `fi` + `en` (modèle rentindexer.com : une page de contenu
existe dans **la langue de son pays + l'anglais**, pas dans les trois autres langues ; x-default = anglais). Une page = une requête-cible
mesurée = **une question et un outil qu'aucune autre page de la même langue ne porte** (§9.3 du 2026-11-26). Chiffres : jamais dans le
texte, toujours `params-2026.json` / `params-2027.json` par pays + moteur testé. Montants dans la monnaie du pays (SEK, NOK, DKK, EUR).

## Compte de pages

| Bloc | sv | nb | da | fi | en | Total |
|---|---|---|---|---|---|---|
| Accueil (hub du pays ; en : choix du pays + comparaison 4 pays) | 1 | 1 | 1 | 1 | 1 | 5 |
| Pages de contenu | 8 | 6 | 4 | 5 | 23 | 46 |
| Service : à propos (+ rédaction, contact en ancres), méthode et sources, mentions légales, confidentialité, cookies | 5 | 5 | 5 | 5 | 5 | 25 |
| Widget (en), `/embed/` (1 outil), racine de redirection | — | — | — | — | — | 3 |
| **Total** | | | | | | **79 / 100** |

Pas de page FAQ séparée (FAQ propre à chaque page). Réserve de 21 pages : seulement après mesure KP (ex. « förbehållsbelopp »,
« kronofogden skuldsanering » à fusionner, « gjeldsregisteret » exclu, « utleggstrekk », « suojaosuus » — non mesurés seuls).

Personnage d'exemple (§9.3) : **un par pays** (la trame n'en prévoit qu'un par site, voir « Défauts de trame ») — adulte seul, un
enfant de 8 ans, salaire net mensuel moyen du pays, dette de consommation de 30 000 kr / 3 000 € auprès d'une agence. Valeurs à fixer
dans `params` avant la rédaction.

## Les pages (slug local ; EN = `/en/<pays>/<slug anglais>/`)

| # | Pays | Slug local | Requête (tranche, enchère) | La question | L'outil (unique dans sa langue) | Textes |
|---|---|---|---|---|---|---|
| 0 | SE | `/sv/` | — | Quelle procédure me concerne ? | Check : dette, revenu, foyer → reste après förbehållsbelopp, skuldsanering possible ?, frais d'inkasso max | voir lignes 1-8 |
| 1 | SE | `skuldsanering` | skuldsanering (10-100 k, 6,90 €) | Combien paierai-je sur 5 ans et quelle part est effacée ? | Revenu, foyer, logement, dettes → betalningsutrymme mensuel, total sur 5 ans, % effacé, date de fin ; variante F-skuldsanering 3 ans | Skuldsaneringslag 2016:675 §§ 5-10, 34-35, 51 ; lag 2016:676 §§ 9, 36 ; KFMFS 2025:1 |
| 2 | SE | `inkasso` | inkasso (10-100 k, 2,74 €) | Combien me coûte au total une facture passée en inkasso ? | Montant, date d'échéance, date de paiement → påminnelse 60 + inkassokrav 180 + avbetalningsplan 170 + dröjsmålsränta (réf. + 8) au jour | Lag 1981:739 §§ 2, 3 ; räntelagen 6 §, 9 § |
| 3 | SE | `betalningsanmarkning` | betalningsanmärkning (1-10 k, 3,81 €) | Quand mon anmärkning disparaît-elle ? | Type (dette, utslag, skuldsanering, F-skuldsanering) + date → date d'effacement (3 ans / 5 ans / 3 ans / fin du plan) | Kreditupplysningslagen 8 § |
| 4 | SE | `loneutmatning` | löneutmätning (1-10 k, 9,02 €) | Combien Kronofogden me prendra-t-il chaque mois ? | Salaire net, logement, foyer, revenu du sambo → förbehållsbelopp (normalbelopp + logement, partage au prorata) et montant saisi | UB 7 kap. 4-5 § ; KFMFS 2025:1 §§ 2-3 |
| 5 | SE | `betalningsforelaggande` | betalningsföreläggande (1-10 k, 4,19 €) | Jusqu'à quand contester et combien si je ne fais rien ? | Date de notification + délai indiqué → dernier jour ; coûts : ansökan 300, grundavgift 600 si exécution | Lag 1990:746 25 § ; förordning 1992:1094 1 §, 6 § |
| 6 | SE | `inkassobolag` | inkassobolag (1-10 k, 6,42 €) | Ce que l'agence me réclame est-il légal ? | Vérificateur de la lettre : frais et taux saisis contre plafonds → trop-perçu en kr | Lag 1981:739 ; räntelagen 6 § |
| 7 | SE | `inkassokrav` | inkassokrav (1-10 k, 2,71 €) | Que se passe-t-il, et quand, si je ne paie pas ce krav ? | Date du krav → calendrier : betalningsföreläggande, utslag, utmätning, anmärkning, avec coût cumulé à chaque étape | Lag 1990:746 ; förordning 1992:1094 ; KUL 8 § |
| 8 | SE | `skuldebrev` | skuldebrev (1-10 k, 1,07 €) | Rédiger une reconnaissance de dette et savoir quand elle se prescrit | Générateur (prêteur, emprunteur, montant, taux, échéances) + date de prescription (10 ans ; 3 ans si consommateur) | Preskriptionslagen 2 § ; skuldebrevslagen **NON LU** |
| 9 | NO | `/nb/` | — | Quelle procédure me concerne ? | Check : reste après livsopphold, gjeldsordning possible ?, salær max | lignes 10-15 |
| 10 | NO | `namsmannen` | namsmannen (10-100 k, 2,77 €) | Combien le namsfogd retiendra-t-il sur mon salaire ? | Salaire net, logement, foyer → livsopphold, utleggstrekk mensuel, gebyr d'utlegg (0,69 R) | Dekningsloven § 2-7 ; rettsgebyrloven § 14 ; satser regjeringen |
| 11 | NO | `gjeldsordning` | gjeldsordning (1-10 k, 10,09 €) | Combien paierai-je sur 5 ans ? | Revenu, foyer, dettes → part disponible, total sur 5 ans, % effacé, date de fin | Gjeldsordningsloven §§ 1-3, 1-4, 4-2, 5-2 |
| 12 | NO | `inkasso` | inkasso (1-10 k, 2,11 €) | Combien l'inkasso peut-il me facturer ? | Hovedkrav, lett/tungt, créancier assujetti TVA → salær max, purregebyr 1/20 sats, betalingsoppfordring 3/20, forsinkelsesrente | Inkassoforskriften §§ 1-1, 1-2, 2-1 à 2-3 ; forsinkelsesrenteloven § 3 |
| 13 | NO | `betalingsanmerkning` | betalingsanmerkning (1-10 k, 2,73 €) | Quand mon anmerkning est-elle effacée ? | Date d'inscription, payé ?, nouveaux rettslige skritt → date (4 ans / dès paiement) | Kredittopplysningsloven §§ 20-25 |
| 14 | NO | `tvangssalg` | tvangssalg (1-10 k, 4,27 €) | Combien de temps et combien coûte une vente forcée ? | Date du varsel → calendrier (14 jours, 1 mois, vente, 3 mois) + frais (1,25 R + 2,2 R) | Tvangsfullbyrdelsesloven §§ 4-18, 11-7, 11-12, 11-20, 11-27, 11-36 ; rettsgebyrloven § 14 |
| 15 | NO | `inkassoselskap` | inkassoselskap (1-10 k, 3,22 €) | Quand mon dossier passe-t-il en « tungt » ? | Date d'échéance → dates d'inkassovarsel, betalingsoppfordring, bascule tungt (28 jours) et salær avant/après | Inkassoloven §§ 9, 10 ; inkassoforskriften § 2-3 |
| 16 | DK | `/da/` | — | Quelle procédure me concerne ? | Check : rådighedsbeløb, RKI possible ?, gebyrs max | lignes 17-20 |
| 17 | DK | `rki` | rki (10-100 k, 3,33 €) | Puis-je être inscrit, et quand suis-je effacé ? | Dette privée/publique, montant, reconnaissance → inscription possible ? (> 1 000 / > 7 500 kr), date max d'effacement (5 ans) | Databeskyttelsesloven §§ 16, 17, 20, 21 |
| 18 | DK | `gaeldssanering` | gældssanering (1-10 k, 3,95 €) | Combien paierai-je sur 3 ans ? | Revenu, conjoint, enfants (âge) → rådighedsbeløb, paiement mensuel, total sur 3 ans (jusqu'à 6 si SU-gæld), % effacé | Konkursloven §§ 197, 199, 216 ; BEK 1133/2022 mod. BEK 1431/2025 |
| 19 | DK | `inkasso` | inkasso (1-10 k, 11,77 €) | Combien l'inkasso peut-il me facturer ? | Montant, fremmed-/egeninkasso → frais max (bilag 1 / 2), rykkergebyr 3 × 100, morarente au jour | Renteloven §§ 5, 9 b ; BEK 601/2002 bilag 1-2 (mod. 2024/719) |
| 20 | DK | `fogedretten` | fogedretten (1-10 k, 3,40 €) | Que coûte une affaire au fogedret et que garde-t-on ? | Type (betalingspåkrav, udlæg, auktion) → retsafgift ; check des biens protégés (§ 509) | Retsafgiftsloven §§ 12, 13, 16, 17 ; retsplejeloven §§ 509, 511 |
| 21 | FI | `/fi/` | — | Quelle procédure me concerne ? | Check : reste après suojaosuus, velkajärjestely possible ?, perintäkulut max | lignes 22-26 |
| 22 | FI | `ulosotto` | ulosotto (10-100 k, 15,32 €) | Combien me reste-t-il de mon salaire, et quand la saisie finit-elle ? | Salaire net, personnes à charge, dette → montant saisi (UK 4:49), vapaakuukaudet, taulukkomaksu, date de fin | UK 4:48-4:53 ; asetus suojaosuus 2026 ; asetus 35/1995 |
| 23 | FI | `velkajarjestely` | velkajärjestely (1-10 k, 12,00 €) | Combien paierai-je sur 3 ans (ou plus si je garde mon logement) ? | Revenu, foyer, logement, dettes → maksuvara, total, % effacé, date de fin | Laki 57/1993 9, 10, 30 § ; tuomioistuinmaksulaki 5 § |
| 24 | FI | `maksuhairiomerkinta` | maksuhäiriömerkintä (1-10 k, 1,76 €) | Quand ma merkintä disparaît-elle ? | Type (créancier, autorité/ulosotto, faillite), date, payé ? → date (2 ans / 3 ans / 1 mois après paiement / 5 ans) | Luottotietolaki 18 § |
| 25 | FI | `perintatoimisto` | perintätoimisto (1-10 k, 4,09 €) | L'agence a-t-elle le droit de me facturer autant ? | Capital, actes reçus → plafond par acte et total (60 / 120 / 210 € ; 51 € si directement exécutoire), trop-perçu | Saatavien perintälaki 10 a-10 c § |
| 26 | FI | `velkaneuvonta` | velkaneuvonta (1-10 k, 15,38 €) | Lesquelles de mes dettes sont prescrites, et que coûtent-elles par mois ? | Liste de dettes (montant, taux, date) → intérêt mensuel (viivästyskorko 9,5 %), date de prescription (3 ans ; 20/25 ans définitive), quoi apporter au conseil gratuit | Laki 728/2003 4, 12, 13 a § ; korkolaki 4 § ; laki 813/2017 1 § |

Pages anglaises : mêmes outils, termes locaux expliqués (« Kronofogden, the Swedish Enforcement Authority »). Le hub anglais compare
les 4 pays (minimum vital, durée du plan, durée du fichage, taux de retard) : seul outil multi-pays, question distincte.

Frontières avec le portefeuille (§6.5) : nettopalkka.fi, rodadag.se, lonkalkylator.se, totalelpris.se, oikeasahkonhinta.fi
hors sujet ; mydebtpayoff.com et taxdebtcalc.com anglophones hors pays nordiques. Aucun doublon, aucun lien.

## Paramètres sourcés

Lus sur la source officielle par les quatre agents de recherche le 2026-11-26 (je ne les ai pas relus moi-même). Statut :
**LU** = texte officiel lu ; **EXTRAIT** = seulement l'extrait du moteur de recherche (site bloqué, erreur 403) : **à relire sur la page
avant d'écrire** ; **NON LU** = à trouver. Valeur 2027 : « — » = pas encore publiée au 2026-11-26.

### Suède (riksdagen.se, kronofogden.se, regeringen.se, riksbank.se)

| Paramètre | 2026 | 2027 | Source | Statut |
|---|---|---|---|---|
| Durée du plan de skuldsanering | 5 ans, plus court si « beaktansvärda skäl » ; jusqu'à 7 ans après omprövning | id. | riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/skuldsaneringslag-2016675_sfs-2016-675/ 34 §, 51 § | LU |
| Conditions | insolvable, endetté au point de ne pas pouvoir payer dans un « överskådlig tid », skäligt ; nouvelle skuldsanering : « särskilda skäl » | id. | idem 5, 6, 7, 9, 10 § | LU |
| Avgift annuelle de skuldsanering | règle : oui (35 §) ; montant | — | idem 35 § | montant **NON LU** |
| F-skuldsanering (entrepreneurs) | 3 ans ; au moins 1/7 du prisbasbelopp par trimestre | id. | …/lag-2016676-om-skuldsanering-for-foretagare_sfs-2016-676/ 9 §, 36 § | LU |
| Normalbelopp adulte seul / couple | 6 243 / 10 314 kr par mois | — (KFMFS 2027 attendu fin nov.) | Kronofogden KFMFS 2025:1 du 24.11.2025, 2 § (PDF kronofogden.se) | LU |
| Normalbelopp enfant | 0-6 ans 3 336 ; 7-10 ans 4 004 ; 11-14 ans 4 672 ; 15+ 5 339 kr/mois | — | idem 2-3 § | LU |
| Prisbasbelopp | 59 200 kr | 59 600 kr | regeringen.se pressmeddelanden 2025/09 et 2026/09 | LU |
| Löneutmätning | saisie de la part au-delà de l'entretien ; logement en plus des normalbelopp ; partage des frais communs avec le conjoint au prorata des revenus | id. | data.riksdagen.se/dokument/sfs-1981-774.text, UB 7 kap. 4-5 § | LU |
| Påminnelseavgift | 60 kr max (si convenu à la naissance de la dette) | id. | data.riksdagen.se/dokument/sfs-1981-739.text 2 § | LU |
| Inkassokrav / avbetalningsplan | 180 kr / 170 kr max | id. | idem 3 § | LU |
| Förseningsersättning (B2B) | 450 kr | id. | idem 4 a § | LU |
| Dröjsmålsränta | referensränta + 8 pp = **10 %** (réf. 2,00 % au 1.1 et au 1.7.2026) | 1.1.2027 : — | räntelagen 6 §, 9 § (riksdagen) ; riksbank.se/sv/statistik/rantor-och-valutakurser/referensranta/ | LU |
| Betalningsföreläggande | ansökningsavgift 300 kr ; délai pour bestrida fixé par KFM, ≤ 2 semaines sauf raisons particulières | id. | sfs-1992-1094 1 § ; sfs-1990-746 25 § | LU (délai pratique NON LU) |
| Grundavgift utsökning | 600 kr par an | id. | sfs-1992-1094 5-6 § | LU |
| Betalningsanmärkning | particulier : effacée au plus tard 3 ans ; skuldsanering : 5 ans après la décision (3 ans F-skuldsanering) | id. ; SFS 2026:1056 au 11.1.2027 (contenu NON LU) | sfs-1973-1173 8 § | LU |
| Prescription | 10 ans ; 3 ans pour un professionnel contre un consommateur | id. | sfs-1981-130 2 § | LU |
| Skuldebrevslagen 1936:81 | — | — | — | **NON LU** |

### Norvège (lovdata.no, domstol.no ; regjeringen.no, politiet.no et finanstilsynet.no refusent la lecture automatique)

| Paramètre | 2026 | 2027 | Source | Statut |
|---|---|---|---|---|
| Gjeldsordning : durée | normalement 5 ans ; tvungen : autre durée si « tungtveiende grunner », > 8 ans exceptionnel, 10 ans max | id. | lovdata.no/dokument/NL/lov/1992-07-17-99 §§ 4-2, 5-2 | LU |
| Gjeldsordning : condition | « varig ute av stand til å oppfylle sine forpliktelser » ; obstacles § 1-4 | id. | idem §§ 1-3, 1-4 | LU |
| Gjeldsordning : frais | pas de frais de dossier ; klage au tingrett = 1 R | id. | idem § 7-4 ; rettsgebyrloven § 27 b | LU (« gratuit » en toutes lettres NON LU) |
| Namsmann → namsfogd ; dépôt chez le namsfogd | — | — | lovdata.no/dokument/LTI/lov/2026-06-19-45 | LU (date d'effet à vérifier) |
| Livsopphold enslig / par / person i parforhold | 11 388 / 19 288 / 9 644 kr par mois (depuis le 1.7.2026 ; avant 11 046 / 18 708) | — (révision au 1.7) | regjeringen.no/no/tema/forbruker/gjeldsordning/livsoppholdssatser/id691824/ | **EXTRAIT** |
| Livsopphold barn | 0-5 ans 3 645 ; 6-10 ans 4 835 ; 11-14 ans 6 102 ; 15+ 7 020 kr | — | idem | **EXTRAIT** |
| Utleggstrekk | saisie au-delà de ce qui est « rimelig » pour l'entretien du ménage ; innkrevingsloven (LOV-2025-04-25-12) en transition depuis le 1.1.2026 | id. | lovdata.no/dokument/NL/lov/1984-06-08-59 § 2-7 | LU |
| Inkassosats | 750 kr | — | lovdata.no/dokument/SF/forskrift/1989-07-14-562 § 1-1 (mod. FOR-2025-12-19-2709) | LU |
| Purregebyr / inkassovarsel | 1/20 sats = 38 kr (arrondi), au plus tôt 14 jours après l'échéance | — | idem § 1-2 | LU |
| Betalingsoppfordring (créancier lui-même) | 3/20 sats = 113 kr | — | idem § 1-2 | LU |
| Salær lett (consommateur), × sats | ≤ 500 : 0,25 ; ≤ 1 000 : 0,35 ; ≤ 2 500 : 0,4 ; ≤ 10 000 : 0,8 ; ≤ 50 000 : 1,6 ; ≤ 250 000 : 3,6 ; > 250 000 : 7,2 (+ TVA si créancier non assujetti) | — | idem § 2-2 | LU |
| Salær tungt | double (0,5 … 14,4), après 28 jours de retard sur la betalingsoppfordring | — | idem § 2-3 | LU |
| Inkassovarsel / betalingsoppfordring | au moins 14 jours chacun | id. | lovdata.no/dokument/NL/lov/1988-05-13-26 §§ 9, 10 | LU |
| Nouvelle inkassolov | votée, pas en vigueur (« Kongen bestemmer ») | ? | lovdata.no/dokument/LTI/lov/2026-05-22-19 | LU |
| Forsinkelsesrente | règle : styringsrente + 8 pp ; **12,00 %** au 1.1.2026, **12,25 %** au 1.7.2026 | 1.1.2027 : — | lovdata 1976-12-17-100 § 3 (LU) ; finanstilsynet.no nyhetsarkiv 2026 (EXTRAIT) | taux **EXTRAIT** |
| Standardkompensasjon (B2B) | 460 kr puis 430 kr au 1.7.2026 | — | finanstilsynet.no | **EXTRAIT** |
| Rettsgebyr R | 1 345 kr | 1 380 kr **proposé** (Prop. 10 L 2026-2027), non adopté | lovdata 1982-12-17-86 § 1 ; domstol.no/no/rettsgebyr-og-kostnader | 2026 LU |
| Gebyr utlegg / tvangssalg | utlegg 0,69 R ; tvangssalg 1,25 R + 2,2 R à la décision de vendre ; tvangsdekning ch. 10 : 2,1 R + 1 R | id. (R 2027) | rettsgebyrloven § 14 | LU |
| Betalingsanmerkning | 4 ans max depuis l'inscription ; plus utilisée dès le paiement ; préavis 14 jours | id. | lovdata.no/dokument/NL/lov/2019-12-20-109 §§ 20-25 | LU |
| Tvangssalg : calendrier | varsel 2 semaines ; 1 mois pour s'exprimer ; règlement sous 3 mois ; frais prélevés sur le prix | id. | lovdata 1992-06-26-86 §§ 4-18, 11-7, 11-27, 11-36 | LU |
| Utlegg : délai de réponse | ≥ 3 semaines après foreleggelse | id. | idem § 7-6 | LU |
| Kredittopplysningsforskriften | — | — | — | **NON LU** |

### Danemark (retsinformation.dk en XML, nationalbanken.dk, borger.dk)

| Paramètre | 2026 | 2027 | Source | Statut |
|---|---|---|---|---|
| Gældssanering : condition | insolvable + amélioration durable ; refus § 197 stk. 2 ; âge de la dette pris en compte | id. | retsinformation.dk/eli/lta/2024/1162 (konkursloven) § 197 | LU |
| Gældssanering : durée | 3 ans ; plus long pour garder logement/outil ; jusqu'à 6 ans si surtout dette d'études | id. | idem § 216 stk. 4 | LU |
| Dettes exclues | pantefordringer à hauteur du gage | id. | idem § 199 stk. 4 | LU |
| Rådighedsbeløb gældssanering | adulte 7 900 kr/mois ; conjoint + 5 500 ; enfant < 2 ans 2 160, 2-6 ans 2 770, 7-17 ans 3 970 ; transport déductible au-delà de 970 kr | — (BEK 2027 attendue fin nov.) | retsinformation.dk/eli/lta/2025/1431 modifiant /eli/lta/2022/1133 §§ 4, 6, 11 | LU |
| Retsafgift gældssanering | 0 kr | id. | borger.dk/oekonomi-skat-su/gaeld/gaeldssanering | LU |
| RKI : durée | données de plus de 5 ans non traitées (sauf importance manifeste) | id. | retsinformation.dk/eli/lta/2024/289 § 20 stk. 3 | LU |
| RKI : seuil privé | > 1 000 kr au même créancier + reconnaissance écrite ou action en justice ; gældssanering jamais communiquée | id. | idem § 21 stk. 3 | LU |
| RKI : dette publique | > 7 500 kr + condition ; préavis 4 semaines | id. | idem §§ 16, 17 | LU |
| RKI : préavis privé, effacement après paiement (vilkår Datatilsynet) | — | — | admin.datatilsynet.dk (403) | **NON LU** |
| Rykkergebyr | 100 kr max par lettre, 3 lettres max, 10 jours d'intervalle | id. | retsinformation.dk/eli/lta/2014/459 (renteloven) § 9 b stk. 2 | LU |
| Inkassogebyr (remise à un tiers) | 100 kr max | id. | idem § 9 b stk. 3 | LU |
| Kompensationsbeløb | 310 kr, B2B seulement | id. | eli/lta/2013/105 (BEK 601/2002 § 2) ; renteloven § 9 a | LU |
| Frais d'inkasso max fremmedinkasso (hors moms) | ≤ 1 000 : 500 ; ≤ 2 500 : 850 ; ≤ 5 000 : 1 200 ; ≤ 10 000 : 1 550 ; ≤ 25 000 : 2 050 ; ≤ 50 000 : 2 700 ; ≤ 100 000 : 3 450 ; ≤ 250 000 : 4 650 ; ≤ 500 000 : 7 700 ; + 1 % au-delà (créances nées depuis le 1.7.2024) | id. | retsinformation.dk/eli/lta/2024/719, bilag 1 | LU |
| Frais d'inkasso max egeninkasso (moms incl.) | 350 ; 600 ; 800 ; 1 000 ; 1 400 ; 1 700 ; 2 250 ; 3 050 ; 5 100 ; + 0,67 % | id. | idem bilag 2 | LU |
| Morarente | udlånsrente Nationalbanken au 1.1/1.7 + 8 pp ; **10,00 %** au 1.7.2026 (udlånsrente 2,00 %) | 1.1.2027 : — (udlånsrente 2,25 % depuis le 11.9.2026 → 10,25 % si inchangée : projection, ne pas publier) | renteloven § 5 ; nationalbanken.dk renteforhoejelse 11-06-2026 et 10-09-2026 | LU |
| Morarente au 1.1.2026 | 9,75 % (déduit) | — | nationalbanken.dk | **à lire en clair** |
| Retsafgift | betalingspåkrav 750 kr ; udlæg 750 kr (nouvelle après 1 an) ; auktion 1 500 + 1 500 | id. | retsinformation.dk/eli/lta/2021/425 §§ 12, 13, 16, 17 | LU (version consolidée à vérifier) |
| Udlæg : protégé | biens nécessaires à un foyer « beskedent » ; outils jusqu'à 3 000 kr ; salaire saisissable 7 jours après la période | id. | retsinformation.dk/eli/lta/2025/1298 §§ 509, 511 | LU |
| Gældsstyrelsen rådighedssatser (≠ gældssanering) | 7 880 ; + 5 480 ; enfants 2 150 / 2 740 / 3 950 | — | borger.dk gaeldsstyrelsens-raadighedssatser | LU |
| Lønindeholdelse (barème), inkassoloven | — | — | — | **NON LU** |
| Forældelse | 3 ans (absolu 10) ; 10 ans si reconnaissance écrite/jugement/påkrav exécutoire ; prêt 10 ans | id. | retsinformation.dk/eli/lta/2015/1238 §§ 3, 5, 6 | LU |

### Finlande (finlex.fi, ulosottolaitos.fi, suomenpankki.fi)

| Paramètre | 2026 | 2027 | Source | Statut |
|---|---|---|---|---|
| Suojaosuus | 33,03 €/jour débiteur ; 9,65 €/jour par personne à charge (mois de 30 jours) | — (asetus attendu en décembre) | ulosottolaitos.fi/en/information-on-enforcement/information-for-debtors/calculation-of-the-garnished-amount/ ; UK 4:48 | LU |
| Saisie sur salaire | suojaosuus + 1/3 de l'excédent ; 2/3 laissés si salaire > 2 × ; au moins la moitié si > 4 × | id. (HE 259/2026 en cours) | finlex.fi/fi/lainsaadanto/2007/705 UK 4:49 | LU |
| Vapaakuukaudet | 3 par an (tulorajaulosmittaus) ; 1 par an (2/3) ; 3 max sur demande | id. | idem 4:52-53 | LU |
| Taulukkomaksu (débiteur) | ≤ 14 € : 2,50 ; ≤ 27 : 5 ; ≤ 67 : 7 ; ≤ 165 : 12 ; ≤ 335 : 27 ; ≤ 670 : 56 ; ≤ 1 680 : 84 ; ≤ 8 400 : 134 ; > 8 400 : 210 € | — | finlex.fi/fi/lainsaadanto/1995/35 2 § | LU |
| Käsittelymaksu / tilitysmaksu (créancier) | 10 € (5 € suppea) ; 1,45 % max 5 000 € | — | idem 3 § | LU |
| Fin de la taulukkomaksu | après 18 mois payés sur 2 ans en saisie récurrente | id. | finlex 1995/34 | LU (§ NON LU) |
| Velkajärjestely : durée | 3 ans ; logement gardé : plus long, 10 ans max ; 5 ans si accordé malgré obstacle ; + 4/6 mois pour frais du selvittäjä | id. | finlex.fi/fi/lainsaadanto/1993/57 30 §, 31 a §, 32 § | LU |
| Velkajärjestely : condition | maksukyvytön, ne peut raisonnablement améliorer sa capacité ; obstacles 10 § | id. | idem 9 §, 10 § | LU |
| Frais de justice (demande du débiteur) | 0 € | id. | finlex.fi/fi/lainsaadanto/2015/1455 5 § | LU (§ déduit) |
| Perintäkulut par acte (consommateur) | maksumuistutus ≤ 5 € ; maksuvaatimus 14 / 24 / 50 € (capital ≤ 100 / ≤ 1 000 / > 1 000) ; plan 20 / 30 / 50 € ; prolongation 5 € | id. | finlex.fi/fi/lainsaadanto/1999/513 10 a §, 10 b § | LU |
| Perintäkulut plafond total | 60 / 120 / 210 € ; 51 € si directement exécutoire | id. | idem 10 c § | LU |
| Viivästyskorko | viitekorko 2,5 % (1.1 et 1.7.2026) + 7 pp = **9,5 %** (B2B 10,5 %) ; crédit conso : taux contractuel 180 jours max | 1.1.2027 : — | korkolaki 4 §, 4 a § (finlex 1982/633) ; suomenpankki.fi communiqués 2025 et 2026 | LU |
| Maksuhäiriömerkintä | créancier ou reconnaissance : 2 ans ; autorité/ulosotto : 3 ans ; effacée 1 mois après paiement (créance signalée par le créancier) ; faillite 5 ans | id. | finlex.fi/fi/lainsaadanto/2007/527 18 § | LU |
| Velkaneuvonta | gratuite (loi 813/2017 ; 713/2000 abrogée) | id. | finlex.fi/fi/lainsaadanto/2017/813 1 §, 1 a § | LU |
| Prescription | 3 ans ; 5 ans après jugement ; définitive 20 ans (25 si créancier personne physique) | id. | finlex.fi/fi/lainsaadanto/2003/728 4, 12, 13 a § | LU |
| Titre exécutoire | 15 ans (20 si créancier personne physique ou crime) | id. | finlex 2007/705 UK ch. 2 | LU (§ NON LU) |
| Positiivinen luottotietorekisteri ; plafond de taux KSL 7:17 a | — | — | — | **NON LU** |

## Ce qui reste à lire sur la source (avant d'écrire la page concernée)

- **NO, à relire sur la page** : livsoppholdssatser (regjeringen.no), forsinkelsesrente 12,00 / 12,25 % et standardkompensasjon
  (finanstilsynet.no) — pages 10, 11, 12, 15. Citations lovdata à relire mot pour mot. Date d'effet de LOV-2026-06-19-45.
- **DK** : vilkår de Datatilsynet (effacement RKI après paiement), inkassoloven, barème de lønindeholdelse, morarente au 1.1.2026 en
  clair, version consolidée de la retsafgiftsloven — pages 17, 19, 20.
- **SE** : montant de l'avgift annuelle de skuldsanering, délai pratique pour bestrida, skuldebrevslagen, contenu de SFS 2026:1056 —
  pages 1, 5, 8, 3.
- **FI** : HE 259/2026 (saisie sur salaire), § exacts de la loi 34/1995 et de la durée du titre exécutoire.
- **2027, à guetter (fin nov. – déc. 2026)** : normalbelopp SE (KFMFS), rådighedsbeløb DK (BEK), suojaosuus FI (asetus), taux de retard
  au 1.1.2027 dans les 4 pays, R NO 2027 (vote du Prop. 10 L).

## Défauts de trame à corriger avant la génération

1. **Monnaie unique** : `_cfg` n'a qu'un `currency` ; il faut une monnaie par locale (SEK, NOK, DKK, EUR ; l'anglais suit le pays de la page).
2. **Personnage d'exemple unique par site** (§9.3) : il en faut un par pays (monnaie et minimum vital différents).
3. **Pages non miroir** (non vérifié dans `new-site.py`) : reprendre le routage de rentindexer.com (`src/i18n/routes.ts` : une page
   n'existe que dans les langues où son texte existe) et vérifier que `check-anglais.py` / `check-hreflang.py` l'acceptent.
4. **Charte §10.5** : site multi-pays → couleurs du pays principal (SE, 82 k) ; `flag: "se"` dans le brouillon.
