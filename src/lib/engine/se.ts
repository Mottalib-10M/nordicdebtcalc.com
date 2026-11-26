/** Moteur Suède : fonctions pures, valeurs de data/pays-se.json (jamais en dur). Tests : se.test.ts. */
import S from '../../data/pays-se.json';
export const SE = S;

/** Dröjsmålsränta annuelle en vigueur à une date (ISO) : referensränta du semestre + tillägg (räntelag 6 §, 9 §). */
export function drojsmalsranta(iso: string): number {
  const r = [...S.drojsmalsranta.referensranta].reverse().find((x) => x.fran <= iso) ?? S.drojsmalsranta.referensranta[0];
  return r.ranta + S.drojsmalsranta.tillagg;
}

/** Ce que coûte une facture passée en inkasso (consommateur) : frais plafonnés (lag 1981:739, 4 §) + intérêt de retard
 *  au taux du jour sur `dagar` jours (intérêt simple, année de 365 jours). */
export function inkassoKostnad(o: { belopp: number; dagar: number; paminnelse: boolean; inkassokrav: boolean; plan: boolean; dag: string }) {
  const k = S.inkasso;
  const ranteSats = drojsmalsranta(o.dag);
  const ranta = Math.round(o.belopp * ranteSats * Math.max(0, o.dagar) / 365 * 100) / 100;
  const avgifter = (o.paminnelse ? k.paminnelse : 0) + (o.inkassokrav ? k.inkassokrav : 0) + (o.plan ? k.avbetalningsplan : 0);
  return { ranteSats, ranta, avgifter, totalt: o.belopp + avgifter + ranta, tillagg: avgifter + ranta };
}
