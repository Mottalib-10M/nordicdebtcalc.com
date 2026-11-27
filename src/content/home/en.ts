import { defineHome, type Helpers } from '../../lib/guide-types';
import { helpers } from '../../lib/helpers';
import { MOTEURS } from '../../lib/engine/index';
import { PAGES } from '../../lib/guides';
import { PAYS, PAYS_LISTE, type Pays } from '../../lib/pays';
import type { Synthese } from '../../lib/guide-types';

/** Accueil anglais : compare les pays construits (ceux qui ont des pages ET un moteur avec synthese()). Un pays s'ajoute seul
 *  au tableau ; son paragraphe (`SECTION`) et ses sources (`SOURCES`) s'écrivent ici. */
const actifs = PAYS_LISTE.filter((p) => 'synthese' in MOTEURS[p] && PAGES.some((g) => g.pays === p));
const manquants = PAYS_LISTE.filter((p) => !actifs.includes(p));
const hp = (p: Pays) => helpers('en', p);
const syn = (p: Pays, jour: string) => (MOTEURS[p] as unknown as { synthese: (j: string) => Synthese }).synthese(jour);
const liste = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);
const noms = (ps: Pays[]) => liste(ps.map((p) => PAYS[p].nomEn));

const tableau = (H: Helpers) => H.table(
  ['Country', 'Kept by a single adult per month, before housing', 'Debt relief plan', 'Longest default entry', 'Late interest today'],
  actifs.map((p) => { const s = syn(p, H.today); const h = hp(p); return [PAYS[p].nomEn, h.kr(s.minimumSeul, s.minimumSeul % 1 ? 2 : 0), `${h.num(s.dureePlan)} years`, `${h.num(s.dureeFichage)} years`, h.pct(s.tauxRetard, 2)]; }),
  'Key figures by country, each from the statute or regulation linked in the sections that follow', ['l', 'r', 'r', 'r', 'r'],
);

const PHRASE: Partial<Record<Pays, (jour: string) => string>> = {
  se: (j) => { const h = hp('se'); const s = syn('se', j); return `In Sweden, Kronofogden leaves a single adult a standard amount of ${h.kr(s.minimumSeul)} a month plus housing, debt restructuring normally runs for ${h.num(s.dureePlan)} years, a payment remark stays for ${h.num(s.dureeFichage)} years even if you pay, and late interest is ${h.pct(s.tauxRetard, 2)}.`; },
  no: (j) => { const h = hp('no'); const s = syn('no', j); return `In Norway, the living-allowance rate is ${h.kr(s.minimumSeul)} a month plus housing, a debt settlement lasts ${h.num(s.dureePlan)} years, a payment remark may be used for ${h.num(s.dureeFichage)} years at most but must go as soon as the claim is settled, and late interest is ${h.pct(s.tauxRetard, 2)}.`; },
  dk: (j) => { const h = hp('dk'); const s = syn('dk', j); return `In Denmark, private creditors cannot garnish wages at all; in debt relief the disposable amount is ${h.kr(s.minimumSeul)} a month after housing, the instalment period is ${h.num(s.dureePlan)} years, adverse credit data may not be older than ${h.num(s.dureeFichage)} years, and late interest is ${h.pct(s.tauxRetard, 2)}.`; },
  fi: (j) => { const h = hp('fi'); const s = syn('fi', j); return `In Finland, the protected portion is ${h.kr(s.minimumSeul, 2)} a month for a person living alone and only part of the pay over it is garnished, a debt adjustment programme normally lasts ${h.num(s.dureePlan)} years, a payment default entry lasts ${h.num(s.dureeFichage)} years at most and goes within a month once the debt is paid, and late interest is ${h.pct(s.tauxRetard, 2)}.`; },
};

