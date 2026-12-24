/** Moteur Finlande : fonctions pures, valeurs de data/pays-fi.json (jamais en dur). Tests : fi.test.ts (exemples officiels d'Ulosottolaitos). */
import F from '../../data/pays-fi.json';
import { BUILD_TODAY } from '../today';
export const FI = F;
const r2 = (x: number) => Math.round(x * 100) / 100;

/** Viivästyskorko annuelle à une date : viitekorko du semestre + 7 points (korkolaki 4 §). */
export function viivastyskorko(iso: string): number {
  const v = F.viivastyskorko.viitekorko;
  return ([...v].reverse().find((x) => x.alkaen <= iso) ?? v[0]).korko + F.viivastyskorko.lisa;
}

/** Barème de suojaosuus en vigueur à une date (annuel, publié par Ulosottolaitos). Sans date : le jour du build, pour que pages et outils
 *  basculent ensemble au 1er janvier (reconstruction programmée dans deploy.yml). */
export const suojaosuusVuosi = (iso: string = BUILD_TODAY) => (iso >= F.suojaosuus2027.alkaen ? F.suojaosuus2027 : F.suojaosuus);

/** Suojaosuus mensuelle (30 jours) : débiteur + personnes à charge. */
export const suojaosuusKk = (huollettavat: number, iso?: string) => { const s = suojaosuusVuosi(iso); return r2((s.velallinen + Math.max(0, Math.round(huollettavat)) * s.huollettava) * s.paivat); };

/** Saisie mensuelle sur le salaire net (ulosottokaari 4:49, calcul publié par Ulosottolaitos) :
 *  ≤ P : rien ; P–2P : 2/3 de l'excédent ; 2P–4P : 1/3 du salaire ; > 4P : 1/3 de 4P + 4/5 du surplus, au plus la moitié. */
export function ulosmittaus(netto: number, huollettavat: number, iso?: string) {
  const P = suojaosuusKk(huollettavat, iso); const u = F.ulosmittaus;
  let maara = 0; let laji: 'ei' | 'tuloraja' | 'kolmasosa' | 'yla' = 'ei';
  if (netto > 4 * P) { maara = Math.min(u.enintaan * netto, u.kolmasosa * 4 * P + u.ylaOsuus * (netto - 4 * P)); laji = 'yla'; }
  else if (netto > 2 * P) { maara = u.kolmasosa * netto; laji = 'kolmasosa'; }
  else if (netto > P) { maara = u.tulorajaOsuus * (netto - P); laji = 'tuloraja'; }
  maara = r2(maara);
  return { suojaosuus: P, maara, jaa: r2(netto - maara), laji, vapaakuukaudet: laji === 'tuloraja' ? u.vapaaTuloraja : laji === 'ei' ? 0 : u.vapaaKolmasosa };
}

/** Taulukkomaksu due par le débiteur sur chaque montant perçu (asetus 35/1995, 2 §). */
export const taulukkomaksu = (summa: number) => (summa <= 0 ? 0 : (F.taulukkomaksu.find((t) => summa <= t.asti) ?? F.taulukkomaksu[F.taulukkomaksu.length - 1]).maksu);

/** Saisie d'une dette : montant mensuel, frais de table, mois nécessaires (sans intérêts ni mois libres). */
export function ulosotto(o: { netto: number; huollettavat: number; velka: number; pvm?: string }) {
  const u = ulosmittaus(o.netto, o.huollettavat, o.pvm);
  const maksu = taulukkomaksu(u.maara);
  const lyhennys = u.maara - maksu;
  return { ...u, taulukkomaksu: maksu, kuukaudet: lyhennys > 0 ? Math.ceil(o.velka / lyhennys) : 0 };
}

/** Velkajärjestely : maksuvara = revenu net − logement − autres dépenses nécessaires ; total sur la durée du programme (30 §). */
export function velkajarjestely(o: { netto: number; asuminen: number; muut: number; velat: number; vuodet?: number }) {
  const vuodet = o.vuodet ?? F.velkajarjestely.vuodet;
  const maksuvara = Math.max(0, r2(o.netto - Math.max(0, o.asuminen) - Math.max(0, o.muut)));
  const yhteensa = Math.min(o.velat, r2(maksuvara * 12 * vuodet));
  return { maksuvara, vuodet, yhteensa, anteeksi: Math.max(0, r2(o.velat - yhteensa)), osuusAnteeksi: o.velat > 0 ? Math.max(0, 1 - yhteensa / o.velat) : 0 };
}

export const plusVuodet = (iso: string, v: number) => `${Number(iso.slice(0, 4)) + v}${iso.slice(4)}`;

/** Maksuhäiriömerkintä : dernier jour de conservation (luottotietolaki 18 §). `tyyppi` : 1 velkojan ilmoittama, 2 viranomaisen toteama / ulosotto, 3 konkurssi. */
export function merkintaPoistuu(tyyppi: 1 | 2 | 3, pvm: string) {
  const m = F.merkinta;
  const vuodet = tyyppi === 1 ? m.velkojaVuodet : tyyppi === 2 ? m.viranomainenVuodet : m.konkurssiVuodet;
  return { vuodet, pvm: plusVuodet(pvm, vuodet), maksuPoistaa: tyyppi !== 3 };
}

/** Perintäkulut d'une créance de consommation : plafonds par acte (10 a §) et plafond total (10 d §). */
export function perintakulut(paaoma: number, suora = false) {
  const p = F.perinta; const t = p.portaat.find((x) => paaoma <= x.asti) ?? p.portaat[p.portaat.length - 1];
  return { muistutus: p.muistutus, vaatimus: suora ? p.suoraVaatimus : t.vaatimus, suunnitelma: suora ? p.suoraSuunnitelma : t.suunnitelma, yhteensa: suora ? p.suoraYhteensa : t.yhteensa };
}
/** Trop-perçu : ce qui dépasse le plafond total. */
export const liikaa = (vaadittu: number, paaoma: number, suora = false) => Math.max(0, r2(vaadittu - perintakulut(paaoma, suora).yhteensa));

/** Intérêt mensuel d'une dette et dates de prescription (laki velan vanhentumisesta 4, 13, 13 a §). */
export function velka(o: { maara: number; korko: number; erapaiva: string; tuomio: boolean }) {
  const v = F.vanhentuminen;
  return { korkoKk: r2(o.maara * o.korko / 12), vanhenee: plusVuodet(o.erapaiva, o.tuomio ? v.tuomio : v.yleinen), lopullisesti: plusVuodet(o.erapaiva, v.lopullinen) };
}

/** Chiffres clés pour l'accueil anglais. */
export const synthese = (jour: string) => ({ minimumSeul: suojaosuusKk(0, jour), minimumSrc: 'ulosottolaitos', dureePlan: F.velkajarjestely.vuodet, dureePlanSrc: 'velkajarjestelylaki', dureeFichage: F.merkinta.viranomainenVuodet, dureeFichageSrc: 'luottotietolaki', tauxRetard: viivastyskorko(jour), tauxRetardSrc: 'korkolaki' });
