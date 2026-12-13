import { VeldUitlegKnop, type VeldUitlegInhoud } from "./VeldUitleg";
import { VeldFout } from "./VeldFout";
import { immersieRolVoor, useImmersieVariant, type ImmersiefOptie } from "../animaties/immersie";
import { forwardRef, useEffect, useId, useImperativeHandle, useRef, type InputHTMLAttributes, type ReactNode } from "react";

/**
 * Selectievakje (catalogus `selectievakje`, besluit STITCH-CATALOGUS-2): een echt
 * `<input type="checkbox">` met zichtbaar label als klikzone van minimaal 44 px, hulptekst en fout
 * gekoppeld via `aria-describedby`, en de onbepaalde stand als DOM-eigenschap. Standaardvariant
 * `selectievakje·1` *Tekenend vinkje* (keuze.json; tools/componenten/immersief/nieuw/selectievakje.mjs r.82–86,
 * IMMERSIEF-BATCH-4): het vakje krijgt hoek 8 px (r.86) en het vinkje opent van links naar rechts met alleen transform
 * (budgetregel 12 in plaats van `stroke-dashoffset`) in 200 ms met de curve van de catalogus (r.83; gelijktrekken in
 * keuze.json: 0,4 s wordt hoogstens 200 ms). Aanwijzen van het hele label kleurt de rand `primary` (r.46).
 * `immersief={false}`: hoek 6 px en het vinkje staat er direct.
 */
export type SelectievakjeProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "id"> & {
  label: ReactNode;
  /** Verberg het label visueel (kolom met vakjes in een tabel); het blijft de toegankelijke naam. */
  labelZichtbaar?: boolean;
  beschrijving?: ReactNode;
  /** Zelfde als `beschrijving`; de naam die de andere invoervelden gebruiken. */
  hulptekst?: ReactNode;
  /** Nederlandse foutmelding: zet `aria-invalid` en wordt gekoppeld met `aria-describedby`. */
  fout?: string | null;
  /** De onbepaalde stand (deelselectie); verdwijnt in de browser bij de eerste klik. */
  onbepaald?: boolean;
  /** Vaste id, bijvoorbeeld voor een externe koppeling; anders een eigen id. */
  id?: string;
  /** Uitleg bij dit vakje (HULP-3): i-icoon naast het label. Is het label geen tekst, geef dan `uitleg.titel`. */
  uitleg?: VeldUitlegInhoud;
  /** Immersieve variant (keuze.json): standaard `selectievakje·1` *Tekenend vinkje*; `false` zonder beweging. */
  immersief?: ImmersiefOptie;
};

export const Selectievakje = forwardRef<HTMLInputElement, SelectievakjeProps>(function Selectievakje(
  { label, labelZichtbaar = true, beschrijving: eigenBeschrijving, hulptekst, fout, onbepaald = false, className = "", id: eigenId, disabled, uitleg, immersief, ...rest },
  ref,
) {
  const immersieVariant = useImmersieVariant("selectievakje", immersief);
  const tekent = immersieVariant === "selectievakje·1";
  const vinkAnim = tekent ? "anim-vinkje-teken " : "";
  const beschrijving = eigenBeschrijving ?? hulptekst;
  const automatisch = useId();
  const id = eigenId ?? automatisch;
  const invoer = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => invoer.current as HTMLInputElement);
  useEffect(() => {
    if (invoer.current) invoer.current.indeterminate = onbepaald;
  }, [onbepaald]);
  const beschrevenDoor = [beschrijving ? `${id}-hulp` : null, fout ? `${id}-fout` : null, rest["aria-describedby"] ?? null].filter(Boolean).join(" ");
  const vakjeLabel = (
    <label
      htmlFor={id}
      className={`group/vak relative flex min-h-11 items-start gap-3 py-2.5 ${disabled ? "cursor-not-allowed text-on-disabled" : "cursor-pointer text-on-surface"}`}
    >
      <input
        ref={invoer}
        id={id}
        type="checkbox"
        disabled={disabled}
        aria-invalid={fout ? true : undefined}
        {...rest}
        aria-describedby={beschrevenDoor || undefined}
        className="peer absolute inset-y-0 left-0 m-0 min-h-11 w-11 cursor-[inherit] opacity-0"
      />
      <span
        aria-hidden="true"
        data-selectievakje-vak=""
        className={`grid size-6 shrink-0 place-items-center border-2 ${tekent ? "rounded-[8px] transition-colors duration-150" : "rounded-md"} peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-secondary ${
          disabled
            ? "border-outline-variant bg-disabled-vlak peer-checked:border-outline peer-checked:bg-outline peer-indeterminate:border-outline peer-indeterminate:bg-outline"
            : fout
              ? "border-error bg-status-kritiek-vlak peer-checked:border-primary peer-checked:bg-primary peer-indeterminate:border-primary peer-indeterminate:bg-primary"
              : "border-outline bg-surface-container-lowest group-hover/vak:border-primary peer-checked:border-primary peer-checked:bg-primary peer-indeterminate:border-primary peer-indeterminate:bg-primary"
        }`}
      />
      {/* Vinkje en streep liggen als eigen broers boven het vakje, zodat `peer-checked` ze direct raakt. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        data-vinkje=""
        className={`${vinkAnim}pointer-events-none absolute left-[3px] top-[13px] size-[18px] origin-left scale-x-0 fill-none stroke-on-primary opacity-0 peer-checked:scale-x-100 peer-checked:opacity-100 peer-indeterminate:scale-x-0 peer-indeterminate:opacity-0`}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3.5 8.5l3 3 6-7" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        data-streep=""
        className={`${vinkAnim}pointer-events-none absolute left-[3px] top-[13px] size-[18px] origin-left scale-x-0 fill-none stroke-on-primary opacity-0 peer-indeterminate:scale-x-100 peer-indeterminate:opacity-100`}
        strokeWidth="2.2"
        strokeLinecap="round"
      >
        <path d="M4 8h8" />
      </svg>
      <span className={labelZichtbaar ? "min-w-0 flex-1 pt-px text-body-md [overflow-wrap:anywhere]" : "sr-only"}>{label}</span>
    </label>
  );
  return (
    <div
      className={`min-w-0 ${className}`}
      data-immersief={immersief === false ? undefined : (immersieVariant ?? "selecteren")}
      data-im-rol={tekent ? immersieRolVoor(immersieVariant) : undefined}
    >
      {uitleg ? (
        <div className="flex items-start gap-1">
          {vakjeLabel}
          <span className="pt-1.5">
            <VeldUitlegKnop label={uitleg.titel ?? (typeof label === "string" ? label : "dit vakje")} uitleg={uitleg} />
          </span>
        </div>
      ) : (
        vakjeLabel
      )}
      {beschrijving ? (
        <p id={`${id}-hulp`} className="mb-1.5 ml-9 text-body-sm text-on-surface-variant">
          {beschrijving}
        </p>
      ) : null}
      {/* Dezelfde veldmelding als Keuzerondje, Keuzerondjegroep en Invoerveld (VeldFout, `${id}-fout`). */}
      {fout ? (
        <div className="mb-1.5 ml-9">
          <VeldFout id={id} fout={fout} />
        </div>
      ) : null}
    </div>
  );
});

