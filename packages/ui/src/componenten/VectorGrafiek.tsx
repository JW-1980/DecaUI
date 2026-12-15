/** Semantische kleurtoon van een vectorelement op het scherm én in de afdruk. */
export type VectorToon = "primair" | "secundair" | "succes" | "aandacht" | "kritiek" | "neutraal";

export interface VectorSchaalProps {
  /**
   * Exacte decimale tekst of getal uit de boekhouding. Dit onderdeel gebruikt het getal uitsluitend
   * om de verhouding op de coördinatenas (0..200) te tekenen en telt of rondt nooit bedragen af (I1, I5).
   * Geef geen waarde door als het gegeven onbekend is; ongeldige tekst rendert niets (UI-spec §11.5).
   */
  waarde: string | number;
  /** De referentiewaarde (100% van de schaal, bijvoorbeeld het hoogste saldo of het sectietotaal). */
  referentie: string | number;
  /**
   * Optionele ondergrens (bijvoorbeeld het laagste negatieve saldo). Zodra het bereik onder nul komt,
   * tekent de schaal een scherpe nulas en loopt een negatieve waarde links van nul.
   */
  minimum?: string | number;
  /** Semantische toon; standaard `kritiek` bij een negatieve waarde en anders `primair`. */
  toon?: VectorToon;
  /**
   * Toegankelijke naam voor schermlezers (`role="img"` + `aria-label`). Laat alleen weg als
   * dezelfde verhouding direct ernaast al als volledige tekst of tabel voor schermlezers staat; het
   * element krijgt dan `aria-hidden="true"`.
   */
  label?: string;
  /** Hoogte van de schaalbalk. */
  hoogte?: "dun" | "normaal" | "dik";
  className?: string;
}

function naarEindigGetal(invoer: string | number): number | null {
  if (typeof invoer === "number") return Number.isFinite(invoer) ? invoer : null;
  const schoon = invoer.trim();
  if (!/^-?\d+(\.\d+)?$/.test(schoon)) return null;
  const getal = Number.parseFloat(schoon);
  return Number.isFinite(getal) ? getal : null;
}

const SCHAAL_HOOGTE: Record<NonNullable<VectorSchaalProps["hoogte"]>, string> = {
  dun: "h-1.5",
  normaal: "h-2",
  dik: "h-2.5",
};

/**
 * Schaalbare SVG-verhoudings- en saldoschaal met vast coördinatenstelsel (`viewBox="0 0 200 10"`),
 * niet-schalende lijndikte (`vectorEffect="non-scaling-stroke"`) en lichte omtrekweergave op papier
 * (`@media print`, maximaal 0,75 pt). Bevat geen externe grafiekbibliotheek.
 */
export function VectorSchaal({
  waarde,
  referentie,
  minimum,
  toon,
  label,
  hoogte = "normaal",
  className = "",
}: VectorSchaalProps) {
  const w = naarEindigGetal(waarde);
  if (w === null) return null;
  const ref = Math.abs(naarEindigGetal(referentie) ?? 0);
  const minInvoer = minimum !== undefined ? (naarEindigGetal(minimum) ?? 0) : 0;

  const laagste = Math.min(0, minInvoer, w);
  const hoogste = Math.max(0, ref, Math.abs(w));
  const bereik = hoogste - laagste;
  const gekozenToon: VectorToon = toon ?? (w < 0 ? "kritiek" : "primair");

  const minX = 0.5;
  const maxX = 199.5;
  const totaleBreedte = maxX - minX;
  const heeftNegatiefBereik = laagste < 0 && bereik > 0;
  const nulX = heeftNegatiefBereik ? minX + ((-laagste) / bereik) * totaleBreedte : minX;

  let balkX = nulX;
  let balkBreedte = 0;
  if (bereik > 0 && Math.abs(w) > 0) {
    if (heeftNegatiefBereik) {
      const doelX = Math.min(maxX, Math.max(minX, minX + ((w - laagste) / bereik) * totaleBreedte));
      const ruw = Math.abs(doelX - nulX);
      if (w >= 0) {
        balkX = nulX;
        balkBreedte = Math.min(maxX - nulX, Math.max(2, ruw));
      } else {
        balkBreedte = Math.min(nulX - minX, Math.max(2, ruw));
        balkX = nulX - balkBreedte;
      }
    } else if (w > 0) {
      const ruw = (w / bereik) * totaleBreedte;
      balkX = minX;
      balkBreedte = Math.min(totaleBreedte, Math.max(2, ruw));
    }
  }

  return (
    <svg
      data-vector-grafiek="schaal"
      viewBox="0 0 200 10"
      preserveAspectRatio="none"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : "true"}
      className={`block w-full select-none ${SCHAAL_HOOGTE[hoogte]} ${className}`.trim()}
    >
      {label ? <title>{label}</title> : null}
      <rect
        x="0.5"
        y="1.5"
        width="199"
        height="7"
        rx="1"
        ry="3.5"
        data-vector-spoor=""
        vectorEffect="non-scaling-stroke"
      />
      {balkBreedte > 0 ? (
        <rect
          x={balkX.toFixed(2)}
          y="1.5"
          width={balkBreedte.toFixed(2)}
          height="7"
          rx="1"
          ry="3.5"
          data-vector-vulling=""
          data-toon={gekozenToon}
          vectorEffect="non-scaling-stroke"
        />
      ) : null}
      {heeftNegatiefBereik ? (
        <line
          x1={nulX.toFixed(2)}
          y1="0.5"
          x2={nulX.toFixed(2)}
          y2="9.5"
          data-vector-as=""
          vectorEffect="non-scaling-stroke"
        />
      ) : null}
    </svg>
  );
}

