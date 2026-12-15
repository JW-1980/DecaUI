/**
 * Laadt ECharts pas als een grafiek getekend wordt (lazy), en echarts-gl alleen voor een 3D-soort.
 * Alleen de gebruikte grafiek- en componentsoorten worden geregistreerd, zodat de bundel klein blijft
 * (besluit in docs/BESLUITEN.md, "Grafiekbibliotheek").
 */
import "./echarts-gl-typen";
import type { GrafiekSoort } from "./optie";
import { is3d } from "./optie";

export interface GrafiekInstantie {
  setOption(optie: Record<string, unknown>, nietSamenvoegen?: boolean): void;
  resize(): void;
  dispose(): void;
  on(gebeurtenis: string, handler: (p: { name?: string; seriesId?: string; dataIndex?: number }) => void): void;
  /** Alleen ECharts: een PNG of SVG van het huidige beeld. */
  getDataURL?(opties?: { type?: string; pixelRatio?: number; backgroundColor?: string }): string;
}

export interface GrafiekMotor {
  init(el: HTMLElement, thema?: string | null, opties?: { renderer?: "canvas" | "svg" }): GrafiekInstantie;
}

let basis: Promise<GrafiekMotor> | null = null;
let basisMotor: GrafiekMotor | null = null;
let drie: Promise<void> | null = null;

/** Geeft de al geladen ECharts-basismotor synchroon terug, of `null` zolang die nog niet klaar is. */
export function geladenBasisMotor(): GrafiekMotor | null {
  return basisMotor;
}

async function laadBasis(): Promise<GrafiekMotor> {
  const [core, charts, components, features, renderers] = await Promise.all([
    import("echarts/core"),
    import("echarts/charts"),
    import("echarts/components"),
    import("echarts/features"),
    import("echarts/renderers"),
  ]);
  core.use([
    charts.LineChart,
    charts.BarChart,
    charts.PieChart,
    charts.ScatterChart,
    charts.HeatmapChart,
    charts.TreemapChart,
    charts.FunnelChart,
    charts.GaugeChart,
    charts.RadarChart,
    charts.SankeyChart,
    components.GridComponent,
    components.TooltipComponent,
    components.LegendComponent,
    components.VisualMapComponent,
    components.AriaComponent,
    components.RadarComponent,
    components.DataZoomComponent,
    features.LabelLayout,
    renderers.CanvasRenderer,
    // SVG voor 2D: scherp en schaalbaar in PDF en op papier; 3D blijft canvas (WebGL).
    renderers.SVGRenderer,
  ]);
  basisMotor = core as unknown as GrafiekMotor;
  return basisMotor;
}

/** De motor voor deze soort; voor 3D eerst echarts-gl. Een mislukte lading mag opnieuw worden geprobeerd. */
export async function laadMotor(soort: GrafiekSoort): Promise<GrafiekMotor> {
  basis ??= laadBasis().catch((e: unknown) => {
    basis = null;
    throw e;
  });
  const motor = await basis;
  if (is3d(soort)) {
    drie ??= (async () => {
      const [core, gl, glc] = await Promise.all([import("echarts/core"), import("echarts-gl/charts"), import("echarts-gl/components")]);
      core.use([gl.Bar3DChart, gl.SurfaceChart, gl.Scatter3DChart, glc.Grid3DComponent]);
    })().catch((e: unknown) => {
      drie = null;
      throw e;
    });
    await drie;
  }
  return motor;
}
