import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useTelAnimatie } from "../animaties/hooks";
import { formatBedragInValuta } from "../format";
import { kopieerNaarKlembord } from "../klembord";
import { Tip } from "../animaties/premium";

export interface BedragProps {
  /** Exacte decimale tekst uit de kern, bijv. `"1234.50"`. */
  waarde: string;
  /** `"altijd"` toont ook een plusteken (vergelijkingen). */
  teken?: "negatief" | "altijd";
  /**
   * `tekst`: in lopende tekst (Inter, tabulaire cijfers, D-3);
   * `kerncijfer` en `tabel`: monospace voor uitlijning (D-3 staat dat daar toe).
   */
  variant?: "tekst" | "kerncijfer" | "tabel";
  /**
   * Valutacode. `EUR` toont het euroteken; een vreemde valuta toont de code en nooit een euroteken
   * (D-5). Zonder waarde: `EUR`.
   */
  valuta?: string;
  /** Zet de valutacode vóór of na het getal (per land); standaard vóór. */
  valutapositie?: "voor" | "na";
  /** Tekst bij een lege waarde; standaard een streepje. Een ongeldige waarde blijft "—". */
  leeg?: string;
  /** Toont een kopieerknop die de exacte contractwaarde kopieert, niet de weergave. */
  kopieerbaar?: boolean;
  /** Toegankelijke naam van de kopieerknop; standaard "Bedrag kopiëren". */
  kopieerLabel?: string;
  /**
   * Debet- of creditkant (PODIUMNEXT-1, stijlgids §2): kleurt het bedrag met `--pn-debet`/`--pn-credit` in de
   * thema's met PodiumNext en zet er een tekstmarkering D of C achter (voor schermlezers "debet"/"credit"), zodat de
   * kant ook zonder kleur leesbaar is.
   */
  kant?: "debet" | "credit";
  className?: string;
}

const stijl = {
  tekst: "font-sans tabular-nums",
  kerncijfer: "font-mono text-numeric-stat tabular-nums",
  tabel: "font-mono text-numeric-table tabular-nums",
} as const;

/**
 * Een bedrag dat nooit afbreekt: teken, euroteken en getal zijn met harde spaties verbonden en
 * het element heeft `white-space: nowrap` (D-2).
 *
 * Een waarde die niet als exact decimaal te lezen is, toont een streepje in plaats van de hele
 * pagina te laten stuklopen: één verkeerd veld (een lege importwaarde, een bedrag in NL-notatie)
 * mag niet het enige foutscherm van de app opleveren. `formatBedrag` blijft streng voor wie hem
 * direct aanroept.
 */
export function Bedrag({
  waarde,
  teken = "negatief",
  variant = "tekst",
  valuta = "EUR",
  valutapositie = "voor",
  leeg = "—",
  kopieerbaar = false,
  kopieerLabel = "Bedrag kopiëren",
  kant,
  className = "",
}: BedragProps) {
  if (waarde.trim() === "") {
    return (
      <span className={`whitespace-nowrap text-on-surface-variant ${stijl[variant]} ${className}`.trim()} data-leeg="ja">
        {leeg}
      </span>
    );
  }
  if (variant === "kerncijfer") {
    return <TelBedrag waarde={waarde} teken={teken} valuta={valuta} positie={valutapositie} className={className} />;
  }
  const { tekst, ongeldig } = bedragTekst(waarde, teken, valuta, valutapositie);
  const bedrag = (
    <Tip tekst={ongeldig ? "Ongeldig bedrag" : undefined} className="inline"><span
      className={`whitespace-nowrap ${stijl[variant]} ${className}`.trim()}
      data-bedrag={waarde}
      data-kant={kant}
      data-valuta={valuta === "EUR" ? undefined : valuta}
      data-ongeldig={ongeldig ? "ja" : undefined}
      aria-label={ongeldig ? "Ongeldig bedrag" : undefined}
    >
      {tekst}
      {kant && !ongeldig ? (
        <>
          {/* Tekstmarkering naast de kleur (grafische review PODIUMNEXT-1): kleur is nooit de enige drager (WCAG 1.4.1). */}
          <span aria-hidden="true" data-kant-teken="" className="ml-1 font-sans text-label-sm font-semibold">
            {kant === "debet" ? "D" : "C"}
          </span>
          <span className="sr-only">{kant === "debet" ? " debet" : " credit"}</span>
        </>
      ) : null}
    </span></Tip>
  );
  if (!kopieerbaar) return bedrag;
  return (
    <span className="inline-flex items-center gap-1">
      {bedrag}
      <KopieerBedrag waarde={waarde} label={kopieerLabel} />
    </span>
  );
}

