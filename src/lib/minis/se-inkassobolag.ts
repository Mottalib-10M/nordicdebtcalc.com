import { kontrolleraKrav, SE } from '../engine/se';
import { T, money, unite, exemple, ouiNon } from './_kit';
import type { MiniSpec } from '../mini-types';
const kr = money('se');
export default (l: string): MiniSpec => ({
  title: T(l, 'Kontrollera avgifterna i kravbrevet', 'Check the fees in the demand letter'),
  cta: '',
  ensuite: { texte: T(l, 'Bestrid skriftligt den del som överstiger taket och betala resten.', 'Dispute in writing the part above the cap and pay the rest.') },
  exemple: exemple(l, T(l, ', brev med inkassoavgift och påminnelseavgift', ', letter with a collection fee and a reminder fee')),
  inputs: [
    { id: 'krav', label: T(l, 'Inkassoavgift i brevet', 'Collection fee in the letter'), def: SE.inkasso.inkassokrav, unit: unite('se'), max: 100000 },
    { id: 'pam', label: T(l, 'Påminnelseavgift i brevet', 'Reminder fee in the letter'), def: SE.inkasso.paminnelse, unit: unite('se'), max: 100000 },
    { id: 'avtal', label: T(l, 'Stod påminnelseavgiften i avtalet?', 'Was the reminder fee in the contract?'), def: 1, options: ouiNon(l) },
    { id: 'plan', label: T(l, 'Avgift för avbetalningsplan', 'Instalment plan fee'), def: 0, unit: unite('se'), max: 100000, avance: true },
  ],
  run: (v) => {
    const r = kontrolleraKrav({ paminnelse: v.pam, inkassokrav: v.krav, plan: v.plan, avtalPaminnelse: v.avtal === 1 });
    return {
      verdict: true,
      ensuite: r.totalt > 0 ? undefined : { texte: T(l, 'Avgifterna följer lagen. Betala senast den sista dag som står i brevet, eller bestrid skriftligt om själva skulden är fel: först om du varken betalar eller bestrider kan borgenären gå vidare till Kronofogden.', 'The fees are lawful. Pay by the last date in the letter, or dispute in writing if the debt itself is wrong: only if you neither pay nor dispute can the creditor go to Kronofogden.') },
      reponse: r.totalt > 0 ? T(l, `Ja, ${kr(r.totalt, l)} för mycket`, `Yes, ${kr(r.totalt, l)} too much`) : T(l, 'Nej, avgifterna håller sig inom taket', 'No, the fees are within the cap'),
      head: [T(l, 'Mer än lagen tillåter', 'More than the law allows'), r.totalt > 0 ? kr(r.totalt, l) : T(l, 'Inget, avgifterna håller sig inom taket', 'Nothing, the fees are within the cap')],
      rows: [
        [T(l, 'För mycket i inkassoavgift', 'Excess collection fee'), kr(r.inkassokrav, l)],
        [T(l, 'För mycket i påminnelseavgift', 'Excess reminder fee'), kr(r.paminnelse, l)],
        [T(l, 'För mycket för avbetalningsplan', 'Excess plan fee'), kr(r.plan, l)],
      ],
      sources: T(l, 'Lag (1981:739) om ersättning för inkassokostnader m.m., 2–4 §§.', 'Act on compensation for debt-collection costs (1981:739), ss. 2–4.'),
    };
  },
});
