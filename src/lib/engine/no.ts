/** Moteur Norvège : fonctions pures, valeurs de data/pays-no.json (jamais en dur). Tests : no.test.ts. */
import N from '../../data/pays-no.json';
export const NO = N;

/** Forsinkelsesrente annuelle en vigueur à une date (forsinkelsesrenteloven § 3 ; taux fixé par forskrift chaque semestre). */
export function forsinkelsesrenteSats(iso: string) {
  const s = N.forsinkelsesrente.satser;
  return [...s].reverse().find((x) => x.fra <= iso) ?? s[0];
}
export const forsinkelsesrente = (iso: string): number => forsinkelsesrenteSats(iso).rente;

/** Tillegg pour un enfant selon son âge (forskrift om livsoppholdssatser § 4). */
export const livsoppholdBarn = (alder: number) => (N.livsopphold.barn.find((b) => alder <= b.til) ?? N.livsopphold.barn[N.livsopphold.barn.length - 1]).belop;

/** Livsopphold mensuel : sats de l'adulte (§ 3) + enfants (§ 4) + logement (non compris dans les satser, § 3).
 *  Couple : sats « gift eller samboende » ; enfants et logement partagés (`andel` = part du débiteur, 0–1 ; moitié par défaut). */
export function livsopphold(o: { voksne: 1 | 2; barnAldre: number[]; bolig: number; andel?: number }) {
  const voksen = o.voksne === 2 ? N.livsopphold.samboende : N.livsopphold.enslig;
  const andel = o.voksne === 2 ? Math.min(1, Math.max(0, o.andel ?? 0.5)) : 1;
  const barn = o.barnAldre.reduce((s, a) => s + livsoppholdBarn(a), 0) * andel;
  const bolig = Math.max(0, o.bolig) * andel;
  return { voksen, barn, bolig, totalt: voksen + barn + bolig };
}

/** Utleggstrekk : ce qui dépasse le livsopphold (dekningsloven § 2-7), jamais négatif ; gebyr d'utlegg = 0,69 R (rettsgebyrloven § 14). */
export function utleggstrekk(netto: number, f: Parameters<typeof livsopphold>[0]) {
  const l = livsopphold(f);
  const trekk = Math.max(0, Math.round(netto - l.totalt));
  return { ...l, trekk, igjen: netto - trekk, gebyr: Math.round(N.rettsgebyr.R * N.rettsgebyr.utlegg * 100) / 100 };
}

/** Gjeldsordning : ce qui dépasse le livsopphold va aux créanciers pendant la période (5 ans, § 4-2 / § 5-2) ; le reste est effacé. */
export function gjeldsordning(o: { netto: number; gjeld: number; ar?: number } & Parameters<typeof livsopphold>[0]) {
  const ar = o.ar ?? N.gjeldsordning.planAr;
  const { trekk: perManed, totalt: livs } = utleggstrekk(o.netto, o);
  const totalt = Math.min(o.gjeld, perManed * 12 * ar);
  return { perManed, livsopphold: livs, ar, totalt, slettes: Math.max(0, o.gjeld - totalt), andelSlettet: o.gjeld > 0 ? Math.max(0, 1 - totalt / o.gjeld) : 0 };
}

/** Gebyr d'un varsel : fraction de l'inkassosats arrondie à la couronne (inkassoforskriften § 1-2). */
export const purregebyr = () => Math.round(N.inkasso.sats * N.inkasso.purring);
export const oppfordringsgebyr = () => Math.round(N.inkasso.sats * N.inkasso.betalingsoppfordring);

/** Salær maximal d'un inkassoforetak pour un consommateur (§§ 2-2, 2-3), hors TVA éventuelle. `avdrag` : plan de plus de quatre échéances (§ 2-4). */
export function salaer(krav: number, tungt: boolean, avdrag = false) {
  const t = N.inkasso.salaer.find((x) => krav <= x.til) ?? N.inkasso.salaer[N.inkasso.salaer.length - 1];
  return ((tungt ? t.tungt : t.lett) + (avdrag ? N.inkasso.avdragTillegg : 0)) * N.inkasso.sats;
}

