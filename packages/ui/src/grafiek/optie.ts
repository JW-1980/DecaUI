/**
 * Van een grafiekspecificatie naar een ECharts-optie (docs/RAPPORTAGE-FO.md §7). Puur en zonder DOM,
 * zodat de omzetting zonder canvas te testen is. Bedragen komen binnen als decimale tekst; alleen de
 * weergavewaarde (`naarGetal`) gaat naar de tekenlaag. Cumulatieve waarden (waterval) worden exact
 * opgeteld en pas daarna omgezet.
 */
import { formatBedrag } from "../format";
import { leesDecimaal, naarGetal, schrijfDecimaal } from "./decimaal";
import { kleurVoor } from "./palet";

export const GRAFIEKSOORTEN_2D = [
  "lijn",
  "vlak",
  "staaf",
  "gestapeld",
  "horizontaal",
  "cirkel",
  "donut",
  "scatter",
  "bubbel",
  "heatmap",
  "treemap",
  "waterval",
  "trechter",
  "meter",
  "radar",
  "sankey",
  "combinatie",
] as const;
export const GRAFIEKSOORTEN_3D = ["staaf3d", "oppervlak", "scatter3d", "cirkel3d"] as const;
export type GrafiekSoort2D = (typeof GRAFIEKSOORTEN_2D)[number];
export type GrafiekSoort3D = (typeof GRAFIEKSOORTEN_3D)[number];
export type GrafiekSoort = GrafiekSoort2D | GrafiekSoort3D;

export const GRAFIEKSOORT_LABEL: Record<GrafiekSoort, string> = {
  lijn: "Lijn",
  vlak: "Vlak",
  staaf: "Staaf",
  gestapeld: "Gestapelde staaf",
  horizontaal: "Horizontale staaf",
  cirkel: "Cirkel",
  donut: "Donut",
  scatter: "Spreiding",
  bubbel: "Bubbel",
  heatmap: "Hittekaart",
  treemap: "Boomkaart",
  waterval: "Waterval",
  trechter: "Trechter",
  meter: "Meter",
  radar: "Radar",
  sankey: "Sankey",
  combinatie: "Combinatie (staaf en lijn)",
  staaf3d: "Staaf 3D",
  oppervlak: "Oppervlak 3D",
  scatter3d: "Spreiding 3D",
  cirkel3d: "Cirkel 3D",
};

export function is3d(soort: GrafiekSoort): soort is GrafiekSoort3D {
  return (GRAFIEKSOORTEN_3D as readonly string[]).includes(soort);
}

export interface GrafiekReeks {
  /** Vaste sleutel van de reeks; de kleur hoort bij de sleutel, niet bij de plaats (kleur volgt de entiteit). */
  sleutel: string;
  naam: string;
  /** Eén decimale tekst per categorie; `null` = geen waarde. */
  waarden: (string | null)[];
  /** Alleen bij `combinatie`: als lijn of als staaf tekenen. */
  vorm?: "lijn" | "staaf";
}

export interface GrafiekGegevens {
  categorieen: string[];
  reeksen: GrafiekReeks[];
}

export type GrafiekEenheid = "euro" | "aantal" | "procent";

export interface GrafiekOptieInvoer {
  soort: GrafiekSoort;
  gegevens: GrafiekGegevens;
  eenheid?: GrafiekEenheid;
  /** Gekozen kleur per reeks- of categoriesleutel (`#rrggbb`); anders het standaardpalet. */
  kleuren?: Readonly<Record<string, string>>;
  /** Beweging is al getoetst tegen de voorkeur van de gebruiker (`magBewegen`). */
  bewegen: boolean;
  /** Maximum van de meter; zonder maximum de grootste waarde × 1,25 (weergave). */
  meterMaximum?: string;
  /** Zoomt in lange reeksen met een schuifbalk en het muiswiel. */
  zoom?: boolean;
  /** Alleen lijn, vlak en combinatie: een gevuld vlak tussen twee bestaande reeksen. */
  band?: GrafiekBand;
}

/**
 * Een onzekerheidsband (bijvoorbeeld tussen *Verwacht* en *Voorzichtig*): een zacht gevuld vlak
 * tussen twee reeksen die zelf als lijn blijven staan. De band is alleen weergave; de cijfers staan
 * ongewijzigd in de tabel.
 */
export interface GrafiekBand {
  /** Sleutel van de ene grensreeks. */
  van: string;
  /** Sleutel van de andere grensreeks. */
  tot: string;
  /** Naam in de legenda, bijvoorbeeld "Bandbreedte". */
  naam: string;
}

