import { useId, type ReactNode } from "react";
import { leesDatum } from "../datum-invoer";
import { useDatumTekst } from "./useDatumTekst";
import { Datumveld } from "./Invoer";
import { Knop } from "./Knop";

/** Een voorinstelling die de aanroeper volledig aanlevert; het component rekent geen periode uit. */
export interface DatumbereikVoorinstelling {
  id: string;
  label: string;
  /** ISO-datum (`2026-01-01`). */
  van: string;
  /** ISO-datum (`2026-03-31`), tot en met. */
  tot: string;
}

export interface DatumbereikWaarde {
  /** ISO-datum of een lege tekst. */
  van: string;
  /** ISO-datum of een lege tekst; de dag zelf telt mee. */
  tot: string;
}

export interface DatumbereikProps {
  van: string;
  tot: string;
  onWijzig: (waarde: DatumbereikWaarde) => void;
  /** Legenda van de groep; standaard `Periode`. */
  label?: string;
  vanLabel?: string;
  totLabel?: string;
  /** ISO-grenzen voor beide velden. */
  min?: string;
  max?: string;
  /** Voorinstellingen als knoppen boven de velden; de waarden komen van de aanroeper. */
  voorinstellingen?: readonly DatumbereikVoorinstelling[];
  hulptekst?: ReactNode;
  /** Fout van buiten, bijvoorbeeld van de server; de eigen bereikcontrole staat bij het tweede veld. */
  fout?: string | null;
  uitgeschakeld?: boolean;
  className?: string;
}

const BEREIK_FOUT = "De einddatum ligt vóór de begindatum.";

/**
 * Twee vrije datums voor een periode (`van` en `tot en met`) met één gedeelde controle: de
 * einddatum mag niet vóór de begindatum liggen. De fout staat bij het tweede veld, zodat de
 * gebruiker hem leest op de plek waar de fout ontstaat. Beide velden zijn het bestaande
 * `Datumveld` met de vaste notatie `dd-mm-jjjj`; het contract naar de aanroeper is ISO.
 *
 * Voorinstellingen zijn volledige `{ van, tot }`-paren van de aanroeper. Het component rekent dus
 * nooit met een kalenderjaar of boekjaargrens; een administratie met een gebroken boekjaar levert
 * zelf de juiste datums. Op 320 px staan de velden onder elkaar, vanaf `sm` naast elkaar.
 */
export function Datumbereik({
  van,
  tot,
  onWijzig,
  label = "Periode",
  vanLabel = "Vanaf",
  totLabel = "Tot en met",
  min,
  max,
  voorinstellingen = [],
  hulptekst,
  fout,
  uitgeschakeld = false,
  className = "",
}: DatumbereikProps) {
  const id = useId();
  const hulpId = hulptekst ? `${id}-hulp` : null;
  const foutId = fout ? `${id}-fout` : null;
  const groepBeschrijving = [hulpId, foutId].filter(Boolean).join(" ") || undefined;
  const [vanTekst, setVanTekst] = useDatumTekst(van);
  const [totTekst, setTotTekst] = useDatumTekst(tot);

  const gelezenVan = leesDatum(vanTekst);
  const gelezenTot = leesDatum(totTekst);
  const bereikFout = gelezenVan.ok && gelezenTot.ok && gelezenTot.iso < gelezenVan.iso ? BEREIK_FOUT : null;

  const meld = (nieuweVan: string, nieuweTot: string) => {
    const gelezenNieuweVan = leesDatum(nieuweVan);
    const gelezenNieuweTot = leesDatum(nieuweTot);
    onWijzig({
      van: gelezenNieuweVan.ok ? gelezenNieuweVan.iso : "",
      tot: gelezenNieuweTot.ok ? gelezenNieuweTot.iso : "",
    });
  };

  return (
    <fieldset className={`min-w-0 border-0 p-0 ${className}`.trim()} disabled={uitgeschakeld}>
      <legend className="mb-1 text-title-md text-on-surface">{label}</legend>
      {hulptekst ? (
        <p id={hulpId ?? undefined} className="mb-3 text-body-sm text-on-surface-variant">
          {hulptekst}
        </p>
      ) : null}
      {voorinstellingen.length > 0 ? (
        <div role="group" aria-label="Voorinstellingen" className="mb-3 flex flex-wrap gap-2">
          {voorinstellingen.map((voorinstelling) => (
            <Knop
              key={voorinstelling.id}
              type="button"
              variant="secundair"
              gedrukt={van === voorinstelling.van && tot === voorinstelling.tot}
              disabled={uitgeschakeld}
              onClick={() => onWijzig({ van: voorinstelling.van, tot: voorinstelling.tot })}
            >
              {voorinstelling.label}
            </Knop>
          ))}
        </div>
      ) : null}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Datumveld
          label={vanLabel}
          waarde={vanTekst}
          onWijzig={(tekst) => {
            setVanTekst(tekst);
            meld(tekst, totTekst);
          }}
          min={min}
          max={max}
          hulptekst={hulptekst ? "" : undefined}
          aria-describedby={groepBeschrijving}
          className="min-w-0"
        />
        <Datumveld
          label={totLabel}
          waarde={totTekst}
          onWijzig={(tekst) => {
            setTotTekst(tekst);
            meld(vanTekst, tekst);
          }}
          min={min}
          max={max}
          fout={bereikFout}
          hulptekst={hulptekst ? "" : undefined}
          aria-describedby={groepBeschrijving}
          className="min-w-0"
        />
      </div>
      {fout ? (
        <p id={foutId ?? undefined} role="alert" className="mt-2 text-body-sm text-status-kritiek-tekst">
          {fout}
        </p>
      ) : null}
    </fieldset>
  );
}
