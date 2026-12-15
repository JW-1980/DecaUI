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

// Kolommen van een korte code per aantal groepen (zie de JSDoc van `Vergelijkcode`).
const KORT_KOLOMMEN: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-2 @sm:grid-cols-3",
  4: "grid-cols-2 @lg:grid-cols-4",
};

/**
 * Een code die twee schermen met elkaar vergelijken: groot, in groepen en in een raster (breed drie rijen van vier,
 * smal zes rijen van twee), in het gewone lettertype met tabelcijfers zodat de cijfers onder elkaar staan. Het onderdeel
 * toont alleen; de code komt van de aanroeper. Voor een schermlezer is het één tekst met de groepen gescheiden door
 * spaties, onder de naam `label`; het raster zelf is verborgen voor de leesboom.
 *
 * Korte code (hoogstens vier groepen, bijvoorbeeld de controlecode `XXXX-XXXX` van de passkey-overdracht; PASSKEY-COMP-1
 * punt 5, ontwerpreview G55): alle groepen naast elkaar en een vast groot formaat (`text-headline-lg`, 28 px). De
 * kolommen volgen de breedte van het blok (container-queries), niet die van het venster; langere codes houden het
 * raster van twee/vier kolommen ongewijzigd. Drempels (review F24 punt 9, gemeten in de catalogusspiegel): drie groepen
 * naast elkaar vanaf een vak van 24rem (nodig ongeveer 327 px), vier groepen vanaf 32rem (nodig ongeveer 442 px); daaronder
 * twee kolommen, met een kleinere tussenruimte en opvulling op een smalle telefoon zodat twee groepen op 320 px passen.
 */
export function Vergelijkcode({ code, groepGrootte = 5, label, className = "" }: VergelijkcodeProps) {
  const groepen = vergelijkcodeGroepen(code, groepGrootte);
  const kort = groepen.length > 0 && groepen.length <= 4;
  return (
    <div
      role="group"
      aria-label={label}
      data-vergelijkcode=""
      translate="no"
      className={`@container rounded-lg border border-outline-variant bg-surface-container-low p-3 min-[400px]:p-4 sm:p-5 ${className}`.trim()}
    >
      <ol
        aria-hidden="true"
        data-kort={kort ? "" : undefined}
        className={
          kort
            ? `m-0 grid w-max max-w-full list-none justify-start gap-x-3 gap-y-3 p-0 @xs:gap-x-6 ${KORT_KOLOMMEN[groepen.length]}`
            : "m-0 grid list-none grid-cols-2 gap-x-4 gap-y-3 p-0 sm:grid-cols-4 sm:gap-x-6 sm:gap-y-4"
        }
      >
        {groepen.map((groep, i) => (
          <li
            key={i}
            data-groep=""
            className={
              kort
                ? "select-all whitespace-nowrap text-headline-lg font-bold tabular-nums tracking-[0.12em] text-on-surface"
                : "select-all text-headline-md sm:text-[length:min(1.5rem,4.4cqw)] font-bold tabular-nums tracking-[0.12em] text-on-surface"
            }
          >
            {groep}
          </li>
        ))}
      </ol>
      <span className="sr-only">{groepen.join(" ")}</span>
    </div>
  );
}
