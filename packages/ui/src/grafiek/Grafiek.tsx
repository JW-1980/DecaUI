import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { bouwOptie, formatWaarde, GRAFIEKSOORT_LABEL, is3d, type GrafiekBand, type GrafiekEenheid, type GrafiekGegevens, type GrafiekSoort, type GrafiekSoort3D } from "./optie";
import { laadMotor, type GrafiekInstantie, type GrafiekMotor } from "./laden";

export type GrafiekBeweging = "statisch" | "bewegend";

export interface GrafiekVergelijking {
  /** Naam in de legenda, bijvoorbeeld "Vorig jaar". */
  naam: string;
  /** Eén decimale tekst per categorie. */
  waarden: (string | null)[];
}

export interface GrafiekProps {
  soort: GrafiekSoort;
  gegevens: GrafiekGegevens;
  /** Toegankelijke naam van de grafiek. */
  titel: string;
  eenheid?: GrafiekEenheid;
  /** Kleur per reeks- of categoriesleutel (`cat:<naam>` voor een categorie). */
  kleuren?: Readonly<Record<string, string>>;
  /** Bewegend bij laden; de app-schakelaar "animaties uit" wint altijd. */
  beweging?: GrafiekBeweging;
  hoogte?: number;
  meterMaximum?: string;
  /** Klik op een punt: de categorie (drill naar de bron). */
  onKies?: (categorie: string) => void;
  /** Een extra vergelijkingsreeks met een eigen legenda-entry. */
  vergelijking?: GrafiekVergelijking;
  /** Zoomt in lange reeksen met een schuifbalk en het muiswiel. */
  zoom?: boolean;
  /** Toont knoppen om de grafiek als PNG en de cijfers als CSV te bewaren. */
  exporteren?: boolean;
  /**
   * Een zacht gevuld vlak tussen twee reeksen (onzekerheidsband), alleen bij lijn, vlak en
   * combinatie. Beide reeksen blijven als lijn en in de tabel staan.
   */
  band?: GrafiekBand;
  /** Alleen tests: een eigen motor in plaats van ECharts (geen canvas in jsdom). */
  motor?: GrafiekMotor;
}

/**
 * Of beweging mag: niet als de app de klasse `animaties-uit` op `<html>` zet (de app-schakelaar
 * "animaties uit") en niet als het systeem `prefers-reduced-motion: reduce` meldt (besluit operator
 * 12-11-2026 RAP-3-R, vervangt RAP-3).
 */
export function magBewegen(): boolean {
  if (typeof document !== "undefined" && document.documentElement.classList.contains("animaties-uit")) return false;
  if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  return true;
}

/** De 2D-soort voor de schakelaar bij een 3D-grafiek (trage apparaten). */
export const TWEE_D_VOOR: Record<GrafiekSoort3D, GrafiekSoort> = { staaf3d: "staaf", oppervlak: "heatmap", scatter3d: "bubbel", cirkel3d: "cirkel" };

function abonneerBeweging(melden: () => void): () => void {
  const opruimen: (() => void)[] = [];
  if (typeof MutationObserver === "function" && typeof document !== "undefined") {
    const mo = new MutationObserver(melden);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    opruimen.push(() => mo.disconnect());
  }
  return () => opruimen.forEach((f) => f());
}

type Toestand = { soort: "laden" } | { soort: "klaar" } | { soort: "fout"; melding: string } ;

/**
 * Herbruikbare grafiek (docs/RAPPORTAGE-FO.md §8). Tekent met ECharts (3D met echarts-gl, beide lazy
 * geladen) en toont altijd een tabel met dezelfde cijfers als tekst, zodat niets alleen via kleur of
 * canvas leesbaar is.
 */
