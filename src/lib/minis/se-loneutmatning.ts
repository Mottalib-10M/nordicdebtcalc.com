import { loneutmatning, normalbeloppAr } from '../engine/se';
import { T, EX, money, unite, exemple, ages, num } from './_kit';
import type { MiniSpec } from '../mini-types';
const kr = money('se');
export default (l: string): MiniSpec => ({
  title: T(l, 'Hur mycket tar Kronofogden av lönen?', 'How much will Kronofogden take from your pay?'),
  cta: '',
  ensuite: { texte: T(l, 'Har lön, hyra eller familj ändrats? Begär att Kronofogden räknar om förbehållsbeloppet, och visa kvitton för nödvändiga kostnader som normalbeloppet inte täcker.', 'Have your pay, rent or family changed? Ask Kronofogden to recalculate the protected amount, and show receipts for necessary costs the standard amount does not cover.') },
  exemple: (v) => exemple(l, T(l, `, nettolön ${kr(v.netto, l)}, hyra ${kr(v.boende, l)}`, `, net pay ${kr(v.netto, l)}, rent ${kr(v.boende, l)}`)),
  inputs: [
    { id: 'netto', label: T(l, 'Nettolön per månad', 'Net pay per month'), def: EX.se.netPay, unit: unite('se'), max: 1000000, remember: 'ndc-se-netto' },
    { id: 'boende', label: T(l, 'Hyra eller boendekostnad per månad', 'Rent or housing cost per month'), def: EX.se.housing, unit: unite('se'), max: 200000, remember: 'ndc-se-boende' },
    { id: 'barn', label: T(l, 'Barn som bor hos dig', 'Children living with you'), def: EX.se.children, max: 10, avance: true, decisif: true, remember: 'ndc-se-barn' },
    { id: 'alder', label: T(l, 'Barnens ålder (år)', 'Children’s age (years)'), def: EX.se.childAge, max: 25, avance: true, decisif: true, remember: 'ndc-se-alder' },
    { id: 'vuxna', label: T(l, 'Bor du med make, maka eller sambo?', 'Do you live with a spouse or partner?'), def: 2, options: [{ value: '2', label: T(l, 'Nej, ensam', 'No, alone') }, { value: '1', label: T(l, 'Ja', 'Yes') }], avance: true, decisif: true },
    { id: 'andel', label: T(l, 'Din andel av hushållets inkomst (%)', 'Your share of household income (%)'), def: 50, max: 100, avance: true, showIf: (v) => v.vuxna === 1 },
  ],
  run: (v) => {
    const r = loneutmatning(v.netto, { vuxna: v.vuxna === 1 ? 2 : 1, barnAldrar: ages(v.barn, v.alder), boende: v.boende, andel: v.andel / 100 });
    return {
      // Lön under förbehållsbeloppet : la raison du 0 kr en gros (testeurs du 26/11 : « 0 kr non expliqué »).
      reponse: r.utmatning === 0 ? T(l, 'Inget dras: lönen är lägre än förbehållsbeloppet', 'Nothing is taken: your pay is below the protected amount') : undefined,
      // 0 kr alors que la lettre de Kronofogden annonce une retenue (testeur 1, tour 02) : quoi faire de l'écart, avec les
      // seules démarches déjà écrites sur la page (omräkning + kvitton, överklagande till tingsrätten inom tiden i beslutet).
      ensuite: r.utmatning === 0 ? { texte: T(l, 'Säger brevet från Kronofogden att något ska dras? Jämför förbehållsbeloppet i beslutet med raderna här (hyra, barn, vuxna). Saknas något, begär att Kronofogden räknar om och visa kvitton; du kan också överklaga beslutet till tingsrätten inom den tid som står i beslutet.', 'Does the letter from Kronofogden say something will be deducted? Compare the protected amount in the decision with the lines here (rent, children, adults). If something is missing, ask Kronofogden to recalculate and show receipts; you can also appeal the decision to the district court within the time stated in it.') } : undefined,
      head: [T(l, 'Kronofogden kan ta per månad', 'Kronofogden can take each month'), kr(r.utmatning, l)],
      rows: [
        [T(l, 'Förbehållsbelopp (det du har rätt att behålla)', 'Protected amount (what you are entitled to keep)'), kr(r.totalt, l)],
        [T(l, 'Du behåller av lönen', 'You keep from your pay'), kr(r.kvar, l)],
        [T(l, 'Normalbelopp för dig', 'Standard amount for you'), kr(r.vuxen, l)],
        [T(l, `Normalbelopp för ${num(v.barn, l)} barn`, `Standard amount for ${num(v.barn, l)} child(ren)`), kr(r.barn, l)],
        [T(l, 'Boendekostnad som räknas', 'Housing cost counted'), kr(r.boende, l)],
      ],
      note: T(l, 'Kronofogden prövar om boendekostnaden är skälig och kan räkna med andra kostnader, till exempel umgänge eller sjukvård.', 'Kronofogden checks that the housing cost is reasonable and may add other costs, such as contact with children or healthcare.'),
      sources: T(l, `Utsökningsbalken 7 kap. 4–5 §§; ${normalbeloppAr().namn} (normalbelopp ${normalbeloppAr().ar}).`, `Enforcement Code ch. 7 ss. 4–5; ${normalbeloppAr().namn} (${normalbeloppAr().ar} standard amounts).`),
    };
  },
});
