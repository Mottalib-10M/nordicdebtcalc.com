import { ulosmittaus, suojaosuusVuosi } from '../engine/fi';
import { T, EX, money, unite, exemple, num } from './_kit';
import type { MiniSpec } from '../mini-types';
const eur = money('fi');
const V27 = suojaosuusVuosi('2027-01-01').alkaen;
const V26 = suojaosuusVuosi('2026-01-01').alkaen;
export default (l: string): MiniSpec => ({
  title: T(l, 'Paljonko palkasta ulosmitataan vuonna 2027?', 'How much of your pay is garnished in 2027?'),
  cta: '',
  ensuite: { texte: T(l, 'Uusia määriä sovelletaan 1.1.2027 alkaen. Tarkista ulosmittauspäätöksestä, että huollettavien määrä on oikein.', 'The new amounts apply from 1 January 2027. Check that the garnishment decision shows the right number of dependants.') },
  exemple: (v) => exemple(l, T(l, `, nettopalkka ${eur(v.netto, l)}`, `, net pay ${eur(v.netto, l)}`)),
  inputs: [
    { id: 'netto', label: T(l, 'Nettopalkka kuukaudessa', 'Net pay per month'), def: EX.fi.netPay, unit: unite('fi'), max: 100000, remember: 'ndc-fi-netto' },
    { id: 'huollettavat', label: T(l, 'Elatuksesi varassa olevat (puoliso, lapset)', 'People you support (spouse, children)'), def: EX.fi.children, max: 10, remember: 'ndc-fi-huollettavat' },
  ],
  run: (v) => {
    const u27 = ulosmittaus(v.netto, v.huollettavat, V27);
    const u26 = ulosmittaus(v.netto, v.huollettavat, V26);
    const ero = Math.round((u26.maara - u27.maara) * 100) / 100;
    return {
      head: [T(l, 'Ulosmittaus kuukaudessa 1.1.2027 alkaen', 'Garnished per month from 1 January 2027'), eur(u27.maara, l, 2)],
      rows: [
        [T(l, 'Sinulle jää vuonna 2027', 'You keep in 2027'), eur(u27.jaa, l, 2)],
        [T(l, 'Suojaosuutesi kuukaudessa 2027', 'Your protected portion per month, 2027'), eur(u27.suojaosuus, l, 2)],
        [T(l, 'Ulosmittaus samasta palkasta vuonna 2026', 'Garnished from the same pay in 2026'), eur(u26.maara, l, 2)],
        [T(l, 'Käteen jää enemmän kuukaudessa', 'More left to you each month'), eur(ero, l, 2)],
        [T(l, 'Vapaakuukausia vuodessa ilman hakemusta', 'Payment-free months a year without applying'), num(u27.vapaakuukaudet, l)],
      ],
      note: T(l, 'Laskettu 30 päivän kuukauden mukaan ulosottokaaren 4 luvun säännöillä. Taulukkomaksua ei ole vähennetty.', 'Worked out for a 30-day month under chapter 4 of the Enforcement Code. The table fee is not deducted.'),
      sources: T(l, 'Ulosottokaari 4 luku 48 ja 49 §; Ulosottolaitoksen julkaisema suojaosuus vuosille 2026 ja 2027.', 'Enforcement Code ch. 4 ss. 48 and 49; protected portions for 2026 and 2027 published by the National Enforcement Authority.'),
    };
  },
});
