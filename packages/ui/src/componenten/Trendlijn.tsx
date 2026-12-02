import { useId } from "react";

export interface TrendPunt {
  /** Het label onder de lijn, bijvoorbeeld "jan". */
  label: string;
  /** Exacte decimale tekst uit de rekenkern; alleen voor de plaats van het punt, nooit voor een som. */
  waarde: string;
  /** De opgemaakte waarde voor de tabel (bijvoorbeeld "€ 1.234,00"). */
  tekst: string;
}

export interface TrendlijnProps {
  punten: readonly TrendPunt[];
  /** Toegankelijke titel; ook het bijschrift van de tabel voor schermlezers. */
  titel: string;
  hoogte?: number;
  className?: string;
}

const BREEDTE = 800;
const MARGE = 10;

/** Soepele lijn door de punten (Catmull-Rom naar Bézier). */
function pad(punten: readonly [number, number][]): string {
  const eerste = punten[0];
  if (!eerste) return "";
  let d = `M${eerste[0].toFixed(1)} ${eerste[1].toFixed(1)}`;
  for (let i = 0; i < punten.length - 1; i++) {
    const a = punten[i - 1] ?? punten[i];
    const b = punten[i];
    const c = punten[i + 1];
    const e = punten[i + 2] ?? c;
    if (!a || !b || !c || !e) continue;
    d += ` C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`;
  }
  return d;
}

/**
 * Trendlijn: het verloop van één cijfer over de tijd, als zachte lijn met een verloop van de primaire naar de
 * tertiaire kleur, een vlak eronder en een lichtend eindpunt. De lijn heeft geen assen en geen waarden: de
 * waarden staan in een tabel voor schermlezers en het hoogste en laagste punt zijn alleen de schaal. Het
 * onderdeel rekent niets uit. Minder dan twee punten geven niets, en een vlakke reeks een rechte lijn.
 */
export function Trendlijn({ punten, titel, hoogte = 140, className = "" }: TrendlijnProps) {
  const id = useId().replace(/:/g, "");
  const getallen = punten.map((p) => Number.parseFloat(p.waarde));
  if (punten.length < 2 || getallen.some((n) => !Number.isFinite(n))) return null;
  const min = Math.min(...getallen);
  const max = Math.max(...getallen);
  const span = max - min;
  const vlak = span === 0;
  const hoog = 100;
  const xy = getallen.map((n, i): [number, number] => [MARGE + (i / (getallen.length - 1)) * (BREEDTE - 2 * MARGE), vlak ? hoog / 2 : 6 + (1 - (n - min) / span) * (hoog - 18)]);
  const lijn = pad(xy);
  const laatste = xy[xy.length - 1] as [number, number];
  const eerste = xy[0] as [number, number];
  return (
    <figure data-trendlijn="" className={`m-0 ${className}`.trim()}>
      <div className="relative" style={{ height: hoogte }}>
        <svg aria-hidden="true" viewBox={`0 0 ${BREEDTE} ${hoog}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
          <defs>
            <linearGradient id={`${id}-lijn`} gradientUnits="userSpaceOnUse" x1={MARGE} x2={BREEDTE - MARGE} y1="0" y2="0">
              <stop offset="0" style={{ stopColor: "var(--color-primary)" }} />
              <stop offset="0.6" style={{ stopColor: "var(--color-secondary)" }} />
              <stop offset="1" style={{ stopColor: "var(--color-tertiary-container)" }} />
            </linearGradient>
            <linearGradient id={`${id}-vlak`} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2={hoog}>
              <stop offset="0" style={{ stopColor: "var(--color-primary-container)", stopOpacity: 0.28 }} />
              <stop offset="1" style={{ stopColor: "var(--color-primary-container)", stopOpacity: 0 }} />
            </linearGradient>
            <filter id={`${id}-gloed`} filterUnits="userSpaceOnUse" x="0" y={-hoog / 2} width={BREEDTE} height={hoog * 2}>
              <feGaussianBlur stdDeviation="5" />
            </filter>
          </defs>
          <path d={`${lijn} L${laatste[0].toFixed(1)} ${hoog} L${eerste[0].toFixed(1)} ${hoog} Z`} fill={`url(#${id}-vlak)`} />
          <path d={lijn} fill="none" stroke={`url(#${id}-lijn)`} strokeWidth="6" opacity="0.5" filter={`url(#${id}-gloed)`} vectorEffect="non-scaling-stroke" />
          <path d={lijn} fill="none" stroke={`url(#${id}-lijn)`} strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>
        <span
          aria-hidden="true"
          data-trendlijn-eind=""
          className="absolute size-3 rounded-full bg-surface-container-lowest ring-[3px] ring-tertiary-container/40"
          style={{ left: `calc(${((laatste[0] / BREEDTE) * 100).toFixed(2)}% - 0.375rem)`, top: `calc(${((laatste[1] / hoog) * 100).toFixed(2)}% - 0.375rem)`, boxShadow: "0 0 14px 3px color-mix(in srgb, var(--color-tertiary-container) 55%, transparent)" }}
        />
      </div>
      <div aria-hidden="true" className="mt-1 flex justify-between text-body-sm text-on-surface-variant">
        {punten.map((p, i) => (
          <span key={`${p.label}-${i}`} className={i === punten.length - 1 ? "font-semibold text-on-surface" : undefined}>
            {p.label}
          </span>
        ))}
      </div>
      <table className="sr-only">
        <caption>{titel}</caption>
        <thead>
          <tr>
            <th scope="col">Periode</th>
            <th scope="col">Waarde</th>
          </tr>
        </thead>
        <tbody>
          {punten.map((p, i) => (
            <tr key={`${p.label}-${i}`}>
              <th scope="row">{p.label}</th>
              <td>{p.tekst}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
