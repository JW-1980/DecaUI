import { useRef, useState, type FocusEvent, type KeyboardEvent } from "react";

const foutIcoon = (
  <svg viewBox="0 0 20 20" aria-hidden="true" className="size-4 shrink-0" fill="currentColor">
    <path d="M10 1.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17Zm0 3a1 1 0 0 1 1 1v5a1 1 0 1 1-2 0v-5a1 1 0 0 1 1-1Zm0 11a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Z" />
  </svg>
);

const uitlegIcoon = (
  <svg viewBox="0 0 20 20" aria-hidden="true" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8">
    <circle cx="10" cy="10" r="7.5" />
    <path d="M8 7.4a2.2 2.2 0 1 1 2.9 2.1c-.6.2-.9.7-.9 1.3v.5" strokeLinecap="round" />
    <circle cx="10" cy="14.1" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

/** De badge in de labelregel van een ongeldig veld. */
export function VeldFoutBadge({ fout }: { fout?: string | null }) {
  if (!fout) return null;
  return (
    <span className="shrink-0 whitespace-nowrap rounded-full bg-status-kritiek-vlak px-2 py-0.5 text-label-sm font-medium text-status-kritiek-tekst">
      Ongeldige invoer
    </span>
  );
}

/**
 * De foutmelding onder een veld blijft altijd zichtbaar (bestaande werkwijze). Daarnaast opent
 * de knop naast de melding een popover met dezelfde uitleg in gewone taal. De popover is met
 * toetsenbord en aanwijzer te bedienen; Escape sluit hem en zet de focus terug op de knop.
 *
 * `id` is het id van het invoerveld; de melding krijgt `${id}-fout`, zodat `aria-describedby`
 * van het veld blijft werken.
 */
export function VeldFout({ id, fout }: { id: string; fout: string }) {
  const [open, setOpen] = useState(false);
  const [boven, setBoven] = useState(false);
  const knopRef = useRef<HTMLButtonElement>(null);
  const popoverId = `${id}-uitleg`;

  // Op een smal scherm staat de uitleg in de normale stroom (CSS `max-sm:static`), zodat hij de
  // volgende formulierrij nooit afdekt. Op een breed scherm met te weinig ruimte onder de knop
  // klapt hij naar boven; past hij daar ook niet, dan begrenst `max-height` hem met eigen scroll.
  // De plaatsing bepalen we bij het openen, niet in een effect: zo blijft de eerste render gelijk
  // en voorkomt de component een extra rendercyclus.
  function openUitleg() {
    const knop = knopRef.current;
    const mobiel = typeof window.matchMedia === "function" && window.matchMedia("(max-width: 639px)").matches;
    if (!knop || mobiel) {
      setBoven(false);
    } else {
      setBoven(window.innerHeight - knop.getBoundingClientRect().bottom < 340);
    }
    setOpen(true);
  }

  function sluit() {
    setOpen(false);
    knopRef.current?.focus();
  }

  function bijToets(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Escape" || !open) return;
    // De popover is geen modaal venster: alleen deze uitleg sluit, de rest van het scherm blijft.
    event.stopPropagation();
    sluit();
  }

  return (
    <div className="relative mt-1 flex flex-wrap items-start gap-1" onMouseLeave={() => setOpen(false)} onKeyDown={bijToets}>
      <p id={`${id}-fout`} className="flex min-w-0 flex-1 items-start gap-1 text-body-sm text-status-kritiek-tekst" role="alert">
        <span className="mt-0.5">{foutIcoon}</span>
        <span>{fout}</span>
      </p>
      <button
        ref={knopRef}
        type="button"
        aria-label="Uitleg bij deze fout"
        aria-describedby={open ? `${id}-fout ${popoverId}` : `${id}-fout`}
        aria-expanded={open}
        aria-controls={open ? popoverId : undefined}
        className="-m-2 inline-flex size-11 shrink-0 items-center justify-center rounded-full border-0 bg-transparent p-0 text-status-kritiek-tekst hover:bg-status-kritiek-vlak focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
        onMouseEnter={openUitleg}
        onFocus={openUitleg}
        onBlur={(event: FocusEvent<HTMLButtonElement>) => {
          if (!event.currentTarget.parentElement?.contains(event.relatedTarget as Node | null)) setOpen(false);
        }}
        onClick={openUitleg}
      >
        {uitlegIcoon}
      </button>

      {open ? (
        <div
          id={popoverId}
          role="group"
          aria-label="Uitleg bij deze fout"
          tabIndex={0}
          className={`absolute right-0 z-30 max-h-[min(20rem,70vh)] w-80 max-w-[min(22rem,90vw)] overflow-auto max-sm:static max-sm:order-last max-sm:mt-2 max-sm:max-h-none max-sm:w-full max-sm:max-w-none max-sm:basis-full max-sm:overflow-visible ${
            boven ? "bottom-full pb-3" : "top-full pt-3"
          } max-sm:pt-0`}
        >
          <div className="relative rounded-lg border border-outline bg-surface-container-low p-3 text-on-surface shadow-lg">
            <span
              aria-hidden="true"
              className={`absolute right-10 size-3 rotate-45 border-outline bg-surface-container-low ${
                boven ? "-bottom-1.5 border-b border-r" : "-top-1.5 border-l border-t"
              } max-sm:-top-1.5 max-sm:border-b-0 max-sm:border-r-0 max-sm:border-l max-sm:border-t`}
            />
            <p className="flex items-start gap-2 text-body-md font-medium">
              <span className="mt-0.5 text-status-kritiek-tekst">{foutIcoon}</span>
              Controleer dit veld
            </p>
            <p className="mt-1 text-body-md">{fout}</p>
            <p className="mt-2 text-body-sm text-on-surface-variant">
              Pas de invoer aan en probeer het opnieuw. De melding blijft ook onder het veld staan.
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
