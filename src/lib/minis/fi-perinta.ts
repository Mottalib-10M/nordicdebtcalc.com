import { perintakulut, liikaa } from '../engine/fi';
import { T, EX, money, unite, exemple } from './_kit';
import type { MiniSpec } from '../mini-types';
const eur = money('fi');
export default (l: string): MiniSpec => ({
  title: T(l, 'Onko perintäkuluja vaadittu liikaa?', 'Have you been charged too much in collection costs?'),
  cta: '',
  ensuite: { texte: T(l, 'Riitauta enimmäismäärän ylittävät kulut kirjallisesti perintätoimistolle. Perintätoimisto ei saa jatkaa selvästi riitautetun saatavan vapaaehtoista perintää.', 'Dispute the costs above the maximum in writing to the collection agency. The agency may not continue out-of-court collection of a clearly disputed claim.') },
  exemple: (v) => exemple(l, T(l, `, laskun pääoma ${eur(v.paaoma, l)}, perintäkuluja vaadittu ${eur(v.vaadittu, l)}`, `, invoice principal ${eur(v.paaoma, l)}, collection costs claimed ${eur(v.vaadittu, l)}`)),
  inputs: [
    { id: 'paaoma', label: T(l, 'Saatavan pääoma (alkuperäinen lasku)', 'Principal (the original invoice)'), def: EX.fi.debt, unit: unite('fi'), max: 10000000, remember: 'ndc-fi-velka' },
    { id: 'vaadittu', label: T(l, 'Sinulta vaaditut perintäkulut yhteensä', 'Collection costs claimed from you in total'), def: 250, unit: unite('fi'), max: 100000, decimals: 2 },
    { id: 'suora', label: T(l, 'Onko saatava suoraan ulosottokelpoinen (esim. terveydenhuollon asiakasmaksu)?', 'Is the debt directly enforceable (e.g. a public healthcare fee)?'), def: 2, options: [{ value: '1', label: T(l, 'Kyllä', 'Yes') }, { value: '2', label: T(l, 'Ei', 'No') }], avance: true },
  ],
  run: (v) => {
    const k = perintakulut(v.paaoma, v.suora === 1);
    const yli = liikaa(v.vaadittu, v.paaoma, v.suora === 1);
    return {
      head: [T(l, 'Enimmäismäärän ylittävä osa', 'Amount above the statutory maximum'), eur(yli, l, 2)],
      rows: [
        [T(l, 'Perintäkulut yhteensä enintään', 'Total collection costs, at most'), eur(k.yhteensa, l)],
        [T(l, 'Maksumuistutus enintään', 'Payment reminder, at most'), eur(k.muistutus, l)],
        [T(l, 'Maksuvaatimus enintään', 'Payment demand, at most'), eur(k.vaatimus, l)],
        [T(l, 'Maksusuunnitelma enintään', 'Payment plan, at most'), eur(k.suunnitelma, l)],
      ],
      note: T(l, 'Koskee kuluttajasaatavan vapaaehtoista perintää. Viivästyskorko ja oikeudenkäyntikulut eivät sisälly enimmäismäärään.', 'Applies to out-of-court collection of consumer debts. Late interest and court costs are not part of the maximum.'),
      sources: T(l, 'Laki saatavien perinnästä 10 a ja 10 d §.', 'Debt Collection Act (laki saatavien perinnästä) ss. 10 a and 10 d.'),
    };
  },
});
