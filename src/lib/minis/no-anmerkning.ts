import { anmerkningSlettes } from '../engine/no';
import { T, exemple, moisOpts, anneeOpts, iso, moisAnnee } from './_kit';
import { BUILD_TODAY } from '../today';
import type { MiniSpec } from '../mini-types';
export default (l: string): MiniSpec => ({
  title: T(l, 'Når slettes betalingsanmerkningen?', 'When is the payment remark deleted?'),
  cta: '',
  exemple: exemple(l, T(l, ', anmerkning registrert i mars 2026', ', remark registered in March 2026')),
  inputs: [
    { id: 'status', label: T(l, 'Hva har skjedd med kravet?', 'What has happened to the claim?'), choisir: T(l, 'Velg situasjon', 'Choose your situation'), def: 0, options: [{ value: '1', label: T(l, 'Ikke betalt', 'Not paid') }, { value: '2', label: T(l, 'Betalt i sin helhet', 'Paid in full') }, { value: '3', label: T(l, 'Ikke betalt, nye rettslige skritt', 'Not paid, new legal steps taken') }] },
    { id: 'm', label: T(l, 'Måned anmerkningen ble registrert', 'Month the remark was registered'), def: 3, options: moisOpts(l) },
    { id: 'a', label: T(l, 'År', 'Year'), def: 2026, options: anneeOpts(2018, 2027) },
  ],
  run: (v) => {
    if (!v.status) return { head: ['', ''], rows: [], vide: true };
    const r = anmerkningSlettes(iso(v.a, v.m), { betalt: v.status === 2, nyeSkritt: v.status === 3 });
    const borte = r.straks || r.dato <= BUILD_TODAY;
    return {
      verdict: true,
      head: r.straks ? [T(l, 'Skal ikke lenger brukes', 'May no longer be used'), T(l, 'Fra kravet er gjort opp', 'From the day the claim is settled')] : [T(l, 'Kan brukes til og med', 'May be used until'), moisAnnee(r.dato, l)],
      rows: [
        [T(l, 'Lengste tid etter loven', 'Longest period under the Act'), T(l, `${r.ar} år`, `${r.ar} years`)],
        [T(l, 'Status i dag', 'Status today'), borte ? T(l, 'Skal være slettet', 'Should be gone') : T(l, 'Kan fortsatt brukes', 'May still be used')],
      ],
      note: v.status === 2 ? T(l, 'Be kreditor eller inkassoselskapet melde fra om oppgjøret, og sjekk selv hos kredittopplysningsforetaket.', 'Ask the creditor or the agency to report the settlement, and check with the credit reference agency yourself.') : T(l, 'Fireårsfristen regnes fra første lovlige registrering. Utlegg i bolig eller løsøre kan stå så lenge de er tinglyst.', 'The four years run from the first lawful registration. Attachments on property stay as long as they are in the public register.'),
      sources: T(l, 'Kredittopplysningsloven §§ 21, 22 og 24.', 'Credit Information Act (kredittopplysningsloven) ss. 21, 22 and 24.'),
    };
  },
});
