import { describe, it, expect } from 'vitest';
import { NO, forsinkelsesrente, forsinkelsesrenteSats, livsopphold, livsoppholdBarn, utleggstrekk, gjeldsordning, purregebyr, oppfordringsgebyr, salaer, inkassoKostnad, tungtOm, anmerkningSlettes, tvangssalg, synthese } from './no';
describe('Norge', () => {
  it('livsopphold : enslig + barn 8 år + bolig (forskrift §§ 3–4)', () => {
    expect(livsoppholdBarn(5)).toBe(3645); expect(livsoppholdBarn(6)).toBe(4835); expect(livsoppholdBarn(15)).toBe(7020);
    expect(livsopphold({ voksne: 1, barnAldre: [8], bolig: 11000 }).totalt).toBe(11388 + 4835 + 11000);
    expect(livsopphold({ voksne: 2, barnAldre: [], bolig: 10000 }).totalt).toBe(9644 + 5000);
  });
  it('utleggstrekk jamais négatif ; gebyr 0,69 R', () => {
    expect(utleggstrekk(10000, { voksne: 1, barnAldre: [], bolig: 8000 }).trekk).toBe(0);
    const r = utleggstrekk(32000, { voksne: 1, barnAldre: [8], bolig: 11000 });
    expect(r.trekk).toBe(32000 - 27223); expect(r.gebyr).toBeCloseTo(928.05, 2);
  });
  it('gjeldsordning : plafonnée à la dette, 5 ans', () => {
    const r = gjeldsordning({ netto: 32000, gjeld: 500000, voksne: 1, barnAldre: [8], bolig: 11000 });
    expect(r.ar).toBe(5); expect(r.totalt).toBe(4777 * 60); expect(r.slettes).toBe(500000 - 4777 * 60);
    expect(gjeldsordning({ netto: 32000, gjeld: 1000, voksne: 1, barnAldre: [], bolig: 0 }).slettes).toBe(0);
  });
  it('gebyr arrondis à la couronne, salær par tranche (inkassoforskriften)', () => {
    expect(purregebyr()).toBe(38); expect(oppfordringsgebyr()).toBe(113);
    expect(salaer(500, false)).toBe(187.5); expect(salaer(501, false)).toBe(262.5);
    expect(salaer(30000, false)).toBe(1200); expect(salaer(30000, true)).toBe(2400);
    expect(salaer(300000, true)).toBe(14.4 * NO.inkasso.sats);
    expect(salaer(30000, false, true)).toBe(1200 + 1125);
  });
  it('coût d’inkasso et bascule en tungt', () => {
    const r = inkassoKostnad({ krav: 30000, dager: 365, tungt: false, purringer: 1, dag: '2026-11-26' });
    expect(r.rente).toBeCloseTo(30000 * 0.1225, 2); expect(r.totalt).toBeCloseTo(30000 + 1200 + 38 + 3675, 2);
    expect(tungtOm(42, 30000).tungt).toBe(false); expect(tungtOm(43, 30000).tungt).toBe(true); expect(tungtOm(10, 30000).dagerIgjen).toBe(33);
  });
  it('anmerkning : 4 ans, 8 avec nouveaux skritt', () => {
    expect(anmerkningSlettes('2026-03-01', { betalt: false, nyeSkritt: false }).dato).toBe('2030-03-01');
    expect(anmerkningSlettes('2026-03-01', { betalt: true, nyeSkritt: true })).toMatchObject({ ar: 8, straks: true });
  });
  it('tvangssalg : gebyrs et jalons', () => {
    const e = tvangssalg('eiendom', '2026-09-01');
    expect(e.gebyr).toBeCloseTo(7.4 * 1345, 2); expect(e.begjaering).toBe('2026-09-15'); expect(e.uttalelse).toBe('2026-10-15'); expect(e.oppgjor).toBe('2027-01-15');
    const l = tvangssalg('losore', '2026-09-01'); expect(l.gebyr).toBeCloseTo(3.45 * 1345, 2); expect(l.oppgjor).toBeNull();
    // LOV-2026-12-21-107 : 1,04 R pour une begjæring dès le 1.1.2027 ; bien immobilier inchangé
    expect(tvangssalg('losore', '2026-12-17').gebyrBegjaering).toBeCloseTo(1.25 * 1345, 2);
    expect(tvangssalg('losore', '2026-12-18').gebyrBegjaering).toBeCloseTo(1.04 * 1345, 2);
    expect(tvangssalg('eiendom', '2027-02-01').gebyr).toBeCloseTo(7.4 * 1345, 2);
  });
  it('synthese', () => { expect(forsinkelsesrente('2026-03-01')).toBe(0.12); expect(forsinkelsesrente('2026-12-31')).toBe(0.1225); expect(forsinkelsesrente('2027-01-01')).toBe(0.125); expect(forsinkelsesrenteSats('2026-12-31').standardkompensasjon).toBe(430); expect(forsinkelsesrenteSats('2027-01-01').standardkompensasjon).toBe(420); expect(synthese('2026-11-26')).toMatchObject({ minimumSeul: 11388, dureePlan: 5, dureeFichage: 4, tauxRetard: 0.1225 }); });
});
