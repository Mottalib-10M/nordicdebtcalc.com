"""Portage D (2026-11-27) : étape suivante, réponse, champs décisifs, dates d'exemple dans les specs. Chaque texte d'étape
reprend une démarche déjà écrite dans les pages du site (lues sur les sources officielles à la construction)."""
import pathlib
M = pathlib.Path('src/lib/minis')
def ed(f, pairs):
    p = M / f; s = p.read_text()
    if 'ensuite:' in s or 'sansEnsuite:' in s: print('déjà', f); return
    for a, b in pairs:
        assert s.count(a) == 1, (f, a[:70], s.count(a))
        s = s.replace(a, b)
    p.write_text(s)
def ens(texte_l, texte_en, lien=None):
    li = ''
    if lien: li = f", lien: T(l, ['{lien[0]}', '{lien[1]}'], ['{lien[2]}', '{lien[3]}']) as [string, string]"
    return f"cta: '',\n  ensuite: {{ texte: T(l, '{texte_l}', '{texte_en}'){li} }},"
C = "cta: '',"
SKS = ('Skuldsanering →', '/sv/skuldsanering/', 'Debt restructuring →', '/en/sweden/debt-restructuring/')
GJO = ('Gjeldsordning →', '/nb/gjeldsordning/', 'Debt settlement →', '/en/norway/gjeldsordning-debt-settlement/')
INS = ('Når blir salæret doblet? →', '/nb/inkassoselskap/', 'When does the fee double? →', '/en/norway/collection-agency-deadlines/')
GSA = ('Gældssanering →', '/da/gaeldssanering/', 'Debt relief →', '/en/denmark/gaeldssanering-debt-relief/')
VNE = ('Velkaneuvonta →', '/fi/velkaneuvonta/', 'Debt counselling →', '/en/finland/velkaneuvonta-debt-counselling/')
VJ = ('Velkajärjestely →', '/fi/velkajarjestely/', 'Debt adjustment →', '/en/finland/velkajarjestely-debt-adjustment/')

