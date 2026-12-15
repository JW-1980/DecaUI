import { PRODUCT } from "../contracten";
import { Landmark, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import { SKIP_LINK_KLASSE } from "./PodiumSchil";

export type PodiumKaartBreedte = "smal" | "middel" | "breed" | "volledig";

export interface PodiumKaartPaginaProps {
  /** Inhoud op het gecentreerde `data-weergave="podium"`-vlak. */
  children: ReactNode;
  /** Productnaam in de zwevende merkbalk; standaard `PRODUCT.naam` ("Boekhouder 360"). */
  merkNaam?: string;
  /** Korte hoofdletter-ondertitel onder de productnaam in de merkbalk. */
  ondertitel?: string;
  /** Optioneel eigen pictogram links in de merkbalk; standaard het Boekhouder-merkicoon. */
  icoon?: ReactNode;
  /** Optionele acties rechts in de merkbalk (bijv. uitlogknop of terugkoppeling). */
  balkActies?: ReactNode;
  /** Breedte van het gecentreerde podiumvlak; standaard `"middel"`. */
  breedte?: PodiumKaartBreedte;
  /** Laat binnenruimte op het podium weg (voor tweekoloms-indelingen met een eigen scheidingslijn). */
  geenPadding?: boolean;
  /** Extra klassen op het `<main data-weergave="podium">`-element. */
  podiumKlasse?: string;
  /** Eigen statusbalk onderaan; standaard rendert `PodiumKaartPagina` een `data-weergave="statusbalk"`. */
  statusbalk?: ReactNode;
  /** Linkertekst of -onderdeel in de statusstrook onderaan. */
  statusLinks?: ReactNode;
  /** Rechtertekst of -onderdeel in de statusstrook onderaan. */
  statusRechts?: ReactNode;
  /** Toegankelijke naam van de statusstrook; standaard `"Statusbalk"`. */
  statusLabel?: string;
  /** Optionele `aria-labelledby` voor `<main>`. */
  "aria-labelledby"?: string;
  /** Optionele `aria-label` voor `<main>`. */
  "aria-label"?: string;
  /** Anker-id voor de skip-link en `<main>`; standaard `"hoofdinhoud"`. */
  hoofdId?: string;
  /** Tekst van de skip-link; standaard `"Direct naar hoofdinhoud"`. */
  skipTekst?: string;
}

const BREEDTE_KLASSE: Record<PodiumKaartBreedte, string> = {
  smal: "max-w-lg",
  middel: "max-w-2xl",
  breed: "max-w-4xl",
  volledig: "max-w-5xl",
};

/**
 * Losstaande Podium-pagina voor instap-, aanmeld-, herstel- en portaalkaarten (`DESIGN-PODIUM-1`,
 * goedgekeurd Stitch-referentieontwerp *Boekhouder 360 - Onboarding (Podium)*). Bestaat uit drie onderdelen
 * op de zachte `data-weergave="pagina"`-achtergrond:
 * 1. Zwevende merkbalk (`data-weergave="balk"`) met logo, productnaam, ondertitel en optionele actie;
 * 2. Gecentreerd podium (`<main data-weergave="podium">`) zonder blauwe kaart-accentstrepen;
 * 3. Rustige statusstrook (`data-weergave="statusbalk"`) onderaan.
 */
export function PodiumKaartPagina({
  children,
  merkNaam = PRODUCT.naam,
  ondertitel = PRODUCT.ondertitel,
  icoon,
  balkActies = null,
  breedte = "middel",
  geenPadding = false,
  podiumKlasse = "",
  statusbalk,
  statusLinks,
  statusRechts,
  statusLabel = "Statusbalk",
  "aria-labelledby": ariaLabelledBy,
  "aria-label": ariaLabel,
  hoofdId = "hoofdinhoud",
  skipTekst = "Direct naar hoofdinhoud",
}: PodiumKaartPaginaProps) {
  const standaardLinks =
    statusLinks !== undefined ? (
      statusLinks
    ) : (
      <span className="inline-flex items-center gap-1.5">
        <ShieldCheck size={14} aria-hidden="true" className="text-primary" />
        <span>Privacy gewaarborgd</span>
      </span>
    );
  const standaardRechts =
    statusRechts !== undefined ? statusRechts : <span>{PRODUCT.naam}</span>;

  return (
    <div
      data-weergave="pagina"
      data-podium-kaart=""
      className="flex min-h-dvh flex-col bg-surface text-on-surface print:min-h-0 print:block print:p-0"
    >
      <a href={`#${hoofdId}`} className={SKIP_LINK_KLASSE}>
        {skipTekst}
      </a>
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-4 py-4 sm:px-6 sm:py-6 print:max-w-none print:p-0">
        <header
          data-weergave="balk"
          className="flex min-h-[var(--spacing-bovenbalk)] flex-wrap items-center justify-between gap-x-3 gap-y-2 border border-outline-variant bg-surface-container-lowest px-4 py-2.5 sm:px-5 print:hidden"
        >
          <div className="flex min-w-0 items-center gap-3">
            {PRODUCT.logo && !icoon ? (
              <img src={PRODUCT.logo} alt="" aria-hidden="true" data-weergave="logo" className="size-9 shrink-0 rounded-xl object-contain" />
            ) : (
              <span
                aria-hidden="true"
                data-weergave="logo"
                className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary text-on-primary shadow-xs"
              >
                {icoon ?? <Landmark size={18} />}
              </span>
            )}
            <div className="min-w-0 leading-tight">
              <p className="truncate text-headline-sm text-on-surface">{merkNaam}</p>
              {ondertitel ? (
                <p className="truncate text-label-sm uppercase tracking-wider text-on-surface-variant">{ondertitel}</p>
              ) : null}
            </div>
          </div>
          {balkActies ? <div className="ml-auto flex flex-wrap items-center gap-2">{balkActies}</div> : null}
        </header>

        <div className="my-auto flex w-full justify-center print:my-0 print:block">
          <main
            id={hoofdId}
            tabIndex={-1}
            data-weergave="podium"
            aria-labelledby={ariaLabelledBy}
            aria-label={ariaLabel}
            className={`w-full outline-none ${BREEDTE_KLASSE[breedte]} ${
              geenPadding ? "" : "p-6 sm:p-8 md:p-10"
            } ${podiumKlasse}`.trim()}
          >
            {children}
          </main>
        </div>

        {statusbalk !== undefined ? (
          statusbalk
        ) : (
          <footer
            aria-label={statusLabel}
            data-weergave="statusbalk"
            className="mt-auto flex min-h-[var(--spacing-statusbalk)] flex-wrap items-center justify-between gap-x-4 gap-y-1 px-2 py-1 text-label-md text-on-surface-variant print:hidden"
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">{standaardLinks}</div>
            {standaardRechts ? <div className="flex flex-wrap items-center gap-x-3 gap-y-1">{standaardRechts}</div> : null}
          </footer>
        )}
      </div>
    </div>
  );
}
