/**
 * Van een grafiekspecificatie naar een ECharts-optie (docs/RAPPORTAGE-FO.md §7). Puur en zonder DOM,
 * zodat de omzetting zonder canvas te testen is. Bedragen komen binnen als decimale tekst; alleen de
 * weergavewaarde (`naarGetal`) gaat naar de tekenlaag. Cumulatieve waarden (waterval) worden exact
 * opgeteld en pas daarna omgezet.
 */
import { formatBedrag } from "../format";
import { leesDecimaal, naarGetal, schrijfDecimaal } from "./decimaal";
import {
  AFDRUK_GRAFIEK_THEMA,
  afdrukOmtrek,
  afdrukVulling,
  kleurVoor,
  luminantie,
  naarHex,
  STANDAARD_GRAFIEK_THEMA,
  type GrafiekThema,
} from "./palet";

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
  /** Nederlandse toelichting wanneer de slotcategorie nog een lopend tijdvak is (bijv. "t/m 16 jan (lopend)"). */
  onvolledigSlot?: string;
  /**
   * Een verticale markering bij één categorie (bijv. "Start boekjaar" in een rollende reeks die een
   * boekjaargrens overschrijdt). Alleen bij lijn, vlak, staaf en combinatie; alleen weergave.
   */
  markering?: { categorieIndex: number; label: string };
}

export type GrafiekEenheid = "euro" | "aantal" | "procent";

