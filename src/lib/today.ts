/** Jour du build (AAAA-MM-JJ), identique serveur et navigateur (__BUILD_DAY__ d'astro.config, RECETTE §17.5) ; hors build
 *  (vitest), le jour courant. Les taux « du jour » des outils se lisent à cette date. */
export const BUILD_TODAY: string = typeof __BUILD_DAY__ !== 'undefined' ? __BUILD_DAY__ : new Date().toISOString().slice(0, 10);
