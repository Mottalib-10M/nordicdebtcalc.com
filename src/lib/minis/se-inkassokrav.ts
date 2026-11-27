import { inkassoSteg, SE } from '../engine/se';
import { T, EX, money, unite, exemple } from './_kit';
import type { MiniSpec } from '../mini-types';
const kr = money('se');
export default (l: string): MiniSpec => ({
  title: T(l, 'Vad kostar det om du väntar?', 'What does waiting cost?'),
  cta: '',
  ensuite: { texte: T(l, 'Betala innan ärendet går vidare, eller bestrid skriftligt hos inkassobolaget om kravet är fel. Ett krav som du bestrider går inte vidare till utslag utan domstol.', 'Pay before the case moves on, or dispute in writing to the agency if the claim is wrong. A claim you dispute cannot reach a judgment without a court.') },
  exemple: (v) => exemple(l, T(l, `, inkassokrav på ${kr(v.skuld, l)}`, `, collection demand for ${kr(v.skuld, l)}`)),
  inputs: [
    { id: 'skuld', label: T(l, 'Skulden i kravet', 'Debt in the demand'), def: EX.se.debt, unit: unite('se'), max: 100000000, remember: 'ndc-se-skuld' },
    { id: 'steg', label: T(l, 'Hur långt går ärendet?', 'How far does it go?'), choisir: T(l, 'Välj steg', 'Choose a step'), def: 0, options: [{ value: '1', label: T(l, 'Inkassokrav', 'Demand') }, { value: '2', label: T(l, 'Betalningsföreläggande', 'Order to pay') }, { value: '3', label: T(l, 'Utslag', 'Judgment') }, { value: '4', label: T(l, 'Utmätning', 'Enforcement') }] },
  ],
  run: (v) => {
    if (!v.steg) return { head: ['', ''], rows: [], vide: true };
    const r = inkassoSteg(v.skuld, v.steg as 1 | 2 | 3 | 4);
    return {
      head: [T(l, 'Skuld och avgifter, utan ränta', 'Debt and fees, before interest'), kr(r.totalt, l)],
      rows: [
        [T(l, 'Avgifter hittills', 'Fees so far'), kr(r.avgifter, l)],
        [T(l, 'Betalningsanmärkning', 'Payment remark'), r.anmarkning ? T(l, 'Ja, i upp till tre år', 'Yes, for up to three years') : T(l, 'Inte än', 'Not yet')],
        ...(v.steg === 4 ? [[T(l, 'Grundavgift per år i utsökningen', 'Basic enforcement fee each year'), kr(SE.betalningsforelaggande.grundavgiftUtsokning, l)] as [string, string]] : []),
      ],
      note: T(l, 'Dröjsmålsränta tillkommer för varje dag. Ett krav som du bestrider går inte vidare till utslag utan domstol.', 'Late interest is added every day. A claim you dispute cannot reach a judgment without a court.'),
      sources: T(l, 'Lag (1981:739) 4 §; förordning (1992:1094) 1, 5–6 §§; kreditupplysningslag 8 §.', 'Act 1981:739 s. 4; Ordinance 1992:1094 ss. 1, 5–6; Credit Information Act s. 8.'),
    };
  },
});