export interface GrafiekOptieInvoer {
  soort: GrafiekSoort;
  gegevens: GrafiekGegevens;
  eenheid?: GrafiekEenheid;
  /** Gekozen kleur per reeks- of categoriesleutel (`#rrggbb`); anders het actieve palet. */
  kleuren?: Readonly<Record<string, string>>;
  /** Beweging is al getoetst tegen de voorkeur van de gebruiker (`magBewegen`). */
  bewegen: boolean;
  /** Maximum van de meter; zonder maximum de grootste waarde × 1,25 (weergave). */
  meterMaximum?: string;
  /** Zoomt in lange reeksen met een schuifbalk en het muiswiel. */
  zoom?: boolean;
  /** Alleen lijn, vlak en combinatie: een gevuld vlak tussen twee bestaande reeksen. */
  band?: GrafiekBand;
  /** Opgeloste CSS-tokens voor vlak, tekst, randen en kleurschaal. */
  thema?: GrafiekThema;
  /** Sleutel van de actieve reeks voor lijnbenadrukking zonder hermontage. */
  nadrukReeks?: string;
  /** Tonerbesparende afdrukstijl op wit papier met lichte vullingen en 0,75pt (1px) omtrekken. */
  afdruk?: boolean;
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
export function kleurVanSleutel(sleutel: string, volgorde: number, kleuren?: Readonly<Record<string, string>>, palet?: readonly string[]): string {
  const gekozen = kleuren?.[sleutel] ? naarHex(kleuren[sleutel]) : null;
  if (gekozen) return gekozen;
  if (palet && palet.length > 0) {
    const n = palet.length;
    return palet[((volgorde % n) + n) % n] ?? kleurVoor(volgorde);
  }
  return kleurVoor(volgorde);
}

type Optie = Record<string, unknown>;

/** Aslabel in Nederlandse notatie (1.800 in plaats van 1,800); alleen weergave. */
export function getalNl(v: number): string {
  return v.toLocaleString("nl-NL", { maximumFractionDigits: 2 });
}

/** Aslabel op de waarde-as, afgestemd op de eenheid van de grafiek (euro, procent of aantal). */
export function formatAsWaarde(v: number, eenheid: GrafiekEenheid = "euro"): string {
  if (!Number.isFinite(v)) return "";
  if (eenheid === "euro") {
    const opmaak = Math.abs(v).toLocaleString("nl-NL", {
      minimumFractionDigits: Number.isInteger(v) ? 0 : 2,
      maximumFractionDigits: 2,
    });
    return v < 0 ? `−\u00a0€\u00a0${opmaak}` : `€\u00a0${opmaak}`;
  }
  const opmaak = getalNl(v);
  return eenheid === "procent" ? `${opmaak}%` : opmaak;
}

/** Acht onderscheidende arceringspatronen voor kleur- én zwart-witafdrukken. */
const AFDRUK_DECAL_PATRONEN: readonly Record<string, unknown>[] = [
  { symbol: "rect", dashArrayX: [1, 0], dashArrayY: [1.5, 7.5], rotation: Math.PI / 4 },
  { symbol: "rect", dashArrayX: [1, 0], dashArrayY: [1.5, 7.5], rotation: -Math.PI / 4 },
  { symbol: "circle", dashArrayX: [[1, 0], [0, 4, 4, 0]], dashArrayY: [2, 6], symbolSize: 0.7 },
  { symbol: "rect", dashArrayX: [1, 0], dashArrayY: [1, 6], rotation: 0 },
  { symbol: "rect", dashArrayX: [1, 0], dashArrayY: [1, 6], rotation: Math.PI / 2 },
  { symbol: "diamond", dashArrayX: [[1, 0], [0, 5, 5, 0]], dashArrayY: [2, 7], symbolSize: 0.65 },
  { symbol: "rect", dashArrayX: [[4, 3], [0, 3, 4, 0]], dashArrayY: [1.5, 7.5], rotation: Math.PI / 4 },
  { symbol: "triangle", dashArrayX: [[1, 0], [0, 5, 5, 0]], dashArrayY: [2, 7], symbolSize: 0.65 },
];

function afdrukDecalVoor(volgorde: number, omtrek: string): Optie {
  const n = AFDRUK_DECAL_PATRONEN.length;
  const patroon = AFDRUK_DECAL_PATRONEN[((volgorde % n) + n) % n] ?? { symbol: "rect", dashArrayX: [1, 0], dashArrayY: [2, 6], rotation: Math.PI / 4 };
  return { ...patroon, color: omtrek };
}

function afdrukVlakStijl(basisKleur: string, volgorde: number): { color: string; borderColor: string; borderWidth: number; decal: Optie } {
  const omtrek = afdrukOmtrek(basisKleur);
  return {
    color: afdrukVulling(omtrek),
    borderColor: omtrek,
    borderWidth: 1,
    decal: afdrukDecalVoor(volgorde, omtrek),
  };
}

function basis(invoer: GrafiekOptieInvoer, t: GrafiekThema, isAfdruk: boolean): Optie {
  const eenheid = invoer.eenheid ?? "euro";
  const decals = isAfdruk
    ? AFDRUK_DECAL_PATRONEN.map((patroon, i) => ({
        ...patroon,
        color: afdrukOmtrek(t.palet[i % t.palet.length] ?? t.tekst),
      }))
    : undefined;
  return {
    animation: invoer.bewegen,
    animationDuration: invoer.bewegen ? 600 : 0,
    aria: { enabled: true, decal: isAfdruk ? { show: true, decals } : { show: true } },
    textStyle: { fontFamily: "Inter Variable, Inter, system-ui, sans-serif", color: t.tekst },
    tooltip: {
      trigger: "item",
      backgroundColor: t.vlak,
      borderColor: t.rand,
      borderWidth: 1,
      textStyle: { color: t.tekst },
      valueFormatter: (v: unknown) => (typeof v === "number" ? formatWaarde(String(v), eenheid) : String(v ?? "—")),
    },
  };
}

function weergave(waarden: (string | null)[]): (number | null)[] {
  return waarden.map((w) => naarGetal(w));
}

function asCategorie(categorieen: string[], t: GrafiekThema, horizontaal = false, eenheid: GrafiekEenheid = "euro"): Optie {
  const cat = {
    type: "category",
    data: categorieen,
    axisTick: { show: false },
    axisLine: { lineStyle: { color: t.rand } },
    axisLabel: { color: t.tekst },
  };
  const waarde = {
    type: "value",
    splitNumber: 4,
    axisLine: { show: false, lineStyle: { color: t.rand } },
    splitLine: { lineStyle: { color: t.rasterlijn, opacity: 1 } },
    axisLabel: { color: t.tekst, formatter: (v: number) => formatAsWaarde(v, eenheid) },
  };
  return horizontaal ? { xAxis: waarde, yAxis: cat } : { xAxis: cat, yAxis: waarde };
}

function legendaStijl(t: GrafiekThema): Optie {
  return {
    // Compact symbool en tussenruimte: op telefoonbreedte past een legenda van drie reeksen zonder bladeren.
    itemWidth: 16,
    itemGap: 8,
    textStyle: { color: t.tekst },
    pageTextStyle: { color: t.tekstZwak },
    pageIconColor: t.tekst,
    pageIconInactiveColor: t.rand,
  };
}

function legenda(reeksen: readonly GrafiekReeks[], t: GrafiekThema): Optie {
  return reeksen.length >= 2 ? { legend: { type: "scroll", bottom: 0, ...legendaStijl(t), data: reeksen.map((r) => r.naam) } } : {};
}

function as3dStijl(t: GrafiekThema): Optie {
  return {
    nameTextStyle: { color: t.tekst },
    axisLabel: { color: t.tekst, textStyle: { color: t.tekst } },
    axisLine: { lineStyle: { color: t.rand } },
    splitLine: { lineStyle: { color: t.rasterlijn } },
  };
}

/** Paren van (categorie, eerste reeks) voor cirkel, trechter, boomkaart. */
function paren(invoer: GrafiekOptieInvoer, t: GrafiekThema, isAfdruk = false) {
  const reeks = invoer.gegevens.reeksen[0];
  return invoer.gegevens.categorieen.map((naam, i) => {
    const basisKleur = kleurVanSleutel(`cat:${naam}`, i, invoer.kleuren, t.palet);
    return {
      name: naam,
      value: naarGetal(reeks?.waarden[i] ?? null) ?? 0,
      itemStyle: isAfdruk ? afdrukVlakStijl(basisKleur, i) : { color: basisKleur },
    };
  });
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
  const isAfdruk = Boolean(invoer.afdruk || invoer.thema?.afdruk);
  const t = isAfdruk ? (invoer.thema?.afdruk ? invoer.thema : AFDRUK_GRAFIEK_THEMA) : (invoer.thema ?? STANDAARD_GRAFIEK_THEMA);
  const kleur = (r: GrafiekReeks, i: number) => kleurVanSleutel(r.sleutel, i, invoer.kleuren, t.palet);
  const b = basis(invoer, t, isAfdruk);
  if (reeksen.length === 0 || categorieen.length === 0) return null;

  switch (soort) {
    case "lijn":
    case "vlak":
    case "staaf":
    case "gestapeld":
    case "horizontaal":
    case "combinatie": {
      const eenheid = invoer.eenheid ?? "euro";
      const heeftOnvolledigSlot = soort === "lijn" && Boolean(gegevens.onvolledigSlot) && categorieen.length >= 2;
      const series: Optie[] = reeksen.flatMap((r, i): Optie[] => {
        const alsLijn = soort === "lijn" || soort === "vlak" || (soort === "combinatie" && (r.vorm ?? (i === 0 ? "staaf" : "lijn")) === "lijn");
        const data = weergave(r.waarden);
        const basisKleur = kleur(r, i);
        const reeksKleur = isAfdruk ? afdrukOmtrek(basisKleur) : basisKleur;
        const heeftNadruk = Boolean(invoer.nadrukReeks);
        const isNadruk = !heeftNadruk || r.sleutel === invoer.nadrukReeks;
        const lijnDikte = isAfdruk ? 1 : 2;
        if (heeftOnvolledigSlot) {
          const laatsteIdx = data.length - 1;
          return [
            {
              id: r.sleutel,
              name: r.naam,
              type: "line",
              data: data.map((v, idx) => (idx === laatsteIdx ? null : v)),
              itemStyle: { color: reeksKleur, borderRadius: 0, opacity: heeftNadruk && !isNadruk ? 0.82 : 1 },
              lineStyle: heeftNadruk
                ? { width: isAfdruk ? 1 : isNadruk ? 3 : 1.75, type: isNadruk ? "solid" : "dashed", opacity: isNadruk ? 1 : 0.82 }
                : { width: lijnDikte },
              symbolSize: heeftNadruk ? (isNadruk ? 8 : 6) : 8,
            },
            {
              id: `${r.sleutel}__onvolledig`,
              name: r.naam,
              type: "line",
              data: data.map((v, idx) =>
                idx === laatsteIdx - 1
                  ? { value: v, symbol: "none", tooltip: { show: false } }
                  : idx === laatsteIdx
                    ? v
                    : null,
              ),
              itemStyle: { color: reeksKleur, borderRadius: 0, opacity: heeftNadruk && !isNadruk ? 0.82 : 1 },
              lineStyle: { width: heeftNadruk ? (isAfdruk ? 1 : isNadruk ? 3 : 1.75) : lijnDikte, type: "dashed", color: reeksKleur, opacity: heeftNadruk && !isNadruk ? 0.82 : 1 },
              symbol: "emptyCircle",
              symbolSize: heeftNadruk ? (isNadruk ? 8 : 6) : 8,
            },
          ];
        }
        const itemStyle =
          !alsLijn && isAfdruk
            ? { ...afdrukVlakStijl(basisKleur, i), borderRadius: 4, opacity: 1 }
            : { color: reeksKleur, borderRadius: alsLijn ? 0 : 4, opacity: alsLijn && heeftNadruk && !isNadruk ? 0.82 : 1 };
        return [
          {
            id: r.sleutel,
            name: r.naam,
            type: alsLijn ? "line" : "bar",
            data,
            itemStyle,
            lineStyle: alsLijn
              ? heeftNadruk
                ? { width: isAfdruk ? 1 : isNadruk ? 3 : 1.75, type: isNadruk ? "solid" : "dashed", opacity: isNadruk ? 1 : 0.82 }
                : { width: lijnDikte }
              : undefined,
            symbolSize: alsLijn && heeftNadruk ? (isNadruk ? 8 : 6) : 8,
            areaStyle: soort === "vlak" ? (isAfdruk ? { color: afdrukVulling(reeksKleur), opacity: 0.5 } : { opacity: isNadruk ? 0.25 : 0.12 }) : undefined,
            stack: soort === "gestapeld" ? "totaal" : undefined,
            barGap: "8%",
            ...(alsLijn ? {} : { barMaxWidth: 36 }),
          },
        ];
      });
      const metLijn = soort === "lijn" || soort === "vlak" || soort === "combinatie";
      const bandIndex = invoer.band ? reeksen.findIndex((r) => r.sleutel === invoer.band?.van) : -1;
      const bandReeks = bandIndex >= 0 ? reeksen[bandIndex] : undefined;
      const bandKleur = bandReeks ? (isAfdruk ? afdrukOmtrek(kleur(bandReeks, bandIndex)) : kleur(bandReeks, bandIndex)) : "";
      const band = invoer.band && bandReeks && metLijn ? bandReeksen(gegevens, invoer.band, bandKleur) : null;
      if (band) series.unshift(...(band as typeof series));
      const heeftLegenda = Boolean(band && invoer.band) || reeksen.length >= 2;
      const markering = gegevens.markering;
      const markCategorie = markering && soort !== "horizontaal" ? categorieen[markering.categorieIndex] : undefined;
      if (markering && markCategorie !== undefined && series[0]) {
        series[0] = {
          ...series[0],
          markLine: {
            silent: true,
            symbol: "none",
            lineStyle: { color: t.rand, type: "dashed", width: 1 },
            label: { formatter: markering.label, color: t.tekst, position: "insideEndTop" },
            data: [{ xAxis: markering.categorieIndex }],
          },
        };
      }
      return {
        ...b,
        tooltip: { ...(b.tooltip as Optie), trigger: "axis" },
        grid: { containLabel: true, left: 8, right: 16, top: 24, bottom: invoer.zoom ? (heeftLegenda ? 76 : 52) : heeftLegenda ? 40 : 8 },
        ...asCategorie(categorieen, t, soort === "horizontaal", eenheid),
        ...(band && invoer.band
          ? { legend: { type: "scroll", bottom: 0, ...legendaStijl(t), data: [...reeksen.map((r) => r.naam), invoer.band.naam] } }
          : legenda(reeksen, t)),
        ...(invoer.zoom
          ? {
              dataZoom: [
                { type: "inside", yAxisIndex: "none" },
                {
                  type: "slider",
                  height: 16,
                  bottom: heeftLegenda ? 28 : 8,
                  borderColor: t.rand,
                  backgroundColor: t.vlak,
                  fillerColor: `${t.primair}26`,
                  dataBackground: { lineStyle: { color: t.rand }, areaStyle: { color: t.rasterlijn } },
                  selectedDataBackground: { lineStyle: { color: t.primair }, areaStyle: { color: t.primair, opacity: 0.2 } },
                  handleStyle: { color: t.primair, borderColor: t.vlak },
                  moveHandleStyle: { color: t.primair },
                  textStyle: { color: t.tekst },
                },
              ],
            }
          : {}),
        series,
      };
    }
    case "cirkel":
    case "donut":
      return {
        ...b,
        legend: { type: "scroll", bottom: 0, ...legendaStijl(t) },
        series: [
          {
            type: "pie",
            radius: soort === "donut" ? ["45%", "70%"] : "70%",
            data: paren(invoer, t, isAfdruk),
            label: { color: t.tekst },
            labelLine: { lineStyle: { color: t.rand } },
            itemStyle: isAfdruk ? { borderWidth: 1 } : { borderColor: t.vlak, borderWidth: 2 },
          },
        ],
      };
    case "trechter":
      return {
        ...b,
        legend: { type: "scroll", bottom: 0, ...legendaStijl(t) },
        series: [
          {
            type: "funnel",
            sort: "descending",
            gap: 2,
            data: paren(invoer, t, isAfdruk),
            label: { position: "outside", color: t.tekst },
            labelLine: { lineStyle: { color: t.rand } },
            itemStyle: isAfdruk ? { borderWidth: 1 } : { borderColor: t.vlak, borderWidth: 1 },
          },
        ],
      };
    case "treemap": {
      const data = paren(invoer, t, isAfdruk).map((p) => {
        const tekstKleur = luminantie(p.itemStyle.color) < 0.179 ? "#ffffff" : isAfdruk ? t.tekst : "#000000";
        return {
          ...p,
          label: isAfdruk
            ? { color: tekstKleur, fontWeight: 600, textBorderColor: p.itemStyle.color, textBorderWidth: 2 }
            : { color: tekstKleur, fontWeight: 600 },
        };
      });
      // ECharts wijst bij treemap decal-index 0 aan de onzichtbare root toe; door index 0 voor de root
      // te reserveren krijgt elke zichtbare tegel precies haar eigen omtreklijnkleur als arcering.
      const treemapAria = isAfdruk
        ? {
            enabled: true,
            decal: {
              show: true,
              decals: [
                { symbol: "none" },
                ...data.map((d, i) => afdrukDecalVoor(i, afdrukOmtrek(kleurVanSleutel(`cat:${d.name}`, i, invoer.kleuren, t.palet)))),
              ],
            },
          }
        : b.aria;
      return {
        ...b,
        aria: treemapAria,
        series: [
          {
            type: "treemap",
            roam: false,
            nodeClick: false,
            breadcrumb: { show: false },
            itemStyle: isAfdruk ? { borderWidth: 1, gapWidth: 2 } : { borderColor: t.vlak, borderWidth: 2, gapWidth: 2 },
            data,
          },
        ],
      };
    }
    case "scatter":
    case "bubbel": {
      const x = reeksen[0];
      const y = reeksen[1];
      const grootte = soort === "bubbel" ? reeksen[2] : undefined;
      if (!x || !y || (soort === "bubbel" && !grootte)) return null;
      const groot = grootte ? weergave(grootte.waarden).map((v) => Math.abs(v ?? 0)) : [];
      const max = Math.max(1, ...groot);
      const data = categorieen.map((naam, i) => ({
        name: naam,
        value: [naarGetal(x.waarden[i] ?? null), naarGetal(y.waarden[i] ?? null)],
        symbolSize: grootte ? 8 + (40 * (groot[i] ?? 0)) / max : 10,
      }));
      return {
        ...b,
        grid: { containLabel: true },
        xAxis: {
          type: "value",
          name: x.naam,
          nameTextStyle: { color: t.tekst },
          axisLine: { lineStyle: { color: t.rand } },
          splitLine: { lineStyle: { color: t.rasterlijn } },
          axisLabel: { color: t.tekst, formatter: getalNl },
        },
        yAxis: {
          type: "value",
          name: y.naam,
          nameTextStyle: { color: t.tekst },
          axisLine: { lineStyle: { color: t.rand } },
          splitLine: { lineStyle: { color: t.rasterlijn } },
          axisLabel: { color: t.tekst, formatter: getalNl },
        },
        series: [
          {
            type: "scatter",
            data,
            itemStyle: isAfdruk
              ? afdrukVlakStijl(kleur(x, 0), 0)
              : { color: kleur(x, 0), borderColor: t.vlak, borderWidth: 2 },
          },
        ],
      };
    }
    case "heatmap": {
      const data: [number, number, number | null][] = [];
      reeksen.forEach((r, yi) => r.waarden.forEach((w, xi) => data.push([xi, yi, naarGetal(w)])));
      const alle = data.map((d) => d[2] ?? 0);
      return {
        ...b,
        grid: { containLabel: true, bottom: 56 },
        xAxis: { type: "category", data: categorieen, axisLine: { lineStyle: { color: t.rand } }, axisLabel: { color: t.tekst } },
        yAxis: { type: "category", data: reeksen.map((r) => r.naam), axisLine: { lineStyle: { color: t.rand } }, axisLabel: { color: t.tekst } },
        visualMap: {
          min: Math.min(0, ...alle),
          max: Math.max(1, ...alle),
          calculable: false,
          orient: "horizontal",
          left: "center",
          bottom: 0,
          textStyle: { color: t.tekst },
          inRange: { color: [...t.reeksRamp] },
        },
        series: [{ type: "heatmap", data, itemStyle: isAfdruk ? { borderColor: t.rand, borderWidth: 1, decal: { symbol: "none" } } : { borderColor: t.vlak, borderWidth: 2 } }],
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
      const toenameKleur = kleurVanSleutel("toename", 0, invoer.kleuren, t.palet);
      const afnameKleur = kleurVanSleutel("afname", 1, invoer.kleuren, t.palet);
      return {
        ...b,
        tooltip: { ...(b.tooltip as Optie), trigger: "axis" },
        grid: { containLabel: true },
        ...asCategorie(categorieen, t, false, invoer.eenheid ?? "euro"),
        series: [
          { type: "bar", stack: "w", barMaxWidth: 36, data: onzichtbaar, itemStyle: { color: "transparent", opacity: 0 }, emphasis: { disabled: true }, tooltip: { show: false } },
          {
            type: "bar",
            stack: "w",
            barMaxWidth: 36,
            name: "Toename",
            data: stijging,
            itemStyle: isAfdruk
              ? { ...afdrukVlakStijl(toenameKleur, 0), borderRadius: 4 }
              : { color: toenameKleur, borderRadius: 4 },
          },
          {
            type: "bar",
            stack: "w",
            barMaxWidth: 36,
            name: "Afname",
            data: daling,
            itemStyle: isAfdruk
              ? { ...afdrukVlakStijl(afnameKleur, 1), borderRadius: 4 }
              : { color: afnameKleur, borderRadius: 4 },
          },
        ],
        legend: { bottom: 0, ...legendaStijl(t), data: ["Toename", "Afname"] },
      };
    }
    case "meter": {
      const r = reeksen[0];
      if (!r) return null;
      const waarde = naarGetal(r.waarden[0] ?? null) ?? 0;
      const max = invoer.meterMaximum ? (naarGetal(invoer.meterMaximum) ?? 100) : Math.max(1, Math.abs(waarde) * 1.25);
      return {
        ...b,
        series: [
          {
            type: "gauge",
            min: 0,
            max,
            progress: { show: true, width: 12 },
            axisLine: { lineStyle: { width: 12, color: [[1, t.rasterlijn]] } },
            axisTick: { lineStyle: { color: t.rand } },
            splitLine: { lineStyle: { color: t.rand } },
            axisLabel: { color: t.tekst },
            title: { color: t.tekst },
            itemStyle: isAfdruk ? afdrukVlakStijl(kleur(r, 0), 0) : { color: kleur(r, 0) },
            detail: { color: t.tekst, formatter: () => formatWaarde(r.waarden[0] ?? null, invoer.eenheid), fontSize: 18 },
            data: [{ value: waarde, name: categorieen[0] ?? r.naam }],
          },
        ],
      };
    }
    case "radar": {
      const alle = reeksen.flatMap((r) => weergave(r.waarden).map((v) => Math.abs(v ?? 0)));
      const max = Math.max(1, ...alle);
      return {
        ...b,
        ...legenda(reeksen, t),
        radar: {
          axisName: { color: t.tekst },
          axisLine: { lineStyle: { color: t.rand } },
          splitLine: { lineStyle: { color: t.rasterlijn } },
          splitArea: { show: false },
          indicator: categorieen.map((naam) => ({ name: naam, max })),
        },
        series: [
          {
            type: "radar",
            data: reeksen.map((r, i) => ({
              name: r.naam,
              value: weergave(r.waarden),
              itemStyle: { color: isAfdruk ? afdrukOmtrek(kleur(r, i)) : kleur(r, i) },
              lineStyle: { width: isAfdruk ? 1 : 2 },
            })),
          },
        ],
      };
    }
    case "sankey": {
      // Stroom van elke categorie naar elke reeks (bv. klant → omzetrekening). Alleen positieve stromen.
      const knopen = [
        ...categorieen.map((c, i) => {
          const basisKleur = kleurVanSleutel(`cat:${c}`, i, invoer.kleuren, t.palet);
          return {
            name: c,
            itemStyle: isAfdruk
              ? afdrukVlakStijl(basisKleur, i)
              : { color: basisKleur, borderColor: t.vlak, borderWidth: 1 },
          };
        }),
        ...reeksen.map((r, i) => {
          const basisKleur = kleur(r, i);
          return {
            name: r.naam,
            itemStyle: isAfdruk
              ? afdrukVlakStijl(basisKleur, categorieen.length + i)
              : { color: basisKleur, borderColor: t.vlak, borderWidth: 1 },
          };
        }),
      ];
      const links = reeksen.flatMap((r) =>
        r.waarden
          .map((w, i) => ({ source: categorieen[i] ?? "", target: r.naam, value: naarGetal(w) ?? 0 }))
          .filter((l) => l.value > 0 && l.source !== l.target),
      );
      if (links.length === 0) return null;
      return {
        ...b,
        series: [
          {
            type: "sankey",
            data: knopen,
            links,
            label: { color: t.tekst },
            emphasis: { focus: "adjacency" },
            lineStyle: { color: "gradient", opacity: t.donker ? 0.5 : 0.4 },
          },
        ],
      };
    }
    case "staaf3d":
    case "oppervlak": {
      const data: [number, number, number][] = [];
      reeksen.forEach((r, yi) => r.waarden.forEach((w, xi) => data.push([xi, yi, naarGetal(w) ?? 0])));
      const alle = data.map((d) => d[2]);
      const stijl3d = as3dStijl(t);
      const assen = {
        xAxis3D: { type: "category", data: categorieen, name: "", ...stijl3d },
        yAxis3D: { type: "category", data: reeksen.map((r) => r.naam), name: "", ...stijl3d },
        zAxis3D: { type: "value", name: "", ...stijl3d },
        grid3D: {
          boxWidth: 160,
          boxDepth: 80,
          viewControl: { autoRotate: invoer.bewegen, animation: invoer.bewegen },
          light: { main: { intensity: 1.2 }, ambient: { intensity: 0.3 } },
        },
        visualMap: {
          show: false,
          min: Math.min(0, ...alle),
          max: Math.max(1, ...alle),
          textStyle: { color: t.tekst },
          inRange: { color: [...t.reeksRamp] },
        },
      };
      return soort === "staaf3d"
        ? { ...b, ...assen, series: [{ type: "bar3D", data, shading: "lambert", animation: invoer.bewegen }] }
        : {
            ...b,
            ...assen,
            xAxis3D: { type: "value", ...stijl3d },
            yAxis3D: { type: "value", ...stijl3d },
            series: [{ type: "surface", data, shading: "color", wireframe: { show: true, lineStyle: { color: t.rand } }, animation: invoer.bewegen }],
          };
    }
    case "scatter3d": {
      const [x, y, z] = reeksen;
      if (!x || !y || !z) return null;
      const stijl3d = as3dStijl(t);
      const data = categorieen.map((naam, i) => ({
        name: naam,
        value: [naarGetal(x.waarden[i] ?? null) ?? 0, naarGetal(y.waarden[i] ?? null) ?? 0, naarGetal(z.waarden[i] ?? null) ?? 0],
      }));
      return {
        ...b,
        xAxis3D: { type: "value", name: x.naam, ...stijl3d },
        yAxis3D: { type: "value", name: y.naam, ...stijl3d },
        zAxis3D: { type: "value", name: z.naam, ...stijl3d },
        grid3D: { viewControl: { autoRotate: invoer.bewegen, animation: invoer.bewegen } },
        series: [{ type: "scatter3D", data, symbolSize: 12, itemStyle: { color: kleur(x, 0) }, animation: invoer.bewegen }],
      };
    }
    case "cirkel3d":
      return cirkel3d(invoer, b, t);
  }
}

/** Een 3D-cirkel als parametrische oppervlakken per segment (echarts-gl kent geen pie3D). */
function cirkel3d(invoer: GrafiekOptieInvoer, b: Optie, t: GrafiekThema): Optie | null {
  const delen = paren(invoer, t).filter((p) => p.value > 0);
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
      animation: invoer.bewegen,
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
    legend: { type: "scroll", bottom: 0, ...legendaStijl(t), data: delen.map((p) => p.name) },
    xAxis3D: { min: -1.5, max: 1.5, ...as3dStijl(t) },
    yAxis3D: { min: -1.5, max: 1.5, ...as3dStijl(t) },
    zAxis3D: { min: -1, max: 1, ...as3dStijl(t) },
    grid3D: { show: false, boxHeight: 15, viewControl: { alpha: 35, autoRotate: invoer.bewegen, animation: invoer.bewegen } },
    series,
  };
}
