/** Accueils des langues locales : `src/content/home/<pays>.ts`. */
import type { HomeDef } from './guide-types';
import type { Pays } from './pays';
const mods = import.meta.glob<{ default: HomeDef }>(['../content/home/{se,no,dk,fi}.ts'], { eager: true });
export const HOMES: Partial<Record<Pays, HomeDef>> = Object.fromEntries(Object.values(mods).map((m) => [m.default.pays, m.default]));
