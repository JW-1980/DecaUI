import { useState } from "react";
import { Invoerveld } from "../componenten/Invoer";
import { Kleurveld } from "../componenten/Kleurveld";
import { Knop } from "../componenten/Knop";
import { Veldgroep } from "../componenten/Veldgroep";
import { kleurVanSleutel } from "./optie";
import { contrastAdvies, genoegContrast, useGrafiekThema } from "./palet";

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
 * 3:1 contrast tegen het actieve grafiekvlak krijgt een waarschuwing met een passend advies (WCAG 1.4.11),
 * maar mag wel. Met `thema` komen de swatches uit het actieve thema; met `hexInvoer` kan de gebruiker
 * een kleur intypen en krijgt een ongeldige waarde een duidelijke fout.
 */
export function KleurKiezer({ items, kleuren, onWijzig, thema = false, hexInvoer = true, palet }: KleurKiezerProps) {
  const grafiekThema = useGrafiekThema();
  const { vlak } = grafiekThema;
  const swatches = palet ?? (thema ? grafiekThema.themaSwatches : grafiekThema.palet);
  return (
    <Veldgroep legenda="Kleuren" className="gap-2">
      {items.map((item, i) => {
        const kleur = kleurVanSleutel(item.sleutel, i, kleuren, grafiekThema.palet);
        const eigen = kleuren[item.sleutel] !== undefined;
        const voldoende = genoegContrast(kleur, vlak);
        const advies = eigen && !voldoende ? contrastAdvies(kleur, vlak) : null;
        return (
          <div key={item.sleutel} className="flex flex-wrap items-center gap-2 text-sm">
            <Kleurveld
              zonderTekst
              label={`Kleur van ${item.naam}`}
              waarde={kleur}
              onWijzig={(hex) => {
                if (hex) onWijzig({ ...kleuren, [item.sleutel]: hex });
              }}
            />
            <span className="flex-1">{item.naam}</span>
            {swatches.length > 0 ? (
              <span className="flex flex-wrap items-center gap-1" aria-label={`Snelle kleuren voor ${item.naam}`}>
                {swatches.slice(0, 8).map((swatch) => {
                  const actief = kleur.toLowerCase() === swatch.toLowerCase();
                  return (
                    <Knop
                      key={swatch}
                      variant="tekst"
                      alleenIcoon
                      aria-label={`Kies ${swatch} voor ${item.naam}`}
                      gedrukt={actief}
                      icoon={<span aria-hidden="true" className="size-6 rounded" style={{ backgroundColor: swatch }} />}
                      className={`size-11 rounded border-2 ${actief ? "border-on-surface" : "border-transparent"}`}
                      onClick={() => onWijzig({ ...kleuren, [item.sleutel]: swatch })}
                    />
                  );
                })}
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
            {eigen && !voldoende ? (
              <span role="note" className="text-xs text-status-kritiek-tekst">
                Weinig contrast
              </span>
            ) : null}
            {advies && advies.toLowerCase() !== kleur.toLowerCase() ? (
              <Knop
                variant="link"
                className="text-xs"
                onClick={() => onWijzig({ ...kleuren, [item.sleutel]: advies })}
              >
                Gebruik {advies}
              </Knop>
            ) : null}
            {eigen ? (
              <Knop
                variant="link"
                onClick={() => {
                  onWijzig(Object.fromEntries(Object.entries(kleuren).filter(([k]) => k !== item.sleutel)));
                }}
              >
                Standaard
              </Knop>
            ) : null}
          </div>
        );
      })}
    </Veldgroep>
  );
}

function HexVeld({ naam, waarde, onZet }: { naam: string; waarde: string; onZet: (hex: string) => void }) {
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
    <span className="w-28">
      <Invoerveld
        label={`Hexkleur van ${naam}`}
        labelZichtbaar={false}
        grootte="compact"
        mono
        value={tekst}
        maxLength={7}
        fout={fout ?? undefined}
        hulptekst={!fout && !geldig ? "#rrggbb" : undefined}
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
      />
    </span>
  );
}