export type VectorMarkeringSoort =
  | "rapport-lijn"
  | "sectie"
  | "sluitend"
  | "betalen"
  | "terugvragen"
  | "neutraal";

export interface VectorMarkeringProps {
  /** Welke financiële of rapportagemarkering getekend wordt. */
  soort: VectorMarkeringSoort;
  /** Optionele semantische toon; standaard volgt de toon uit `soort`. */
  toon?: VectorToon;
  /**
   * Toegankelijke naam voor schermlezers (`role="img"` + `aria-label`). Zonder `label` is
   * de markering puur ondersteunend bij naastliggende tekst (`aria-hidden="true"`).
   */
  label?: string;
  className?: string;
}

const STANDAARD_TOON: Record<VectorMarkeringSoort, VectorToon> = {
  "rapport-lijn": "primair",
  sectie: "primair",
  sluitend: "succes",
  betalen: "aandacht",
  terugvragen: "succes",
  neutraal: "neutraal",
};

/**
 * Scherp schaalbaar SVG-kenmerk voor financiële kaarten, saldocontroles en rapportkoppen. Elke lijn
 * draagt `vectorEffect="non-scaling-stroke"`, zodat randen scherp blijven van 100% tot 400% zoom en op
 * hoge-resolutie PDF- en printeruitvoer niet breder worden dan 0,75 pt.
 */
export function VectorMarkering({ soort, toon, label, className = "" }: VectorMarkeringProps) {
  const gekozenToon = toon ?? STANDAARD_TOON[soort];

  if (soort === "rapport-lijn") {
    return (
      <svg
        data-vector-grafiek="markering"
        data-markering-soort="rapport-lijn"
        viewBox="0 0 240 6"
        preserveAspectRatio="none"
        role={label ? "img" : undefined}
        aria-label={label}
        aria-hidden={label ? undefined : "true"}
        className={`block h-1.5 w-full select-none ${className}`.trim()}
      >
        {label ? <title>{label}</title> : null}
        <line
          x1="0"
          y1="1.5"
          x2="240"
          y2="1.5"
          data-vector-lijn=""
          data-toon={gekozenToon}
          vectorEffect="non-scaling-stroke"
        />
        <line
          x1="0"
          y1="4.5"
          x2="64"
          y2="4.5"
          data-vector-as=""
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    );
  }

  if (soort === "sectie") {
    return (
      <svg
        data-vector-grafiek="markering"
        data-markering-soort="sectie"
        viewBox="0 0 12 12"
        role={label ? "img" : undefined}
        aria-label={label}
        aria-hidden={label ? undefined : "true"}
        className={`inline-block size-3 shrink-0 select-none ${className}`.trim()}
      >
        {label ? <title>{label}</title> : null}
        <rect
          x="1.5"
          y="1.5"
          width="9"
          height="9"
          rx="2"
          data-vector-vulling=""
          data-toon={gekozenToon}
          vectorEffect="non-scaling-stroke"
        />
        <line
          x1="4"
          y1="6"
          x2="8"
          y2="6"
          data-vector-lijn=""
          data-toon={gekozenToon}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    );
  }

  return (
    <svg
      data-vector-grafiek="markering"
      data-markering-soort={soort}
      viewBox="0 0 20 20"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : "true"}
      className={`inline-block size-5 shrink-0 select-none ${className}`.trim()}
    >
      {label ? <title>{label}</title> : null}
      <circle
        cx="10"
        cy="10"
        r="8.25"
        data-vector-vulling=""
        data-toon={gekozenToon}
        vectorEffect="non-scaling-stroke"
      />
      {soort === "sluitend" ? (
        <path
          d="M6.3 10.3 L8.9 12.8 L13.9 7.5"
          fill="none"
          data-vector-lijn=""
          data-toon={gekozenToon}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      ) : soort === "betalen" ? (
        <path
          d="M7 13 L13 7 M8.5 7 H13 V11.5"
          fill="none"
          data-vector-lijn=""
          data-toon={gekozenToon}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      ) : soort === "terugvragen" ? (
        <path
          d="M13 7 L7 13 M11.5 13 H7 V8.5"
          fill="none"
          data-vector-lijn=""
          data-toon={gekozenToon}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      ) : (
        <line
          x1="6.5"
          y1="10"
          x2="13.5"
          y2="10"
          data-vector-lijn=""
          data-toon={gekozenToon}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      )}
    </svg>
  );
}
