import { Check } from "lucide-react";
import { useId, useRef, type KeyboardEvent, type ReactNode } from "react";
import { Tip } from "../animaties/premium";

export interface KnoppengroepOptie {
  waarde: string;
  label: ReactNode;
  /** Pictogram vóór het label; decoratief. */
  icoon?: ReactNode;
  /** Bij alleen een pictogram: de tekst voor schermlezers (en de `Tip`). */
  verborgenLabel?: boolean;
  uitgeschakeld?: boolean;
}

interface KnoppengroepBasis {
  /** Verplichte groepsnaam; zichtbaar of alleen voor schermlezers (`labelZichtbaar={false}`). */
  label: ReactNode;
  labelZichtbaar?: boolean;
  opties: KnoppengroepOptie[];
  /** Aanraakdoel blijft altijd 44 px; `compact` verkleint alleen tekst en padding. */
  grootte?: "normaal" | "compact";
  /** `true`: volle breedte met gelijke opties. `"telefoon"`: alleen onder 520 px. */
  volleBreedte?: boolean | "telefoon";
  /** Hulptekst onder de groep. */
  hulptekst?: ReactNode;
  disabled?: boolean;
  className?: string;
}

export type KnoppengroepProps =
  | (KnoppengroepBasis & { meervoudig?: false; waarde: string | null; onWijzig: (waarde: string) => void })
  | (KnoppengroepBasis & { meervoudig: true; waarde: string[]; onWijzig: (waarde: string[]) => void });

const groepStijl = "inline-flex max-w-full flex-wrap gap-1 rounded-md bg-surface-container p-1";
const optieBasis =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded px-3 transition-[background-color,color,box-shadow] duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-secondary disabled:cursor-not-allowed disabled:text-on-disabled";
const optieGekozen = "bg-surface-container-lowest font-semibold text-primary shadow-sm ring-1 ring-outline-variant";
const optieRust = "text-on-surface-variant enabled:hover:bg-surface-container-low enabled:hover:text-on-surface";

/**
 * Knoppengroep (catalogus `knoppengroep`): één keuze uit enkele opties naast elkaar (segmentknop,
 * `role="radiogroup"` met `role="radio"`-knoppen, één tabstop en pijltoetsen) of meerdere aan/uit
 * (`meervoudig`, `role="group"` met `aria-pressed`, een vinkje bij de gekozen opties).
 * Standaardvariant *Glijdende pil* (keuze.json): de gekozen optie is een verhoogde pil; de overgang is
 * alleen kleur en schaduw en staat stil met `html.animaties-uit`.
 */
