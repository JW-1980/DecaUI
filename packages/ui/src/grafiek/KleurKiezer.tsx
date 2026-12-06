import { useEffect, useId, useState } from "react";
import { contrastAdvies, genoegContrast, STANDAARD_PALET, themaPalet } from "./palet";
import { kleurVanSleutel } from "./optie";

export interface KleurItem {
  sleutel: string;
  naam: string;
}

export interface KleurKiezerProps {
  items: KleurItem[];
  kleuren: Readonly<Record<string, string>>;
  onWijzig: (kleuren: Record<string, string>) => void;
  /** Haalt de swatches uit het actieve thema in plaats van het vaste palet. */
  thema?: boolean;
  /** Toont naast de kleurkiezer een hex-invoer met validatie (standaard aan). */
  hexInvoer?: boolean;
  /** Eigen swatches; zonder deze prop het thema- of standaardpalet. */
  palet?: readonly string[];
}

/**
 * Kleur per lijn, staaf of segment. Standaard het toegankelijke palet; een eigen kleur met minder dan
 * 3:1 contrast tegen het grafiekvlak krijgt een waarschuwing met een donkerder advies (WCAG 1.4.11),
 * maar mag wel. Met `thema` komen de swatches uit het actieve thema; met `hexInvoer` kan de gebruiker
 * een kleur intypen en krijgt een ongeldige waarde een duidelijke fout.
 */
export function KleurKiezer({ items, kleuren, onWijzig, thema = false, hexInvoer = true, palet }: KleurKiezerProps) {
  const [themaSwatches, setThemaSwatches] = useState<readonly string[]>(() => (thema ? themaPalet() : STANDAARD_PALET));
  useEffect(() => {
    if (!thema || palet || typeof document === "undefined" || typeof MutationObserver !== "function") return;
    const ververs = () =>
      setThemaSwatches((huidig) => {
        const nieuw = themaPalet();
        return nieuw.length === huidig.length && nieuw.every((kleur, i) => kleur === huidig[i]) ? huidig : nieuw;
      });
    ververs();
    const waarnemer = new MutationObserver(ververs);
    waarnemer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "data-kleurschema"] });
    return () => waarnemer.disconnect();
  }, [thema, palet]);
  const swatches = palet ?? (thema ? themaSwatches : STANDAARD_PALET);
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="text-sm font-semibold">Kleuren</legend>
      {items.map((item, i) => {
        const kleur = kleurVanSleutel(item.sleutel, i, kleuren);
        const eigen = kleuren[item.sleutel] !== undefined;
        const advies = eigen && !genoegContrast(kleur) ? contrastAdvies(kleur) : null;
        return (
          <div key={item.sleutel} className="flex flex-wrap items-center gap-2 text-sm">
            <input
              type="color"
              aria-label={`Kleur van ${item.naam}`}
              value={kleur}
              className="h-11 w-11 cursor-pointer"
              onChange={(e) => onWijzig({ ...kleuren, [item.sleutel]: e.target.value })}
            />
            <span className="flex-1">{item.naam}</span>
            {swatches.length > 0 ? (
              <span className="flex flex-wrap items-center gap-1" aria-label={`Snelle kleuren voor ${item.naam}`}>
                {swatches.slice(0, 8).map((swatch) => (
                  <button
                    key={swatch}
                    type="button"
                    aria-label={`Kies ${swatch} voor ${item.naam}`}
                    aria-pressed={kleur.toLowerCase() === swatch.toLowerCase()}
                    className={`inline-flex size-11 items-center justify-center rounded border-2 ${kleur.toLowerCase() === swatch.toLowerCase() ? "border-on-surface" : "border-transparent"}`}
                    onClick={() => onWijzig({ ...kleuren, [item.sleutel]: swatch })}
                  >
                    <span aria-hidden="true" className="size-6 rounded" style={{ backgroundColor: swatch }} />
                  </button>
                ))}
              </span>
            ) : null}
            {hexInvoer ? (
              <HexVeld
                key={kleur}
                naam={item.naam}
                waarde={kleur}
                onZet={(hex) => onWijzig({ ...kleuren, [item.sleutel]: hex })}
              />
            ) : null}
            {eigen && !genoegContrast(kleur) ? (
              <span role="note" className="text-xs text-status-kritiek-tekst">
                Weinig contrast
              </span>
            ) : null}
            {advies && advies !== kleur ? (
              <button
                type="button"
                className="min-h-11 text-xs underline"
                onClick={() => onWijzig({ ...kleuren, [item.sleutel]: advies })}
              >
                Gebruik {advies}
              </button>
            ) : null}
            {eigen ? (
              <button
                type="button"
                className="min-h-11 underline"
                onClick={() => {
                  onWijzig(Object.fromEntries(Object.entries(kleuren).filter(([k]) => k !== item.sleutel)));
                }}
              >
                Standaard
              </button>
            ) : null}
          </div>
        );
      })}
    </fieldset>
  );
}

function HexVeld({ naam, waarde, onZet }: { naam: string; waarde: string; onZet: (hex: string) => void }) {
  const veldId = useId();
  const foutId = `${veldId}-fout`;
  const [tekst, setTekst] = useState(waarde);
  const [fout, setFout] = useState<string | null>(null);
  const geldig = /^#[0-9a-f]{6}$/i.test(tekst.trim());
  function pasToe() {
    const schoon = tekst.trim();
    if (!/^#[0-9a-f]{6}$/i.test(schoon)) {
      setFout("Gebruik een hexkleur zoals #1a2b3c.");
      return;
    }
    setFout(null);
    onZet(schoon.toLowerCase());
  }
  return (
    <span className="flex flex-col gap-0.5">
      <input
        aria-label={`Hexkleur van ${naam}`}
        value={tekst}
        maxLength={7}
        onChange={(e) => {
          setTekst(e.target.value);
          setFout(null);
        }}
        onBlur={pasToe}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            pasToe();
          }
        }}
        aria-invalid={fout ? true : undefined}
        aria-describedby={fout ? foutId : undefined}
        id={veldId}
        className="min-h-11 w-28 rounded-md border border-outline bg-surface-container-low px-2 font-mono text-sm text-on-surface"
      />
      {fout ? (
        <span id={foutId} role="alert" className="text-xs text-status-kritiek-tekst">
          {fout}
        </span>
      ) : !geldig ? (
        <span className="text-xs text-on-surface-variant">#rrggbb</span>
      ) : null}
    </span>
  );
}
