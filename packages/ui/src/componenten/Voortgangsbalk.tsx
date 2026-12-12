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
    <div data-immersief={bekend ? "vulling" : "bezig"}>
      <div className="flex items-center gap-3">
        <div
          role="progressbar"
          aria-label={label}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={waarde ?? undefined}
          aria-valuetext={waardetekst}
          className={`relative ${grootte === "groot" ? "h-6" : "h-2.5"} w-full overflow-hidden rounded-full`}
        >
          <svg
            aria-hidden="true"
            data-vector-grafiek="voortgang"
            viewBox="0 0 100 10"
            preserveAspectRatio="none"
            className="block h-full w-full select-none"
          >
            <rect
              x="0.5"
              y="0.5"
              width="99"
              height="9"
              rx="1"
              ry="4.5"
              data-vector-spoor=""
              vectorEffect="non-scaling-stroke"
            />
            {waarde !== null ? (
              waarde > 0 ? (
                <rect
                  x="0.5"
                  y="0.5"
                  width={((waarde / 100) * 99).toFixed(2)}
                  height="9"
                  rx="1"
                  ry="4.5"
                  data-vector-vulling=""
                  data-toon={toon === "aandacht" ? "aandacht" : "primair"}
                  vectorEffect="non-scaling-stroke"
                  className="transition-[width] duration-200 motion-reduce:transition-none"
                />
              ) : null
            ) : (
              <rect
                x="0.5"
                y="0.5"
                width="33"
                height="9"
                rx="1"
                ry="4.5"
                data-vector-vulling=""
                data-toon="primair"
                vectorEffect="non-scaling-stroke"
                className="animate-pulse motion-reduce:animate-none opacity-65"
              />
            )}
            {posities.map((positie, index) => {
              const x = (0.5 + (Math.min(100, Math.max(0, positie)) / 100) * 99).toFixed(2);
              return (
                <line
                  key={`${positie}-${index}`}
                  x1={x}
                  y1="0.5"
                  x2={x}
                  y2="9.5"
                  data-markering={positie}
                  data-vector-as=""
                  vectorEffect="non-scaling-stroke"
                />
              );
            })}
          </svg>
          {waarde !== null ? (
            <div
              aria-hidden="true"
              data-voortgang-vulling=""
              className={`pointer-events-none absolute inset-0 origin-left rounded-full transition-transform duration-200 motion-reduce:transition-none [.animaties-uit_&]:transition-none print:hidden ${
                toon === "aandacht"
                  ? "voortgang-vulling-aandacht"
                  : streepjes
                    ? "voortgang-vulling"
                    : "voortgang-vulling bg-[linear-gradient(90deg,var(--immersie-accent-1),var(--immersie-accent-2))]"
              } ${streepjes ? "voortgang-streepjes" : ""}`}
              style={{ transform: `scaleX(${waarde / 100})` }}
            />
          ) : null}
          {posities.map((positie, index) => (
            <span
              key={`scherm-${positie}-${index}`}
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 w-px bg-surface-container-lowest/80 print:hidden"
              style={{ left: `${Math.min(100, Math.max(0, positie))}%` }}
            />
          ))}
        </div>
        {onAnnuleer ? (
          <Knop variant="tekst" onClick={onAnnuleer} className="shrink-0 print:hidden">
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
