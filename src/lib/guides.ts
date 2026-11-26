/** Registre des pages de contenu : chaque fichier de `src/content/<pays>/` est chargé ici. */
import type { PageDef, Lang, PageText } from './guide-types';
import { PAYS } from './pays';
const mods = import.meta.glob<{ default: PageDef }>(['../content/{se,no,dk,fi}/*.ts', '!../content/**/_*.ts', '!../content/**/*.test.ts'], { eager: true });
export const PAGES: PageDef[] = Object.entries(mods)
  .map(([file, m]) => {
    const g = m.default;
    const [dossier, base] = file.split('/').slice(-2);
    if (g.id !== `${dossier}-${base.replace(/\.ts$/, '')}` || g.pays !== dossier) throw new Error(`${file}: id « ${g.id} » ≠ <pays>-<fichier>`);
    return g;
  })
  .sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
export const pageById = (id: string) => PAGES.find((p) => p.id === id);
/** Texte d'une page dans une langue : `local` dans la langue de son pays, `en` en anglais, rien ailleurs. */
export const texte = (p: PageDef, lang: Lang): PageText | undefined => (lang === 'en' ? p.en : PAYS[p.pays].lang === lang ? p.local : undefined);
