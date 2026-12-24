import { ulosotto, suojaosuusVuosi } from '../engine/fi';
import { T, EX, money, unite, exemple, num } from './_kit';
import type { MiniSpec } from '../mini-types';
const eur = money('fi');
export default (l: string): MiniSpec => ({
  title: T(l, 'Paljonko palkasta ulosmitataan?', 'How much of your pay is garnished?'),
  cta: '',
  ensuite: { texte: T(l, 'Jos palkka ei riitä välttämättömiin menoihin, voit pyytää ulosottolaitokselta ulosmittauksen lykkäämistä tai rajoittamista.', 'If your pay does not cover necessary costs, you can ask the enforcement authority to defer or restrict the garnishment.') },
  exemple: (v) => exemple(l, T(l, `, nettopalkka ${eur(v.netto, l)}, velka ${eur(v.velka, l)}`, `, net pay ${eur(v.netto, l)}, debt ${eur(v.velka, l)}`)),
  inputs: [
    { id: 'netto', label: T(l, 'Nettopalkka kuukaudessa', 'Net pay per month'), def: EX.fi.netPay, unit: unite('fi'), max: 100000, remember: 'ndc-fi-netto' },
    { id: 'huollettavat', label: T(l, 'Elatuksesi varassa olevat (puoliso, lapset)', 'People you support (spouse, children)'), def: EX.fi.children, max: 10, remember: 'ndc-fi-huollettavat' },
    { id: 'velka', label: T(l, 'Ulosotossa oleva velka', 'Debt under enforcement'), def: EX.fi.debt, unit: unite('fi'), max: 10000000, remember: 'ndc-fi-velka' },
  ],
  run: (v) => {
    const r = ulosotto({ netto: v.netto, huollettavat: v.huollettavat, velka: v.velka });
    return {
      head: [T(l, 'Ulosmittaus kuukaudessa', 'Garnished per month'), eur(r.maara, l, 2)],
      rows: [
        [T(l, 'Sinulle jää', 'You keep'), eur(r.jaa, l, 2)],
        [T(l, 'Suojaosuutesi kuukaudessa', 'Your protected portion per month'), eur(r.suojaosuus, l, 2)],
        [T(l, 'Taulukkomaksu jokaisesta tilityksestä', 'Table fee on each payment'), eur(r.taulukkomaksu, l, 2)],
        [T(l, 'Velka maksettu noin', 'Debt cleared in about'), r.kuukaudet ? T(l, `${num(r.kuukaudet, l)} kuukaudessa`, `${num(r.kuukaudet, l)} months`) : T(l, 'ei ulosmittausta tällä palkalla', 'no garnishment at this pay')],
        [T(l, 'Vapaakuukausia vuodessa ilman hakemusta', 'Payment-free months a year without applying'), num(r.vapaakuukaudet, l)],
      ],
      note: T(l, 'Laskettu 30 päivän kuukauden mukaan. Kestossa taulukkomaksu on vähennetty ulosmitatusta määrästä. Korkoja ja vapaakuukausia ei ole laskettu mukaan; vapaakuukaudet alkavat vasta, kun ulosmittaus on jatkunut vuoden.', 'Worked out for a 30-day month. The duration deducts the table fee from the amount garnished. Interest and payment-free months are not counted; payment-free months start only once garnishment has run for a year.'),
      sources: T(l, `Ulosottokaari 4 luku 48, 49, 52 ja 53 §; suojaosuus vuodelle ${suojaosuusVuosi().vuosi}; asetus ulosottomaksuista 2 §.`, `Enforcement Code ch. 4 ss. 48, 49, 52 and 53; protected portion for ${suojaosuusVuosi().vuosi}; Decree on enforcement fees s. 2.`),
    };
  },
});
