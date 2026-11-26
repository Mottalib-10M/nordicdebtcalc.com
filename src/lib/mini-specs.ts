/**
 * Registre des mini-outils (RECETTE §9.3) : un fichier par outil dans `lib/minis/<pays>-<sujet>.ts`, chargé ici.
 * Chaque fichier exporte `default` : (lang) => MiniSpec et appelle le moteur de son pays (lib/engine/<pays>.ts).
 * `lang` vaut la langue du pays de l'outil ou 'en'.
 */
import type { MiniSpec } from './mini-types';
type Factory = (l: string) => MiniSpec;
const mods = import.meta.glob<{ default: Factory }>(['./minis/*.ts', '!./minis/_*.ts', '!./minis/*.test.ts'], { eager: true });
export const MINIS: Record<string, Factory> = Object.fromEntries(
  Object.entries(mods).map(([f, m]) => [f.split('/').pop()!.replace(/\.ts$/, ''), m.default]),
);
export function getSpec(kind: string, lang: string): MiniSpec {
  const f = MINIS[kind];
  if (!f) throw new Error(`Mini-outil inconnu : ${kind} (créer src/lib/minis/${kind}.ts)`);
  return f(lang);
}
export const KINDS = () => Object.keys(MINIS);
