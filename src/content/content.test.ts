/**
 * Contrôle rapide des pages de `src/content/<pays>/` sans build (RECETTE §11, §21, §7) : titre 50–60 caractères,
 * description 150–160, résumé ≥ 120 mots, FAQ 4 à 8 questions de 40 à 90 mots, ≥ 520 mots par page (check-seo : 500 pour une page outil), aucun nombre
 * ≥ 100 écrit en dur (valeurs tirées des paramètres), FAQ jamais répétée, mini-outil qui rend un résultat.
 * Lancer une page : npx vitest run src/content -t se-inkasso
 */
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { PAGES, texte } from '../lib/guides';
import { helpers } from '../lib/helpers';
import { getSpec } from '../lib/mini-specs';
import { PAYS } from '../lib/pays';
import type { Lang } from '../lib/guide-types';

const strip = (h: string) => h.replace(/<!--mini:[A-Za-z0-9_-]+-->/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ');
const mots = (s: string) => strip(s).split(/\s+/).filter((w) => /\p{L}|\d/u.test(w)).length;
const questions = new Map<string, string>();
describe('pages', () => {
  for (const p of PAGES) for (const lang of [PAYS[p.pays].lang, 'en'] as Lang[]) it(`${p.id} ${lang}`, () => {
    const x = texte(p, lang)!; const H = helpers(lang, p.pays);
    const intro = typeof x.intro === 'function' ? x.intro(H) : x.intro;
    const faqs = x.faqs(H);
    const total = mots(intro) + mots(x.resume(H)) + mots(x.body(H)) + faqs.reduce((s, f) => s + mots(f.q) + mots(f.a), 0);
    expect.soft(x.title.length, `title « ${x.title} »`).toBeGreaterThanOrEqual(50);
    expect.soft(x.title.length, `title « ${x.title} »`).toBeLessThanOrEqual(60);
    expect.soft(x.description.length, `description « ${x.description} »`).toBeGreaterThanOrEqual(150);
    expect.soft(x.description.length, `description « ${x.description} »`).toBeLessThanOrEqual(160);
    expect.soft(mots(x.resume(H)), 'résumé').toBeGreaterThanOrEqual(120);
    expect.soft(faqs.length, 'nombre de FAQ').toBeGreaterThanOrEqual(4);
    expect.soft(faqs.length, 'nombre de FAQ').toBeLessThanOrEqual(8);
    for (const f of faqs) {
      expect.soft(mots(f.a), `FAQ « ${f.q} »`).toBeGreaterThanOrEqual(40); expect.soft(mots(f.a), `FAQ « ${f.q} »`).toBeLessThanOrEqual(90);
      const k = f.q.toLowerCase().trim(); expect.soft(questions.get(k) ?? p.id, `FAQ répétée « ${f.q} »`).toBe(p.id); questions.set(k, p.id);
    }
    expect.soft(total, 'mots de la page').toBeGreaterThanOrEqual(520);
    for (const s of [x.resume(H), x.body(H), JSON.stringify(faqs), intro]) expect.soft(s).not.toMatch(/\bundefined\b|NaN|\[object/);
    const out = getSpec(p.mini, lang).run(Object.fromEntries(getSpec(p.mini, lang).inputs.map((i) => [i.id, p.outil?.[i.id] ?? i.def])), {});
    expect.soft(JSON.stringify(out)).not.toMatch(/NaN|undefined|Infinity/);
  });
  it('aucun nombre ≥ 100 écrit en dur dans les textes (valeurs tirées des paramètres)', () => {
    for (const p of PAGES) {
      const src = readFileSync(new URL(`./${p.pays}/${p.id.slice(3)}.ts`, import.meta.url), 'utf8')
        .replace(/^\s*(id|order|mini|tool|related|sources|rubrique|pays|slug|outil)\b.*$/gm, '')
        .replace(/\$\{[^}]*\}/g, '').replace(/(?:§|§§|kap\.|kapitel|luku|lov|lag|lain|bek\.?|nr\.?)\s*\d+[a-z]?/gi, '').replace(/\b\d{1,4}:\d+\b/g, '').replace(/\b(19|20)\d\d\b/g, '');
      const m = src.match(/(?<![\w.:/§-])\d{1,3}(?:[  .]\d{3})+(?![\w])|(?<![\w.,:/§-])\d{3,}(?![\w])/g);
      expect(m, `${p.id} : nombres écrits en dur`).toBeNull();
    }
  });
  it('liens internes vers des pages existantes', () => {
    const ids = new Set(PAGES.map((p) => p.id));
    for (const p of PAGES) for (const r of p.related) expect(ids.has(r), `${p.id} → ${r}`).toBe(true);
  });
});
