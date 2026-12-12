import type { ReactNode } from "react";

export interface RapportContainerProps {
  /** Titel van het rapport, bijv. "Balans". */
  titel: string;
  /** Periode of peildatum onder de titel, bijv. "Per 31 december 2026". */
  subtitel?: string;
  /** Label vóór de administratienaam (de aanroeper geeft de vertaalde tekst, bijv. "Administratie"). */
  administratieLabel: string;
  /** Naam van de administratie. */
  administratie: string;
  /** Herkomst van de cijfers, bijv. "8 boekingen". */
  bron?: string;
  /** Volledige, al vertaalde tekst "Gegenereerd op …" (zonder slotpunt). */
  gegenereerdTekst?: string;
  /** Titel van de voettekst (de indeling van het rapport). */
  indelingTitel?: string;
  /** Tekst van de voettekst. */
  indelingTekst?: string;
  /** Optionele gelokaliseerde paginatelling (bijv. "Page 1 of 3"); krijgt voorrang op `paginanummer`/`totaalPaginas`. */
  paginaTekst?: string;
  /** Huidige paginanummer; met `totaalPaginas` verschijnt "Pagina x van y" in de voet. */
  paginanummer?: number;
  totaalPaginas?: number;
  /** Herhaalt een compacte kop op elke afgedrukte pagina (best effort, via een vaste afdrukkop). */
  kopHerhalen?: boolean;
  /** Liggende A4-weergave (`297mm` in plaats van `210mm`) voor brede tabellen. */
  liggend?: boolean;
  /** Een watermerklaag binnen het rapport (bijvoorbeeld `Watermerk`). */
  watermerk?: ReactNode;
  children: ReactNode;
}

function RapportVectorLijn({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      data-rapport-lijn=""
      data-vector-indicator="rapportlijn"
      viewBox="0 0 600 2"
      preserveAspectRatio="none"
      className={`block h-px w-full text-outline-variant print:text-on-surface ${className}`.trim()}
    >
      <line x1="0" y1="1" x2="600" y2="1" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/**
 * Het blad van een rapport (UI-spec §5.5, ADR-0007): kop met rapportnaam, administratie, periode en
 * herkomst, de inhoud en een voettekst. Het component bevat zelf geen taal: alle zichtbare tekst komt
 * binnen via props, zodat de i18n-laag van de app de enige bron blijft (I10). De klasse
 * `rapportdocument` en `data-rapport-vector` koppelen het blad aan de vector- en afdrukregels in
 * `packages/ui/src/tokens.css` en `apps/web/src/index.css`.
 */
export function RapportContainer({ titel, subtitel, administratieLabel, administratie, bron, gegenereerdTekst, indelingTitel, indelingTekst, paginaTekst, paginanummer, totaalPaginas, kopHerhalen = false, liggend = false, watermerk, children }: RapportContainerProps) {
  const effectievePaginaTekst =
    paginaTekst ??
    (paginanummer !== undefined
      ? totaalPaginas !== undefined
        ? `Pagina ${paginanummer} van ${totaalPaginas}`
        : `Pagina ${paginanummer}`
      : null);
  return (
    <article
      aria-label={titel}
      data-rapport-vector=""
      data-kop-herhalen={kopHerhalen ? "" : undefined}
      className={`rapportdocument relative mx-auto w-full ${liggend ? "max-w-[297mm]" : "max-w-[210mm]"} rounded-lg border border-outline-variant bg-surface-container-lowest p-[12mm] text-[10pt] leading-snug text-on-surface print:max-w-none print:rounded-none print:border-0 print:bg-white print:p-0 print:shadow-none ${
        kopHerhalen ? "print:pt-12" : ""
      }`}
    >
      {kopHerhalen ? (
        <div aria-hidden="true" className="hidden print:fixed print:inset-x-0 print:top-0 print:block print:bg-white print:px-2 print:pt-1 print:text-[8pt] print:text-black">
          <div className="flex items-baseline justify-between gap-4 pb-1">
            <span className="font-semibold">{titel}</span>
            <span>{administratie}</span>
          </div>
          <RapportVectorLijn />
        </div>
      ) : null}
      {watermerk}
      <header className="pb-3">
        <p className="text-[9pt] uppercase tracking-wider text-on-surface-variant">
          {administratieLabel}: {administratie}
        </p>
        <h2 className="mt-1 text-[18pt] font-semibold">{titel}</h2>
        {subtitel ? <p className="mt-1 text-[11pt]">{subtitel}</p> : null}
        {bron || gegenereerdTekst ? (
          <p className="mt-2 text-[8.5pt] text-on-surface-variant">
            {bron ? `${bron}. ` : ""}
            {gegenereerdTekst ? `${gegenereerdTekst}.` : ""}
          </p>
        ) : null}
        <RapportVectorLijn className="mt-3" />
      </header>
      <div className="mt-4 space-y-4">{children}</div>
      {indelingTitel || indelingTekst || effectievePaginaTekst ? (
        <footer className="mt-6 text-[8.5pt] text-on-surface-variant">
          <RapportVectorLijn className="mb-2" />
          {indelingTitel ? <p className="font-semibold">{indelingTitel}</p> : null}
          {indelingTekst ? <p>{indelingTekst}</p> : null}
          {effectievePaginaTekst ? <p className="mt-1 text-right tabular-nums">{effectievePaginaTekst}</p> : null}
        </footer>
      ) : null}
    </article>
  );
}
