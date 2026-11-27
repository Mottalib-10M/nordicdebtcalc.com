import { drojsmalsranta, SE } from '../engine/se';
import { T, EX, money, unite, exemple, moisOpts, anneeOpts, dateLongue } from './_kit';
import { BUILD_TODAY } from '../today';
import type { MiniSpec } from '../mini-types';
const kr = money('se');
const plusJours = (y: number, m: number, d: number, n: number) => new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
export default (l: string): MiniSpec => ({
  title: T(l, 'Sista dag att bestrida, och vad det kostar', 'Last day to dispute, and what it costs'),
  cta: '',
  ensuite: { texte: T(l, 'Vill du bestrida: svara Kronofogden skriftligt före sista dagen. Svarar du inte meddelar Kronofogden utslag enligt ansökan.', 'To dispute, reply to Kronofogden in writing before the last day. If you do not reply, Kronofogden issues a judgment in line with the application.') },
  exemple: (v) => exemple(l, T(l, `, krav på ${kr(v.skuld, l)}`, `, claim of ${kr(v.skuld, l)}`)),
  inputs: [
    { id: 'skuld', label: T(l, 'Belopp i ansökan', 'Amount claimed'), def: EX.se.debt, unit: unite('se'), max: 100000000, remember: 'ndc-se-skuld' },
    { id: 'dag', label: T(l, 'Dag du delgavs (fick brevet)', 'Day you were served'), def: 10, max: 31, dateExemple: { joursAvant: 7, partie: 'j' } },
    { id: 'm', label: T(l, 'Månad', 'Month'), def: 11, options: moisOpts(l), dateExemple: { joursAvant: 7, partie: 'm' } },
    { id: 'a', label: T(l, 'År', 'Year'), def: 2026, options: anneeOpts(2025, 2027), dateExemple: { joursAvant: 7, partie: 'a' } },
    { id: 'tid', label: T(l, 'Dagar att svara enligt brevet', 'Days to reply stated in the letter'), def: SE.betalningsforelaggande.svarstidMaxDagar, max: 60, avance: true },
  ],
  run: (v) => {
    const sista = plusJours(v.a, v.m, Math.min(31, Math.max(1, v.dag)), v.tid);
    const avgift = SE.betalningsforelaggande.ansokningsavgift;
    return {
      head: [T(l, 'Sista dag att bestrida', 'Last day to dispute'), dateLongue(sista, l)],
      rows: [
        [T(l, 'Ansökningsavgift som läggs på skulden', 'Application fee added to the debt'), kr(avgift, l)],
        [T(l, 'Att betala om utslag meddelas, utan ränta', 'To pay if a judgment is issued, before interest'), kr(v.skuld + avgift, l)],
        [T(l, 'Dröjsmålsränta per år i dag', 'Late interest a year today'), kr(v.skuld * drojsmalsranta(BUILD_TODAY), l)],
      ],
      alert: sista < BUILD_TODAY ? T(l, 'Tiden har gått ut: kontakta Kronofogden i dag.', 'The deadline has passed: contact Kronofogden today.') : undefined,
      note: T(l, 'Gäller den tid som står i ditt brev. Bestrider du i tid går målet inte till utslag hos Kronofogden.', 'Uses the period in your letter. If you dispute in time, Kronofogden does not issue a judgment.'),
      sources: T(l, 'Lag (1990:746) 25, 33 och 42 §§; förordning (1992:1094) 1 §; räntelag 6 §.', 'Act 1990:746 ss. 25, 33 and 42; Ordinance 1992:1094 s. 1; Interest Act s. 6.'),
    };
  },
});
