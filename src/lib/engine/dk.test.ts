import { describe, it, expect } from 'vitest';
import { DK, morarente, raadighed, raadighedBarn, gaeldssanering, inkassoomkostninger, inkassoKostnad, rki, retsafgift, synthese } from './dk';
describe('Danmark', () => {
  it('morarente = udlånsrente + 8 points', () => { expect(morarente('2026-03-01')).toBeCloseTo(0.0975, 10); expect(morarente('2026-11-26')).toBeCloseTo(0.1, 10); });
  it('rådighedsbeløb 2026 (bek. 1431/2025)', () => {
    expect(raadighedBarn(1)).toBe(2160); expect(raadighedBarn(2)).toBe(2770); expect(raadighedBarn(7)).toBe(3970); expect(raadighedBarn(17)).toBe(3970);
    expect(raadighed({ par: false, barnAldre: [8] }).ialt).toBe(7900 + 3970);
    expect(raadighed({ par: true, barnAldre: [] }).ialt).toBe(13400);
  });
  it('gældssanering : 3 ans, plafonnée à la dette et au revenu du débiteur', () => {
    const r = gaeldssanering({ netto: 24000, bolig: 7500, gaeld: 400000, par: false, barnAldre: [8] });
    expect(r.perManed).toBe(24000 - 7500 - 11870); expect(r.ialt).toBe(4630 * 36); expect(r.bortfalder).toBe(400000 - 4630 * 36);
    expect(gaeldssanering({ netto: 10000, partnerNetto: 60000, bolig: 0, gaeld: 1e6, par: true, barnAldre: [] }).perManed).toBe(10000);
    expect(gaeldssanering({ netto: 9000, bolig: 6000, gaeld: 1e5, par: false, barnAldre: [] }).perManed).toBe(0);
  });
  it('frais d’inkasso par tranche (bilag 1 et 2)', () => {
    expect(inkassoomkostninger(1000, false)).toBe(500); expect(inkassoomkostninger(1001, false)).toBe(850);
    expect(inkassoomkostninger(30000, false)).toBe(2700); expect(inkassoomkostninger(30000, true)).toBe(1700);
    expect(inkassoomkostninger(600000, false)).toBe(8700); expect(inkassoomkostninger(600000, true)).toBe(5770);
  });
  it('coût total', () => {
    const r = inkassoKostnad({ fordring: 30000, dage: 365, egen: false, rykkere: 5, dag: '2026-11-26' });
    expect(r.rykker).toBe(300); expect(r.inkassogebyr).toBe(100); expect(r.rente).toBeCloseTo(3000, 2); expect(r.ialt).toBeCloseTo(30000 + 300 + 100 + 2700 + 3000, 2);
    expect(inkassoKostnad({ fordring: 500, dage: 0, egen: true, rykkere: 1, dag: '2026-11-26' }).ialt).toBe(500 + 100 + 350);
  });
  it('RKI : seuils et 5 ans', () => {
    expect(rki({ offentlig: false, belob: 1000, grundlag: true, dato: '2026-03-01' }).kan).toBe(false);
    expect(rki({ offentlig: false, belob: 1001, grundlag: true, dato: '2026-03-01' })).toMatchObject({ kan: true, slettes: '2031-03-01' });
    expect(rki({ offentlig: false, belob: 5000, grundlag: false, dato: '2026-03-01' }).kan).toBe(false);
    expect(rki({ offentlig: true, belob: 7500, grundlag: false, dato: '2026-03-01' }).kan).toBe(false);
    expect(rki({ offentlig: true, belob: 7501, grundlag: false, dato: '2026-03-01' }).kan).toBe(true);
  });
  it('retsafgift et synthese', () => {
    expect(retsafgift('paakrav').ialt).toBe(750); expect(retsafgift('udlaeg').ialt).toBe(750); expect(retsafgift('auktion').ialt).toBe(3000);
    expect(synthese('2026-11-26')).toMatchObject({ minimumSeul: DK.raadighed.enlig, dureePlan: 3, dureeFichage: 5 });
  });
});