/**
 * De twee hulpreeksen van een band: een onzichtbare ondergrens en daarop gestapeld het verschil met
 * een vlakvulling. Per punt telt de laagste van de twee als onderkant, zodat kruisende reeksen geen
 * negatief vlak geven. Ontbreekt een van beide waarden, dan heeft de band daar geen punt.
 */
export function bandReeksen(gegevens: GrafiekGegevens, band: GrafiekBand, kleur: string): Optie[] | null {
  const a = gegevens.reeksen.find((r) => r.sleutel === band.van);
  const b = gegevens.reeksen.find((r) => r.sleutel === band.tot);
  if (!a || !b) return null;
  const onder: (number | null)[] = [];
  const breedte: (number | null)[] = [];
  gegevens.categorieen.forEach((_c, i) => {
    const x = naarGetal(a.waarden[i] ?? null);
    const y = naarGetal(b.waarden[i] ?? null);
    if (x === null || y === null) {
      onder.push(null);
      breedte.push(null);
      return;
    }
    onder.push(Math.min(x, y));
    breedte.push(Math.abs(x - y));
  });
  const gemeen = { type: "line", stack: "__band", symbol: "none", silent: true, z: 1, lineStyle: { opacity: 0 }, tooltip: { show: false } };
  return [
    { ...gemeen, id: "__band-onder", name: "", data: onder },
    { ...gemeen, id: "__band", name: band.naam, data: breedte, itemStyle: { color: kleur }, areaStyle: { color: kleur, opacity: 0.18 } },
  ];
}

export function formatWaarde(tekst: string | null, eenheid: GrafiekEenheid = "euro"): string {
  if (tekst === null) return "—";
  if (eenheid === "euro") return formatBedrag(tekst);
  const getal = naarGetal(tekst);
  if (getal === null) return tekst;
  const opmaak = getal.toLocaleString("nl-NL", { maximumFractionDigits: 2 });
  return eenheid === "procent" ? `${opmaak}%` : opmaak;
}

/** De kleur van een sleutel: de gekozen kleur, anders het palet op vaste volgorde van de sleutel. */
export function kleurVanSleutel(sleutel: string, volgorde: number, kleuren?: Readonly<Record<string, string>>): string {
  const gekozen = kleuren?.[sleutel];
  return gekozen && /^#[0-9a-f]{6}$/i.test(gekozen) ? gekozen : kleurVoor(volgorde);
}

type Optie = Record<string, unknown>;

/** Aslabel in Nederlandse notatie (1.800 in plaats van 1,800); alleen weergave. */
export function getalNl(v: number): string {
  return v.toLocaleString("nl-NL", { maximumFractionDigits: 2 });
}

function basis(invoer: GrafiekOptieInvoer): Optie {
  const eenheid = invoer.eenheid ?? "euro";
  return {
    animation: invoer.bewegen,
    animationDuration: invoer.bewegen ? 600 : 0,
    aria: { enabled: true, decal: { show: true } },
    textStyle: { fontFamily: "Inter Variable, Inter, system-ui, sans-serif" },
    tooltip: {
      trigger: "item",
      valueFormatter: (v: unknown) => (typeof v === "number" ? formatWaarde(String(v), eenheid) : String(v ?? "—")),
    },
  };
}

function weergave(waarden: (string | null)[]): (number | null)[] {
  return waarden.map((w) => naarGetal(w));
}

function asCategorie(categorieen: string[], horizontaal = false): Optie {
  const cat = { type: "category", data: categorieen, axisTick: { show: false } };
  const waarde = { type: "value", splitLine: { lineStyle: { opacity: 0.4 } }, axisLabel: { formatter: getalNl } };
  return horizontaal ? { xAxis: waarde, yAxis: cat } : { xAxis: cat, yAxis: waarde };
}

function legenda(aantal: number): Optie {
  return aantal >= 2 ? { legend: { type: "scroll", bottom: 0 } } : {};
}

/** Paren van (categorie, eerste reeks) voor cirkel, trechter, boomkaart. */
function paren(invoer: GrafiekOptieInvoer) {
  const reeks = invoer.gegevens.reeksen[0];
  return invoer.gegevens.categorieen.map((naam, i) => ({
    name: naam,
    value: naarGetal(reeks?.waarden[i] ?? null) ?? 0,
    itemStyle: { color: kleurVanSleutel(`cat:${naam}`, i, invoer.kleuren) },
  }));
}

