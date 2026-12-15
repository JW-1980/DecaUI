import { useRef, useState, type FocusEvent, type KeyboardEvent, type ReactNode } from "react";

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

/**
 * R5-2 (PODIUMNEXT-1): een voorbeelddatum (`23-11-2026`) of het patroon `dd-mm-jjjj` breekt nooit over twee regels.
 * De tekst blijft gelijk (ook voor schermlezers en tests); alleen de afbreking verandert.
 */
export function metHeleDatums(inhoud: ReactNode): ReactNode {
  if (typeof inhoud !== "string") return inhoud;
  const delen = inhoud.split(/(\d{1,2}-\d{1,2}-\d{4}|dd-mm-jjjj)/);
  if (delen.length === 1) return inhoud;
  return delen.map((deel, i) =>
    i % 2 === 1 ? (
      <span key={i} className="whitespace-nowrap">
        {deel}
      </span>
    ) : (
      deel
    ),
  );
}

/** De badge in de labelregel van een ongeldig veld. */
export function VeldFoutBadge({ fout }: { fout?: string | null }) {
  if (!fout) return null;
  // `-my-0.5`: de badge maakt de labelregel niet hoger, zodat een veld met fout op één lijn blijft met zijn buren.
  return (
    <span data-veldfout-badge="" className="-my-0.5 shrink-0 whitespace-nowrap rounded-full bg-status-kritiek-vlak px-2 py-0.5 text-label-sm font-medium tracking-normal text-status-kritiek-tekst">
      Ongeldige invoer
    </span>
  );
}

/**
 * De foutmelding onder een veld blijft altijd zichtbaar (bestaande werkwijze). Daarnaast opent
 * de knop naast de melding een popover met dezelfde uitleg in gewone taal. De popover is met
 * toetsenbord en aanwijzer te bedienen; Escape sluit hem en zet de focus terug op de knop.
 *
 * Het ?-knopje is een gecentreerd 24px-pictogram (`size-6`) met een ring voor hover en focus; de focusring
 * hoort dus bij het pictogram, niet bij een groter doel (F27, F-C3). De ring ligt binnen de knop (`-outline-offset-2`):
 * met een ring buiten de knop zou hij 4px over de onderrand van het veld erboven vallen (gemeten 09-12-2026, B4). Het klikdoel is breder dan het pictogram
 * (`before:-inset-x-2`: 40px breed, 24px hoog) en valt nooit buiten de eigen rij of in een volgend veld.
 * Berekening, in px ten opzichte van de bovenkant van de foutregel (16px hoog, `text-body-sm`; de rij staat
 * `mt-1` = 4px onder het veld, de onderrand van het veld ligt dus op y = -4): de knop heeft `-mt-1` en
 * `-mb-1`, dus hij loopt van y = -4 tot y = 20 en de rij blijft 16px hoog (24 - 4 - 4 = 16). Overlap met het
 * veld erboven: 0px. Onder de rij steekt het doel 4px uit (y = 16..20); tussen twee velden staat minstens
 * `gap-4` = 16px, dus het label van het volgende veld ligt minstens 12px onder de rand van het doel: overlap 0px.
 * Horizontaal staat de knop met `mx-2` in de rij en reikt het doel via `before:-inset-x-2` precies tot de
 * eigen marge, dus niet over de foutmelding. De eerdere 44px-hoge strook (`-mb-7`) reikte 24px onder de rij en
 * kon bij een kleinere tussenruimte (8px) het volgende label afdekken; dat is bewust opgegeven. Het doel
 * haalt daarmee WCAG 2.2 criterium 2.5.8 (minimaal 24 x 24px) maar niet de 44px van de eigen richtlijn (AAA 2.5.5);
 * de uitlegknop is een extra, geen enige route naar de melding (die blijft altijd zichtbaar).
 *
 * `id` is het id van het invoerveld; de melding krijgt `${id}-fout`, zodat `aria-describedby`
 * van het veld blijft werken.
 */
export function VeldFout({
  id,
  fout,
  hulp,
  uitlegTabbaar = true,
}: {
  id: string;
  fout: string;
  /**
   * De hulptekst van het veld die bij een fout niet meer onder het veld staat (F27, F-C1): ze staat dan
   * in de uitleg-popover onder *Hulp bij dit veld*, zodat onafhankelijke informatie niet verdwijnt.
   */
  hulp?: ReactNode;
  /** Zet op `false` bij een tijdelijke fout die bij blur van het veld direct verdwijnt, zodat Tab niet op een verdwijnende knop landt. */
  uitlegTabbaar?: boolean;
}) {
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
    if (uitlegTabbaar) knopRef.current?.focus();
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
        <span>{metHeleDatums(fout)}</span>
      </p>
      <button
        ref={knopRef}
        type="button"
        tabIndex={uitlegTabbaar ? undefined : -1}
        aria-label="Uitleg bij deze fout"
        aria-describedby={open ? `${id}-fout ${popoverId}` : `${id}-fout`}
        aria-expanded={open}
        aria-controls={open ? popoverId : undefined}
        className="group/uitleg relative -mb-1 -mt-1 mx-2 inline-flex size-6 shrink-0 items-center justify-center rounded-full border-0 bg-transparent p-0 text-status-kritiek-tekst before:absolute before:-inset-x-2 before:inset-y-0 before:content-[''] hover:bg-status-kritiek-vlak focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-secondary"
        onMouseDown={uitlegTabbaar ? undefined : (event) => event.preventDefault()}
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
          tabIndex={uitlegTabbaar ? 0 : -1}
          onMouseDown={uitlegTabbaar ? undefined : (event) => event.preventDefault()}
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
            {hulp ? (
              <div className="mt-2 text-body-sm text-on-surface-variant" data-veldfout-hulp="">
                <p className="font-medium text-on-surface">Hulp bij dit veld</p>
                <div className="mt-0.5">{hulp}</div>
              </div>
            ) : null}
            <p className="mt-2 text-body-sm text-on-surface-variant">
              Pas de invoer aan en probeer het opnieuw. De melding blijft ook onder het veld staan.
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
