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
