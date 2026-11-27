import { rki } from '../engine/dk';
import { T, money, unite, exemple, moisOpts, anneeOpts, iso, moisAnnee } from './_kit';
import { EX } from './_kit';
import type { MiniSpec } from '../mini-types';
const kr = money('dk');
export default (l: string): MiniSpec => ({
  title: T(l, 'Kan gælden ende i RKI, og hvor længe?', 'Can the debt be reported to RKI, and for how long?'),
  cta: '',
  ensuite: { texte: T(l, 'Er betingelserne ikke opfyldt, så bed bureauet om at slette oplysningen. Har du betalt, så bed kreditor bekræfte betalingen skriftligt, og spørg bureauet, hvornår registreringen fjernes.', 'If the conditions are not met, ask the agency to delete the entry. If you have paid, ask the creditor to confirm payment in writing and ask the agency when the entry goes.') },
  exemple: (v) => exemple(l, T(l, `, gæld på ${kr(v.belob, l)} fra for otte måneder siden`, `, debt of ${kr(v.belob, l)} from eight months ago`)),
  inputs: [
    { id: 'type', label: T(l, 'Hvem skylder du pengene?', 'Who do you owe the money to?'), choisir: T(l, 'Vælg kreditor', 'Choose the creditor'), def: 0, options: [{ value: '1', label: T(l, 'Privat kreditor (firma, bank)', 'Private creditor (company, bank)') }, { value: '2', label: T(l, 'Offentlig myndighed', 'Public authority') }] },
    { id: 'belob', label: T(l, 'Gæld til denne kreditor', 'Debt to this creditor'), def: EX.dk.debt, unit: unite('dk'), max: 100000000, remember: 'ndc-dk-fordring' },
    { id: 'grundlag', label: T(l, 'Har du skriftligt erkendt gælden, eller er der taget retslige skridt?', 'Have you acknowledged the debt in writing, or have legal steps been taken?'), def: 1, options: [{ value: '1', label: T(l, 'Ja', 'Yes') }, { value: '2', label: T(l, 'Nej', 'No') }], showIf: (v) => v.type !== 2 },
    { id: 'm', label: T(l, 'Måned, hvor gælden skulle være betalt', 'Month of the default'), def: 3, options: moisOpts(l), avance: true, dateExemple: { joursAvant: 240, partie: 'm' } },
    { id: 'a', label: T(l, 'År', 'Year'), def: 2026, options: anneeOpts(2018, 2027), avance: true, dateExemple: { joursAvant: 240, partie: 'a' } },
  ],
  run: (v) => {
    if (!v.type) return { head: ['', ''], rows: [], vide: true };
    const r = rki({ offentlig: v.type === 2, belob: v.belob, grundlag: v.grundlag === 1, dato: iso(v.a, v.m) });
    return {
      verdict: true,
      ensuite: { texte: r.kan ? T(l, 'Har du betalt, så bed kreditor bekræfte betalingen skriftligt, og spørg bureauet, hvornår registreringen fjernes.', 'If you have paid, ask the creditor to confirm payment in writing and ask the agency when the entry goes.') : T(l, 'Er du alligevel registreret, så bed bureauet om at slette oplysningen, og klag til Datatilsynet, hvis bureauet afviser.', 'If you are registered anyway, ask the agency to delete the entry, and complain to Datatilsynet if the agency refuses.') },
      reponse: r.kan ? T(l, 'Ja, betingelserne er opfyldt', 'Yes, the conditions are met') : T(l, 'Nej, ikke efter loven', 'No, not under the Act'),
      head: [T(l, 'Beløbsgrænse', 'Amount threshold'), T(l, `over ${kr(r.graense, l)}`, `over ${kr(r.graense, l)}`)],
      rows: [
        [T(l, 'Oplysningen skal senest slettes', 'The entry may be processed until'), moisAnnee(r.slettes, l)],
      ],
      note: v.type === 2 ? T(l, 'Myndigheden skal give dig skriftlig besked og må tidligst indberette dig fire uger senere. En afdragsordning, du overholder, kan forhindre indberetningen.', 'The authority must notify you in writing and may report four weeks later at the earliest. An instalment arrangement that you keep to can prevent reporting.') : T(l, 'Fem år er lovens yderste grænse. Bureauets tilladelse kan kræve, at oplysningen slettes tidligere, for eksempel når gælden er betalt: spørg bureauet.', 'Five years is the outer statutory limit. The agency’s licence may require earlier deletion, for example once the debt is paid: ask the agency.'),
      sources: T(l, 'Databeskyttelsesloven §§ 16, 17, 20, stk. 3, og 21, stk. 3.', 'Databeskyttelsesloven ss. 16, 17, 20(3) and 21(3).'),
    };
  },
});
