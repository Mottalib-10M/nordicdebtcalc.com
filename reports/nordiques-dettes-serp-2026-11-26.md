# SERP — Dettes et recouvrement (Suède, Norvège, Danemark, Finlande) — 2026-11-26

**Méthode.** Pas de Chrome : relevé par recherche web (moteur de l'outil, **non géolocalisé**, index US : du bruit d'un pays voisin
apparaît, écarté). 23 requêtes : SE « skuldsanering », « inkasso avgift », « betalningsanmärkning hur länge », « löneutmätning
förbehållsbelopp 2026 », « betalningsföreläggande kostnad », « skuldebrev mall » ; NO « gjeldsordning », « namsmannen utleggstrekk »,
« inkasso salær », « betalingsanmerkning hvor lenge », « tvangssalg bolig », « inkassoselskap » ; DK « gældssanering », « rki hvor længe »,
« inkasso gebyr », « fogedretten udlæg », « rykkergebyr » ; FI « ulosotto suojaosuus 2026 », « velkajärjestely », « maksuhäiriömerkintä
kuinka kauan », « perintätoimisto kulut », « velkaneuvonta », « ulosotto laskuri ». Pas de capture : **à refaire dans Chrome,
géolocalisé dans chaque pays, avant la mise en ligne** (§2.1). Les requêtes exactes « inkasso » (SE, NO, DK), « rki » et « namsmannen »
seules n'ont pas été relevées telles quelles.

**Volume (§2.0).** ≈ 215 000 recherches par mois (215 035, `check-volumes.py`, bornes basses 68 000), 23 requêtes-cibles, KP objetech
2026-11-25 (zone et langue de chaque pays), liste fermée `nordiques-dettes-volumes-2026-11-25.csv`. Par pays : SE ≈ 82 k, NO ≈ 47 k,
FI ≈ 44 k, DK ≈ 41 k. Enchères hautes : velkaneuvonta 15,38 €, ulosotto 15,32 €, velkajärjestely 12,00 €, DK inkasso 11,77 €,
gjeldsordning 10,09 €, löneutmätning 9,02 €, skuldsanering 6,90 € ; médiane ≈ 3,95 €.

## Un site multi-pays ou un pays d'abord ? → UN site, quatre pays

| Option | Volume | Décision §2.0 |
|---|---|---|
| SE seul (8 pages) | ≈ 82 000 | NO-GO (< 100 000) |
| FI seul (5 pages) | ≈ 44 000 | NO-GO |
| NO seul (6 pages) | ≈ 47 000 | NO-GO |
| DK seul (4 pages) | ≈ 41 000 | NO-GO |
| SE + FI (meilleures enchères) | ≈ 126 000 | GO, mais 2 langues locales quand même |
| **SE + NO + DK + FI** | **≈ 215 000** | **GO** |

Aucun pays seul ne passe le plancher : « un pays d'abord » est exclu par la règle du §2.0. Un seul site à 4 langues locales + anglais,
sur le modèle déjà construit de rentindexer.com (page de contenu dans sa langue locale + sa version anglaise seulement, x-default
anglais). Lancer les quatre ensemble : le coût marginal d'un pays est 4 à 8 pages et ses barèmes ; en retirer un fait perdre 40 à 80 k.

## Top 10 consolidé par pays

