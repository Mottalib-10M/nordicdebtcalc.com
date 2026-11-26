/** Paramètres lus une fois (RECETTE §4) : le personnage d'exemple commun (params-2026.json) et un fichier par pays. */
import raw from '../../data/params-2026.json';
import se from '../../data/pays-se.json';
import no from '../../data/pays-no.json';
import dk from '../../data/pays-dk.json';
import fi from '../../data/pays-fi.json';
import type { Pays } from '../pays';
export const P = raw;
export type Exemple = (typeof raw.exemple.valeurs)['se'];
/** Le personnage d'exemple, chiffré dans la monnaie du pays. */
export const EX: Record<Pays, Exemple> = raw.exemple.valeurs;
interface Source { url: string; label: Record<string, string>; published?: string; statut?: string }
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const PP: Record<Pays, { retrieved_at: string; sources: Record<string, Source> } & Record<string, any>> = { se, no, dk, fi } as never;