const SECTION: Partial<Record<Pays, (H: Helpers) => string>> = {
  se: () => { const h = hp('se'); return `<h3>Sweden: Kronofogden, inkasso and skuldsanering</h3>
<p>A Swedish collection agency may add only the fees allowed by ${h.src('inkassokostnadslag', 'the Act on compensation for debt-collection costs')}: ${h.kr(h.P.inkasso.inkassokrav)} for a collection demand, ${h.kr(h.P.inkasso.avbetalningsplan)} for an instalment plan and ${h.kr(h.P.inkasso.paminnelse)} for an agreed reminder, with late interest under ${h.src('rantelag', 'the Interest Act')}. See ${h.a('se-inkasso', 'what inkasso costs')}, ${h.a('se-inkassobolag', 'how to check an agency’s letter')} and ${h.a('se-inkassokrav', 'what follows an unpaid demand')}. An unanswered ${h.a('se-betalningsforelaggande', 'order to pay')} from Kronofogden, the Swedish Enforcement Authority, becomes a judgment and a ${h.a('se-betalningsanmarkning', 'payment remark')}. Under ${h.src('utsokningsbalk', 'the Enforcement Code')} the ${h.a('se-loneutmatning', 'wage garnishment')} leaves you the standard amount in ${h.src('kfmfs', 'Kronofogden’s regulation')} plus housing. People who cannot pay can apply for ${h.a('se-skuldsanering', 'debt restructuring')} under ${h.src('skuldsaneringslag', 'the Debt Restructuring Act')}, and a private loan is best recorded in a ${h.a('se-skuldebrev', 'written IOU')}.</p>`; },
  no: () => { const h = hp('no'); return `<h3>Norway: namsfogden, inkasso and gjeldsordning</h3>
<p>Norwegian collection fees are multiples of a base rate of ${h.kr(h.P.inkasso.sats)} set in ${h.src('inkassoforskriften', 'the Debt Collection Regulations')}, and they double once you are more than ${h.num(h.P.inkasso.tungtDager)} days past the deadline in the payment demand: see ${h.a('no-inkasso', 'what inkasso costs in Norway')} and ${h.a('no-inkassoselskap', 'the deadlines in an agency’s letters')}. The enforcement officer, renamed namsfogden in 2026, orders the ${h.a('no-namsmannen', 'wage deduction')} using the rates in ${h.src('livsoppholdsforskrift', 'the living-allowance regulation')}, and a mortgage lender can ask the district court for a ${h.a('no-tvangssalg', 'forced sale')}. A ${h.a('no-gjeldsordning', 'debt settlement')} under ${h.src('gjeldsordningsloven', 'the Debt Settlement Act')} cancels what is left after the period, and ${h.src('kredittopplysningsloven', 'the Credit Information Act')} decides how long a ${h.a('no-betalingsanmerkning', 'payment remark')} may be used.</p>`; },
  dk: () => { const h = hp('dk'); return `<h3>Denmark: fogedretten, inkasso, RKI and gældssanering</h3>
<p>In Denmark ${h.src('renteloven', 'the Interest Act')} limits reminder fees to ${h.kr(h.P.rykker.gebyr)} each, three at most, and a table caps the collection costs: see ${h.a('dk-inkasso', 'what inkasso costs in Denmark')}. Enforcement goes through the ${h.a('dk-fogedretten', 'bailiff’s court')}, where a payment order or a levy costs ${h.kr(h.P.retsafgift.udlaeg)} under ${h.src('retsafgiftsloven', 'the Court Fees Act')} and a modest home is protected. A debt above ${h.kr(h.P.rki.privatGraense)} that you have acknowledged in writing, or that has reached court, can be reported to ${h.a('dk-rki', 'RKI')} under ${h.src('databeskyttelsesloven', 'the Data Protection Act')}. The bankruptcy court can grant ${h.a('dk-gaeldssanering', 'debt relief')} under ${h.src('konkursloven', 'the Bankruptcy Act')}, with an instalment period of ${h.num(h.P.gaeldssanering.planAr)} years.</p>`; },
  fi: () => { const h = hp('fi'); return `<h3>Finland: ulosotto, perintä and velkajärjestely</h3>
<p>Finnish ${h.src('perintalaki', 'debt collection law')} caps what a collection agency may charge a consumer at ${h.kr(h.P.perinta.portaat[0].yhteensa)}, ${h.kr(h.P.perinta.portaat[1].yhteensa)} or ${h.kr(h.P.perinta.portaat[2].yhteensa)} in total, depending on the size of the debt: see ${h.a('fi-perintatoimisto', 'collection costs in Finland')}. After a judgment the debt is collected by ${h.a('fi-ulosotto', 'wage garnishment')}, where ${h.src('ulosottolaitos', 'the National Enforcement Authority')} leaves a protected portion of ${h.kr(h.P.suojaosuus.velallinen, 2)} a day plus ${h.kr(h.P.suojaosuus.huollettava, 2)} for each dependant. An insolvent person can apply to the district court for ${h.a('fi-velkajarjestely', 'debt adjustment')} under ${h.src('velkajarjestelylaki', 'the Act on the Adjustment of the Debts of a Private Individual')}, and free ${h.a('fi-velkaneuvonta', 'debt counselling')} helps with the application and with checking whether a debt is time-barred. ${h.src('luottotietolaki', 'The Credit Information Act')} decides when a ${h.a('fi-maksuhairiomerkinta', 'payment default entry')} is removed.</p>`; },
};

const SOURCES: Record<Pays, string[]> = {
  se: ['kfmfs', 'utsokningsbalk', 'skuldsaneringslag', 'inkassokostnadslag', 'kreditupplysningslag', 'rantelag'],
  no: ['livsoppholdsforskrift', 'gjeldsordningsloven', 'inkassoforskriften', 'kredittopplysningsloven', 'forsinkelsesrenteloven'],
  dk: ['gaeldssaneringsbek2026', 'konkursloven', 'renteloven', 'databeskyttelsesloven', 'retsafgiftsloven'],
  fi: ['ulosottolaitos', 'velkajarjestelylaki', 'perintalaki', 'luottotietolaki', 'korkolaki'],
};

