import { describe, it, expect } from 'vitest';
import { DK, morarente, raadighed, raadighedBarn, raadighedAr, gaeldssanering, inkassoomkostninger, inkassoKostnad, rki, retsafgift, synthese } from './dk';
const D26 = '2026-06-01';
describe('Danmark', () => {
  it('morarente = udlånsrente + 8 points', () => { expect(morarente('2026-03-01')).toBeCloseTo(0.0975, 10); expect(morarente('2026-11-26')).toBeCloseTo(0.1, 10); });
  it('rådighedsbeløb 2026 (bek. 1431/2025)', () => {
    expect([1, 2, 7, 17].map((x) => raadighedBarn(x, D26))).toEqual([2160, 2770, 3970, 3970]);
    expect(raadighed({ par: false, barnAldre: [8], dato: D26 }).ialt).toBe(7900 + 3970);
    expect(raadighed({ par: true, barnAldre: [], dato: D26 }).ialt).toBe(13400);
  });
  it('satser 2027 selon la date (BEK nr. 1245 af 2.12.2026, en vigueur le 1.1.2027)', () => {
    expect(raadighedAr('2026-12-31').ar).toBe(2026); expect(raadighedAr('2027-01-01').ar).toBe(2027);
    expect([1, 2, 7, 17].map((x) => raadighedBarn(x, '2027-01-01'))).toEqual([2220, 2850, 4090, 4090]);
    expect(raadighed({ par: false, barnAldre: [8], dato: '2027-01-01' }).ialt).toBe(8120 + 4090);
    expect(raadighed({ par: true, barnAldre: [], dato: '2027-06-01' }).ialt).toBe(8120 + 5660);
  });
  it('gældssanering : 3 ans, plafonnée à la dette et au revenu du débiteur', () => {
    const r = gaeldssanering({ netto: 24000, bolig: 7500, gaeld: 400000, par: false, barnAldre: [8], dato: D26 });
    expect(r.perManed).toBe(24000 - 7500 - 11870); expect(r.ialt).toBe(4630 * 36); expect(r.bortfalder).toBe(400000 - 4630 * 36);
    expect(gaeldssanering({ netto: 10000, partnerNetto: 60000, bolig: 0, gaeld: 1e6, par: true, barnAldre: [], dato: D26 }).perManed).toBe(10000);
    expect(gaeldssanering({ netto: 9000, bolig: 6000, gaeld: 1e5, par: false, barnAldre: [], dato: D26 }).perManed).toBe(0);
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
