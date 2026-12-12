import { useId, type ReactNode } from "react";

/**
 * Schakelaar (catalogus `schakelaar`, besluit STITCH-CATALOGUS-2): zet een instelling direct aan of
 * uit, als `<button role="switch">` met `aria-checked` (WAI-ARIA-patroon *Switch*). De hele rij is de
 * knop, minimaal 44 px hoog; spatie en Enter wisselen (native knopgedrag). De stand staat ook als tekst
 * (Aan/Uit), nooit alleen in kleur. Standaardvariant *Standtekst die meeschuift* (keuze.json): de
 * standtekst en het bolletje bewegen met transform in `--anim-normaal`; zonder animaties direct.
 * Beheerd: de schakelaar vraagt zelf niets en bewaart niets.
 */
export interface SchakelaarProps {
  label: ReactNode;
  aan: boolean;
  onWijzig: (aan: boolean) => void;
  /** Hulptekst onder het label, gekoppeld met `aria-describedby`. */
  uitleg?: ReactNode;
  /** Tekst voor uit en aan; standaard Uit en Aan. */
  standTekst?: readonly [string, string];
  /** Niet bedienbaar; de stand blijft leesbaar. Leg de reden uit in `uitleg`. */
  disabled?: boolean;
  /** Bezig met opslaan: niet bedienbaar en `aria-busy`. */
  bezig?: boolean;
  /** `rij`: label links, schakelaar rechts (instellingenrij); `inline`: schakelaar vóór het label. */
  indeling?: "rij" | "inline";
  /** Het label alleen voor schermlezers (bijvoorbeeld in een tabelrij met een kolomkop); het blijft de naam. */
  labelVerborgen?: boolean;
  /** Vaste id voor de knop; anders een eigen id. */
  id?: string;
  className?: string;
  /** Extra beschrijving die elders op de pagina staat (id's), naast `uitleg`. */
  "aria-describedby"?: string;
  /** Toegankelijke naam als het zichtbare label niet volstaat; vervangt dan `aria-labelledby`. */
  "aria-label"?: string;
}

export function Schakelaar({
  label,
  aan,
  onWijzig,
  uitleg,
  standTekst = ["Uit", "Aan"],
  disabled = false,
  bezig = false,
  indeling = "rij",
  labelVerborgen = false,
  id: eigenId,
  className = "",
  "aria-describedby": extraBeschrijving,
  "aria-label": ariaLabel,
}: SchakelaarProps) {
  const automatisch = useId();
  const id = eigenId ?? automatisch;
  const uit = disabled || bezig;
  const spoor = (
    <span aria-hidden="true" className="flex shrink-0 items-center gap-2">
      {/* Zonder standtekst geen lege kolom: anders springt een inline schakelaar in. */}
      {standTekst[0] || standTekst[1] ? (
        <span
          className="relative inline-grid min-w-[2.6em] text-right text-body-sm"
          data-stand=""
        >
          <span
            className={`anim-schakelaar-stand [grid-area:1/1] text-on-surface-variant ${aan ? "-translate-y-1.5 opacity-0" : "translate-y-0 opacity-100"}`}
          >
            {standTekst[0]}
          </span>
          <span
            className={`anim-schakelaar-stand [grid-area:1/1] font-semibold text-primary ${aan ? "translate-y-0 opacity-100" : "translate-y-1.5 opacity-0"}`}
          >
            {standTekst[1]}
          </span>
        </span>
      ) : null}
      <span
        // Uitgeschakeld vervaagt alleen het spoor; label en standtekst houden hun volle contrast (≥ 4,5:1, NEW-8).
        className={`relative inline-flex h-6 w-11 items-center rounded-full border-2 transition-colors duration-150 ${uit ? "opacity-60" : ""} ${
          aan
            ? "border-primary bg-primary"
            : "border-outline bg-surface-container-high"
        }`}
      >
        <span
          className={`anim-schakelaar-bol absolute left-0.5 size-4 rounded-full shadow-sm ${aan ? "translate-x-5 bg-on-primary" : "translate-x-0 bg-on-surface-variant"}`}
        />
      </span>
    </span>
  );
  const tekst = (
    <span
      id={`${id}-label`}
      className={
        labelVerborgen
          ? "sr-only"
          : "min-w-0 flex-1 text-left text-body-md [overflow-wrap:anywhere]"
      }
    >
      {label}
    </span>
  );
  return (
    <div className={`min-w-0 ${className}`} data-immersief="selecteren">
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={aan}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabel ? undefined : `${id}-label`}
        aria-describedby={
          [uitleg ? `${id}-uitleg` : null, extraBeschrijving ?? null]
            .filter(Boolean)
            .join(" ") || undefined
        }
        aria-busy={bezig || undefined}
        aria-disabled={uit || undefined}
        disabled={uit}
        onClick={() => onWijzig(!aan)}
        className="flex min-h-11 w-full items-center gap-3 rounded-md border-0 bg-transparent px-1 py-1.5 text-on-surface focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-secondary disabled:cursor-not-allowed"
      >
        {indeling === "rij" ? (
          <>
            {tekst}
            {spoor}
          </>
        ) : (
          <>
            {spoor}
            {tekst}
          </>
        )}
      </button>
      {uitleg ? (
        <p
          id={`${id}-uitleg`}
          className="px-1 text-body-sm text-on-surface-variant"
        >
          {uitleg}
        </p>
      ) : null}
    </div>
  );
}
