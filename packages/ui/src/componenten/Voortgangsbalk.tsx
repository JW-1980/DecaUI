import { useEffect, useState } from "react";
import { formatGrootte, formatPercentage } from "../format";
import { Knop } from "./Knop";

export interface VoortgangsbalkProps {
  /** Toegankelijke naam, bijv. "Downloadvoortgang". */
  label: string;
  /** 0–100, of `null` als het totaal nog niet bekend is (onbepaalde balk). */
  percentage: number | null;
  /** Voorgelezen waarde, bijv. "2,4 GB van 7,1 GB, 34%". */
  waardetekst?: string;
  /** "groot" (24 px) voor een balk die het scherm draagt, zoals de installatie. */
  grootte?: "normaal" | "groot";
  /** Streepjes op de gevulde balk; ze bewegen alleen als de gebruiker bewegingen toestaat. */
  streepjes?: boolean;
  /** "aandacht" (amber) voor een onderbroken voortgang. */
  toon?: "primair" | "aandacht";
  /** Aantal gelijke stappen; de balk krijgt dan markeringen op de grenzen. */
  stappen?: number;
  /** Eigen markeringsposities (0–100) op de balk. */
  markeringen?: readonly number[];
  /** Een schatting onder de balk, bijvoorbeeld "Nog ongeveer 2 minuten". */
  schatting?: string;
  /** Een annuleerknop naast de balk. */
  onAnnuleer?: () => void;
  annuleerLabel?: string;
}

/**
 * Voortgangsbalk met `role="progressbar"` en `aria-valuenow/min/max` (REVIEW B1). Zonder bekend
 * totaal ontbreekt `aria-valuenow`, zoals WAI-ARIA voorschrijft voor een onbepaalde voortgang.
 */
export function Voortgangsbalk({
  label,
  percentage,
  waardetekst,
  grootte = "normaal",
  streepjes = false,
  toon = "primair",
  stappen,
  markeringen,
  schatting,
  onAnnuleer,
  annuleerLabel = "Annuleren",
}: VoortgangsbalkProps) {
  const bekend = percentage !== null;
  const waarde = bekend ? Math.min(100, Math.max(0, percentage)) : null;
  const posities =
    markeringen ??
    (stappen && stappen > 1 ? Array.from({ length: stappen - 1 }, (_, i) => ((i + 1) * 100) / stappen) : []);
  return (
    <div>
      <div className="flex items-center gap-3">
        <div
          role="progressbar"
          aria-label={label}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={waarde ?? undefined}
          aria-valuetext={waardetekst}
          className={`relative ${grootte === "groot" ? "h-6" : "h-2.5"} w-full overflow-hidden rounded-full bg-surface-container-high`}
        >
          {waarde !== null ? (
            <div
              className={`h-full rounded-full transition-[width] duration-200 ${toon === "aandacht" ? "voortgang-vulling-aandacht" : "voortgang-vulling"} ${streepjes ? "voortgang-streepjes" : ""}`}
              style={{ width: `${waarde}%` }}
            />
          ) : (
            <div className="h-full w-1/3 animate-pulse rounded-full bg-primary-container/60" />
          )}
          {posities.map((positie, index) => (
            <span
              key={`${positie}-${index}`}
              aria-hidden="true"
              data-markering={positie}
              className="absolute inset-y-0 w-px bg-surface-container-lowest/80"
              style={{ left: `${Math.min(100, Math.max(0, positie))}%` }}
            />
          ))}
        </div>
        {onAnnuleer ? (
          <Knop variant="tekst" onClick={onAnnuleer} className="shrink-0">
            {annuleerLabel}
          </Knop>
        ) : null}
      </div>
      {schatting ? <p className="mt-1 text-body-sm text-on-surface-variant">{schatting}</p> : null}
    </div>
  );
}

export interface DownloadvoortgangProps {
  /** Toegankelijke naam van de balk, bijv. "Voortgang van de update". */
  label: string;
  /** Ontvangen bytes tot nu toe. */
  ontvangen: number;
  /** Totaal aantal bytes, of `null` als de bron dat niet meldt. */
  totaal: number | null;
  /** Een extra statusregel van de aanroeper, bijv. "De handtekening wordt gecontroleerd…". */
  status?: string;
  /** Na zoveel milliseconden zonder nieuwe bytes verschijnt `stilteTekst` (standaard 10 seconden). */
  stilteNaMs?: number;
  /** De tekst bij stilte; standaard "Nog bezig… er komt even niets binnen." */
  stilteTekst?: string;
  /** Zet de stiltetekst uit, bijv. als de download klaar is en alleen nog wordt gecontroleerd. */
  klaar?: boolean;
}

/** "2,4 MB van 7,1 MB (34%)", of "2,4 MB ontvangen" zolang het totaal onbekend is. */
export function downloadvoortgangTekst(ontvangen: number, totaal: number | null): { percentage: number | null; tekst: string } {
  if (totaal !== null && totaal > 0) {
    const percentage = Math.min(100, Math.floor((Math.min(ontvangen, totaal) * 100) / totaal));
    return { percentage, tekst: `${formatGrootte(ontvangen)} van ${formatGrootte(totaal)} (${formatPercentage(percentage)})` };
  }
  return { percentage: null, tekst: `${formatGrootte(ontvangen)} ontvangen` };
}

/**
 * Een download met balk, bytes en percentage, en een statusregel als er een tijd niets binnenkomt
 * (UPD-1; herbruikbaar voor elke download met voortgang). De bytes worden beleefd voorgelezen; de
 * stiltemelding is een `status`, zodat een schermlezer haar één keer meldt.
 */
export function Downloadvoortgang({ label, ontvangen, totaal, status, stilteNaMs = 10_000, stilteTekst = "Nog bezig… er komt even niets binnen.", klaar = false }: DownloadvoortgangProps) {
  // De stand waarbij de stilte begon; komen er nieuwe bytes, dan geldt de melding niet meer.
  const [stilBij, setStilBij] = useState<number | null>(null);
  useEffect(() => {
    if (klaar) return;
    const wekker = setTimeout(() => setStilBij(ontvangen), stilteNaMs);
    return () => clearTimeout(wekker);
  }, [ontvangen, stilteNaMs, klaar]);
  const stil = stilBij === ontvangen;
  const { percentage, tekst } = downloadvoortgangTekst(ontvangen, totaal);
  return (
    <div>
      <Voortgangsbalk label={label} percentage={percentage} waardetekst={tekst} />
      <p className="mt-2 text-body-md tabular-nums text-on-surface" aria-live="polite">
        {tekst}
      </p>
      {status ? <p className="mt-1 text-body-md text-on-surface-variant">{status}</p> : null}
      {stil && !klaar ? (
        <p className="mt-1 text-body-md text-status-aandacht-tekst" role="status">
          {stilteTekst}
        </p>
      ) : null}
    </div>
  );
}
