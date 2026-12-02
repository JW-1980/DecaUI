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
  /** Huidige paginanummer; met `totaalPaginas` verschijnt "Pagina x van y" in de voet. */
  paginanummer?: number;
  totaalPaginas?: number;
  /** Herhaalt een compacte kop op elke afgedrukte pagina (best effort, via een vaste afdrukkop). */
  kopHerhalen?: boolean;
  /** Een watermerklaag binnen het rapport (bijvoorbeeld `Watermerk`). */
  watermerk?: ReactNode;
  children: ReactNode;
}

/**
 * Het blad van een rapport (UI-spec §5.5, ADR-0007): kop met rapportnaam, administratie, periode en
 * herkomst, de inhoud en een voettekst. Het component bevat zelf geen taal: alle zichtbare tekst komt
 * binnen via props, zodat de i18n-laag van de app de enige bron blijft (I10). De klasse
 * `rapportdocument` koppelt het blad aan de afdrukregels in apps/web/src/index.css.
 */
export function RapportContainer({ titel, subtitel, administratieLabel, administratie, bron, gegenereerdTekst, indelingTitel, indelingTekst, paginanummer, totaalPaginas, kopHerhalen = false, watermerk, children }: RapportContainerProps) {
  const paginaTekst =
    paginanummer !== undefined
      ? totaalPaginas !== undefined
        ? `Pagina ${paginanummer} van ${totaalPaginas}`
        : `Pagina ${paginanummer}`
      : null;
  return (
    <article
      aria-label={titel}
      data-kop-herhalen={kopHerhalen ? "" : undefined}
      className={`rapportdocument relative mx-auto w-full max-w-[210mm] rounded-lg border border-outline-variant bg-surface-container-lowest p-[12mm] text-[10pt] leading-snug text-on-surface print:max-w-none print:rounded-none print:border-0 print:p-0 ${
        kopHerhalen ? "print:pt-12" : ""
      }`}
    >
      {kopHerhalen ? (
        <div aria-hidden="true" className="hidden print:fixed print:inset-x-0 print:top-0 print:block print:border-b print:border-outline-variant print:bg-white print:px-2 print:py-1 print:text-[8pt] print:text-black">
          <span className="font-semibold">{titel}</span>
          <span className="float-right">{administratie}</span>
        </div>
      ) : null}
      {watermerk}
      <header className="border-b border-outline-variant pb-3">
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
      </header>
      <div className="mt-4 space-y-4">{children}</div>
      {indelingTitel || indelingTekst || paginaTekst ? (
        <footer className="mt-6 border-t border-outline-variant pt-2 text-[8.5pt] text-on-surface-variant">
          {indelingTitel ? <p className="font-semibold">{indelingTitel}</p> : null}
          {indelingTekst ? <p>{indelingTekst}</p> : null}
          {paginaTekst ? <p className="mt-1 text-right tabular-nums">{paginaTekst}</p> : null}
        </footer>
      ) : null}
    </article>
  );
}