function KopieerBedrag({ waarde, label }: { waarde: string; label: string }) {
  const [stand, setStand] = useState<"rust" | "gelukt" | "fout">("rust");
  const terug = useRef<number | null>(null);
  useEffect(
    () => () => {
      if (terug.current !== null) window.clearTimeout(terug.current);
    },
    [],
  );
  return (
    <Tip tekst={label}><button
      type="button"
      aria-label={stand === "gelukt" ? `${label}: gekopieerd` : stand === "fout" ? `${label}: mislukt` : label}
      className="inline-flex size-11 items-center justify-center rounded text-on-surface-variant hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-secondary print:hidden"
      onClick={async () => {
        const gelukt = await kopieerNaarKlembord(waarde);
        setStand(gelukt ? "gelukt" : "fout");
        if (terug.current !== null) window.clearTimeout(terug.current);
        terug.current = window.setTimeout(() => setStand("rust"), 2000);
      }}
    >
      {stand === "gelukt" ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
      <span className="sr-only" aria-live="polite">
        {stand === "gelukt" ? "Gekopieerd" : stand === "fout" ? "Kopiëren mislukt" : ""}
      </span>
    </button></Tip>
  );
}

function bedragTekst(
  waarde: string,
  teken: "negatief" | "altijd",
  valuta: string,
  positie: "voor" | "na" = "voor",
): { tekst: string; ongeldig: boolean } {
  try {
    return { tekst: formatBedragInValuta(waarde, valuta, teken, positie), ongeldig: false };
  } catch {
    // Geen ruwe waarde in het log: die kan een bedrag of een naam bevatten.
    console.warn("Een bedrag met een ongeldige waarde wordt niet getoond.");
    return { tekst: "—", ongeldig: true };
  }
}

/**
 * Kerncijfer dat optelt naar zijn waarde (categorie `grafieken`, docs/ANIMATIES-FO.md). Alleen weergave:
 * BigInt op de decimale tekst, eindigt exact; `data-bedrag` en de schermlezer houden de echte waarde.
 */
function TelBedrag({
  waarde,
  teken,
  valuta,
  positie,
  className,
}: {
  waarde: string;
  teken: "negatief" | "altijd";
  valuta: string;
  positie: "voor" | "na";
  className: string;
}) {
  const getoond = useTelAnimatie(waarde);
  const { tekst, ongeldig } = bedragTekst(getoond, teken, valuta, positie);
  const doel = bedragTekst(waarde, teken, valuta, positie);
  return (
    <Tip tekst={ongeldig || doel.ongeldig ? "Ongeldig bedrag" : undefined} className="inline"><span
      className={`whitespace-nowrap ${stijl.kerncijfer} ${className}`}
      data-bedrag={waarde}
      data-valuta={valuta === "EUR" ? undefined : valuta}
      data-ongeldig={ongeldig || doel.ongeldig ? "ja" : undefined}
      aria-label={ongeldig || doel.ongeldig ? "Ongeldig bedrag" : getoond === waarde ? undefined : doel.tekst}
    >
      {tekst}
    </span></Tip>
  );
}
