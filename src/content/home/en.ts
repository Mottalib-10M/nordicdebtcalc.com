import { defineHome, type Helpers } from '../../lib/guide-types';

// Accueil anglais. shortcut: Suède seule tant que NO/DK/FI ne sont pas construits ; passer à une comparaison via synthese() quand les quatre moteurs existent.
const bsp = (H: Helpers) => H.M.loneutmatning(H.ex.netPay, { vuxna: 1, barnAldrar: [H.ex.childAge], boende: H.ex.housing });

export default defineHome({
  pays: 'se', mini: 'se-check',
  sources: ['kfmfs', 'utsokningsbalk', 'skuldsaneringslag', 'inkassokostnadslag', 'kreditupplysningslag', 'rantelag'],
  texte: {
    title: 'Nordic debt calculators 2026: collection and garnishment',
    description: 'Debt in the Nordics in 2026: what wage garnishment leaves you, collection fee caps, debt restructuring and when a payment remark goes. From official sources.',
    h1: 'Debt in the Nordics: what you keep and how long it takes',
    intro: 'Enter your pay and your debts. The calculator shows what is left after the protected amount in Sweden and how many years repaying everything would take.',
    resume: (H) => {
      const b = bsp(H);
      return `Sweden, Norway, Denmark and Finland all follow the same broad path when a debt is not paid: a reminder, a collection letter, a decision by a court or an enforcement authority, and then seizure of pay or property. Each country sets its own caps, protected amounts and time limits, in its own currency and its own law. This site starts with Sweden, where every figure has been checked against the statute or the authority that sets it. A Swedish collection agency may charge at most ${H.kr(H.P.inkasso.inkassokrav)} for a collection demand, late interest is the reference rate plus eight percentage points, and under wage garnishment a single adult always keeps at least ${H.kr(H.P.normalbelopp.ensam)} a month in ${H.num(H.P.normalbelopp.ar)}, plus housing and children. For a single parent with one child aged ${H.num(H.ex.childAge)}, ${H.kr(H.ex.netPay)} net pay and ${H.kr(H.ex.housing)} rent, ${H.kr(b.utmatning)} a month can be taken. Debt restructuring normally runs for ${H.num(H.P.skuldsanering.planAr)} years, and a payment remark goes after ${H.num(H.P.anmarkning.privatAr)} years at most.`;
    },
    faqs: (H) => [
      { q: 'Which Nordic countries does this site cover?', a: 'The site is built for Sweden, Norway, Denmark and Finland, with each country’s pages in its own language and in English. The Swedish calculators are available now. Pages for the other three countries are added once their figures have been checked against the official sources, not before.' },
      { q: 'Why are amounts shown in kronor?', a: 'Each calculator works in the currency of the country whose law it applies. Swedish rules are set in Swedish kronor, so the Swedish tools show SEK. Norwegian and Danish tools will use their own kroner, and Finnish tools euros. Amounts are never converted, because the caps are fixed in the national currency.' },
      { q: 'Can I use a Swedish calculator if I live abroad?', a: 'The Swedish rules apply when the debt is enforced in Sweden, for example by Kronofogden against pay from a Swedish employer. If you live and work in another country, enforcement normally follows that country’s rules. Check which authority has written to you before relying on a result.' },
      { q: 'Are the results binding?', a: 'No. Every calculator applies the published rules to the figures you enter, but the decision in your case is made by the enforcement authority, the court or the creditor. Use the result to check a letter, prepare a reply or ask for an instalment plan, and keep the official decision as the reference.' },
      { q: 'Where do the figures come from?', a: `From the statutes and the authorities themselves: the Swedish collection-costs Act, the Interest Act, the Enforcement Code and Kronofogden’s yearly regulation for the protected amount. Each page links to its sources. Figures for ${H.num(H.P.normalbelopp.ar + 1)} are added once they have been decided and published.` },
      { q: 'What should I do if Kronofogden writes to me?', a: 'Read the letter at once and note the last day. If it is an order to pay, you can pay or dispute within that time; if you do nothing, a judgment and a payment remark follow. If it is about enforcement, the letter says what is being taken and why. Calling Kronofogden costs nothing.' },
    ],
    body: (H) => `<h2>The same path in four countries</h2>
<p>An unpaid bill in any Nordic country usually goes through the same stages: a reminder from the creditor, a collection letter, a decision that makes the debt enforceable, and enforcement against pay or property. In Sweden that decision comes from Kronofogden, the Swedish Enforcement Authority, through an ${H.a('se-betalningsforelaggande', 'order to pay')}. The names, fees and time limits differ from country to country, which is why each calculator applies one country’s law only.</p>
<h2>Sweden: collection and fees</h2>
<p>A Swedish collection agency may only add the fees allowed by ${H.src('inkassokostnadslag', 'the Act on compensation for debt-collection costs')}: ${H.kr(H.P.inkasso.inkassokrav)} for a collection demand, ${H.kr(H.P.inkasso.avbetalningsplan)} for an instalment plan and ${H.kr(H.P.inkasso.paminnelse)} for an agreed reminder. Late interest follows ${H.src('rantelag', 'the Interest Act')}. See ${H.a('se-inkasso', 'what inkasso costs')}, ${H.a('se-inkassobolag', 'how to check an agency’s letter')} and ${H.a('se-inkassokrav', 'what happens if a demand is not paid')}.</p>
<h2>Sweden: what you keep under garnishment</h2>
<p>Under ${H.src('utsokningsbalk', 'the Enforcement Code')}, Kronofogden leaves you a protected amount: the standard amount in ${H.src('kfmfs', 'Kronofogden’s regulation')} plus reasonable housing costs. For ${H.num(H.P.normalbelopp.ar)} the standard amount is ${H.kr(H.P.normalbelopp.ensam)} a month for a single adult and ${H.kr(H.P.normalbelopp.sambor)} for a couple, with an addition for each child by age. The ${H.a('se-loneutmatning', 'wage garnishment calculator')} shows what your employer would deduct.</p>
<h2>Sweden: when debts cannot be paid</h2>
<p>A person who cannot pay their debts for the foreseeable future can apply for ${H.a('se-skuldsanering', 'debt restructuring')} under ${H.src('skuldsaneringslag', 'the Debt Restructuring Act')}. Kronofogden sets a payment plan, normally for ${H.num(H.P.skuldsanering.planAr)} years, based on what is left above the protected amount, and the rest of the debts are written off when the plan is complete.</p>
<h2>Sweden: credit records and private loans</h2>
<p>A judgment leads to a ${H.a('se-betalningsanmarkning', 'payment remark')}, which ${H.src('kreditupplysningslag', 'the Credit Information Act')} allows to be kept for up to ${H.num(H.P.anmarkning.privatAr)} years. If you lend money to a friend or relative, a ${H.a('se-skuldebrev', 'written IOU')} records the amount, interest and repayment and becomes your evidence if the loan is not repaid.</p>
<h2>Norway, Denmark and Finland</h2>
<p>Each of these countries has its own enforcement authority, its own protected amount under wage deduction and its own debt-settlement procedure. Their calculators will appear here, in Norwegian, Danish and Finnish as well as English, once every amount has been read in the official source. Until then this site gives no figures for them.</p>
<h2>About these Nordic debt calculators</h2>
<p>Each calculator applies the statute and the amounts the authorities have published, with a link to the source. Results are calculations, not decisions: the authority, the court or the creditor decides your case. Nothing you type is stored or sent.</p>`,
  },
});