export interface SelectievakjeOptie {
  waarde: string;
  label: ReactNode;
  uitgeschakeld?: boolean;
}

export interface SelectievakjeGroepProps {
  legenda: ReactNode;
  /** Verberg de legenda visueel; zij blijft de naam van de groep. */
  legendaZichtbaar?: boolean;
  opties: readonly SelectievakjeOptie[];
  waarden: readonly string[];
  onWijzig: (waarden: string[]) => void;
  /** Kopvakje *Alles selecteren* met onbepaalde stand bij een deelselectie. */
  alles?: boolean | string;
  /** Live regel "n van m geselecteerd" (`aria-live="polite"`). Standaard aan als `alles` aan staat. */
  telling?: boolean;
  disabled?: boolean;
  className?: string;
  /** `verticaal` (standaard) of `horizontaal`: de vakjes naast elkaar, op een smal scherm doorlopend. */
  richting?: "verticaal" | "horizontaal";
  /** Nederlandse foutmelding bij de groep, gekoppeld via `aria-describedby` (zoals Veldgroep). */
  fout?: string | null;
  /** Extra beschrijving die elders op de pagina staat (id's), naast de fout. */
  "aria-describedby"?: string;
}

/**
 * Groep selectievakjes in een fieldset met legenda. Het optionele kopvakje kiest alles of niets van de
 * bedienbare opties en toont zelf de onbepaalde stand; een uitgeschakelde optie behoudt haar stand.
 */
export function SelectievakjeGroep({
  legenda,
  legendaZichtbaar = true,
  opties,
  waarden,
  onWijzig,
  alles = false,
  telling,
  disabled = false,
  className = "",
  richting = "verticaal",
  fout,
  "aria-describedby": extraBeschrijving,
}: SelectievakjeGroepProps) {
  const groepId = useId();
  const groepBeschrijving = [fout ? `${groepId}-fout` : null, extraBeschrijving ?? null].filter(Boolean).join(" ") || undefined;
  const bedienbaar = opties.filter((o) => !o.uitgeschakeld).map((o) => o.waarde);
  const gekozenBedienbaar = bedienbaar.filter((w) => waarden.includes(w));
  const allesAan = bedienbaar.length > 0 && gekozenBedienbaar.length === bedienbaar.length;
  const deel = gekozenBedienbaar.length > 0 && !allesAan;
  const aantal = opties.filter((o) => waarden.includes(o.waarde)).length;
  const toonTelling = telling ?? Boolean(alles);
  return (
    <fieldset className={`m-0 min-w-0 border-0 p-0 ${className}`} aria-describedby={groepBeschrijving}>
      <legend className={legendaZichtbaar ? "mb-1 p-0 text-label-md font-semibold text-on-surface" : "sr-only"}>{legenda}</legend>
      {alles ? (
        <Selectievakje
          label={<span className="font-semibold">{typeof alles === "string" ? alles : "Alles selecteren"}</span>}
          checked={allesAan}
          onbepaald={deel}
          disabled={disabled || bedienbaar.length === 0}
          onChange={() => {
            const vast = waarden.filter((w) => !bedienbaar.includes(w));
            onWijzig(allesAan ? vast : [...vast, ...bedienbaar]);
          }}
        />
      ) : null}
      <div className={[alles ? "ml-3 border-l-2 border-outline-variant pl-2" : "", richting === "horizontaal" ? "flex flex-wrap gap-x-6" : ""].filter(Boolean).join(" ") || undefined}>
        {opties.map((o) => (
          <Selectievakje
            key={o.waarde}
            label={o.label}
            checked={waarden.includes(o.waarde)}
            disabled={disabled || o.uitgeschakeld}
            onChange={(e) => onWijzig(e.target.checked ? [...waarden, o.waarde] : waarden.filter((w) => w !== o.waarde))}
          />
        ))}
      </div>
      {toonTelling ? (
        <p className="mx-1.5 mt-1.5 text-body-sm text-on-surface-variant" aria-live="polite">
          {aantal} van {opties.length} geselecteerd
        </p>
      ) : null}
      {fout ? <VeldFout id={groepId} fout={fout} /> : null}
    </fieldset>
  );
}