export default defineHome({
  pays: 'se', mini: 'en-compare',
  sources: actifs.flatMap((p) => SOURCES[p].map((k) => `${p}:${k}`)),
  texte: {
    title: 'Nordic debt calculators 2026: collection and garnishment',
    description: 'Debt in the Nordics in 2026: what wage garnishment leaves you, collection fee caps, debt relief plans and when a payment remark goes. From official sources.',
    h1: 'Debt in the Nordics: what you keep and how long it takes',
    intro: 'Debt calculators for the Nordic countries: choose a country to see what enforcement leaves you each month, how long a debt relief plan runs and today’s late-interest rate.',
    resume: (H) => `${noms(actifs)} follow the same broad path when a debt is not paid: a reminder, a collection letter, a decision by a court or an enforcement authority, and then seizure of pay or property. The caps, the protected amounts and the time limits differ sharply, and each is fixed in the national currency by that country’s own law. ${actifs.map((p) => PHRASE[p]?.(H.today) ?? '').join(' ')} Every figure on this site was read in the statute, the regulation or the authority’s own publication, in the version in force in November 2026, and each country page links to it; where a rule could not be read in an official source, the page says so and gives no figure. The calculators never convert between currencies and apply one country’s rules at a time: the ones that govern your case are those of the country where the debt is being enforced, which is normally where you live and work.`,
    faqs: (H) => [
      { q: 'Which Nordic countries does this site cover?', a: `${noms(actifs)} are covered now, each with pages in its own language and in English. ${manquants.length ? `${noms(manquants)} ${manquants.length > 1 ? 'are' : 'is'} planned: ${manquants.length > 1 ? 'their' : 'its'} calculators are added only once every figure has been read in the official source, so until then the site gives no figures for ${manquants.length > 1 ? 'them' : 'it'}.` : 'Every calculator applies the law of one country only, and each figure was read in the official source before it was published.'} Iceland is not covered.` },
      { q: 'Why are amounts not converted into one currency?', a: 'Each calculator works in the currency of the country whose law it applies, because the caps and allowances are fixed in that currency: Swedish kronor, Norwegian kroner, Danish kroner or, for Finland, euros. Converting them would suggest a precision that does not exist, since exchange rates move every day while a statutory fee stays the same until the law changes.' },
      { q: 'Which country’s rules apply if I have moved within the Nordics?', a: 'Enforcement follows the rules of the country where it is carried out, normally where you live and are paid. A Swedish judgment can be enforced against wages from a Swedish employer under Swedish rules; if you now live and work in Norway, the Norwegian enforcement officer applies Norwegian allowances. Check which authority has written to you before relying on a result.' },
      { q: 'Are the calculator results binding?', a: 'No. Every calculator applies the published rules to the figures you enter, but the decision in your case is made by the enforcement authority, the court or the creditor. Use the result to check a letter, prepare a reply or ask for an instalment plan, and keep the official decision as your reference.' },
      { q: 'Where is paying a debt enough to clear a credit record?', a: `It depends on the country. In Norway a payment remark may no longer be used once the claim is settled. In Sweden a remark from a judgment stays for its full ${hp('se').num(syn('se', H.today).dureeFichage)} years even after payment. Danish law sets an outer limit of ${hp('dk').num(syn('dk', H.today).dureeFichage)} years. In Finland an entry goes within a month of the payment being reported.` },
      { q: 'Do the Nordic calculators store what I type?', a: 'No. The sums are done in your browser and the amounts are sent to no server. A calculator may keep one amount on your own device so that you need not retype it on the next page, and a button next to the field erases it. The site sets no cookie and asks for no name or email address.' },
    ],
    body: (H) => `<h2>The Nordic debt rules side by side</h2>
${tableau(H)}
<p>The first column is not the same thing everywhere. Sweden and Norway publish a monthly living allowance that the enforcement authority leaves you on top of housing. Denmark has no monthly wage garnishment for private debts, so its figure is the disposable amount used when a court sets the instalments in debt relief. Finland protects a daily amount and then takes only a share of what you earn over it. Read each number with the country section that explains it.</p>
<h2>From reminder to enforcement: the same four steps</h2>
<ol><li>A reminder from the creditor, with a small capped fee.</li><li>A collection letter from an agency, with a capped collection fee and statutory late interest.</li><li>A decision that makes the debt enforceable: an order to pay, a court judgment or a settlement.</li><li>Enforcement against pay or property, and an entry in a credit register.</li></ol>
<h2>Country by country</h2>
${actifs.map((p) => `${SECTION[p]?.(H) ?? ''}\n<ul>${PAGES.filter((g) => g.pays === p).map((g) => `<li>${hp(p).a(g.id, g.en.nav)}: ${g.en.card}</li>`).join('')}</ul>`).join('\n')}
${manquants.length ? `<h2>${noms(manquants)}</h2>
<p>${manquants.length > 1 ? 'These countries have their' : 'This country has its'} own enforcement authority, protected income and debt-relief procedure. The calculators will appear here, in the national language as well as English, once every amount has been read in the official source. Until then this site gives no figures for ${manquants.length > 1 ? 'them' : 'it'}.</p>` : ''}
<h2>About these Nordic debt calculators</h2>
<p>Each calculator applies the statute and the amounts the authorities have published, with a link to the source. Amounts that change on 1 January or 1 July are updated once the new ones have been published; a proposal is never shown as law. Results are calculations, not decisions: the authority, the court or the creditor decides your case. Nothing you type is stored or sent.</p>`,
  },
});