# ---------- Suède ----------
ed('se-loneutmatning.ts', [
  (C, ens('Har lön, hyra eller familj ändrats? Begär att Kronofogden räknar om förbehållsbeloppet, och visa kvitton för nödvändiga kostnader som normalbeloppet inte täcker.', 'Have your pay, rent or family changed? Ask Kronofogden to recalculate the protected amount, and show receipts for necessary costs the standard amount does not cover.')),
  ("max: 10, avance: true },\n    { id: 'alder'", "max: 10, avance: true, decisif: true },\n    { id: 'alder'"),
  ("max: 25, avance: true, showIf: (v) => v.barn > 0 }", "max: 25, avance: true, decisif: true, showIf: (v) => v.barn > 0 }"),
  ("], avance: true },\n    { id: 'andel'", "], avance: true, decisif: true },\n    { id: 'andel'"),
  ("    return {\n      head: [T(l, 'Kronofogden kan ta per månad'",
   "    return {\n      // Lön under förbehållsbeloppet : la raison du 0 kr en gros (testeurs du 26/11 : « 0 kr non expliqué »).\n      reponse: r.utmatning === 0 ? T(l, 'Inget dras: lönen är lägre än förbehållsbeloppet', 'Nothing is taken: your pay is below the protected amount') : undefined,\n      head: [T(l, 'Kronofogden kan ta per månad'"),
  ("[T(l, 'Du behåller (förbehållsbelopp)', 'You keep (protected amount)'), kr(r.kvar, l)],",
   "[T(l, 'Förbehållsbelopp (det du har rätt att behålla)', 'Protected amount (what you are entitled to keep)'), kr(r.totalt, l)],\n        [T(l, 'Du behåller av lönen', 'You keep from your pay'), kr(r.kvar, l)],"),
])
ed('se-check.ts', [
  (C, ens('Räcker det inte inom fem år kan skuldsanering bli aktuell: du ansöker hos Kronofogden, och den kommunala budget- och skuldrådgivningen hjälper gratis med ansökan.', 'If five years are not enough, debt restructuring may apply: you apply to Kronofogden, and the free municipal budget and debt advice service helps with the application.', SKS)),
  ("max: 200000, avance: true },", "max: 200000, avance: true, decisif: true },"),
  ("def: EX.se.children, max: 10, avance: true },", "def: EX.se.children, max: 10, avance: true, decisif: true },"),
  ("      verdict: true,\n      head: [T(l, 'Tid att betala allt med det du har över', 'Time to repay everything from what you have left'), Number.isFinite(manader) ? T(l, `${num(ar, l)} år`, `${num(ar, l)} years`) : T(l, 'Går inte: inget betalningsutrymme', 'Not possible: no room to pay')],\n      rows: [\n        [T(l, 'Över förbehållsbeloppet per månad', 'Above the protected amount each month'), kr(r.utmatning, l)],\n        [T(l, 'Kan skuldsanering vara aktuell?', 'Could debt restructuring apply?'), manader > plan ? T(l, 'Möjligen: skulderna räcker längre än fem år', 'Possibly: the debts outlast five years') : T(l, 'Knappast: du kan betala inom fem år', 'Unlikely: you can pay within five years')],\n      ],",
   "      verdict: true,\n      reponse: Number.isFinite(manader) ? T(l, `${num(ar, l)} år att betala allt`, `${num(ar, l)} years to repay everything`) : T(l, 'Går inte: inget betalningsutrymme', 'Not possible: no room to pay'),\n      head: [T(l, 'Kan skuldsanering vara aktuell?', 'Could debt restructuring apply?'), manader > plan ? T(l, 'Möjligen, skulderna räcker längre än fem år', 'Possibly, the debts outlast five years') : T(l, 'Knappast, du kan betala inom fem år', 'Unlikely, you can pay within five years')],\n      rows: [\n        [T(l, 'Över förbehållsbeloppet per månad', 'Above the protected amount each month'), kr(r.utmatning, l)],\n      ],"),
])
ed('se-skuldsanering.ts', [
  (C, ens('Du ansöker om skuldsanering hos Kronofogden. Den kommunala budget- och skuldrådgivningen hjälper gratis med ansökan.', 'You apply for debt restructuring to Kronofogden. The free municipal budget and debt advice service helps with the application.')),
  ("def: EX.se.children, max: 10, avance: true },", "def: EX.se.children, max: 10, avance: true, decisif: true },"),
  ("max: 25, avance: true, showIf", "max: 25, avance: true, decisif: true, showIf"),
])
ed('se-forelaggande.ts', [
  (C, ens('Vill du bestrida: svara Kronofogden skriftligt före sista dagen. Svarar du inte meddelar Kronofogden utslag enligt ansökan.', 'To dispute, reply to Kronofogden in writing before the last day. If you do not reply, Kronofogden issues a judgment in line with the application.')),
  ("def: 10, max: 31 },", "def: 10, max: 31, dateExemple: { joursAvant: 7, partie: 'j' } },"),
  ("def: 11, options: moisOpts(l) },", "def: 11, options: moisOpts(l), dateExemple: { joursAvant: 7, partie: 'm' } },"),
  ("def: 2026, options: anneeOpts(2025, 2027) },", "def: 2026, options: anneeOpts(2025, 2027), dateExemple: { joursAvant: 7, partie: 'a' } },"),
])
ed('se-inkasso.ts', [
  (C, ens('Betala hela beloppet, eller bestrid skriftligt hos inkassobolaget den del du anser är fel. Ett krav som du bestrider går inte vidare till utslag utan domstol.', 'Pay the full amount, or dispute in writing to the agency the part you think is wrong. A claim you dispute cannot reach a judgment without a court.')),
])
ed('se-inkassobolag.ts', [
  (C, ens('Bestrid skriftligt den del som överstiger taket och betala resten.', 'Dispute in writing the part above the cap and pay the rest.')),
  ("      verdict: true,\n      head:", "      verdict: true,\n      reponse: r.totalt > 0 ? T(l, `Ja, ${kr(r.totalt, l)} för mycket`, `Yes, ${kr(r.totalt, l)} too much`) : T(l, 'Nej, avgifterna håller sig inom taket', 'No, the fees are within the cap'),\n      head:"),
  ("      note: T(l, 'Bestrid skriftligt den del som överstiger taket och betala resten.', 'Dispute in writing the part above the cap and pay the rest.'),\n", ""),
])
ed('se-inkassokrav.ts', [
  (C, ens('Betala innan ärendet går vidare, eller bestrid skriftligt hos inkassobolaget om kravet är fel. Ett krav som du bestrider går inte vidare till utslag utan domstol.', 'Pay before the case moves on, or dispute in writing to the agency if the claim is wrong. A claim you dispute cannot reach a judgment without a court.')),
])
ed('se-anmarkning.ts', [
  (C, ens('Finns anmärkningen kvar efter det datumet, be kreditupplysningsföretaget ta bort den med hänvisning till kreditupplysningslagen 8 §.', 'If the remark is still there after that date, ask the credit reference agency to remove it, citing section 8 of the Credit Information Act.')),
  (", utslag hos Kronofogden i mars 2026', ', Kronofogden judgment in March 2026'", ", utslag hos Kronofogden för åtta månader sedan', ', Kronofogden judgment eight months ago'"),
  ("def: 3, options: moisOpts(l) },", "def: 3, options: moisOpts(l), dateExemple: { joursAvant: 240, partie: 'm' } },"),
  ("def: 2026, options: anneeOpts(2018, 2027) },", "def: 2026, options: anneeOpts(2018, 2027), dateExemple: { joursAvant: 240, partie: 'a' } },"),
  ("      verdict: true,\n      head:", "      verdict: true,\n      reponse: borta ? T(l, 'Ska redan vara borttagen', 'Should already be gone') : T(l, 'Finns kvar i dag', 'Still on file today'),\n      head:"),
  (", [T(l, 'Läget i dag', 'Status today'), borta ? T(l, 'Ska redan vara borttagen', 'Should already be gone') : T(l, 'Finns kvar', 'Still on file')]]", "]"),
])
ed('se-skuldebrev.ts', [
  (C, "cta: '',\n  sansEnsuite: 'Lån mellan privatpersoner : l’outil donne une mensualité et une date de prescription ; aucune démarche n’en découle (rien de sourcé à proposer).',"),
  ("def: 1, options: moisOpts(l), avance: true },", "def: 1, options: moisOpts(l), avance: true, dateExemple: { joursAvant: 0, partie: 'm' } },"),
  ("def: 2026, options: anneeOpts(2016, 2027), avance: true },", "def: 2026, options: anneeOpts(2016, 2027), avance: true, dateExemple: { joursAvant: 0, partie: 'a' } },"),
])