export function Grafiek({ soort: gevraagd, gegevens, titel, eenheid = "euro", kleuren, beweging = "statisch", hoogte = 320, meterMaximum, onKies, vergelijking, zoom = false, exporteren = false, band, motor }: GrafiekProps) {
  const vlak = useRef<HTMLDivElement>(null);
  const instantie = useRef<GrafiekInstantie | null>(null);
  const tabelId = useId();
  const [toestand, setToestand] = useState<Toestand>({ soort: "laden" });
  const [tabelOpen, setTabelOpen] = useState(false);
  const [kanExporteren, setKanExporteren] = useState(false);
  // 3D staat standaard aan; de schakelaar naar 2D is altijd zichtbaar bij een 3D-grafiek.
  const [alsTweeD, setAlsTweeD] = useState(false);
  const soort: GrafiekSoort = is3d(gevraagd) && alsTweeD ? TWEE_D_VOOR[gevraagd] : gevraagd;
  const bewegenToegestaan = useSyncExternalStore(abonneerBeweging, magBewegen, () => false);
  const bewegen = beweging === "bewegend" && bewegenToegestaan;
  const alleGegevens: GrafiekGegevens = vergelijking
    ? { ...gegevens, reeksen: [...gegevens.reeksen, { sleutel: "vergelijking", naam: vergelijking.naam, waarden: vergelijking.waarden }] }
    : gegevens;
  const optie = bouwOptie({ soort, gegevens: alleGegevens, eenheid, kleuren, bewegen, meterMaximum, zoom, band });
  const ongeschikt = optie === null;
  const optieSleutel = JSON.stringify(optie, (_k, v: unknown) => (typeof v === "function" ? String(v) : v));

  useEffect(() => {
    if (!optie) return;
    let actief = true;
    (motor ? Promise.resolve(motor) : laadMotor(soort))
      .then((m) => {
        if (!actief || !vlak.current) return;
        // Wisselen tussen 2D en 3D vraagt een nieuwe instantie.
        instantie.current?.dispose();
        // 3D vraagt WebGL/canvas; 2D gaat naar SVG zodat afdruk en PDF geen rasterbeeld krijgen.
        const inst = m.init(vlak.current, null, { renderer: is3d(soort) ? "canvas" : "svg" });
        instantie.current = inst;
        inst.setOption(optie, true);
        if (onKies) inst.on("click", (p) => p.name && onKies(p.name));
        setKanExporteren(typeof (inst as GrafiekInstantie & { getDataURL?: unknown }).getDataURL === "function");
        setToestand({ soort: "klaar" });
      })
      .catch((e: unknown) => {
        if (actief) setToestand({ soort: "fout", melding: e instanceof Error ? e.message : String(e) });
      });
    return () => {
      actief = false;
    };
    // optieSleutel vat soort, gegevens, kleuren en beweging samen.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [optieSleutel, motor]);

  useEffect(() => {
    const el = vlak.current;
    if (!el || typeof ResizeObserver !== "function") return;
    const ro = new ResizeObserver(() => instantie.current?.resize());
    ro.observe(el);
    return () => {
      ro.disconnect();
      instantie.current?.dispose();
      instantie.current = null;
    };
  }, []);

  return (
    <figure className="grafiek m-0 flex flex-col gap-2" data-soort={soort} data-bewegend={bewegen ? "ja" : "nee"}>
      {is3d(gevraagd) ? (
        <label className="flex min-h-11 items-center gap-2 self-start text-sm">
          <input type="checkbox" role="switch" checked={alsTweeD} onChange={(e) => setAlsTweeD(e.target.checked)} />
          In 2D tonen (sneller op trage apparaten)
        </label>
      ) : null}
      <figcaption className="sr-only">
        {titel} ({GRAFIEKSOORT_LABEL[soort]})
      </figcaption>
      {ongeschikt ? (
        <p role="status" className="text-sm text-[var(--color-on-surface-variant)]">
          {`Deze gegevens passen niet in een ${GRAFIEKSOORT_LABEL[soort].toLowerCase()}grafiek. ${uitlegOngeschikt(soort)}`}
        </p>
      ) : null}
      {toestand.soort === "fout" ? (
        <p role="alert" className="text-sm text-[var(--color-error)]">
          {`De grafiek kon niet worden geladen${is3d(soort) ? " (3D vraagt WebGL)" : ""}. De cijfers staan in de tabel hieronder.`}
        </p>
      ) : null}
      <div
        ref={vlak}
        role="img"
        aria-label={`${titel}: ${GRAFIEKSOORT_LABEL[soort]}. De cijfers kunt u als tabel openen.`}
        aria-busy={!ongeschikt && toestand.soort === "laden"}
        style={{ height: ongeschikt ? 0 : hoogte, width: "100%" }}
      />
      <button type="button" className="self-start text-sm underline min-h-11" aria-expanded={tabelOpen || ongeschikt || toestand.soort === "fout"} aria-controls={tabelId} onClick={() => setTabelOpen((o) => !o)}>
        {tabelOpen ? "Tabel verbergen" : "Cijfers als tabel"}
      </button>
      {exporteren ? (
        <div className="flex flex-wrap gap-2 print:hidden">
          <button
            type="button"
            className="inline-flex min-h-11 items-center rounded-md border border-outline px-3 text-sm text-primary disabled:opacity-50"
            disabled={!kanExporteren}
            onClick={() => bewaarPng(instantie.current, titel)}
          >
            Bewaar als PNG
          </button>
          <button
            type="button"
            className="inline-flex min-h-11 items-center rounded-md border border-outline px-3 text-sm text-primary"
            onClick={() => bewaarCsv(alleGegevens, titel)}
          >
            Bewaar cijfers als CSV
          </button>
        </div>
      ) : null}
      <div id={tabelId} hidden={!(tabelOpen || ongeschikt || toestand.soort === "fout")} className="overflow-x-auto">
        <table className="text-sm w-full">
          <caption className="sr-only">{titel}</caption>
          <thead>
            <tr>
              <th scope="col" className="text-left p-1"></th>
              {alleGegevens.reeksen.map((r) => (
                <th key={r.sleutel} scope="col" className="text-right p-1">
                  {r.naam}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {alleGegevens.categorieen.map((c, i) => (
              <tr key={`${c}-${i}`}>
                <th scope="row" className="text-left p-1 font-normal">
                  {c}
                </th>
                {alleGegevens.reeksen.map((r) => (
                  <td key={r.sleutel} className="text-right p-1 tabular-nums">
                    {formatWaarde(r.waarden[i] ?? null, eenheid)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

function uitlegOngeschikt(soort: GrafiekSoort): string {
  switch (soort) {
    case "scatter":
    case "scatter3d":
    case "bubbel":
      return "Kies twee (spreiding), drie (bubbel of spreiding 3D) metingen.";
    case "sankey":
      return "Een sankey vraagt positieve stromen tussen een dimensie en een meting.";
    case "cirkel3d":
      return "Een cirkel vraagt positieve waarden.";
    default:
      return "Kies minstens één dimensie en één meting met gegevens.";
  }
}

function bewaarPng(instantie: GrafiekInstantie | null, titel: string): void {
  const metPng = instantie as (GrafiekInstantie & { getDataURL?: (opties?: { type?: string; pixelRatio?: number; backgroundColor?: string }) => string }) | null;
  const data = metPng?.getDataURL?.({ type: "png", pixelRatio: 2, backgroundColor: "#ffffff" });
  if (!data) return;
  download(data, `${veiligeBestandsnaam(titel)}.png`);
}

function bewaarCsv(gegevens: GrafiekGegevens, titel: string): void {
  const kop = ["Categorie", ...gegevens.reeksen.map((r) => r.naam)];
  const rijen = gegevens.categorieen.map((categorie, i) => [
    categorie,
    ...gegevens.reeksen.map((r) => r.waarden[i] ?? ""),
  ]);
  const csv = [kop, ...rijen].map((rij) => rij.map(csvVeld).join(";")).join("\r\n");
  download(`\uFEFF${csv}`, `${veiligeBestandsnaam(titel)}.csv`, "text/csv;charset=utf-8");
}

function csvVeld(waarde: string): string {
  const schoon = waarde.trim();
  const isGetal = /^-?\d+([.,]\d+)?$/.test(schoon);
  const veilig = !isGetal && /^[=+\-@\t\r]/.test(schoon) ? `'${waarde}` : waarde;
  return /[";\r\n]/.test(veilig) ? `"${veilig.replaceAll('"', '""')}"` : veilig;
}

function veiligeBestandsnaam(tekst: string): string {
  const schoon = tekst.replace(/[\\/:*?"<>|]+/g, "-").replace(/\s+/g, " ").trim().slice(0, 80);
  return schoon === "" ? "grafiek" : schoon;
}

function download(href: string, bestandsnaam: string, type?: string): void {
  if (typeof document === "undefined") return;
  const a = document.createElement("a");
  if (type) {
    const blob = new Blob([href], { type });
    a.href = URL.createObjectURL(blob);
  } else {
    a.href = href;
  }
  a.download = bestandsnaam;
  document.body.appendChild(a);
  a.click();
  a.remove();
  if (type) window.setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