/** Coût total maximal d'un krav en inkasso : salær + gebyrs de varsel dus + forsinkelsesrente simple sur `dager` jours. */
export function inkassoKostnad(o: { krav: number; dager: number; tungt: boolean; purringer: number; dag: string }) {
  const rentesats = forsinkelsesrente(o.dag);
  const rente = Math.round(o.krav * rentesats * Math.max(0, o.dager) / 365 * 100) / 100;
  const s = salaer(o.krav, o.tungt);
  const gebyr = Math.min(2, Math.max(0, Math.round(o.purringer))) * purregebyr();
  return { rentesats, rente, salaer: s, gebyr, totalt: o.krav + s + gebyr + rente, tillegg: s + gebyr + rente };
}

/** Passage en « tungt salær » : plus de 28 jours après l'échéance de la betalingsoppfordring (délai d'au moins 14 jours). */
export function tungtOm(dagerSidenOppfordring: number, krav: number) {
  const grense = N.inkasso.ventedager + N.inkasso.tungtDager;
  const tungt = dagerSidenOppfordring > grense;
  return { tungt, grense, dagerIgjen: Math.max(0, grense + 1 - dagerSidenOppfordring), lett: salaer(krav, false), tung: salaer(krav, true), na: salaer(krav, tungt) };
}

/** Ajoute des années / des mois / des jours à une date ISO. */
export const plusAr = (iso: string, ar: number) => `${Number(iso.slice(0, 4)) + ar}${iso.slice(4)}`;
export const plusManeder = (iso: string, m: number) => { const d = new Date(`${iso}T00:00:00Z`); d.setUTCMonth(d.getUTCMonth() + m); return d.toISOString().slice(0, 10); };
export const plusDager = (iso: string, n: number) => new Date(Date.parse(`${iso}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);

/** Betalingsanmerkning : dernier jour d'utilisation (kredittopplysningsloven § 21 : 4 ans ; § 22 : 4 ans de plus après de nouveaux rettslige skritt ; § 24 : plus utilisée dès le règlement). */
export function anmerkningSlettes(dato: string, o: { betalt: boolean; nyeSkritt: boolean }) {
  const ar = N.anmerkning.ar + (o.nyeSkritt ? N.anmerkning.nyeSkrittAr : 0);
  return { ar, dato: plusAr(dato, ar), straks: o.betalt };
}

/** Facteurs du gebyr pour løsøre selon la date de la begjæring : 1,25 R, puis 1,04 R dès le 1.1.2027 (LOV-2026-12-21-107). */
export const losoreSatser = (iso: string) => iso >= '2027-01-01' ? N.rettsgebyr.tvangssalgLosore2027 : N.rettsgebyr.tvangssalgLosore;

/** Tvangssalg : gebyrs (rettsgebyrloven § 14) et jalons légaux minimaux à partir du varsel (tvangsfullbyrdelsesloven § 4-18 ; ch. 11 pour un bien immobilier). */
export function tvangssalg(type: 'eiendom' | 'losore', varsel: string) {
  const R = N.rettsgebyr.R; const t = N.tvangssalg;
  const begjaering = plusDager(varsel, t.varselUker * 7);
  const [a, b] = type === 'eiendom' ? N.rettsgebyr.tvangssalgEiendom : losoreSatser(begjaering);
  const uttalelse = plusManeder(begjaering, t.uttalelseManeder);
  const r2 = (x: number) => Math.round(x * 100) / 100;
  return { gebyrBegjaering: r2(a * R), gebyrSalg: r2(b * R), gebyr: r2((a + b) * R), begjaering, uttalelse, oppgjor: type === 'eiendom' ? plusManeder(uttalelse, t.oppgjorManeder) : null };
}

/** Chiffres clés pour l'accueil anglais. */
export const synthese = (jour: string) => ({ minimumSeul: N.livsopphold.enslig, minimumSrc: 'livsoppholdsforskrift', dureePlan: N.gjeldsordning.planAr, dureePlanSrc: 'gjeldsordningsloven', dureeFichage: N.anmerkning.ar, dureeFichageSrc: 'kredittopplysningsloven', tauxRetard: forsinkelsesrente(jour), tauxRetardSrc: 'forsinkelsesrenteloven' });