# ---------- Norvège ----------
ed('no-namsmannen.ts', [
  (C, ens('Har du nødvendige utgifter som ikke er med i satsene, be namsfogden om en konkret vurdering før trekket fastsettes.', 'If you have necessary costs not covered by the rates, ask the namsfogd for an individual assessment before the deduction is set.')),
])
ed('no-check.ts', [
  (C, ens('Tar det mer enn fem år, kan gjeldsordning være aktuelt. Du søker hos namsfogden i kommunen der du bor.', 'If it takes more than five years, debt settlement may apply. You apply to the namsfogd in the municipality where you live.', GJO)),
  ("max: 200000, avance: true },", "max: 200000, avance: true, decisif: true },"),
  ("def: EX.no.children, max: 10, avance: true },", "def: EX.no.children, max: 10, avance: true, decisif: true },"),
  ("      verdict: true,\n      head: [T(l, 'Tid til alt er betalt med det du har til overs', 'Time to repay everything from what you have left'), maneder ? T(l, `${num(ar, l)} år`, `${num(ar, l)} years`) : T(l, 'Går ikke: ingenting til overs', 'Not possible: nothing left over')],\n      rows: [\n        [T(l, 'Til overs etter livsopphold og bolig, per måned', 'Above the living allowance each month'), kr(r.trekk, l)],\n        [T(l, 'Kan gjeldsordning være aktuelt?', 'Could debt settlement apply?'), lang ? T(l, 'Kanskje: Det tar mer enn fem år å betale', 'Possibly: the debts outlast five years') : T(l, 'Neppe: Du kan betale innen fem år', 'Unlikely: you can pay within five years')],\n      ],",
   "      verdict: true,\n      reponse: maneder ? T(l, `${num(ar, l)} år før alt er betalt`, `${num(ar, l)} years to repay everything`) : T(l, 'Går ikke: ingenting til overs', 'Not possible: nothing left over'),\n      head: [T(l, 'Kan gjeldsordning være aktuelt?', 'Could debt settlement apply?'), lang ? T(l, 'Kanskje, det tar mer enn fem år å betale', 'Possibly, the debts outlast five years') : T(l, 'Neppe, du kan betale innen fem år', 'Unlikely, you can pay within five years')],\n      rows: [\n        [T(l, 'Til overs etter livsopphold og bolig, per måned', 'Above the living allowance each month'), kr(r.trekk, l)],\n      ],"),
])
ed('no-gjeldsordning.ts', [
  (C, ens('Du søker om gjeldsordning hos namsfogden i kommunen der du bor. Namsfogden og kreditorene fastsetter beløpet.', 'You apply for debt settlement to the namsfogd in the municipality where you live. The namsfogd and the creditors set the amount.')),
  ("def: EX.no.children, max: 10, avance: true },", "def: EX.no.children, max: 10, avance: true, decisif: true },"),
  ("max: 25, avance: true, showIf", "max: 25, avance: true, decisif: true, showIf"),
])
ed('no-inkasso.ts', [
  (C, ens('Betal før det har gått 28 dager etter fristen i betalingsoppfordringen, ellers kan salæret dobles. Er du uenig i kravet, si fra skriftlig til inkassoselskapet.', 'Pay before 28 days have passed after the deadline in the payment demand, or the fee can double. If you dispute the claim, tell the agency in writing.', INS)),
  ("T(l, 'Mer enn 28 dager over fristen', 'More than 28 days past its deadline')", "T(l, 'Over 28 dager etter fristen i betalingsoppfordringen', 'Over 28 days past the payment demand deadline')"),
  ("T(l, 'Lett salær, høyst', 'Light fee, at most')", "T(l, 'Lett salær (inkassoselskapets gebyr), høyst', 'Light fee (the agency’s charge), at most')"),
  ("T(l, 'Tungt salær, høyst', 'Heavy fee, at most')", "T(l, 'Tungt salær (inkassoselskapets gebyr), høyst', 'Heavy fee (the agency’s charge), at most')"),
])
ed('no-inkassoselskap.ts', [
  (C, ens('Betal eller kom med innsigelser innen fristen i betalingsoppfordringen. Betaler du ikke innen 28 dager etter fristen, kan salæret dobles.', 'Pay or raise objections within the deadline in the payment demand. If you do not pay within 28 days after the deadline, the fee can double.')),
])
ed('no-anmerkning.ts', [
  (C, ens('Er kravet betalt, be kreditor eller inkassoselskapet melde fra om oppgjøret, og sjekk selv hos kredittopplysningsforetaket.', 'If the claim is paid, ask the creditor or the agency to report the settlement, and check with the credit reference agency yourself.')),
  (", anmerkning registrert i mars 2026', ', remark registered in March 2026'", ", anmerkning registrert for åtte måneder siden', ', remark registered eight months ago'"),
  ("def: 3, options: moisOpts(l) },", "def: 3, options: moisOpts(l), dateExemple: { joursAvant: 240, partie: 'm' } },"),
  ("def: 2026, options: anneeOpts(2018, 2027) },", "def: 2026, options: anneeOpts(2018, 2027), dateExemple: { joursAvant: 240, partie: 'a' } },"),
  ("      verdict: true,\n      head:", "      verdict: true,\n      reponse: borte ? T(l, 'Skal være slettet', 'Should be gone') : T(l, 'Kan fortsatt brukes', 'May still be used'),\n      head:"),
  ("        [T(l, 'Status i dag', 'Status today'), borte ? T(l, 'Skal være slettet', 'Should be gone') : T(l, 'Kan fortsatt brukes', 'May still be used')],\n", ""),
])
ed('no-tvangssalg.ts', [
  (C, ens('Betaler du kravet med renter og kostnader, stanser saken. Svar innen fristen i varselet.', 'Paying the claim with interest and costs stops the case. Respond within the deadline in the notice.')),
  (", varsel om tvangssalg sendt 1. september 2026', ', notice of forced sale sent on 1 September 2026'", ", varsel om tvangssalg sendt denne måneden', ', notice of forced sale sent this month'"),
  ("def: 9, options: moisOpts(l) },", "def: 9, options: moisOpts(l), dateExemple: { joursAvant: 0, partie: 'm' } },"),
  ("def: 2026, options: anneeOpts(2024, 2027) },", "def: 2026, options: anneeOpts(2024, 2027), dateExemple: { joursAvant: 0, partie: 'a' } },"),
])

