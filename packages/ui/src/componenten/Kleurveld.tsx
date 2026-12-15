import { RotateCcw } from "lucide-react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Tip } from "../animaties/premium";
import { Invoerveld } from "./Invoer";
import type { VeldUitlegInhoud } from "./VeldUitleg";

export interface KleurveldProps {
  label: string;
  /** De kleur als `#rrggbb` (kleine letters), of een lege tekst of `null` als er nog geen kleur is. */
  waarde: string | null;
  /**
   * De standaardkleur (`#rrggbb`). Is de waarde gelijk, dan staat *Standaard* in het veld; wijkt zij af (of is het
   * veld leeg), dan staat er een knop *Standaardkleur herstellen* die `onWijzig(standaard)` doet.
   */
  standaard?: string;
  /** Alleen met een geldige kleur (`#rrggbb`, kleine letters); `null` als het veld leeg wordt gemaakt. */
  onWijzig: (hex: string | null) => void;
  hulptekst?: ReactNode;
  /** Fout van buiten (bijvoorbeeld te weinig contrast); gaat vóór de eigen controle. */
  fout?: string | null;
  /** Uitleg bij het veld (HULP-3), zoals bij `Invoerveld`. */
  uitleg?: VeldUitlegInhoud;
  disabled?: boolean;
  required?: boolean;
  /** Een eigen id voor het tekstveld. */
  id?: string;
  name?: string;
  className?: string;
  /** Toont alleen de 44x44px systeemkleurkiezer met `label` als aria-label, zonder tekstveld. */
  zonderTekst?: boolean;
}

const KLEUR_FOUT = "Gebruik een kleurcode als #1a6b3c (een # en zes tekens 0–9 of a–f).";

/** Leest `#rgb`, `#rrggbb` of zonder `#`; geeft `#rrggbb` in kleine letters, of `null` als het geen kleurcode is. */
export function leesKleur(tekst: string): string | null {
  const schoon = tekst.trim().replace(/^#/, "").toLowerCase();
  if (/^[0-9a-f]{6}$/.test(schoon)) return `#${schoon}`;
  if (/^[0-9a-f]{3}$/.test(schoon)) return `#${schoon.split("").map((t) => t + t).join("")}`;
  return null;
}

/**
 * Kleurveld: de kleurcode als tekst (`#rrggbb`, typen en plakken) met vóór het veld de kleurkiezer van het systeem
 * (`<input type="color">`). Beide bedienen dezelfde waarde. Een ongeldige code blijft staan en geeft na het verlaten
 * een fout; de aanroeper krijgt alleen een geldige kleur. Het veld rekent geen contrast uit; dat doet de aanroeper
 * en geeft het via `fout`.
 */
export function Kleurveld({ label, waarde: waardeOfNull, onWijzig, hulptekst, fout, uitleg, disabled, required, id: eigenId, name, className = "", standaard, zonderTekst = false }: KleurveldProps) {
  const waarde = waardeOfNull ?? "";
  const standaardKleur = standaard ? leesKleur(standaard) : null;
  const gegenereerd = useId();
  const id = eigenId ?? gegenereerd;
  const [tekst, setTekst] = useState(waarde);
  const [aangeraakt, setAangeraakt] = useState(false);
  const vorige = useRef(waarde);

  useEffect(() => {
    if (waarde === vorige.current) return;
    vorige.current = waarde;
    setTekst((huidig) => (leesKleur(huidig) === waarde ? huidig : waarde));
  }, [waarde]);

  const gelezen = leesKleur(tekst);
  const eigenFout = aangeraakt && tekst.trim() !== "" && !gelezen ? KLEUR_FOUT : aangeraakt && required && tekst.trim() === "" ? "Kies een kleur." : null;

  const meld = (nieuweTekst: string) => {
    setTekst(nieuweTekst);
    const kleur = leesKleur(nieuweTekst);
    if (kleur) {
      if (kleur !== waarde) onWijzig(kleur);
    } else if (nieuweTekst.trim() === "" && waarde !== "") {
      onWijzig(null);
    }
  };

  if (zonderTekst) {
    return (
      <input
        id={id}
        name={name}
        type="color"
        aria-label={label}
        value={gelezen ?? (leesKleur(waarde) ?? "#000000")}
        disabled={disabled}
        onChange={(e) => {
          setAangeraakt(true);
          meld(e.target.value);
        }}
        className={`h-11 w-11 shrink-0 cursor-pointer rounded-md border border-outline-variant bg-transparent p-0.5 focus-visible:outline-2 focus-visible:outline-secondary disabled:cursor-not-allowed ${className}`}
      />
    );
  }

  const kiezer = (
    <input
      type="color"
      aria-label={`${label}: kleur kiezen`}
      value={gelezen ?? (leesKleur(waarde) ?? "#000000")}
      disabled={disabled}
      onChange={(e) => {
        setAangeraakt(true);
        meld(e.target.value);
      }}
      className="h-7 w-9 cursor-pointer rounded-sm border border-outline-variant bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-secondary disabled:cursor-not-allowed"
    />
  );

  const opStandaard = standaardKleur !== null && leesKleur(waarde) === standaardKleur;
  const standaardDeel =
    standaardKleur === null ? undefined : opStandaard ? (
      // Tekst: Invoerveld koppelt hem als beschrijving (zoals een eenheid), zodat schermlezers "Standaard" horen.
      "Standaard"
    ) : (
      <Tip tekst="Standaardkleur herstellen">
        <button
          type="button"
          disabled={disabled}
          aria-label={`${label}: standaardkleur herstellen`}
          onClick={() => {
            setAangeraakt(false);
            setTekst(standaardKleur);
            onWijzig(standaardKleur);
          }}
          className="-mx-3 grid min-h-11 w-11 place-items-center text-on-surface-variant hover:text-primary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-secondary disabled:cursor-not-allowed"
        >
          <RotateCcw size={16} aria-hidden="true" />
        </button>
      </Tip>
    );

  return (
    <Invoerveld
      nasuffix={standaardDeel}
      id={id}
      name={name}
      label={label}
      uitleg={uitleg}
      hulptekst={hulptekst}
      fout={fout ?? eigenFout}
      mono
      voorvoegsel={kiezer}
      value={tekst}
      disabled={disabled}
      required={required}
      maxLength={7}
      autoComplete="off"
      spellCheck={false}
      placeholder="#rrggbb"
      className={className}
      onChange={(e) => meld(e.target.value)}
      onBlur={() => {
        setAangeraakt(true);
        if (gelezen && gelezen !== tekst) setTekst(gelezen);
      }}
    />
  );
}
