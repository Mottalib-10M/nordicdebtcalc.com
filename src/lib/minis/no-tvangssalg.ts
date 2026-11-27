import { tvangssalg } from '../engine/no';
import { T, money, exemple, moisOpts, anneeOpts, iso, dateLongue } from './_kit';
import type { MiniSpec } from '../mini-types';
const kr = money('no');
export default (l: string): MiniSpec => ({
  title: T(l, 'Tvangssalg: frister og gebyr', 'Forced sale: deadlines and fees'),
  cta: '',
  ensuite: { texte: T(l, 'Betaler du kravet med renter og kostnader, stanser saken. Svar innen fristen i varselet.', 'Paying the claim with interest and costs stops the case. Respond within the deadline in the notice.') },
  exemple: exemple(l, T(l, ', varsel om tvangssalg sendt denne måneden', ', notice of forced sale sent this month')),
  inputs: [
    { id: 'type', label: T(l, 'Hva skal selges?', 'What is to be sold?'), choisir: T(l, 'Velg type', 'Choose the type'), def: 0, options: [{ value: '1', label: T(l, 'Bolig eller fast eiendom', 'Home or real property') }, { value: '2', label: T(l, 'Løsøre (bil, båt, innbo)', 'Movables (car, boat, goods)') }] },
    { id: 'm', label: T(l, 'Måned varselet ble sendt', 'Month the notice was sent'), def: 9, options: moisOpts(l), dateExemple: { joursAvant: 0, partie: 'm' } },
    { id: 'a', label: T(l, 'År', 'Year'), def: 2026, options: anneeOpts(2024, 2027), dateExemple: { joursAvant: 0, partie: 'a' } },
  ],
  run: (v) => {
    if (!v.type) return { head: ['', ''], rows: [], vide: true };
    const r = tvangssalg(v.type === 1 ? 'eiendom' : 'losore', iso(v.a, v.m));
    return {
      head: [T(l, 'Gebyr til staten når salget besluttes', 'State fees once the sale is ordered'), kr(r.gebyr, l, 2)],
      rows: [
        [T(l, 'Gebyr for begjæringen', 'Fee for the request'), kr(r.gebyrBegjaering, l, 2)],
        [T(l, 'Tillegg når salg besluttes', 'Added when the sale is ordered'), kr(r.gebyrSalg, l, 2)],
        [T(l, 'Begjæring kan tidligst sendes', 'Earliest date for the request'), dateLongue(r.begjaering, l)],
        ...(r.oppgjor ? [[T(l, 'Frist for å uttale deg, tidligst', 'Your deadline to respond, at the earliest'), dateLongue(r.uttalelse, l)], [T(l, 'Oppgjørsdag, tidligst', 'Settlement day, at the earliest'), dateLongue(r.oppgjor, l)]] as Array<[string, string]> : []),
      ],
      note: T(l, 'Datoene er lovens korteste frister, regnet fra den første i måneden; saksbehandling og salgsarbeid kommer i tillegg. Betaler du kravet med renter og kostnader, stanser saken.', 'The dates are the shortest statutory periods, counted from the first of the month; case handling and marketing come on top. Paying the claim with interest and costs stops the case.'),
      sources: T(l, 'Tvangsfullbyrdelsesloven §§ 4-18, 11-7 og 11-27; rettsgebyrloven §§ 1 og 14.', 'Enforcement Act ss. 4-18, 11-7 and 11-27; Court Fees Act ss. 1 and 14.'),
    };
  },
});