# ---------- Danemark ----------
ed('dk-check.ts', [
  (C, ens('Kan du ikke betale inden for tre år, kan gældssanering komme på tale. Du søger hos skifteretten.', 'If you cannot pay within three years, debt relief may apply. You apply to the bankruptcy court (skifteretten).', GSA)),
  ("max: 200000, avance: true },", "max: 200000, avance: true, decisif: true },"),
  ("def: EX.dk.children, max: 10, avance: true },", "def: EX.dk.children, max: 10, avance: true, decisif: true },"),
  ("      verdict: true,\n      head: [T(l, 'Så længe tager det at betale alt med det, du har til overs', 'Time to repay everything from what you have left'), maneder ? T(l, `${num(Math.ceil(maneder / 12), l)} år`, `${num(Math.ceil(maneder / 12), l)} years`) : T(l, 'Kan ikke lade sig gøre: intet til overs', 'Not possible: nothing left over')],\n      rows: [\n        [T(l, 'Til overs efter bolig og rådighedsbeløb', 'Left after housing and the disposable amount'), kr(r.perManed, l)],\n        [T(l, 'Kan gældssanering komme på tale?', 'Could debt relief apply?'), lang ? T(l, 'Måske: det tager mere end tre år at betale', 'Possibly: the debts outlast three years') : T(l, 'Næppe: du kan betale inden for tre år', 'Unlikely: you can pay within three years')],\n      ],",
   "      verdict: true,\n      reponse: maneder ? T(l, `${num(Math.ceil(maneder / 12), l)} år om at betale alt`, `${num(Math.ceil(maneder / 12), l)} years to repay everything`) : T(l, 'Kan ikke lade sig gøre: intet til overs', 'Not possible: nothing left over'),\n      head: [T(l, 'Kan gældssanering komme på tale?', 'Could debt relief apply?'), lang ? T(l, 'Måske, det tager mere end tre år at betale', 'Possibly, the debts outlast three years') : T(l, 'Næppe, du kan betale inden for tre år', 'Unlikely, you can pay within three years')],\n      rows: [\n        [T(l, 'Til overs efter bolig og rådighedsbeløb', 'Left after housing and the disposable amount'), kr(r.perManed, l)],\n      ],"),
])
ed('dk-gaeldssanering.ts', [
  (C, ens('Du søger om gældssanering hos skifteretten, som fastsætter afdraget.', 'You apply for debt relief to the bankruptcy court (skifteretten), which sets the instalment.')),
  ("def: EX.dk.children, max: 10, avance: true },", "def: EX.dk.children, max: 10, avance: true, decisif: true },"),
  ("max: 17, avance: true, showIf", "max: 17, avance: true, decisif: true, showIf"),
])
ed('dk-inkasso.ts', [
  (C, ens('Tjek brevet: kræves der mere end beløbet her, ligger det over lovens grænser.', 'Check the letter: anything claimed above this amount is over the statutory limits.')),
])
ed('dk-fogedretten.ts', [
  (C, ens('Læs fristen i brevet. Gør du indsigelse mod et betalingspåkrav inden for fristen, fortsætter sagen som en almindelig retssag.', 'Read the deadline in the letter. If you object to a payment order within it, the case continues as an ordinary lawsuit.')),
])
ed('dk-rki.ts', [
  (C, ens('Er betingelserne ikke opfyldt, så bed bureauet om at slette oplysningen. Har du betalt, så bed kreditor bekræfte betalingen skriftligt, og spørg bureauet, hvornår registreringen fjernes.', 'If the conditions are not met, ask the agency to delete the entry. If you have paid, ask the creditor to confirm payment in writing and ask the agency when the entry goes.')),
  ("`, gæld på ${kr(v.belob, l)} fra marts 2026`, `, debt of ${kr(v.belob, l)} from March 2026`", "`, gæld på ${kr(v.belob, l)} fra for otte måneder siden`, `, debt of ${kr(v.belob, l)} from eight months ago`"),
  ("def: 3, options: moisOpts(l), avance: true },", "def: 3, options: moisOpts(l), avance: true, dateExemple: { joursAvant: 240, partie: 'm' } },"),
  ("def: 2026, options: anneeOpts(2018, 2027), avance: true },", "def: 2026, options: anneeOpts(2018, 2027), avance: true, dateExemple: { joursAvant: 240, partie: 'a' } },"),
  ("      verdict: true,\n      head: [T(l, 'Må gælden videregives til et kreditoplysningsbureau?', 'May the debt be passed to a credit reference agency?'), r.kan ? T(l, 'Ja, betingelserne er opfyldt', 'Yes, the conditions are met') : T(l, 'Nej, ikke efter loven', 'No, not under the Act')],\n      rows: [\n        [T(l, 'Beløbsgrænse', 'Amount threshold'), T(l, `over ${kr(r.graense, l)}`, `over ${kr(r.graense, l)}`)],",
   "      verdict: true,\n      reponse: r.kan ? T(l, 'Ja, betingelserne er opfyldt', 'Yes, the conditions are met') : T(l, 'Nej, ikke efter loven', 'No, not under the Act'),\n      head: [T(l, 'Beløbsgrænse', 'Amount threshold'), T(l, `over ${kr(r.graense, l)}`, `over ${kr(r.graense, l)}`)],\n      rows: ["),
])

