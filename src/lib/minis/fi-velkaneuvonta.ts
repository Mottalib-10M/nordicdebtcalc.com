import { velka, viivastyskorko, FI } from '../engine/fi';
import { T, EX, money, unite, exemple, moisOpts, anneeOpts, iso, moisAnnee } from './_kit';
import { BUILD_TODAY } from '../today';
import type { MiniSpec } from '../mini-types';
const eur = money('fi');
export default (l: string): MiniSpec => ({
  title: T(l, 'Mitä velka maksaa kuussa ja milloin se vanhenee?', 'What does the debt cost per month, and when does it lapse?'),
  cta: '',
  ensuite: { texte: T(l, 'Jos et pysty maksamaan, talous- ja velkaneuvonta on maksutonta.', 'If you cannot pay, financial and debt counselling is free of charge.'), lien: T(l, ['Velkajärjestely →', '/fi/velkajarjestely/'], ['Debt adjustment →', '/en/finland/velkajarjestely-debt-adjustment/']) as [string, string] },
  exemple: (v) => exemple(l, T(l, `, velka ${eur(v.maara, l)}, erääntynyt kahdeksan kuukautta sitten`, `, debt ${eur(v.maara, l)}, due eight months ago`)),
  inputs: [
    { id: 'maara', label: T(l, 'Velan määrä', 'Amount of the debt'), def: EX.fi.debt, unit: unite('fi'), max: 10000000, remember: 'ndc-fi-velka' },
    { id: 'korko', label: T(l, 'Korko vuodessa', 'Interest per year'), def: Math.round(viivastyskorko(BUILD_TODAY) * 1000) / 10, unit: '%', max: 100, decimals: 1 },
    { id: 'tuomio', label: T(l, 'Onko velasta annettu tuomio?', 'Has a court judgment been given on the debt?'), def: 2, options: [{ value: '1', label: T(l, 'Kyllä', 'Yes') }, { value: '2', label: T(l, 'Ei', 'No') }] },
    { id: 'm', label: T(l, 'Eräpäivän tai tuomion kuukausi', 'Month of the due date or judgment'), def: 3, options: moisOpts(l), avance: true, dateExemple: { joursAvant: 240, partie: 'm' } },
    { id: 'a', label: T(l, 'Vuosi', 'Year'), def: 2026, options: anneeOpts(2005, 2027), avance: true, dateExemple: { joursAvant: 240, partie: 'a' } },
  ],
  run: (v) => {
    const r = velka({ maara: v.maara, korko: v.korko / 100, erapaiva: iso(v.a, v.m), tuomio: v.tuomio === 1 });
    return {
      head: [T(l, 'Korkoa kertyy kuukaudessa', 'Interest accruing each month'), eur(r.korkoKk, l, 2)],
      rows: [
        [T(l, 'Vanhenee, jos vanhentumista ei katkaista', 'Lapses, unless limitation is interrupted'), moisAnnee(r.vanhenee, l)],
        ...(v.tuomio === 1 ? [] : [[T(l, 'Vanhenee lopullisesti viimeistään', 'Lapses for good at the latest'), moisAnnee(r.lopullisesti, l)] as [string, string]]),
      ],
      note: T(l, `Jokainen muistutus, maksu tai maksusopimus katkaisee vanhentumisen ja aloittaa uuden vanhentumisajan. Lopullinen vanhentumisaika on ${FI.vanhentuminen.lopullinenYksityinen} vuotta, jos velkoja on yksityishenkilö.`, `Each reminder, payment or payment agreement interrupts limitation and starts a new period. The final period is ${FI.vanhentuminen.lopullinenYksityinen} years if the creditor is a private person.`),
      sources: T(l, 'Laki velan vanhentumisesta 4, 10, 11, 13 ja 13 a §; korkolaki 4 §.', 'Act on the Limitation of Debts ss. 4, 10, 11, 13 and 13 a; Interest Act s. 4.'),
    };
  },
});