/**
 * De ECharts-optie. Hoeveel reeksen een soort gebruikt staat in docs/RAPPORTAGE-FO.md §7.2; ontbreekt
 * een vereiste reeks (scatter zonder tweede reeks), dan geeft de functie `null` en toont de component
 * een melding in plaats van een lege of verzonnen grafiek.
 */
export function bouwOptie(invoer: GrafiekOptieInvoer): Optie | null {
  const optie = bouwOptieRuw(invoer);
  if (!optie) return null;
  // Veiligheid: namen komen uit gegevens en gedeelde sjablonen. De tooltip tekent daarom als
  // canvastekst (richText) en nooit als HTML, zodat een naam als `<img onerror=…>` tekst blijft.
  const tooltip = (optie.tooltip ?? {}) as Optie;
  return { ...optie, tooltip: { ...tooltip, renderMode: "richText" } };
}

function bouwOptieRuw(invoer: GrafiekOptieInvoer): Optie | null {
  const { soort, gegevens } = invoer;
  const { categorieen, reeksen } = gegevens;
  const kleur = (r: GrafiekReeks, i: number) => kleurVanSleutel(r.sleutel, i, invoer.kleuren);
  const b = basis(invoer);
  if (reeksen.length === 0 || categorieen.length === 0) return null;

  switch (soort) {
    case "lijn":
    case "vlak":
    case "staaf":
    case "gestapeld":
    case "horizontaal":
    case "combinatie": {
      const series = reeksen.map((r, i) => {
        const alsLijn = soort === "lijn" || soort === "vlak" || (soort === "combinatie" && (r.vorm ?? (i === 0 ? "staaf" : "lijn")) === "lijn");
        return {
          id: r.sleutel,
          name: r.naam,
          type: alsLijn ? "line" : "bar",
          data: weergave(r.waarden),
          itemStyle: { color: kleur(r, i), borderRadius: alsLijn ? 0 : 4 },
          lineStyle: alsLijn ? { width: 2 } : undefined,
          symbolSize: 8,
          areaStyle: soort === "vlak" ? { opacity: 0.25 } : undefined,
          stack: soort === "gestapeld" ? "totaal" : undefined,
          barGap: "8%",
        };
      });
      const metLijn = soort === "lijn" || soort === "vlak" || soort === "combinatie";
      const bandIndex = invoer.band ? reeksen.findIndex((r) => r.sleutel === invoer.band?.van) : -1;
      const bandReeks = bandIndex >= 0 ? reeksen[bandIndex] : undefined;
      const bandKleur = bandReeks ? kleur(bandReeks, bandIndex) : "";
      const band = invoer.band && bandReeks && metLijn ? bandReeksen(gegevens, invoer.band, bandKleur) : null;
      if (band) series.unshift(...(band as typeof series));
      return { ...b, tooltip: { ...(b.tooltip as Optie), trigger: "axis" }, grid: { containLabel: true, left: 8, right: 16, top: 24, bottom: invoer.zoom ? 64 : 40 }, ...asCategorie(categorieen, soort === "horizontaal"), ...(band && invoer.band ? { legend: { type: "scroll", bottom: 0, data: [...reeksen.map((r) => r.naam), invoer.band.naam] } } : legenda(reeksen.length)), ...(invoer.zoom ? { dataZoom: [{ type: "inside", yAxisIndex: "none" }, { type: "slider", height: 16, bottom: 8 }] } : {}), series };
    }
    case "cirkel":
    case "donut":
      return { ...b, legend: { type: "scroll", bottom: 0 }, series: [{ type: "pie", radius: soort === "donut" ? ["45%", "70%"] : "70%", data: paren(invoer), itemStyle: { borderColor: "#ffffff", borderWidth: 2 } }] };
    case "trechter":
      return { ...b, legend: { type: "scroll", bottom: 0 }, series: [{ type: "funnel", sort: "descending", gap: 2, data: paren(invoer) }] };
    case "treemap":
      return { ...b, series: [{ type: "treemap", roam: false, nodeClick: false, breadcrumb: { show: false }, data: paren(invoer) }] };
    case "scatter":
    case "bubbel": {
      const x = reeksen[0];
      const y = reeksen[1];
      const grootte = soort === "bubbel" ? reeksen[2] : undefined;
      if (!x || !y || (soort === "bubbel" && !grootte)) return null;
      const groot = grootte ? weergave(grootte.waarden).map((v) => Math.abs(v ?? 0)) : [];
      const max = Math.max(1, ...groot);
      const data = categorieen.map((naam, i) => ({ name: naam, value: [naarGetal(x.waarden[i] ?? null), naarGetal(y.waarden[i] ?? null)], symbolSize: grootte ? 8 + (40 * (groot[i] ?? 0)) / max : 10 }));
      return { ...b, grid: { containLabel: true }, xAxis: { type: "value", name: x.naam, axisLabel: { formatter: getalNl } }, yAxis: { type: "value", name: y.naam, axisLabel: { formatter: getalNl } }, series: [{ type: "scatter", data, itemStyle: { color: kleur(x, 0), borderColor: "#ffffff", borderWidth: 2 } }] };
    }
    case "heatmap": {
      const data: [number, number, number | null][] = [];
      reeksen.forEach((r, yi) => r.waarden.forEach((w, xi) => data.push([xi, yi, naarGetal(w)])));
      const alle = data.map((d) => d[2] ?? 0);
      return {
        ...b,
        grid: { containLabel: true, bottom: 56 },
        xAxis: { type: "category", data: categorieen },
        yAxis: { type: "category", data: reeksen.map((r) => r.naam) },
        visualMap: { min: Math.min(0, ...alle), max: Math.max(1, ...alle), calculable: false, orient: "horizontal", left: "center", bottom: 0, inRange: { color: ["#cde2fb", "#2a78d6", "#0d366b"] } },
        series: [{ type: "heatmap", data, itemStyle: { borderColor: "#ffffff", borderWidth: 2 } }],
      };
    }
    case "waterval": {
      const r = reeksen[0];
      if (!r) return null;
      let stand = 0n;
      const onzichtbaar: (number | null)[] = [];
      const stijging: (number | null)[] = [];
      const daling: (number | null)[] = [];
      for (const w of r.waarden) {
        const d = leesDecimaal(w) ?? 0n;
        const na = stand + d;
        onzichtbaar.push(naarGetal(schrijfDecimaal(d >= 0n ? stand : na)));
        stijging.push(d >= 0n ? naarGetal(schrijfDecimaal(d)) : null);
        daling.push(d < 0n ? naarGetal(schrijfDecimaal(-d)) : null);
        stand = na;
      }
      return {
        ...b,
        tooltip: { trigger: "axis" },
        grid: { containLabel: true },
        ...asCategorie(categorieen),
        series: [
          { type: "bar", stack: "w", data: onzichtbaar, itemStyle: { color: "transparent", opacity: 0 }, emphasis: { disabled: true }, tooltip: { show: false } },
          { type: "bar", stack: "w", name: "Toename", data: stijging, itemStyle: { color: kleurVanSleutel("toename", 0, invoer.kleuren), borderRadius: 4 } },
          { type: "bar", stack: "w", name: "Afname", data: daling, itemStyle: { color: kleurVanSleutel("afname", 1, invoer.kleuren), borderRadius: 4 } },
        ],
        legend: { bottom: 0, data: ["Toename", "Afname"] },
      };
    }
    case "meter": {
      const r = reeksen[0];
      if (!r) return null;
      const waarde = naarGetal(r.waarden[0] ?? null) ?? 0;
      const max = invoer.meterMaximum ? (naarGetal(invoer.meterMaximum) ?? 100) : Math.max(1, Math.abs(waarde) * 1.25);
      return { ...b, series: [{ type: "gauge", min: 0, max, progress: { show: true, width: 12 }, axisLine: { lineStyle: { width: 12 } }, itemStyle: { color: kleur(r, 0) }, detail: { formatter: () => formatWaarde(r.waarden[0] ?? null, invoer.eenheid), fontSize: 18 }, data: [{ value: waarde, name: categorieen[0] ?? r.naam }] }] };
    }
    case "radar": {
      const alle = reeksen.flatMap((r) => weergave(r.waarden).map((v) => Math.abs(v ?? 0)));
      const max = Math.max(1, ...alle);
      return { ...b, ...legenda(reeksen.length), radar: { indicator: categorieen.map((naam) => ({ name: naam, max })) }, series: [{ type: "radar", data: reeksen.map((r, i) => ({ name: r.naam, value: weergave(r.waarden), itemStyle: { color: kleur(r, i) }, lineStyle: { width: 2 } })) }] };
    }
    case "sankey": {
      // Stroom van elke categorie naar elke reeks (bv. klant → omzetrekening). Alleen positieve stromen.
      const knopen = [...categorieen.map((c, i) => ({ name: c, itemStyle: { color: kleurVanSleutel(`cat:${c}`, i, invoer.kleuren) } })), ...reeksen.map((r, i) => ({ name: r.naam, itemStyle: { color: kleur(r, i) } }))];
      const links = reeksen.flatMap((r) => r.waarden.map((w, i) => ({ source: categorieen[i] ?? "", target: r.naam, value: naarGetal(w) ?? 0 })).filter((l) => l.value > 0 && l.source !== l.target));
      if (links.length === 0) return null;
      return { ...b, series: [{ type: "sankey", data: knopen, links, emphasis: { focus: "adjacency" }, lineStyle: { color: "gradient", opacity: 0.4 } }] };
    }
    case "staaf3d":
    case "oppervlak": {
      const data: [number, number, number][] = [];
      reeksen.forEach((r, yi) => r.waarden.forEach((w, xi) => data.push([xi, yi, naarGetal(w) ?? 0])));
      const alle = data.map((d) => d[2]);
      const assen = {
        xAxis3D: { type: "category", data: categorieen, name: "" },
        yAxis3D: { type: "category", data: reeksen.map((r) => r.naam), name: "" },
        zAxis3D: { type: "value", name: "" },
        grid3D: { boxWidth: 160, boxDepth: 80, viewControl: { autoRotate: invoer.bewegen, animation: invoer.bewegen }, light: { main: { intensity: 1.2 }, ambient: { intensity: 0.3 } } },
        visualMap: { show: false, min: Math.min(0, ...alle), max: Math.max(1, ...alle), inRange: { color: ["#9ec5f4", "#2a78d6", "#0d366b"] } },
      };
      return soort === "staaf3d"
        ? { ...b, ...assen, series: [{ type: "bar3D", data, shading: "lambert", animation: invoer.bewegen }] }
        : { ...b, ...assen, xAxis3D: { type: "value" }, yAxis3D: { type: "value" }, series: [{ type: "surface", data, shading: "color", wireframe: { show: true }, animation: invoer.bewegen }] };
    }
    case "scatter3d": {
      const [x, y, z] = reeksen;
      if (!x || !y || !z) return null;
      const data = categorieen.map((naam, i) => ({ name: naam, value: [naarGetal(x.waarden[i] ?? null) ?? 0, naarGetal(y.waarden[i] ?? null) ?? 0, naarGetal(z.waarden[i] ?? null) ?? 0] }));
      return { ...b, xAxis3D: { type: "value", name: x.naam }, yAxis3D: { type: "value", name: y.naam }, zAxis3D: { type: "value", name: z.naam }, grid3D: { viewControl: { autoRotate: invoer.bewegen, animation: invoer.bewegen } }, series: [{ type: "scatter3D", data, symbolSize: 12, itemStyle: { color: kleur(x, 0) }, animation: invoer.bewegen }] };
    }
    case "cirkel3d":
      return cirkel3d(invoer, b);
  }
}

