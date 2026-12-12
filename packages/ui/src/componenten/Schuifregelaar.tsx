import { useId, type ReactNode } from "react";

export interface SchuifregelaarProps {
  /** Zichtbaar label links boven de schuifregelaar. */
  label: string;
  /** Geformatteerde waarde rechts boven de schuifregelaar (bijv. "12,0 mld", "32 MB", "3,0 s"). */
  waardeTekst: string;
  /** Huidige numerieke waarde. */
  value: number;
  /** Ondergrens. */
  min: number;
  /** Bovengrens. */
  max: number;
  /** Stapgrootte. */
  stap?: number;
  /** Uitgeschakeld. */
  disabled?: boolean;
  /** Optionele hulptekst onder de schuifregelaar. */
  hulptekst?: ReactNode;
  /** Eigen id. */
  id?: string;
  /** Wordt aangeroepen met de nieuwe numerieke waarde. */
  onChange: (waarde: number) => void;
}

/**
 * Toegankelijke bereikregelaar (`input[type="range"]`) volgens het ontwerpsysteem:
 * gekoppeld `<label>`, numerieke weergave met tabulaire cijfers en een aanraakgebied van minimaal 44 px.
 */
export function Schuifregelaar({
  label,
  waardeTekst,
  value,
  min,
  max,
  stap = 1,
  disabled = false,
  hulptekst,
  id,
  onChange,
}: SchuifregelaarProps) {
  const gegenereerdId = useId();
  const veldId = id ?? gegenereerdId;
  const hulpId = hulptekst ? `${veldId}-hulp` : undefined;

  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between gap-3">
        <label htmlFor={veldId} className="text-label-md font-semibold text-on-surface">
          {label}
        </label>
        <span className="font-mono text-numeric-table font-semibold text-primary">
          {waardeTekst}
        </span>
      </div>
      <div className="flex min-h-11 items-center">
        <input
          id={veldId}
          type="range"
          min={min}
          max={max}
          step={stap}
          value={value}
          disabled={disabled}
          aria-valuetext={waardeTekst}
          aria-describedby={hulpId}
          onChange={(e) => onChange(Number(e.target.value))}
          className="h-2 w-full cursor-pointer accent-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary disabled:cursor-not-allowed disabled:opacity-50"
        />
      </div>
      {hulptekst ? (
        <p id={hulpId} className="text-body-sm text-on-surface-variant">
          {hulptekst}
        </p>
      ) : null}
    </div>
  );
}
