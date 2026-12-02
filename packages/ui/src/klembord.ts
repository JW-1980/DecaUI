/**
 * Kopiëren naar het klembord, met een terugval voor webviews zonder de async Clipboard-API.
 *
 * De moderne route (`navigator.clipboard.writeText`) werkt alleen in een beveiligde context en kan
 * door de gebruiker geweigerd worden. In dat geval proberen we de klassieke route met een tijdelijk
 * tekstvak. De uitkomst is altijd eerlijk: `true` alleen als het kopiëren gelukt is.
 */
export async function kopieerNaarKlembord(tekst: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    try {
      await navigator.clipboard.writeText(tekst);
      return true;
    } catch {
      // Val terug op de klassieke route; de moderne route kan geweigerd zijn.
    }
  }
  if (typeof document === "undefined") return false;
  const actief = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  const veld = document.createElement("textarea");
  veld.value = tekst;
  veld.setAttribute("readonly", "");
  veld.setAttribute("aria-hidden", "true");
  veld.style.position = "fixed";
  veld.style.top = "-1000px";
  veld.style.opacity = "0";
  document.body.appendChild(veld);
  try {
    veld.select();
    const gelukt = typeof document.execCommand === "function" && document.execCommand("copy");
    document.body.removeChild(veld);
    actief?.focus({ preventScroll: true });
    return gelukt;
  } catch {
    if (veld.parentNode) veld.parentNode.removeChild(veld);
    actief?.focus({ preventScroll: true });
    return false;
  }
}
