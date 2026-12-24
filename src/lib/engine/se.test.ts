import { describe, it, expect } from 'vitest';
import { inkassoKostnad, drojsmalsranta, SE } from './se';
describe('Sverige – inkasso', () => {
  it('dröjsmålsränta = referensränta + 8 procentenheter', () => {
    expect(drojsmalsranta('2026-11-26')).toBeCloseTo(SE.drojsmalsranta.referensranta[1].ranta + 0.08, 10);
  });
  it('alla avgifter + ränta på 365 dagar', () => {
    const r = inkassoKostnad({ belopp: 10000, dagar: 365, paminnelse: true, inkassokrav: true, plan: true, dag: '2026-11-26' });
    expect(r.avgifter).toBe(SE.inkasso.paminnelse + SE.inkasso.inkassokrav + SE.inkasso.avbetalningsplan);
    expect(r.ranta).toBeCloseTo(10000 * drojsmalsranta('2026-11-26'), 2);
    expect(r.totalt).toBeCloseTo(10000 + r.avgifter + r.ranta, 2);
  });
  it('ingen påminnelseavgift om den inte avtalats, ingen ränta före förfallodagen', () => {
    const r = inkassoKostnad({ belopp: 5000, dagar: -3, paminnelse: false, inkassokrav: true, plan: false, dag: '2026-11-26' });
    expect(r.ranta).toBe(0); expect(r.avgifter).toBe(SE.inkasso.inkassokrav);
  });
});
import { forbehallsbelopp, loneutmatning, skuldsanering, anmarkningGallras, inkassoSteg, kontrolleraKrav, skuldebrev, normalbeloppBarn, normalbeloppAr } from './se';
const D26 = '2026-06-01';
describe('Sverige – förbehållsbelopp och utmätning', () => {
  it('ensam med barn 8 år och hyra', () => {
    const f = forbehallsbelopp({ vuxna: 1, barnAldrar: [8], boende: 8000, datum: D26 });
    expect(f.totalt).toBe(6243 + 4004 + 8000);
    expect(normalbeloppBarn(8, D26)).toBe(SE.normalbelopp.barn[1].belopp);
  });
  it('normalbelopp 2027 selon la date (KFMFS 2026:3, en vigueur le 1.1.2027)', () => {
    expect(normalbeloppAr('2026-12-31').ar).toBe(2026); expect(normalbeloppAr('2027-01-01').ar).toBe(2027);
    const f = forbehallsbelopp({ vuxna: 1, barnAldrar: [8], boende: 8000, datum: '2027-01-01' });
    expect(f.totalt).toBe(6300 + 4041 + 8000);
    expect([3, 8, 12, 16].map((a) => normalbeloppBarn(a, '2027-06-01'))).toEqual([3367, 4041, 4714, 5387]);
    expect(forbehallsbelopp({ vuxna: 2, barnAldrar: [], boende: 0, datum: '2027-06-01' }).vuxen).toBe(10407 / 2);
  });
  it('sambor delar gemensamma kostnader efter inkomst', () => {
    const f = forbehallsbelopp({ vuxna: 2, barnAldrar: [], boende: 10000, andel: 0.6, datum: D26 });
    expect(f.totalt).toBeCloseTo(SE.normalbelopp.sambor / 2 + 6000, 5);
  });
  it('ingen utmätning under förbehållsbeloppet', () => {
    expect(loneutmatning(5000, { vuxna: 1, barnAldrar: [], boende: 4000, datum: D26 }).utmatning).toBe(0);
  });
  it('skuldsanering över fem år, aldrig mer än skulden', () => {
    const s = skuldsanering({ netto: 25000, skulder: 600000, vuxna: 1, barnAldrar: [8], boende: 8000, datum: D26 });
    expect(s.ar).toBe(5); expect(s.totalt).toBe(s.perManad * 60); expect(s.avskrivs).toBe(600000 - s.totalt);
    expect(skuldsanering({ netto: 90000, skulder: 1000, vuxna: 1, barnAldrar: [], boende: 0, datum: D26 }).totalt).toBe(1000);
  });
});
describe('Sverige – anmärkning, steg, kontroll, skuldebrev', () => {
  it('gallring 3 år, skuldsanering 5 år eller planens slut', () => {
    expect(anmarkningGallras(1, '2026-03-10').datum).toBe('2029-03-10');
    expect(anmarkningGallras(2, '2026-03-10').datum).toBe('2031-03-10');
    expect(anmarkningGallras(2, '2026-03-10', '2032-01-01').datum).toBe('2032-01-01');
    expect(anmarkningGallras(3, '2026-03-10').datum).toBe('2029-03-10');
  });
  it('kostnader per steg', () => {
    expect(inkassoSteg(1000, 1).avgifter).toBe(SE.inkasso.inkassokrav);
    expect(inkassoSteg(1000, 4).avgifter).toBe(SE.inkasso.inkassokrav + SE.betalningsforelaggande.ansokningsavgift + SE.betalningsforelaggande.grundavgiftUtsokning);
    expect(inkassoSteg(1000, 2).anmarkning).toBe(false);
  });
  it('överdebitering', () => {
    expect(kontrolleraKrav({ paminnelse: 60, inkassokrav: 250, plan: 0, avtalPaminnelse: false }).totalt).toBe(60 + 250 - SE.inkasso.inkassokrav);
  });
  it('annuitet och preskription', () => {
    const s = skuldebrev({ belopp: 12000, ranta: 0, manader: 12, start: '2026-01-15', konsument: false });
    expect(s.manad).toBe(1000); expect(s.preskription).toBe('2036-01-15');
    expect(skuldebrev({ belopp: 10000, ranta: 0.06, manader: 12, start: '2026-01-15', konsument: true }).manad).toBeCloseTo(860.66, 1);
  });
});
