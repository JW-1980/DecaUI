/*
 * De vingerafdruk van een publieke sleutel: 64 hextekens in 16 groepen van vier (MP-B1; VINGERAFDRUK-1a). Breed op twee
 * regels van acht groepen, onder `sm` op vier regels van vier groepen, zodat elke regel groep voor groep te vergelijken
 * is (VINGERAFDRUK-1c, ontwerp `design/ontwerpen/vingerafdruk/`). Het component toont alleen; de waarde komt van de
 * aanroeper (cloud, desktop of een cryptofunctie).
 */

/** De groepen van vier hextekens; tekens die geen hex zijn (spaties, streepjes) tellen niet mee. */
export function vingerafdrukGroepen(waarde: string): string[] {
  const hex = waarde.replace(/[^0-9a-fA-F]/g, "").toLowerCase();
  return hex.match(/.{1,4}/g) ?? [];
}

/** De groepen verdeeld over regels van `perRegel` groepen (standaard acht). */
export function vingerafdrukRegels(waarde: string, perRegel = 8): string[] {
  const groepen = vingerafdrukGroepen(waarde);
  const regels: string[] = [];
  for (let i = 0; i < groepen.length; i += perRegel) regels.push(groepen.slice(i, i + perRegel).join(" "));
  return regels;
}

/** Eén regel met groepen van vier, voor het klembord. */
export function vingerafdrukEenRegel(waarde: string): string {
  return vingerafdrukGroepen(waarde).join(" ");
}

/** Zet base64url zonder opvulling (zoals `vingerafdruk()` van de sleuteldrager) om naar kleine hextekens. */
export function base64urlNaarHex(waarde: string): string {
  if (!/^[A-Za-z0-9_-]*$/.test(waarde) || waarde.length % 4 === 1) {
    throw new Error("Geen geldige base64url-waarde");
  }
  const standaard = waarde.replace(/-/g, "+").replace(/_/g, "/");
  const binair = atob(standaard + "=".repeat((4 - (standaard.length % 4)) % 4));
  let hex = "";
  for (let i = 0; i < binair.length; i++) hex += binair.charCodeAt(i).toString(16).padStart(2, "0");
  return hex;
}

export type VingerafdrukBlokProps = {
  /** De vingerafdruk als hex (spaties en streepjes mogen). */
  waarde: string;
  /** Toegankelijke naam van het blok, bijvoorbeeld "Code van deze computer". */
  label: string;
  className?: string;
};

export function VingerafdrukBlok({ waarde, label, className = "" }: VingerafdrukBlokProps) {
  const regels = vingerafdrukRegels(waarde, 8);
  // Elke regel blijft één tekst (acht groepen), zodat hij in één keer te selecteren en te zoeken is. Onder `sm` is de
  // regel hoogstens 19,5 tekens breed: in monospace is vier groepen met drie spaties precies 19 tekens, dus de regel
  // breekt na de vierde groep en het blok toont vier regels van vier.
  return (
    <div role="group" aria-label={label} className={`rounded border border-outline-variant bg-surface-container-lowest p-3 ${className}`}>
      {regels.map((regel, i) => (
        <p key={i} className="max-w-[19.5ch] select-all font-mono text-numeric-table text-on-surface sm:max-w-none">
          {regel}
        </p>
      ))}
    </div>
  );
}
