import { describe, it, expect } from 'vitest';
import { suojaosuusVuosi, suojaosuusKk, ulosmittaus, taulukkomaksu, ulosotto, velkajarjestely, merkintaPoistuu, perintakulut, liikaa, velka, viivastyskorko, synthese } from './fi';
const D26 = '2026-06-01';
describe('Suomi', () => {
  it('suojaosuus 2026 par mois (valeurs publiées par Ulosottolaitos)', () => {
    expect(suojaosuusKk(0, D26)).toBe(990.9); expect(suojaosuusKk(1, D26)).toBe(1280.4); expect(suojaosuusKk(2, D26)).toBe(1569.9); expect(suojaosuusKk(3, D26)).toBe(1859.4);
  });
  it('suojaosuus 2027 selon la date (valeurs publiées par Ulosottolaitos pour le 1.1.2027)', () => {
    expect(suojaosuusVuosi('2026-12-31').vuosi).toBe(2026); expect(suojaosuusVuosi('2027-01-15').vuosi).toBe(2027);
    expect(suojaosuusKk(0, '2027-01-15')).toBe(1013.4); expect(suojaosuusKk(1, '2027-01-15')).toBe(1309.5); expect(suojaosuusKk(2, '2027-01-15')).toBe(1605.6); expect(suojaosuusKk(3, '2027-01-15')).toBe(1901.7);
    expect(ulosmittaus(1500, 0, '2027-01-15').suojaosuus).toBe(1013.4);
  });
  it('exemples officiels d’Ulosottolaitos (sans personne à charge)', () => {
    expect(ulosmittaus(900, 0, D26).maara).toBe(0);
    expect(ulosmittaus(1500, 0, D26).maara).toBe(339.4);
    expect(ulosmittaus(2500, 0, D26).maara).toBe(833.33);
    expect(ulosmittaus(4500, 0, D26).maara).toBe(1750.32);
    expect(ulosmittaus(20000, 0, D26).maara).toBe(10000);
  });
  it('mois libres et taulukkomaksu', () => {
    expect(ulosmittaus(1500, 0, D26).vapaakuukaudet).toBe(3); expect(ulosmittaus(2500, 0, D26).vapaakuukaudet).toBe(1);
    expect(taulukkomaksu(14)).toBe(2.5); expect(taulukkomaksu(613.07)).toBe(56); expect(taulukkomaksu(9000)).toBe(210); expect(taulukkomaksu(0)).toBe(0);
  });
  it('personnage du site : 2 200 € net, un enfant, 3 000 € de dette', () => {
    const r = ulosotto({ netto: 2200, huollettavat: 1, velka: 3000, pvm: D26 });
    expect(r.maara).toBe(613.07); expect(r.taulukkomaksu).toBe(56); expect(r.kuukaudet).toBe(6);
    expect(ulosotto({ netto: 900, huollettavat: 0, velka: 3000, pvm: D26 }).kuukaudet).toBe(0);
  });
  it('velkajärjestely : 3 ans, plafonnée à la dette', () => {
    const r = velkajarjestely({ netto: 2200, asuminen: 750, muut: 1280.4, velat: 30000 });
    expect(r.maksuvara).toBe(169.6); expect(r.yhteensa).toBe(6105.6); expect(r.anteeksi).toBe(23894.4);
    expect(velkajarjestely({ netto: 1000, asuminen: 800, muut: 600, velat: 5000 }).maksuvara).toBe(0);
  });
  it('merkintä : 2, 3, 5 ans', () => {
    expect(merkintaPoistuu(1, '2026-03-01').pvm).toBe('2028-03-01'); expect(merkintaPoistuu(2, '2026-03-01').pvm).toBe('2029-03-01');
    expect(merkintaPoistuu(3, '2026-03-01')).toMatchObject({ pvm: '2031-03-01', maksuPoistaa: false });
  });
  it('perintäkulut : plafonds 10 a et 10 d', () => {
    expect(perintakulut(100)).toMatchObject({ vaatimus: 14, suunnitelma: 20, yhteensa: 60 });
    expect(perintakulut(101)).toMatchObject({ vaatimus: 24, suunnitelma: 30, yhteensa: 120 });
    expect(perintakulut(3000)).toMatchObject({ vaatimus: 50, suunnitelma: 50, yhteensa: 210 });
    expect(perintakulut(3000, true).yhteensa).toBe(51);
    expect(liikaa(250, 3000)).toBe(40); expect(liikaa(100, 3000)).toBe(0);
  });
  it('intérêt, prescription, synthese', () => {
    expect(viivastyskorko('2026-12-31')).toBeCloseTo(0.095, 10); expect(viivastyskorko('2027-01-01')).toBeCloseTo(0.1, 10);
    expect(velka({ maara: 3000, korko: 0.095, erapaiva: '2026-03-01', tuomio: false })).toEqual({ korkoKk: 23.75, vanhenee: '2029-03-01', lopullisesti: '2046-03-01' });
    expect(velka({ maara: 3000, korko: 0.095, erapaiva: '2026-03-01', tuomio: true }).vanhenee).toBe('2031-03-01');
    expect(synthese('2026-11-26')).toMatchObject({ minimumSeul: 990.9, dureePlan: 3, dureeFichage: 3 });
  });
});
