import { useEffect, useState } from "react";
import { immersieRolVoor, useImmersieVariant, type ImmersiefOptie } from "../animaties/immersie";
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
  /**
   * De balk is een capaciteitsmeter: hij toont een gebruikte hoeveelheid (opslag, uren van een budget), geen
   * taakvoortgang. Alleen een meter krijgt de aandacht van `voortgangsbalk·7`; de catalogus gebruikt de variant voor
   * *Opslag bonnetjes* (extra/voortgangsbalk.mjs r.93). Een taakbalk (import, download) blijft altijd primair.
   */
  meter?: boolean;
  /**
   * Waarschuwing onder een meter vanaf 90 %. Standaard neutraal ("Bijna vol."); het advies hoort bij de meter en komt
   * van de aanroeper (de catalogus, r.93, geeft het voorbeeld "Bijna vol: ruim oude scans op of breid uit." voor
   * *Opslag bonnetjes*).
   */
  bijnaVolTekst?: string;
  /**
   * Immersieve variant (keuze.json): standaard `voortgangsbalk·7` *Aandacht bij bijna vol*, alleen bij `meter`: vanaf
   * 90 % gaat de vulling vloeiend over naar de aandachtstoon, verschijnt de waarschuwing en zegt de voorgelezen waarde
   * ", bijna vol". `false` houdt de balk zonder variant.
   */
  immersief?: ImmersiefOptie;
}

/**
 * Standaardwaarschuwing van `voortgangsbalk·7`, zonder het teken ▲ ervoor. Neutraal, want de meter kan over elke
 * hoeveelheid gaan; het advies uit de catalogus (extra/voortgangsbalk.mjs r.93) gaat over scans en komt via
 * `bijnaVolTekst` (ontwerpreview ronde 2, N1).
 */
export const VOORTGANG_BIJNA_VOL_TEKST = "Bijna vol.";

/** Vanaf dit percentage krijgt de vulling van `voortgangsbalk·7` de aandachtstoon (extra/voortgangsbalk.mjs r.47). */
export const VOORTGANG_BIJNA_VOL = 90;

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
  meter = false,
  bijnaVolTekst = VOORTGANG_BIJNA_VOL_TEKST,
  immersief,
}: VoortgangsbalkProps) {
  const bekend = percentage !== null;
  const waarde = bekend ? Math.min(100, Math.max(0, percentage)) : null;
  const immersieVariant = useImmersieVariant("voortgangsbalk", immersief);
  // `voortgangsbalk·7` Aandacht bij bijna vol (tools/componenten/immersief/extra/voortgangsbalk.mjs r.11, r.21 en
  // r.47–49): alleen bij een meter met een bekende waarde in de primaire toon; een balk die al `aandacht` is, verandert
  // niet. De catalogus zet `aria-valuetext` op "<n>% gebruikt" en vanaf 90 % ", bijna vol" erachter (r.49).
  const aandachtAan = meter && bekend && toon === "primair" && immersieVariant === "voortgangsbalk·7";
  const bijnaVol = aandachtAan && waarde !== null && waarde >= VOORTGANG_BIJNA_VOL;
  const voorgelezen = aandachtAan && waarde !== null ? `${waardetekst ?? `${Math.round(waarde)}% gebruikt`}${bijnaVol ? ", bijna vol" : ""}` : waardetekst;
  const posities =
    markeringen ??
    (stappen && stappen > 1 ? Array.from({ length: stappen - 1 }, (_, i) => ((i + 1) * 100) / stappen) : []);
  return (
    <div
      data-immersief={aandachtAan ? immersieVariant : bekend ? "vulling" : "bezig"}
      data-im-rol={aandachtAan ? immersieRolVoor(immersieVariant) : undefined}
      data-bijna-vol={bijnaVol ? "" : undefined}
    >
      <div className="flex items-center gap-3">
        <div
          role="progressbar"
          aria-label={label}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={waarde ?? undefined}
          aria-valuetext={voorgelezen}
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
                  // Op het scherm ligt de HTML-vulling erover; zie tokens.css (`data-onder-html-vulling`).
                  data-onder-html-vulling=""
                  // Bijna vol: ook de vulling eronder in de aandachtstoon, zodat er geen primaire rand langs de
                  // aandachtslaag zichtbaar blijft.
                  data-toon={toon === "aandacht" || bijnaVol ? "aandacht" : "primair"}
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
              className={`pointer-events-none absolute inset-0 origin-left rounded-full transition-transform ${aandachtAan ? "duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)]" : "duration-200"} motion-reduce:transition-none [.animaties-uit_&]:transition-none print:hidden ${
                toon === "aandacht"
                  ? "voortgang-vulling-aandacht"
                  : streepjes
                    ? "voortgang-vulling"
                    : "voortgang-vulling bg-[linear-gradient(90deg,var(--immersie-accent-1),var(--immersie-accent-2))]"
              } ${streepjes ? "voortgang-streepjes" : ""}`}
              style={{ transform: `scaleX(${waarde / 100})` }}
            />
          ) : null}
          {aandachtAan && waarde !== null ? (
            // De aandachtstoon ligt als tweede laag over de vulling en vaagt in of uit (de catalogus laat de
            // achtergrondkleur overgaan; een kleurverloop kan niet overgaan, opacity wel). Zelfde maat en plek. De kleur
            // is vlak `status-aandacht-tekst`, zoals de catalogus (r.22), en haalt zo 3:1 tegen het spoor.
            <div
              aria-hidden="true"
              data-voortgang-aandacht=""
              className={`pointer-events-none absolute inset-0 origin-left rounded-full bg-status-aandacht-tekst ${streepjes ? "voortgang-streepjes" : ""} transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none [.animaties-uit_&]:transition-none print:hidden ${bijnaVol ? "opacity-100" : "opacity-0"}`}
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
      {aandachtAan ? (
        // De waarschuwing (r.23–24 en r.93): de regel houdt altijd zijn plek, zodat de inhoud eronder niet verspringt;
        // de tekst staat er alleen vanaf 90 % en wordt dan beleefd voorgelezen.
        <p data-voortgang-waarschuwing="" aria-live="polite" className="mt-1.5 min-h-5 text-body-sm font-semibold text-status-aandacht-tekst">
          {bijnaVol ? (
            <span className="inline-flex items-center gap-1.5">
              <span aria-hidden="true">▲</span>
              {bijnaVolTekst}
            </span>
          ) : null}
        </p>
      ) : null}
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