| Pays | BLOQUÉ | DÉFENDU | CLONE | PRENABLE classés |
|---|---|---|---|---|
| SE | kronofogden.se, riksdagen.se, regeringen.se, konsumenternas.se, arn.se, domstol.se, svt/tv4, Swedbank, Nordea, Resurs | lawline.se, fortnox.se, sambla.se, lagen.nu, jurio.com, familjensjurist.se, bokio.se, wonder.legal | 0 (seul l'outil officiel Kronofogden) | hurbra.se, ekonomifokus.se, forms-legal.com, docs.google.com |
| NO | regjeringen.no, domstol.no, politiet.no, finanstilsynet.no, stortinget.no, statsforvalteren.no, skatteetaten.no, dn.no | juridika.no, virke.no, finansnorge.no, bytt.no, dnb.com, 1881.no, gulesider.no | 0 | smartepenger.no, kortio.no, bestekredittkortet.com, kredittkort360.com, byggebolig.no (forum), proz.com |
| DK | borger.dk, domstol.dk, ft.dk, retsinformation.dk, gaeldst.dk, forbrugerombudsmanden.dk, lex.dk, Ferratum | dinero.dk, legaldesk.dk, dokument24.dk, lovguiden.dk, tax.dk, aeldresagen.dk, experian.dk, collectia.dk, taenk.dk | 0 | themis.dk, danskelove.dk, skagenonline.dk |
| FI | ulosottolaitos.fi (+ maksukieltolaskuri officiel), oikeus.fi, valtioneuvosto.fi, vero.fi, yle.fi, régions de bien-être | raho.fi, lainanavi.fi, luottonavi.fi, finaro.fi, summarum.fi, lowell.fi, takuusaatio.fi, ykkosperinta.fi, minilex.fi | **≈ 4-5 sur « ulosotto laskuri »** : maksukieltolaskuri.fi, ulosottolaskuri.fi, ulosottolaskuri.net, oindex.fi, budjetti.fi (2026) | suomichronicle.fi, vippi.info, talousopas.com, oikeusguru.fi, keskustelu.suomi24.fi |

**Requêtes imprenables à elles seules (10 places BLOQUÉ/DÉFENDU)** : SE « skuldsanering » (31,6 k), SE « inkasso avgift », SE
« betalningsföreläggande kostnad », NO « inkasso salær », NO « inkassoselskap », DK « gældssanering » (aucun indépendant vu), FI
« perintätoimisto kulut ». Sans SE skuldsanering et SE inkasso (63 k), le site garde ≈ 152 k : toujours au-dessus du plancher.

**Décision (§2.1) : GO.** Volume 100-300 k ; ≤ 3 CLONE par requête sauf FI « ulosotto laskuri » (4-5 clones, page « ulosotto » à
traiter selon la ligne « ≥ 4 CLONE » : angle net, voir plus bas) ; des PRENABLE classés dans chacun des quatre pays. Le SERP n'est pas
imprenable.

**Réserves dites franchement.**
- Les têtes SE (skuldsanering, inkasso) sont tenues par l'administration et des marques : clics d'abord sur les longues traînes datées
  (« förbehållsbelopp 2026 », « hur länge »).
- YMYL dettes : relecture niveau juriste de chaque paramètre ; plusieurs valeurs NO ne sont lues que par extrait (voir `PLAN-PAGES.md`).
- Trois réformes en cours changent les barèmes : NO nouvelle inkassolov (LOV-2026-05-22-19, date d'effet non fixée) et namsmann →
  namsfogd (LOV-2026-06-19-45) ; FI saisie sur salaire (HE 259/2026) ; SE kreditupplysningslagen (SFS 2026:1056 au 11.1.2027).
- FI : un calculateur officiel gratuit (asiointi.oikeus.fi maksukieltolaskuri) et des clones sur « ulosotto laskuri ».

## Défauts constatés (§2.4)

1. **Périmé.**
   - summarum.fi (suojaosuus, titre « 2026 », mis à jour le 17.11.2026) affiche 32,56 €/jour (chiffre 2024) ; 2026 = 33,03 €.
   - raho.fi donne pour 2025 32,56 €/9,52 € ; officiel 2025 = 32,88 €/9,61 €.
   - smartepenger.no (gjeldsordning, « sist oppdatert 09.06.2026 ») garde les livsoppholdssatser « til 1. juli 2025 » (11 046 kr) ;
     depuis le 1.7.2026 : 11 388 kr ; son calculateur a un champ de taux vide.
   - hurbra.se titre « Löneutmätning 2027 » avec les normalbelopp 2026 (2027 non publiés).
   - lawline.se (betalningsföreläggande) : réponse de 2019, total figé à la main.
2. **Faux ou contradictoire.**
   - DK RKI : dokument24.dk « mere end 200 kroner » ; la loi dit plus de 1 000 kr (databeskyttelsesloven § 21, stk. 3).
   - aeldresagen.dk (gældssanering, 14.1.2026) cite les satser de Gældsstyrelsen (7 880 kr) au lieu de ceux de la gældssanering
     (7 900 kr + 5 500 par conjoint, BEK 1431/2025).
   - NO betalingsanmerkning : kortio.no « slettet tre år etter at gjelden er betalt », contraire à kredittopplysningsloven § 24
     (n'est plus utilisée dès le paiement) ; d'autres disent 4 ans sans citer la loi.
   - FI maksuhäiriömerkintä : credigo.fi « 2-5 ans selon le type » sans détail ; luottotietolaki 18 § : 2 ans / 3 ans / 1 mois après paiement.
   - SE : resursbank.se « minst två år » (extrait) contre 3 ans (kreditupplysningslagen 8 §).
3. **Texte sans simulateur.** Partout sauf FI ulosotto : aucun calcul de frais d'inkasso plafonnés (SE 60/180/170 kr, NO salær × sats,
   DK bilag 1/2, FI 10 a/10 c §), aucune date d'effacement de fichage, aucun plan de skuldsanering/gjeldsordning/gældssanering chiffré.
4. **Leads.** Comparateurs de prêts (sambla, raho, lainanavi, vertaakorkoja, kortio) : le texte mène à un prêt de regroupement.

## Ce qu'on fait de mieux que chaque classé

- Clones FI (ulosottolaskuri.fi, maksukieltolaskuri.fi, oindex, budjetti) et outil officiel : on ajoute la taulukkomaksu payée sur chaque
  versement (asetus 35/1995), les vapaakuukaudet (UK 4:52-53) et la date de fin de saisie pour une dette donnée, en finnois et en
  anglais, sans lien vers un prêt ; on affiche la valeur 2027 dès sa publication.
- smartepenger.no, hurbra.se, summarum.fi : barèmes de l'année en cours avec date d'effet, et l'ancienne valeur à côté.
- Comparateurs et agences : le plafond légal des frais de recouvrement calculé sur le montant réel de la dette, « payez-vous trop ? »,
  sans formulaire ni prêt.
- Administrations : elles donnent la règle ; nous la transformons en montant, en date (fin d'un plan, effacement d'une anmärkning) et
  en comparaison entre les quatre pays (page anglaise).

## Actif de données (§2.2)

Quatre pays × (minimum vital par composition du foyer, plafonds de frais de recouvrement par tranche, taux de retard semestriel,
durées de fichage, durées de plan, frais d'huissier/de justice) × années (2026, 2027 dès publication). Aucun concurrent vu ne couvre
plus d'un pays ni plus de deux de ces dimensions.

## Leads (§2.3)

Agences, comparateurs de prêts et cabinets vendent un prêt ou une consultation. La v1 donne le chiffre sans rien demander et renvoie
vers les conseils publics gratuits (velkaneuvonta, kommunens budget- och skuldrådgivning, NAV, Gældsrådgivning) ; aucune mise en relation.

## Sources lues

Résultats de recherche ci-dessus (non géolocalisés), plus les pages ouvertes : summarum.fi, raho.fi, vertaakorkoja.fi, smartepenger.no,
kortio.no, aeldresagen.dk, dokument24.dk, hurbra.se, lawline.se. Lois et barèmes : voir `PLAN-PAGES.md`.
