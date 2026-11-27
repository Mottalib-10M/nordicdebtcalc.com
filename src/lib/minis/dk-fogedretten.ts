import { retsafgift, DK } from '../engine/dk';
import { T, money, exemple, num } from './_kit';
import type { MiniSpec } from '../mini-types';
const kr = money('dk');
export default (l: string): MiniSpec => ({
  title: T(l, 'Hvad koster sagen i fogedretten?', 'What does the case cost at the bailiff’s court?'),
  cta: '',
  ensuite: { texte: T(l, 'Læs fristen i brevet. Gør du indsigelse mod et betalingspåkrav inden for fristen, fortsætter sagen som en almindelig retssag.', 'Read the deadline in the letter. If you object to a payment order within it, the case continues as an ordinary lawsuit.') },
  exemple: exemple(l, T(l, ', kreditor beder fogedretten om udlæg', ', the creditor asks the bailiff’s court for a levy')),
  inputs: [
    { id: 'type', label: T(l, 'Hvad har kreditor bedt om?', 'What has the creditor asked for?'), choisir: T(l, 'Vælg sagstype', 'Choose the type of case'), def: 0, options: [{ value: '1', label: T(l, 'Betalingspåkrav', 'Payment order') }, { value: '2', label: T(l, 'Udlæg', 'Levy on assets') }, { value: '3', label: T(l, 'Tvangsauktion', 'Forced auction') }] },
  ],
  run: (v) => {
    if (!v.type) return { head: ['', ''], rows: [], vide: true };
    const r = retsafgift(v.type === 1 ? 'paakrav' : v.type === 2 ? 'udlaeg' : 'auktion');
    const u = DK.udlaeg;
    const rows: Array<[string, string]> = v.type === 3
      ? [[T(l, 'Ved anmodningen', 'On the request'), kr(r.anmodning, l)], [T(l, 'Yderligere ved hammerslag', 'Added on the fall of the hammer'), kr(r.tillaeg, l)]]
      : v.type === 2
        ? [[T(l, 'Arbejdsredskaber er beskyttet op til', 'Work tools are protected up to'), kr(u.redskaber, l)], [T(l, 'Løn kan tidligst tages', 'Wages can be taken no sooner than'), T(l, `${num(u.lonDage, l)} dage efter lønperioden`, `${num(u.lonDage, l)} days after the pay period`)], [T(l, 'Afdragsordning uden kreditors samtykke, højst', 'Instalment plan without the creditor’s consent, at most'), T(l, `${num(u.afdragManeder, l)} måneder`, `${num(u.afdragManeder, l)} months`)], [T(l, 'Udlæg i løsøre bortfalder efter', 'A levy on movables lapses after'), T(l, `${num(u.bortfaldAr, l)} år`, `${num(u.bortfaldAr, l)} year`)]]
        : [[T(l, 'Gør du indsigelse', 'If you object'), T(l, 'fortsætter sagen som en almindelig retssag', 'the case continues as an ordinary lawsuit')], [T(l, 'Gør du ingenting', 'If you do nothing'), T(l, 'kan kreditor bede om udlæg', 'the order can become the basis for a levy')]];
    return {
      head: [T(l, 'Retsafgift, som lægges oven i gælden', 'Court fee, added to the debt'), kr(r.ialt, l)],
      rows,
      note: T(l, 'Kreditor lægger afgiften ud og kan kræve den af dig sammen med gælden. Fogedretten kan desuden bestemme, at du skal betale et beløb til kreditors sagsomkostninger.', 'The creditor advances the fee and can claim it from you together with the debt. The court may also award the creditor an amount for legal costs.'),
      sources: T(l, 'Retsafgiftsloven §§ 12, 13, 16 og 17; retsplejeloven §§ 509, 511, 525 og 526.', 'Retsafgiftsloven ss. 12, 13, 16 and 17; retsplejeloven ss. 509, 511, 525 and 526.'),
    };
  },
});