/** Een 3D-cirkel als parametrische oppervlakken per segment (echarts-gl kent geen pie3D). */
function cirkel3d(invoer: GrafiekOptieInvoer, b: Optie): Optie | null {
  const delen = paren(invoer).filter((p) => p.value > 0);
  const totaal = delen.reduce((s, p) => s + p.value, 0);
  if (totaal <= 0) return null;
  let start = 0;
  const series = delen.map((p) => {
    const eind = start + p.value / totaal;
    const [sr, er] = [start * Math.PI * 2, eind * Math.PI * 2];
    start = eind;
    return {
      type: "surface",
      name: p.name,
      parametric: true,
      wireframe: { show: false },
      itemStyle: { color: p.itemStyle.color },
      shading: "lambert",
      parametricEquation: {
        u: { min: -Math.PI, max: Math.PI * 3, step: Math.PI / 32 },
        v: { min: 0, max: Math.PI * 2, step: Math.PI / 20 },
        x: (u: number, v: number) => Math.cos(u < sr ? sr : u > er ? er : u) * (1 + Math.cos(v) * 0.6),
        y: (u: number, v: number) => Math.sin(u < sr ? sr : u > er ? er : u) * (1 + Math.cos(v) * 0.6),
        z: (u: number, v: number) => (u < -Math.PI * 0.5 ? Math.sin(u) : u > Math.PI * 2.5 ? Math.sin(u) * 0.3 : Math.sin(v) > 0 ? 0.3 : -1),
      },
    };
  });
  return {
    ...b,
    legend: { type: "scroll", bottom: 0, data: delen.map((p) => p.name) },
    xAxis3D: { min: -1.5, max: 1.5 },
    yAxis3D: { min: -1.5, max: 1.5 },
    zAxis3D: { min: -1, max: 1 },
    grid3D: { show: false, boxHeight: 15, viewControl: { alpha: 35, autoRotate: invoer.bewegen, animation: invoer.bewegen } },
    series,
  };
}
