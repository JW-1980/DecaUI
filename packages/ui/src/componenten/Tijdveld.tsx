import { Clock } from "lucide-react";
import { forwardRef, useState, type ReactNode } from "react";
import { leesTijd, maskeerTijdInvoer, tijdBinnenBereik, tijdFout, tijdUitMinuten, type GelezenTijd } from "../tijd-invoer";
import { Invoerveld, type InvoerveldProps } from "./Invoer";

export interface TijdveldProps extends Omit<InvoerveldProps, "type" | "inputMode" | "value" | "onChange" | "voorvoegsel" | "nasuffix" | "min" | "max" | "step"> {
  /** De tekst in het veld (`uu:mm` of wat de gebruiker typt). */
  waarde: string;
  onWijzig: (waarde: string) => void;
  /** Na verlaten: de gelezen tijd (genormaliseerd) of de reden waarom het niet lukt. */
  onGelezen?: (tijd: GelezenTijd) => void;
  /** Vroegste toegestane tijd (`uu:mm`). */
  min?: string;
  /** Laatste toegestane tijd (`uu:mm`). */
  max?: string;
  /** Stap in minuten voor pijl omhoog/omlaag; standaard 15. PageUp/PageDown stappen een uur. */
  stap?: number;
}

function hulpOf(hulptekst: ReactNode) {
  return hulptekst ?? "24-uursnotatie, bijvoorbeeld 14:30.";
}

/**
 * Tijdveld (catalogus `tijdveld`): een tijdstip in vaste 24-uursnotatie (`uu:mm`), met een masker
 * tijdens het typen, normaliseren bij verlaten en een eigen controle op een geldige tijd en op
 * `min`/`max` — naar analogie van `Datumveld`. Bewust geen `type="time"`: die weergave hangt af van
 * browser en besturingssysteem (soms AM/PM).
 */
export const Tijdveld = forwardRef<HTMLInputElement, TijdveldProps>(function Tijdveld(
  { waarde, onWijzig, onGelezen, min, max, stap = 15, fout, hulptekst, onBlur, onKeyDown, ...rest },
  ref,
) {
  const [aangeraakt, setAangeraakt] = useState(false);
  const gelezen = leesTijd(waarde);
  const buitenBereik = gelezen.ok && !tijdBinnenBereik(gelezen.tijd, min, max);
  const eigenFout = aangeraakt
    ? !gelezen.ok
      ? gelezen.reden === "leeg" && !rest.required
        ? null
        : tijdFout(gelezen.reden)
      : buitenBereik
        ? `Kies een tijd tussen ${min ?? "00:00"} en ${max ?? "23:59"}.`
        : null
    : null;

  const grens = (t: string | undefined, standaard: number) => {
    const g = t ? leesTijd(t) : null;
    return g && g.ok ? g.minuten : standaard;
  };
  const ondergrens = grens(min, 0);
  const bovengrens = grens(max, 1439);
  const begrens = (m: number) => Math.min(bovengrens, Math.max(ondergrens, m));

  return (
    <Invoerveld
      ref={ref}
      {...rest}
      type="text"
      inputMode="numeric"
      autoComplete="off"
      placeholder={rest.placeholder ?? "uu:mm"}
      nasuffix={<Clock size={16} aria-hidden="true" />}
      value={waarde}
      hulptekst={hulpOf(hulptekst)}
      fout={fout ?? eigenFout}
      onChange={(e) => onWijzig(maskeerTijdInvoer(e.target.value))}
      onKeyDown={(e) => {
        const stappen: Record<string, number> = { ArrowUp: stap, ArrowDown: -stap, PageUp: 60, PageDown: -60 };
        const delta = stappen[e.key];
        if (delta !== undefined && !rest.readOnly && !rest.disabled) {
          e.preventDefault();
          let nieuw = ondergrens;
          if (gelezen.ok) {
            // Op een rasterpunt (bijv. elk kwartier) een hele stap; daartussen eerst naar het rasterpunt.
            const absStap = Math.abs(delta);
            const basis = gelezen.minuten;
            nieuw = basis % absStap === 0 ? basis + delta : delta > 0 ? Math.ceil(basis / absStap) * absStap : Math.floor(basis / absStap) * absStap;
          }
          onWijzig(tijdUitMinuten(begrens(nieuw)));
          setAangeraakt(true);
        }
        onKeyDown?.(e);
      }}
      onBlur={(e) => {
        setAangeraakt(true);
        const g = leesTijd(e.target.value);
        if (g.ok && g.tijd !== e.target.value) onWijzig(g.tijd);
        onGelezen?.(g);
        onBlur?.(e);
      }}
    />
  );
});
