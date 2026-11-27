import { ulosotto, FI } from '../engine/fi';
import { T, EX, money, unite, exemple, num } from './_kit';
import type { MiniSpec } from '../mini-types';
const eur = money('fi');
export default (l: string): MiniSpec => ({
  title: T(l, 'Kuinka kauan velkojen maksaminen kestää?', 'How long until the debts are cleared?'),
  cta: '',
  ensuite: { texte: T(l, 'Jos maksaminen kestäisi yli kolme vuotta, velkajärjestely voi tulla kyseeseen. Talous- ja velkaneuvonta on maksutonta.', 'If repayment would take more than three years, debt adjustment may apply. Financial and debt counselling is free of charge.'), lien: T(l, ['Velkaneuvonta →', '/fi/velkaneuvonta/'], ['Debt counselling →', '/en/finland/velkaneuvonta-debt-counselling/']) as [string, string] },
  exemple: (v) => exemple(l, T(l, `, nettopalkka ${eur(v.netto, l)}, velat ${eur(v.velat, l)}`, `, net pay ${eur(v.netto, l)}, debts ${eur(v.velat, l)}`)),
  inputs: [
    { id: 'netto', label: T(l, 'Nettopalkka kuukaudessa', 'Net pay per month'), def: EX.fi.netPay, unit: unite('fi'), max: 100000, remember: 'ndc-fi-netto' },
    { id: 'velat', label: T(l, 'Kaikki velat yhteensä', 'All debts together'), def: EX.fi.debt * 10, unit: unite('fi'), max: 10000000, remember: 'ndc-fi-velat' },
    { id: 'huollettavat', label: T(l, 'Elatuksesi varassa olevat', 'People you support'), def: EX.fi.children, max: 10, avance: true, decisif: true, remember: 'ndc-fi-huollettavat' },
  ],
  run: (v) => {
    const r = ulosotto({ netto: v.netto, huollettavat: v.huollettavat, velka: v.velat });
    const pitka = r.kuukaudet === 0 || r.kuukaudet > FI.velkajarjestely.vuodet * 12;
    return {
      verdict: true,
      reponse: r.kuukaudet ? T(l, `${num(Math.ceil(r.kuukaudet / 12), l)} ${Math.ceil(r.kuukaudet / 12) === 1 ? 'vuosi' : 'vuotta'} ulosotossa`, `${num(Math.ceil(r.kuukaudet / 12), l)} years of enforcement`) : T(l, 'Ei onnistu: palkka jää suojaosuuden alle', 'Not possible: pay is under the protected portion'),
      head: [T(l, 'Voisiko velkajärjestely tulla kyseeseen?', 'Could debt adjustment apply?'), pitka ? T(l, 'Mahdollisesti, maksu kestäisi yli kolme vuotta', 'Possibly, the debts outlast three years') : T(l, 'Tuskin, velat hoituvat kolmessa vuodessa', 'Unlikely, the debts clear within three years')],
      rows: [
        [T(l, 'Palkasta ulosmitattaisiin kuukaudessa', 'Garnished from pay each month'), eur(r.maara, l, 2)],
      ],
      note: T(l, 'Korkoja ja vapaakuukausia ei ole laskettu mukaan. Käräjäoikeus ratkaisee, oletko maksukyvytön.', 'Interest and payment-free months are not included. The district court decides whether you are insolvent.'),
      sources: T(l, 'Ulosottokaari 4 luku 48–49 §; laki yksityishenkilön velkajärjestelystä 9 ja 30 §.', 'Enforcement Code ch. 4 ss. 48–49; Act on the Adjustment of the Debts of a Private Individual ss. 9 and 30.'),
    };
  },
});
