/** Moteur Suède : fonctions pures, valeurs de data/pays-se.json (jamais en dur). Tests : se.test.ts. */
import S from '../../data/pays-se.json';
import { BUILD_TODAY } from '../today';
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

/** Normalbelopp en vigueur à une date (KFMFS annuel). Sans date : le jour du build, pour que pages et outils basculent
 *  ensemble au 1er janvier (reconstruction programmée dans deploy.yml). */
export const normalbeloppAr = (iso: string = BUILD_TODAY) => (iso >= S.normalbelopp2027.fran ? S.normalbelopp2027 : S.normalbelopp);

/** Normalbelopp d'un enfant selon son âge (KFMFS, 2–3 §§). */
export const normalbeloppBarn = (alder: number, iso?: string) => { const b = normalbeloppAr(iso).barn; return (b.find((x) => alder <= x.till) ?? b[b.length - 1]).belopp; };

/** Förbehållsbelopp mensuel (UB 7 kap. 4–5 §§ ; KFMFS 2025:1) : normalbelopp du foyer + logement. Couple : normalbelopp
 *  de couple et frais communs (logement, enfants) partagés au prorata des revenus (`andel` = part du débiteur, 0–1). */
export function forbehallsbelopp(o: { vuxna: 1 | 2; barnAldrar: number[]; boende: number; andel?: number; datum?: string }) {
  const n = normalbeloppAr(o.datum);
  const vuxen = o.vuxna === 2 ? n.sambor / 2 : n.ensam;
  const barn = o.barnAldrar.reduce((s, a) => s + normalbeloppBarn(a, o.datum), 0);
  const andel = o.vuxna === 2 ? Math.min(1, Math.max(0, o.andel ?? 0.5)) : 1;
  const gemensamt = (barn + Math.max(0, o.boende)) * andel;
  return { vuxen, barn: barn * andel, boende: Math.max(0, o.boende) * andel, totalt: vuxen + gemensamt };
}

/** Löneutmätning : ce que Kronofogden peut prendre par mois = net − förbehållsbelopp (jamais négatif). */
export function loneutmatning(netto: number, f: Parameters<typeof forbehallsbelopp>[0]) {
  const fb = forbehallsbelopp(f);
  const utmatning = Math.max(0, Math.round(netto - fb.totalt));
  return { ...fb, utmatning, kvar: netto - utmatning };
}

/** Skuldsanering : betalningsutrymme mensuel (33 § : förbehållsbelopp comme guide), total sur la durée du plan, part effacée. */
export function skuldsanering(o: { netto: number; skulder: number; ar?: number } & Parameters<typeof forbehallsbelopp>[0]) {
  const ar = o.ar ?? S.skuldsanering.planAr;
  const { utmatning: perManad, totalt: forbehall } = loneutmatning(o.netto, o);
  const totalt = Math.min(o.skulder, perManad * 12 * ar);
  return { perManad, forbehall, ar, totalt, avskrivs: Math.max(0, o.skulder - totalt), andelAvskriven: o.skulder > 0 ? Math.max(0, 1 - totalt / o.skulder) : 0 };
}

/** Ajoute des années à une date ISO. */
export const plusAr = (iso: string, ar: number) => `${Number(iso.slice(0, 4)) + ar}${iso.slice(4)}`;

/** Betalningsanmärkning : dernier jour de conservation (kreditupplysningslag 8 §). `typ` : 1 skuld/utslag, 2 skuldsanering, 3 F-skuldsanering. */
export function anmarkningGallras(typ: 1 | 2 | 3, datum: string, planSlut?: string) {
  const a = S.anmarkning;
  const ar = typ === 1 ? a.privatAr : typ === 2 ? a.skuldsaneringAr : a.fSkuldsaneringAr;
  const d = plusAr(datum, ar);
  return { ar, datum: typ !== 1 && planSlut && planSlut > d ? planSlut : d };
}

/** Coûts cumulés d'une dette impayée selon l'étape atteinte : 1 krav, 2 betalningsföreläggande, 3 utslag, 4 utmätning (1re année). */
export function inkassoSteg(skuld: number, steg: 1 | 2 | 3 | 4) {
  const k = S.inkasso; const b = S.betalningsforelaggande;
  const rader = [
    { steg: 1, kostnad: k.inkassokrav },
    { steg: 2, kostnad: b.ansokningsavgift },
    { steg: 3, kostnad: 0 },
    { steg: 4, kostnad: b.grundavgiftUtsokning },
  ].filter((r) => r.steg <= steg);
  const avgifter = rader.reduce((s, r) => s + r.kostnad, 0);
  return { avgifter, totalt: skuld + avgifter, anmarkning: steg >= 3, rader };
}

/** Vérificateur d'une lettre d'inkasso : ce qui est demandé contre les plafonds (lag 1981:739, 4 §) → trop-perçu. */
export function kontrolleraKrav(o: { paminnelse: number; inkassokrav: number; plan: number; avtalPaminnelse: boolean }) {
  const k = S.inkasso;
  const over = (begart: number, max: number) => Math.max(0, begart - max);
  const rader = {
    paminnelse: over(o.paminnelse, o.avtalPaminnelse ? k.paminnelse : 0),
    inkassokrav: over(o.inkassokrav, k.inkassokrav),
    plan: over(o.plan, k.avbetalningsplan),
  };
  return { ...rader, totalt: rader.paminnelse + rader.inkassokrav + rader.plan };
}

/** Skuldebrev : mensualité constante (annuité) et date de prescription (preskriptionslag 2 § : 10 ans, 3 ans contre un consommateur). */
export function skuldebrev(o: { belopp: number; ranta: number; manader: number; start: string; konsument: boolean }) {
  const i = o.ranta / 12; const n = Math.max(1, Math.round(o.manader));
  const manad = i > 0 ? (o.belopp * i) / (1 - Math.pow(1 + i, -n)) : o.belopp / n;
  const ar = o.konsument ? S.preskription.konsumentAr : S.preskription.allmanAr;
  return { manad: Math.round(manad * 100) / 100, totalRanta: Math.round((manad * n - o.belopp) * 100) / 100, preskription: plusAr(o.start, ar), ar };
}

/** Chiffres clés pour l'accueil anglais. */
export const synthese = (jour: string) => ({ minimumSeul: normalbeloppAr(jour).ensam, minimumSrc: normalbeloppAr(jour).src, dureePlan: S.skuldsanering.planAr, dureePlanSrc: 'skuldsaneringslag', dureeFichage: S.anmarkning.privatAr, dureeFichageSrc: 'kreditupplysningslag', tauxRetard: drojsmalsranta(jour), tauxRetardSrc: 'rantelag' });