# ---------- Finlande ----------
ed('fi-ulosotto.ts', [
  (C, ens('Jos palkka ei riitä välttämättömiin menoihin, voit pyytää ulosottolaitokselta ulosmittauksen lykkäämistä tai rajoittamista.', 'If your pay does not cover necessary costs, you can ask the enforcement authority to defer or restrict the garnishment.')),
])
ed('fi-check.ts', [
  (C, ens('Jos maksaminen kestäisi yli kolme vuotta, velkajärjestely voi tulla kyseeseen. Talous- ja velkaneuvonta on maksutonta.', 'If repayment would take more than three years, debt adjustment may apply. Financial and debt counselling is free of charge.', VNE)),
  ("def: EX.fi.children, max: 10, avance: true },", "def: EX.fi.children, max: 10, avance: true, decisif: true },"),
  ("      verdict: true,\n      head: [T(l, 'Aika, jos velat perittäisiin palkasta ulosotossa', 'Time if the debts were collected from pay by enforcement'), r.kuukaudet ? T(l, `${num(Math.ceil(r.kuukaudet / 12), l)} ${Math.ceil(r.kuukaudet / 12) === 1 ? 'vuosi' : 'vuotta'}`, `${num(Math.ceil(r.kuukaudet / 12), l)} years`) : T(l, 'Ei onnistu: palkka jää suojaosuuden alle', 'Not possible: pay is under the protected portion')],\n      rows: [\n        [T(l, 'Palkasta ulosmitattaisiin kuukaudessa', 'Garnished from pay each month'), eur(r.maara, l, 2)],\n        [T(l, 'Voisiko velkajärjestely tulla kyseeseen?', 'Could debt adjustment apply?'), pitka ? T(l, 'Mahdollisesti: maksu kestäisi yli kolme vuotta', 'Possibly: the debts outlast three years') : T(l, 'Tuskin: velat hoituvat kolmessa vuodessa', 'Unlikely: the debts clear within three years')],\n      ],",
   "      verdict: true,\n      reponse: r.kuukaudet ? T(l, `${num(Math.ceil(r.kuukaudet / 12), l)} ${Math.ceil(r.kuukaudet / 12) === 1 ? 'vuosi' : 'vuotta'} ulosotossa`, `${num(Math.ceil(r.kuukaudet / 12), l)} years of enforcement`) : T(l, 'Ei onnistu: palkka jää suojaosuuden alle', 'Not possible: pay is under the protected portion'),\n      head: [T(l, 'Voisiko velkajärjestely tulla kyseeseen?', 'Could debt adjustment apply?'), pitka ? T(l, 'Mahdollisesti, maksu kestäisi yli kolme vuotta', 'Possibly, the debts outlast three years') : T(l, 'Tuskin, velat hoituvat kolmessa vuodessa', 'Unlikely, the debts clear within three years')],\n      rows: [\n        [T(l, 'Palkasta ulosmitattaisiin kuukaudessa', 'Garnished from pay each month'), eur(r.maara, l, 2)],\n      ],"),
])
ed('fi-velkajarjestely.ts', [
  (C, ens('Talous- ja velkaneuvonta on maksutonta. Käräjäoikeus vahvistaa maksuohjelman.', 'Financial and debt counselling is free of charge. The district court confirms the programme.', VNE)),
])
ed('fi-velkaneuvonta.ts', [
  (C, ens('Jos et pysty maksamaan, talous- ja velkaneuvonta on maksutonta.', 'If you cannot pay, financial and debt counselling is free of charge.', VJ)),
  ("`, velka ${eur(v.maara, l)}, erääntynyt maaliskuussa 2026`, `, debt ${eur(v.maara, l)}, due in March 2026`", "`, velka ${eur(v.maara, l)}, erääntynyt kahdeksan kuukautta sitten`, `, debt ${eur(v.maara, l)}, due eight months ago`"),
  ("def: 3, options: moisOpts(l), avance: true },", "def: 3, options: moisOpts(l), avance: true, dateExemple: { joursAvant: 240, partie: 'm' } },"),
  ("def: 2026, options: anneeOpts(2005, 2027), avance: true },", "def: 2026, options: anneeOpts(2005, 2027), avance: true, dateExemple: { joursAvant: 240, partie: 'a' } },"),
])
ed('fi-perinta.ts', [
  (C, ens('Riitauta enimmäismäärän ylittävät kulut kirjallisesti perintätoimistolle. Perintätoimisto ei saa jatkaa selvästi riitautetun saatavan vapaaehtoista perintää.', 'Dispute the costs above the maximum in writing to the collection agency. The agency may not continue out-of-court collection of a clearly disputed claim.')),
])
ed('fi-merkinta.ts', [
  (C, ens('Kun velka on maksettu, pyydä velkojaa ilmoittamaan maksusta luottotietoyhtiölle.', 'Once the debt is paid, ask the creditor to report the payment to the credit reference agency.')),
  (", merkintä tehty maaliskuussa 2026', ', entry recorded in March 2026'", ", merkintä tehty kahdeksan kuukautta sitten', ', entry recorded eight months ago'"),
  ("def: 3, options: moisOpts(l) },", "def: 3, options: moisOpts(l), dateExemple: { joursAvant: 240, partie: 'm' } },"),
  ("def: 2026, options: anneeOpts(2019, 2027) },", "def: 2026, options: anneeOpts(2019, 2027), dateExemple: { joursAvant: 240, partie: 'a' } },"),
  ("      verdict: true,\n      head:", "      verdict: true,\n      reponse: maksettu ? T(l, 'Poistetaan maksun jälkeen', 'Removed after payment') : r.pvm <= BUILD_TODAY ? T(l, 'Pitäisi olla jo poistettu', 'Should already be gone') : T(l, 'Voi vielä näkyä', 'May still appear'),\n      head:"),
  ("        [T(l, 'Tilanne tänään', 'Status today'), r.pvm <= BUILD_TODAY ? T(l, 'Pitäisi olla jo poistettu', 'Should already be gone') : T(l, 'Voi vielä näkyä', 'May still appear')],\n", ""),
])
ed('en-compare.ts', [
  (C, "cta: '',\n  ensuite: { texte: 'Open the pages of the country whose rules apply to you: each one has its own calculator.' },"),
])
print('ok')