export function Knoppengroep(props: KnoppengroepProps) {
  const { label, labelZichtbaar = true, opties, grootte = "normaal", volleBreedte = false, hulptekst, disabled = false, className = "" } = props;
  const id = useId();
  const knoppen = useRef(new Map<string, HTMLButtonElement>());
  const bruikbaar = opties.filter((o) => !o.uitgeschakeld && !disabled);
  const gekozen = (w: string) => (props.meervoudig ? props.waarde.includes(w) : props.waarde === w);
  // Roving tabindex (radiogroep): de gekozen optie, anders de eerste bruikbare.
  const tabstop = props.meervoudig ? null : (bruikbaar.find((o) => o.waarde === props.waarde) ?? bruikbaar[0])?.waarde;

  function kies(w: string) {
    if (props.meervoudig) {
      props.onWijzig(props.waarde.includes(w) ? props.waarde.filter((x) => x !== w) : [...props.waarde, w]);
    } else {
      props.onWijzig(w);
    }
  }

  function toets(e: KeyboardEvent<HTMLButtonElement>, w: string) {
    if (props.meervoudig || bruikbaar.length === 0) return;
    const i = bruikbaar.findIndex((o) => o.waarde === w);
    let doel: KnoppengroepOptie | undefined;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") doel = bruikbaar[(i + 1) % bruikbaar.length];
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") doel = bruikbaar[(i - 1 + bruikbaar.length) % bruikbaar.length];
    else if (e.key === "Home") doel = bruikbaar[0];
    else if (e.key === "End") doel = bruikbaar[bruikbaar.length - 1];
    if (!doel) return;
    e.preventDefault();
    props.onWijzig(doel.waarde);
    knoppen.current.get(doel.waarde)?.focus();
  }

  const breedte = volleBreedte === true ? "flex w-full" : volleBreedte === "telefoon" ? "max-[520px]:flex max-[520px]:w-full" : "";
  const optieBreedte = volleBreedte === true ? "flex-1" : volleBreedte === "telefoon" ? "max-[520px]:flex-1" : "";
  const tekst = grootte === "compact" ? "text-label-md" : "text-label-lg";

  return (
    <div className={className}>
      <span id={`${id}-label`} className={labelZichtbaar ? "mb-1 block text-label-md font-semibold text-on-surface" : "sr-only"}>
        {label}
      </span>
      <div
        role={props.meervoudig ? "group" : "radiogroup"}
        aria-labelledby={`${id}-label`}
        aria-describedby={hulptekst ? `${id}-hulp` : undefined}
        aria-disabled={disabled || undefined}
        className={`${groepStijl} ${breedte}`}
      >
        {opties.map((o) => {
          const aan = gekozen(o.waarde);
          const uit = disabled || o.uitgeschakeld;
          const naam = o.verborgenLabel && typeof o.label === "string" ? o.label : undefined;
          const knop = (
            <button
              key={naam ? undefined : o.waarde}
              ref={(el) => {
                if (el) knoppen.current.set(o.waarde, el);
                else knoppen.current.delete(o.waarde);
              }}
              type="button"
              role={props.meervoudig ? undefined : "radio"}
              aria-checked={props.meervoudig ? undefined : aan}
              aria-pressed={props.meervoudig ? aan : undefined}
              aria-label={naam}
              tabIndex={props.meervoudig ? undefined : o.waarde === tabstop ? 0 : -1}
              disabled={uit}
              data-gekozen={aan ? "" : undefined}
              onClick={() => kies(o.waarde)}
              onKeyDown={(e) => toets(e, o.waarde)}
              className={`anim-druk ${optieBasis} ${tekst} ${optieBreedte} ${aan ? optieGekozen : optieRust}`}
            >
              {props.meervoudig && aan ? <Check size={16} aria-hidden="true" /> : null}
              {o.icoon ? <span aria-hidden="true">{o.icoon}</span> : null}
              {o.verborgenLabel ? (naam ? null : <span className="sr-only">{o.label}</span>) : <span>{o.label}</span>}
            </button>
          );
          return naam ? (
            <Tip key={o.waarde} tekst={naam}>
              {knop}
            </Tip>
          ) : (
            knop
          );
        })}
      </div>
      {hulptekst ? (
        <p id={`${id}-hulp`} className="mt-1 text-body-sm text-on-surface-variant">
          {hulptekst}
        </p>
      ) : null}
    </div>
  );
}

export interface KnoppenrijProps {
  /** Toegankelijke naam van de groep (`role="group"`). */
  label: string;
  children: ReactNode;
  /** Uitlijning; standaard `begin`. Op een telefoon breken de knoppen af naar een volgende regel. */
  uitlijning?: "begin" | "einde" | "tussen";
  className?: string;
}

/** Een gewone groep losse knoppen (`role="group"` met naam), met vaste tussenruimte. */
export function Knoppenrij({ label, children, uitlijning = "begin", className = "" }: KnoppenrijProps) {
  const uitl = uitlijning === "einde" ? "justify-end" : uitlijning === "tussen" ? "justify-between" : "justify-start";
  return (
    <div role="group" aria-label={label} className={`flex flex-wrap items-center gap-2 ${uitl} ${className}`}>
      {children}
    </div>
  );
}
