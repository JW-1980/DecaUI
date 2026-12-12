import { CheckCircle2 } from "lucide-react";
import { useId, type ReactNode } from "react";

export interface Keuze<T extends string> {
  waarde: T;
  titel: string;
  inhoud: ReactNode;
  /** Label naast de titel, bijv. "Aanbevolen". */
  label?: string;
  /** Markeert de kaart als aanbevolen; zonder `label` verschijnt "Aanbevolen". */
  aanbevolen?: boolean;
  /** Uitleg waarom deze kaart wordt aanbevolen. */
  aanbevolenUitleg?: string;
  /** Een vergelijkingsregel onder de inhoud (bijv. "€ 12 per maand"). */
  vergelijking?: ReactNode;
  /** Gedempte tekst direct naast de titel, bijv. de maker. */
  ondertitel?: ReactNode;
  /** Pillen rechts in de kop van de kaart, bijv. "Aanbevolen" en "Gekozen". */
  pillen?: ReactNode;
  uitgeschakeld?: boolean;
  /** Uitleg waarom een keuze uitgeschakeld is. */
  uitgeschakeldReden?: string;
}

export interface KeuzekaartenProps<T extends string> {
  legenda: string;
  naam: string;
  keuzes: Keuze<T>[];
  waarde: T;
  onChange: (waarde: T) => void;
  /** Aantal kolommen vanaf md/lg: 5, 4, 3 (standaard), 2 of 1 (kaarten onder elkaar). */
  kolommen?: 1 | 2 | 3 | 4 | 5;
  /** Compacte variant voor instellingen: kleinere kaarten, dezelfde bediening. */
  compact?: boolean;
  /** Verbergt de zichtbare legenda wanneer de sectiekop erboven al dezelfde titel toont (standaard true). */
  legendaZichtbaar?: boolean;
}

/**
 * Keuzekaarten als echte radiogroep (REVIEW K1): `<fieldset>` + `<legend>` met native radio's,
 * zodat pijltoetsen, Tab en schermlezers zonder extra code werken. De selectie is zichtbaar met
 * ingevulde radio, rand, vlak én vinkje — niet alleen met kleur (D-4). De toegankelijke naam van een
 * rondje is alleen de titel (`aria-labelledby`); inhoud, label en pillen zijn de beschrijving of decoratie
 * (ronde 5, 01-12-2026).
 */
export function Keuzekaarten<T extends string>({
  legenda,
  naam,
  keuzes,
  waarde,
  onChange,
  kolommen = 3,
  compact = false,
  legendaZichtbaar = true,
}: KeuzekaartenProps<T>) {
  const basis = useId();
  const rasterKlasse =
    kolommen === 5
      ? "sm:grid-cols-2 lg:grid-cols-5"
      : kolommen === 4
        ? "sm:grid-cols-2 lg:grid-cols-4"
        : kolommen === 3
          ? "md:grid-cols-3 md:grid-rows-[auto]"
          : kolommen === 2
            ? "md:grid-cols-2"
            : "";
  return (
    <fieldset>
      <legend className={legendaZichtbaar ? "mb-3 text-title-md text-on-surface" : "sr-only"}>{legenda}</legend>
      <div className={`grid gap-3 ${rasterKlasse}`}>
        {keuzes.map((k) => {
          const id = `${basis}-${k.waarde}`;
          const gekozen = k.waarde === waarde;
          const aanbevolen = k.aanbevolen === true;
          return (
            <label
              key={k.waarde}
              htmlFor={id}
              className={`relative grid cursor-pointer grid-rows-[auto_1fr] gap-2 rounded-lg border-2 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-secondary ${
                compact ? "p-3" : "p-4"
              } ${gekozen ? "border-primary bg-surface-container-low" : "border-outline bg-surface-container-lowest"} ${
                k.uitgeschakeld ? "cursor-not-allowed opacity-80" : ""
              }`}
            >
              <span className="flex items-start gap-3">
                <input
                  id={id}
                  type="radio"
                  name={naam}
                  value={k.waarde}
                  checked={gekozen}
                  disabled={k.uitgeschakeld}
                  onChange={() => onChange(k.waarde)}
                  aria-labelledby={`${id}-titel`}
                  aria-describedby={k.uitgeschakeld && k.uitgeschakeldReden ? `${id}-inhoud ${id}-reden` : `${id}-inhoud`}
                  className="anim-radio mt-1 size-4 shrink-0 accent-primary outline-none"
                />
                <span className="flex flex-1 flex-wrap items-center gap-2">
                  <span id={`${id}-titel`} className={compact ? "text-title-sm text-on-surface" : "text-title-md text-on-surface"}>
                    {k.titel}
                  </span>
                  {k.label || aanbevolen ? (
                    <span className="inline-flex items-center gap-1 rounded-md border border-status-succes-rand bg-status-succes-vlak px-2 py-0.5 text-label-sm text-status-succes-tekst">
                      <CheckCircle2 size={12} aria-hidden="true" />
                      {k.label ?? "Aanbevolen"}
                    </span>
                  ) : null}
                  {k.ondertitel ? <span className="text-body-md text-on-surface-variant">{k.ondertitel}</span> : null}
                  {k.pillen ? <span className="ml-auto flex flex-wrap items-center gap-2">{k.pillen}</span> : null}
                </span>
              </span>
              <span id={`${id}-inhoud`} className="block pl-7 text-body-md text-on-surface-variant">
                {k.inhoud}
                {aanbevolen && k.aanbevolenUitleg ? (
                  <span className="mt-2 block text-body-sm text-status-succes-tekst">{k.aanbevolenUitleg}</span>
                ) : null}
                {k.vergelijking ? <span className="mt-2 block border-t border-outline-variant pt-2 text-body-sm text-on-surface">{k.vergelijking}</span> : null}
              </span>
              {k.uitgeschakeld && k.uitgeschakeldReden ? (
                <span id={`${id}-reden`} className="block pl-7 text-body-md font-medium text-on-surface">
                  {k.uitgeschakeldReden}
                </span>
              ) : null}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
