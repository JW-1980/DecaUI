/* DecaUI-poorten — ESM-toegang tot de gedragskern.
 *
 * De kern is een gewone script-IIFE (zodat de vanille-poort zonder bundel
 * werkt). Deze module laadt hem en geeft de functies door aan frameworks.
 */
import './helpers.js';
import './gedrag.js';

const kern = () => window.DecaGedrag;

export const initialiseer = (id, root) => kern().initialiseer(id, root);
export const opruimen = (id, root) => kern().opruimen(id, root);
export const opnieuw = (id, root) => kern().opnieuw(id, root);
export const namespaceer = (root) => kern().namespaceer(root);
export const decaNs = (root) => kern().decaNs(root);
export const meta = () => kern().meta;
