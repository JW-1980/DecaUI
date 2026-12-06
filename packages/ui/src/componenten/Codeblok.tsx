import { Check, Copy, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { kopieerNaarKlembord } from "../klembord";
import { Knop } from "./Knop";

export interface CodeblokProps {
  /** De exacte code; dit is wat de kopieerknop op het klembord zet, nooit de weergave. */
  code: string;
  /** Naam voor een schermlezer en voor de kopieerknop, bijvoorbeeld "Herstelcode". */
  label: string;
  /** Alleen de weergave, bijvoorbeeld met spaties in groepen; het klembord krijgt altijd `code`. */
  weergave?: string;
  /**
   * Compact: de kopieerknop is een vierkante pictogramknop (voor een lijst met codes). Standaard staat
   * er een tekstknop naast de code.
   */
  compact?: boolean;
  /** Grotere letters, voor een code die de gebruiker moet overtikken of bewaren. */
  groot?: boolean;
  /** Tekst van de knop; standaard "Kopiëren". */
  kopieerTekst?: string;
  /** Tekst na een geslaagde of mislukte kopie; standaard "Gekopieerd" en "Kopiëren mislukt". */
  gekopieerdTekst?: string;
  kopieerFoutTekst?: string;
  className?: string;
  /** Test- en koppelanker op het codevak zelf. */
  "data-testid"?: string;
}

type Stand = "rust" | "gelukt" | "fout";

/**
 * Een code in vaste-breedteletter met een kopieerknop, bijvoorbeeld een herstelcode of een koppelcode. Het
 * codevak is met één klik of tik te selecteren (`select-all`) en blijft leesbaar als het klembord niet
 * beschikbaar is. De uitkomst van het kopiëren is eerlijk: "Gekopieerd" alleen als het gelukt is, anders
 * "Kopiëren mislukt", zichtbaar in de knop en uitgesproken via een statusregio. Het component toont en
 * kopieert alleen; de code komt van de aanroeper en wordt nooit verzonden of opgeslagen.
 */
export function Codeblok({
  code,
  label,
  weergave,
  compact = false,
  groot = false,
  kopieerTekst = "Kopiëren",
  gekopieerdTekst = "Gekopieerd",
  kopieerFoutTekst = "Kopiëren mislukt",
  className = "",
  "data-testid": testId,
}: CodeblokProps) {
  const [stand, setStand] = useState<Stand>("rust");
  const terug = useRef<number | null>(null);
  const gemount = useRef(true);

  // `gemount` moet in de effect-body weer waar worden: React StrictMode (en Offscreen) voert de cleanup uit
  // en daarna de effect opnieuw, op dezelfde component die dus nog gemount is.
  useEffect(() => {
    gemount.current = true;
    return () => {
      gemount.current = false;
      if (terug.current !== null) window.clearTimeout(terug.current);
    };
  }, []);

  async function kopieer() {
    const gelukt = await kopieerNaarKlembord(code);
    if (!gemount.current) return;
    setStand(gelukt ? "gelukt" : "fout");
    if (terug.current !== null) window.clearTimeout(terug.current);
    terug.current = window.setTimeout(() => setStand("rust"), 2000);
  }

  const knopNaam =
    stand === "gelukt" ? `${label}: ${gekopieerdTekst}` : stand === "fout" ? `${label}: ${kopieerFoutTekst}` : `${label} kopiëren`;
  const icoon = stand === "gelukt" ? <Check size={16} aria-hidden="true" /> : stand === "fout" ? <X size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />;
  // De regel breekt alleen op een groepsgrens (na een streepje of een spatie): `overflow-wrap:break-word` breekt
  // pas midden in een groep als die groep zelf breder is dan de regel; `break-all` deed dat wel altijd.
  const fout = stand === "fout";
  const knopTekst = stand === "gelukt" ? gekopieerdTekst : stand === "fout" ? kopieerFoutTekst : kopieerTekst;

  return (
    <div
      role="group"
      aria-label={label}
      data-codeblok=""
      className={`flex ${groot ? "flex-col items-start sm:flex-row sm:flex-wrap sm:items-center" : "flex-wrap items-center"} gap-2 rounded-md border border-outline-variant bg-surface-container-low px-3 py-2 ${className}`.trim()}
    >
      <code
        translate="no"
        data-testid={testId}
        className={`min-w-0 select-all font-mono [overflow-wrap:break-word] tabular-nums text-on-surface ${groot ? "w-full text-title-lg tracking-[0.12em] sm:w-auto sm:flex-1" : "flex-1 text-body-md"}`}
      >
        {weergave ?? code}
      </code>
      {compact ? (
        <>
          {fout ? (
            <span aria-hidden="true" data-codeblok-fout="" className="text-body-sm text-status-kritiek-tekst">
              {kopieerFoutTekst}
            </span>
          ) : null}
          <Knop
            variant="tekst"
            alleenIcoon
            icoon={icoon}
            aria-label={knopNaam}
            disabled={code === ""}
            className={fout ? "text-status-kritiek-tekst" : ""}
            onClick={() => void kopieer()}
          />
        </>
      ) : (
        <Knop
          variant="secundair"
          icoon={icoon}
          aria-label={knopNaam}
          disabled={code === ""}
          className={fout ? "text-status-kritiek-tekst" : ""}
          onClick={() => void kopieer()}
        >
          {knopTekst}
        </Knop>
      )}
      <span role="status" className="sr-only">
        {stand === "gelukt" ? `${label}: ${gekopieerdTekst}` : fout ? `${label}: ${kopieerFoutTekst}` : ""}
      </span>
    </div>
  );
}
