/** Résumé d'une page avec ses phrases d'exemple (<!--ex--> … <!--/ex-->) étiquetées en ligne (portage D, 2026-11-27).
 *  shortcut: le bloc <Exemple> de la trame sortirait l'exemple du seul paragraphe citable (≥ 120 mots, §21) ; l'exemple
 *  reste donc dans ce paragraphe, étiqueté et caché à la 1re saisie. À revoir si la trame admet un résumé plus court. */
import { libellesTrame } from './libelles-trame';
const brut = (t: string) => t.replace(/<[^>]+>/g, '');
export function exempleEnLigne(resume: string, kind: string, lang: string, _outil?: Record<string, number>): string {
  const [avant, ex, apres = ''] = resume.split(/<!--\/?ex-->/);
  if (ex === undefined) return brut(resume);
  const esc = (t: string) => brut(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  return `${esc(avant)}<span data-exemple-texte="${kind}"><strong>${libellesTrame(lang).exempleTitre}:</strong> ${esc(ex)}</span>${esc(apres)}`;
}
