/**
 * Het standaardpalet voor grafieken: acht categorische tinten op vaste volgorde, nagerekend op
 * kleurenblindheid (aangrenzend ΔE ≥ 8 OKLab×100) en normaal zicht (ΔE ≥ 15) tegen het lichte vlak.
 * Drie tinten halen geen 3:1 tegen wit; daarom heeft elke grafiek een tabelweergave en een decal-patroon
 * (docs/RAPPORTAGE-FO.md §7.4). Een negende reeks krijgt geen verzonnen tint: de rapportbouwer vouwt
 * die in "Overig".
 */
export const STANDAARD_PALET: readonly string[] = ["#2a78d6", "#eb6834", "#1baf7a", "#eda100", "#e87ba4", "#008300", "#6250d6", "#e34948"];

export const MAX_REEKSEN = STANDAARD_PALET.length;

export function kleurVoor(volgorde: number): string {
  const n = STANDAARD_PALET.length;
  return STANDAARD_PALET[((volgorde % n) + n) % n] ?? "#2a78d6";
}

/** Relatieve luminantie (WCAG 2.x) van `#rrggbb`. */
function luminantie(hex: string): number {
  const kanaal = (i: number) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * kanaal(1) + 0.7152 * kanaal(3) + 0.0722 * kanaal(5);
}

/** Contrastverhouding tussen twee kleuren (WCAG 2.x), bv. 4.5. */
export function contrast(a: string, b: string): number {
  const [la, lb] = [luminantie(a), luminantie(b)];
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

/** Of een zelfgekozen kleur genoeg contrast (3:1, WCAG 1.4.11) met het grafiekvlak heeft. */
export function genoegContrast(kleur: string, vlak = "#ffffff"): boolean {
  return /^#[0-9a-f]{6}$/i.test(kleur) && contrast(kleur, vlak) >= 3;
}

/**
 * Een donkerdere variant van `kleur` die minstens 3:1 contrast haalt tegen `vlak`. Geeft `null` als
 * de invoer geen geldige kleur is. De aanwijzing is een advies: de gebruiker mag de oorspronkelijke
 * kleur houden.
 */
export function contrastAdvies(kleur: string, vlak = "#ffffff"): string | null {
  if (!/^#[0-9a-f]{6}$/i.test(kleur)) return null;
  if (contrast(kleur, vlak) >= 3) return kleur;
  const naar = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  let [r, g, b] = [parseInt(kleur.slice(1, 3), 16), parseInt(kleur.slice(3, 5), 16), parseInt(kleur.slice(5, 7), 16)];
  for (let i = 0; i < 24; i += 1) {
    r = naar(r * 0.88);
    g = naar(g * 0.88);
    b = naar(b * 0.88);
    const kandidaat = `#${[r, g, b].map((k) => k.toString(16).padStart(2, "0")).join("")}`;
    if (contrast(kandidaat, vlak) >= 3) return kandidaat;
  }
  return "#000000";
}

/** Het palet uit het actieve thema, voor zover de CSS-variabelen beschikbaar zijn. */
export function themaPalet(): readonly string[] {
  if (typeof document === "undefined" || typeof getComputedStyle !== "function") return STANDAARD_PALET;
  const stijl = getComputedStyle(document.documentElement);
  const kandidaten = ["--color-primary", "--color-secondary", "--color-tertiary", "--color-status-info-tekst", "--color-status-succes-tekst", "--color-status-aandacht-tekst", "--color-status-kritiek-tekst", "--color-on-surface"];
  const kleuren = kandidaten
    .map((naam) => stijl.getPropertyValue(naam).trim())
    .map((waarde) => (/^#[0-9a-f]{6}$/i.test(waarde) ? waarde : null))
    .filter((waarde): waarde is string => waarde !== null);
  return kleuren.length >= 3 ? kleuren : STANDAARD_PALET;
}
