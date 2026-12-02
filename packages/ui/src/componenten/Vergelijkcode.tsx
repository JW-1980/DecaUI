export interface VergelijkcodeProps {
  /** De code om te vergelijken, bijvoorbeeld 60 cijfers. Spaties en streepjes tellen niet mee. */
  code: string;
  /** Tekens per groep (standaard 5: 60 cijfers worden 12 groepen van 5). */
  groepGrootte?: number;
  /** Naam voor een schermlezer, bijvoorbeeld "Code van het andere apparaat". */
  label: string;
  className?: string;
}

/** De groepen van `groepGrootte` tekens; spaties en streepjes tellen niet mee. */
export function vergelijkcodeGroepen(code: string, groepGrootte = 5): string[] {
  const grootte = Number.isFinite(groepGrootte) ? Math.max(1, Math.floor(groepGrootte)) : 5;
  const schoon = code.replace(/[\s-]/g, "");
  const groepen: string[] = [];
  for (let i = 0; i < schoon.length; i += grootte) groepen.push(schoon.slice(i, i + grootte));
  return groepen;
}

/**
 * Een code die twee schermen met elkaar vergelijken: groot, in groepen en in een raster (breed drie rijen van vier,
 * smal zes rijen van twee), in het gewone lettertype met tabelcijfers zodat de cijfers onder elkaar staan. Het onderdeel
 * toont alleen; de code komt van de aanroeper. Voor een schermlezer is het één tekst met de groepen gescheiden door
 * spaties, onder de naam `label`; het raster zelf is verborgen voor de leesboom.
 */
export function Vergelijkcode({ code, groepGrootte = 5, label, className = "" }: VergelijkcodeProps) {
  const groepen = vergelijkcodeGroepen(code, groepGrootte);
  return (
    <div
      role="group"
      aria-label={label}
      data-vergelijkcode=""
      translate="no"
      className={`@container rounded-lg border border-outline-variant bg-surface-container-low p-4 sm:p-5 ${className}`.trim()}
    >
      <ol aria-hidden="true" className="m-0 grid list-none grid-cols-2 gap-x-4 gap-y-3 p-0 sm:grid-cols-4 sm:gap-x-6 sm:gap-y-4">
        {groepen.map((groep, i) => (
          <li key={i} data-groep="" className="select-all text-headline-md sm:text-[length:min(1.5rem,4.4cqw)] font-bold tabular-nums tracking-[0.12em] text-on-surface">
            {groep}
          </li>
        ))}
      </ol>
      <span className="sr-only">{groepen.join(" ")}</span>
    </div>
  );
}
