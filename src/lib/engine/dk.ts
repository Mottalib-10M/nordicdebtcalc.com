/** Moteur Danemark : fonctions pures, valeurs de data/pays-dk.json (jamais en dur). Tests : dk.test.ts. */
import D from '../../data/pays-dk.json';
import { BUILD_TODAY } from '../today';
export const DK = D;

/** Morarente annuelle en vigueur à une date : udlånsrente de la Nationalbank au 1.1 / 1.7 + 8 points (renteloven § 5). */
export function morarente(iso: string): number {
  const u = D.morarente.udlaansrente;
  return ([...u].reverse().find((x) => x.fra <= iso) ?? u[0]).rente + D.morarente.tillaeg;
}

/** Satser en vigueur à une date (bekendtgørelse annuelle, kendelser rendues à partir du 1er janvier). Sans date : le jour
 *  du build, pour que pages et outils basculent ensemble au 1er janvier (reconstruction programmée dans deploy.yml). */
export const raadighedAr = (iso: string = BUILD_TODAY) => (iso >= D.raadighed2027.fra ? D.raadighed2027 : D.raadighed);

/** Rådighedsbeløb d'un enfant selon son âge (bekendtgørelse om gældssanering § 6, stk. 3). */
export const raadighedBarn = (alder: number, iso?: string) => { const b = raadighedAr(iso).barn; return (b.find((x) => alder <= x.til) ?? b[b.length - 1]).belob; };

/** Rådighedsbeløb mensuel du foyer (§ 11 : adulte, + tillæg pour l'ægtefælle/samlever ; § 6 : enfants). Le logement n'en fait pas partie (§ 5). */
export function raadighed(o: { par: boolean; barnAldre: number[]; dato?: string }) {
  const n = raadighedAr(o.dato);
  const voksne = n.enlig + (o.par ? n.aegtefaelleTillaeg : 0);
  const barn = o.barnAldre.reduce((s, a) => s + raadighedBarn(a, o.dato), 0);
  return { voksne, barn, ialt: voksne + barn };
}

/** Gældssanering : paiement mensuel = revenus nets du foyer − logement raisonnable − rådighedsbeløb, plafonné au revenu net
 *  du débiteur (bek. § 3) ; total sur la durée (konkursloven § 216, stk. 4 : 3 ans) ; le reste est effacé. */
export function gaeldssanering(o: { netto: number; partnerNetto?: number; bolig: number; gaeld: number; par: boolean; barnAldre: number[]; ar?: number; dato?: string }) {
  const ar = o.ar ?? D.gaeldssanering.planAr;
  const r = raadighed(o);
  const perManed = Math.min(Math.max(0, o.netto), Math.max(0, Math.round(o.netto + (o.par ? o.partnerNetto ?? 0 : 0) - Math.max(0, o.bolig) - r.ialt)));
  const ialt = Math.min(o.gaeld, perManed * 12 * ar);
  return { perManed, raadighed: r.ialt, ar, ialt, bortfalder: Math.max(0, o.gaeld - ialt), andelBortfald: o.gaeld > 0 ? Math.max(0, 1 - ialt / o.gaeld) : 0 };
}

/** Frais d'inkasso maximaux (bek. 601/2002, bilag 1 fremmedinkasso hors moms / bilag 2 egeninkasso moms comprise ; créances nées depuis le 1.7.2024). */
export function inkassoomkostninger(fordring: number, egen: boolean) {
  const t = D.inkasso.trin; const top = t[t.length - 1];
  const rad = t.find((x) => fordring <= x.til);
  if (rad) return egen ? rad.egen : rad.fremmed;
  return Math.round(((egen ? top.egen : top.fremmed) + (fordring - top.til) * (egen ? D.inkasso.overEgen : D.inkasso.overFremmed)) * 100) / 100;
}

/** Coût maximal d'une créance en inkasso : rykkergebyrer (≤ 3 × 100 kr), inkassogebyr (remise à un tiers), frais d'inkasso, morarente simple. */
export function inkassoKostnad(o: { fordring: number; dage: number; egen: boolean; rykkere: number; dag: string }) {
  const rentesats = morarente(o.dag);
  const rente = Math.round(o.fordring * rentesats * Math.max(0, o.dage) / 365 * 100) / 100;
  const rykker = Math.min(D.rykker.maksAntal, Math.max(0, Math.round(o.rykkere))) * D.rykker.gebyr;
  const inkassogebyr = o.egen ? 0 : D.rykker.inkassogebyr;
  const omk = inkassoomkostninger(o.fordring, o.egen);
  return { rentesats, rente, rykker, inkassogebyr, omkostninger: omk, ialt: o.fordring + rykker + inkassogebyr + omk + rente };
}

export const plusAr = (iso: string, ar: number) => `${Number(iso.slice(0, 4)) + ar}${iso.slice(4)}`;

/** RKI : la dette peut-elle être transmise à un kreditoplysningsbureau (databeskyttelsesloven §§ 16, 21), et date limite (§ 20, stk. 3 : 5 ans). */
export function rki(o: { offentlig: boolean; belob: number; grundlag: boolean; dato: string }) {
  const graense = o.offentlig ? D.rki.offentligGraense : D.rki.privatGraense;
  const kan = o.belob > graense && (o.offentlig || o.grundlag);
  return { kan, graense, slettes: plusAr(o.dato, D.rki.ar), ar: D.rki.ar };
}

/** Retsafgift selon le type d'affaire au fogedret (retsafgiftsloven §§ 12, 13, 16, 17). */
export function retsafgift(type: 'paakrav' | 'udlaeg' | 'auktion') {
  const r = D.retsafgift;
  if (type === 'auktion') return { anmodning: r.auktion, tillaeg: r.hammerslag, ialt: r.auktion + r.hammerslag };
  const a = type === 'paakrav' ? r.betalingspaakrav : r.udlaeg;
  return { anmodning: a, tillaeg: 0, ialt: a };
}

/** Chiffres clés pour l'accueil anglais. Le Danemark n'a pas de saisie sur salaire pour les dettes privées : le minimum est le rådighedsbeløb de la gældssanering. */
export const synthese = (jour: string) => ({ minimumSeul: raadighedAr(jour).enlig, minimumSrc: raadighedAr(jour).src, dureePlan: D.gaeldssanering.planAr, dureePlanSrc: 'konkursloven', dureeFichage: D.rki.ar, dureeFichageSrc: 'databeskyttelsesloven', tauxRetard: morarente(jour), tauxRetardSrc: 'renteloven' });
