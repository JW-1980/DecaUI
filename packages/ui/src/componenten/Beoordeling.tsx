import { Star } from "lucide-react";
import { useId, type ReactNode } from "react";
import { VeldFout } from "./VeldFout";

export interface BeoordelingProps {
  /** De vraag of naam (legend bij invoer, deel van de naam bij alleen lezen). */
  label: string;
  /** Het aantal sterren (1 tot en met `max`), of `null` als er nog geen keuze is. */
  waarde: number | null;
  /** Zonder `onWijzig` (of met `alleenLezen`) is het een weergave: één afbeelding met de naam *‹n› van ‹max› sterren*. */
  onWijzig?: (waarde: number) => void;
  alleenLezen?: boolean;
  /** Aantal sterren; standaard 5 (toegestaan 3 tot en met 10). */
  max?: number;
  /** Verberg de legend visueel; hij blijft de naam van de groep. */
  labelZichtbaar?: boolean;
  hulptekst?: ReactNode;
  fout?: string | null;
  disabled?: boolean;
  required?: boolean;
  /** Formuliernaam van de rondjes; standaard een gegenereerde naam. */
  name?: string;
  /** Kleine weergave (alleen lezen), bijvoorbeeld in een lijst. */
  klein?: boolean;
  className?: string;
}

const sterNaam = (n: number) => (n === 1 ? "1 ster" : `${n} sterren`);

/**
 * Beoordeling met sterren (ronde 5, 01-12-2026). Invoer is een echte radiogroep (`fieldset` + native
 * rondjes): pijltjestoetsen, Tab en schermlezers werken zonder extra code; elk rondje heet *‹n› ster(ren)*.
 * De sterren zelf zijn decoratief; de keuze is zichtbaar met gevulde sterren én een tekst (*3 van 5*), niet
 * alleen met kleur. Alleen lezen is één `role="img"` met de naam *‹n› van ‹max› sterren*. Rekent en bewaart niets.
 */
export function Beoordeling({
  label,
  waarde,
  onWijzig,
  alleenLezen = false,
  max = 5,
  labelZichtbaar = true,
  hulptekst,
  fout,
  disabled = false,
  required,
  name,
  klein = false,
  className = "",
}: BeoordelingProps) {
  const id = useId();
  if (!Number.isInteger(max) || max < 3 || max > 10) throw new Error("Beoordeling: max moet een geheel getal van 3 tot en met 10 zijn.");
  if (waarde !== null && (!Number.isInteger(waarde) || waarde < 1 || waarde > max)) {
    throw new Error(`Beoordeling: waarde moet null of een geheel getal van 1 tot en met ${max} zijn.`);
  }
  const reeks = Array.from({ length: max }, (_, i) => i + 1);
  const grootte = klein ? 16 : 24;

  if (alleenLezen || !onWijzig) {
    const naam = waarde === null ? `${label}: nog geen beoordeling` : `${label}: ${waarde} van ${max} sterren`;
    return (
      <span role="img" aria-label={naam} data-beoordeling="" className={`inline-flex items-center gap-0.5 ${className}`}>
        {reeks.map((n) => (
          <Star
            key={n}
            size={grootte}
            aria-hidden="true"
            className={waarde !== null && n <= waarde ? "fill-current text-status-aandacht-tekst" : "text-outline"}
          />
        ))}
      </span>
    );
  }

  const naam = name ?? id;
  const beschreven = [hulptekst ? `${id}-hulp` : null, fout ? `${id}-fout` : null].filter(Boolean).join(" ") || undefined;
  return (
    <fieldset aria-describedby={beschreven} className={`m-0 min-w-0 border-0 p-0 ${className}`} data-beoordeling="">
      <legend className={labelZichtbaar ? "mb-1 text-label-md font-semibold text-on-surface" : "sr-only"}>{label}</legend>
      {hulptekst ? (
        <p id={`${id}-hulp`} className="text-body-sm text-on-surface-variant">
          {hulptekst}
        </p>
      ) : null}
      <div className="flex flex-wrap items-center gap-x-1">
        {reeks.map((n) => {
          const vol = waarde !== null && n <= waarde;
          return (
            <label
              key={n}
              className={`grid size-11 place-items-center rounded-md has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-secondary ${
                disabled ? "cursor-not-allowed text-on-disabled" : "cursor-pointer hover:bg-surface-container-low"
              }`}
            >
              <input
                type="radio"
                name={naam}
                value={n}
                checked={waarde === n}
                disabled={disabled}
                required={required}
                aria-invalid={fout ? true : undefined}
                onChange={() => onWijzig(n)}
                className="sr-only"
              />
              <span className="sr-only">{sterNaam(n)}</span>
              <Star
                size={grootte}
                aria-hidden="true"
                className={vol ? `fill-current ${disabled ? "" : "text-status-aandacht-tekst"}` : disabled ? "" : "text-outline"}
              />
            </label>
          );
        })}
        <span aria-hidden="true" className="ml-2 text-body-sm text-on-surface-variant tabular-nums">
          {waarde === null ? "Geen keuze" : `${waarde} van ${max}`}
        </span>
      </div>
      {fout ? <VeldFout id={id} fout={fout} /> : null}
    </fieldset>
  );
}
