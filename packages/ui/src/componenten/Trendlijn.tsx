import { useId } from "react";

export interface TrendPunt {
  /** Het label onder de lijn, bijvoorbeeld "jan". */
  label: string;
  /** Exacte decimale tekst uit de rekenkern; alleen voor de plaats van het punt, nooit voor een som. */
  waarde: string;
  /** De opgemaakte waarde voor de tabel (bijvoorbeeld "€ 1.234,00"). */
  tekst: string;
  /** De maand van dit punt is op de peildatum nog niet afgelopen (open maand). */
  isLopendeMaand?: boolean;
  /** Dit punt is de eerste maand van het boekjaar (toont een subtiele markering "Start boekjaar"). */
  isBoekjaarStart?: boolean;
  /** Of dit het lopende, nog onvolledige tijdvak vóór het einde van de maand is. */
  onvolledig?: boolean;
  /** Nederlandse toelichting bij een onvolledige maand, bijvoorbeeld "t/m 16 jan (lopend)". */
  onvolledigLabel?: string;
}

export interface TrendlijnProps {
  punten: readonly TrendPunt[];
  /** Toegankelijke titel; ook het bijschrift van de tabel voor schermlezers. */
  titel: string;
  /** Label boven de verticale boekjaarscheiding (standaard "Start boekjaar"). */
  boekjaarStartLabel?: string;
  /** Toevoeging voor een nog open maand in de schermlezertabel (standaard "lopende maand"). */
  lopendeMaandLabel?: string;
  hoogte?: number;
  className?: string;
}

const BREEDTE = 800;
const MARGE = 10;

/** Losse kubische Bézier-segmenten (Catmull-Rom) tussen opeenvolgende punten. */
function segmenten(punten: readonly [number, number][]): string[] {
  const uit: string[] = [];
  for (let i = 0; i < punten.length - 1; i++) {
    const a = punten[i - 1] ?? punten[i];
    const b = punten[i];
    const c = punten[i + 1];
    const e = punten[i + 2] ?? c;
    if (!a || !b || !c || !e) continue;
    uit.push(
      `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`,
    );
  }
  return uit;
}

/**
 * Trendlijn: het verloop van één cijfer over de tijd, als zachte lijn met een verloop van de primaire naar de
 * tertiaire kleur, een vlak eronder en een lichtend eindpunt. De uiterste waarden (min en max) staan als compacte
 * schaallabels bij de lijn en alle waarden staan in een tabel voor schermlezers. Het onderdeel rekent niets uit.
 * Een lege reeks geeft niets, één punt toont een rustig startpunt, een vlakke reeks een rechte lijn, en een nog
 * lopende laatste maand (`isLopendeMaand` of `onvolledig`) krijgt een onderbroken eindsegment met een open ring en
 * optioneel het Nederlandse bijschrift eronder.
 */
export function Trendlijn({
  punten,
  titel,
  boekjaarStartLabel = "Start boekjaar",
  lopendeMaandLabel = "lopende maand",
  hoogte = 140,
  className = "",
}: TrendlijnProps) {
  const id = useId().replace(/:/g, "");
  const getallen = punten.map((p) => Number.parseFloat(p.waarde));
  if (punten.length < 1 || getallen.some((n) => !Number.isFinite(n))) return null;
  const min = Math.min(...getallen);
  const max = Math.max(...getallen);
  const maxPunt = punten[getallen.indexOf(max)] ?? punten[0];
  const minPunt = punten[getallen.indexOf(min)] ?? punten[0];
  const span = max - min;
  const vlak = span === 0;
  const hoog = 100;
  const enkel = getallen.length === 1;
  const xy: [number, number][] = enkel
    ? [[BREEDTE / 2, hoog / 2]]
    : getallen.map((n, i): [number, number] => [
        MARGE + (i / (getallen.length - 1)) * (BREEDTE - 2 * MARGE),
        vlak ? hoog / 2 : 12 + (1 - (n - min) / span) * (hoog - 24),
      ]);
  const segs = segmenten(xy);
  const eerste = xy[0] as [number, number];
  const laatste = xy[xy.length - 1] as [number, number];
  const lijn = enkel ? "" : `M${eerste[0].toFixed(1)} ${eerste[1].toFixed(1)} ${segs.join(" ")}`;
  const laatstePunt = punten[punten.length - 1];
  const isLaatsteLopend = Boolean(laatstePunt?.isLopendeMaand || laatstePunt?.onvolledig);
  const heeftLopendBijschrift = isLaatsteLopend && Boolean(laatstePunt?.onvolledigLabel);
  const vasteLijn =
    !enkel && isLaatsteLopend
      ? segs.length > 1
        ? `M${eerste[0].toFixed(1)} ${eerste[1].toFixed(1)} ${segs.slice(0, -1).join(" ")}`
        : null
      : lijn;
  const voorlaatste = !enkel ? (xy[xy.length - 2] as [number, number]) : null;
  const lopendPad =
    !enkel && isLaatsteLopend && voorlaatste && segs[segs.length - 1]
      ? `M${voorlaatste[0].toFixed(1)} ${voorlaatste[1].toFixed(1)} ${segs[segs.length - 1]}`
      : null;
  const boekjaarStarts = punten
    .map((p, i) => ({ punt: p, index: i, coord: xy[i] }))
    .filter((item): item is { punt: TrendPunt; index: number; coord: [number, number] } => item.index > 0 && Boolean(item.punt.isBoekjaarStart) && item.coord !== undefined);

  return (
    <figure data-trendlijn="" className={`m-0 ${className}`.trim()}>
      <div aria-hidden="true" data-trendlijn-schaal="" className="mb-1 flex items-center justify-between gap-2 text-label-sm tabular-nums text-on-surface-variant">
        {vlak ? (
          <span className="whitespace-nowrap">{maxPunt?.tekst}</span>
        ) : (
          <>
            <span className="whitespace-nowrap">Min {minPunt?.tekst}</span>
            <span className="whitespace-nowrap">Max {maxPunt?.tekst}</span>
          </>
        )}
      </div>
      <div className={`relative ${boekjaarStarts.length > 0 ? "mt-3" : ""}`.trim()} style={{ height: hoogte }}>
        {boekjaarStarts.map(({ index, coord }) => (
          <span
            key={`boekjaar-start-${index}`}
            aria-hidden="true"
            data-trendlijn-boekjaar-start=""
            className="pointer-events-none absolute -top-3.5 -translate-x-1/2 whitespace-nowrap text-label-sm text-on-surface-variant"
            style={{ left: `${((coord[0] / BREEDTE) * 100).toFixed(2)}%` }}
          >
            {boekjaarStartLabel}
          </span>
        ))}
        <svg
          aria-hidden="true"
          data-vector-indicator="trendlijn"
          data-vector-grafiek="trendlijn"
          viewBox={`0 0 ${BREEDTE} ${hoog}`}
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full overflow-visible"
        >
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
          {boekjaarStarts.map(({ index, coord }) => (
            <line
              key={`boekjaar-lijn-${index}`}
              data-trendlijn-boekjaar-lijn=""
              x1={coord[0].toFixed(1)}
              x2={coord[0].toFixed(1)}
              y1="6"
              y2={hoog}
              stroke="var(--color-outline-variant)"
              strokeDasharray="2 2"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          ))}
          {enkel ? (
            <line
              data-trendlijn-enkel=""
              x1={MARGE}
              x2={BREEDTE - MARGE}
              y1={laatste[1].toFixed(1)}
              y2={laatste[1].toFixed(1)}
              stroke="var(--color-outline-variant)"
              strokeDasharray="3 3"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
          ) : (
            <>
              <path data-trendlijn-vlak="" data-vector-vlak="" d={`${lijn} L${laatste[0].toFixed(1)} ${hoog} L${eerste[0].toFixed(1)} ${hoog} Z`} fill={`url(#${id}-vlak)`} vectorEffect="non-scaling-stroke" />
              <path data-trendlijn-gloed="" data-vector-gloed="" d={lijn} fill="none" stroke={`url(#${id}-lijn)`} strokeWidth="6" opacity={isLaatsteLopend ? "0.35" : "0.5"} filter={`url(#${id}-gloed)`} vectorEffect="non-scaling-stroke" />
              {vasteLijn ? <path data-trendlijn-pad="" data-vector-lijn="" data-toon="primair" d={vasteLijn} fill="none" stroke={`url(#${id}-lijn)`} strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" /> : null}
              {lopendPad ? (
                <path
                  data-trendlijn-pad=""
                  data-trendlijn-onvolledig=""
                  data-vector-lijn=""
                  data-toon="primair"
                  data-trendlijn-lopend={heeftLopendBijschrift ? undefined : ""}
                  d={lopendPad}
                  fill="none"
                  stroke="var(--color-tertiary-container)"
                  strokeWidth="2.5"
                  strokeDasharray={laatstePunt?.onvolledig ? "5 5" : "5 4"}
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              ) : null}
            </>
          )}
        </svg>
        <span
          aria-hidden="true"
          data-trendlijn-eind=""
          data-lopend={isLaatsteLopend ? "true" : undefined}
          data-onvolledig={isLaatsteLopend ? "true" : undefined}
          className={
            isLaatsteLopend
              ? "absolute size-3.5 rounded-full border-[2.5px] border-tertiary-container bg-surface-container-lowest"
              : "absolute size-3 rounded-full bg-surface-container-lowest ring-[3px] ring-tertiary-container/40"
          }
          style={
            isLaatsteLopend
              ? {
                  left: `calc(${((laatste[0] / BREEDTE) * 100).toFixed(2)}% - 0.4375rem)`,
                  top: `calc(${((laatste[1] / hoog) * 100).toFixed(2)}% - 0.4375rem)`,
                }
              : {
                  left: `calc(${((laatste[0] / BREEDTE) * 100).toFixed(2)}% - 0.375rem)`,
                  top: `calc(${((laatste[1] / hoog) * 100).toFixed(2)}% - 0.375rem)`,
                  boxShadow: "0 0 14px 3px color-mix(in srgb, var(--color-tertiary-container) 55%, transparent)",
                }
          }
        />
      </div>
      <div
        aria-hidden="true"
        className={`mt-1 flex ${enkel ? "justify-center" : "justify-between"} ${punten.length > 14 ? "text-label-sm" : "text-body-sm"} text-on-surface-variant`}
      >
        {punten.map((p, i) => (
          <span key={`${p.label}-${i}`} className={i === punten.length - 1 ? "font-semibold text-on-surface" : undefined}>
            {p.label}
          </span>
        ))}
      </div>
      {heeftLopendBijschrift ? (
        <div aria-hidden="true" data-trendlijn-lopend="" className="mt-0.5 flex justify-end text-label-sm font-medium text-on-surface-variant">
          <span>{laatstePunt?.onvolledigLabel}</span>
        </div>
      ) : null}
      <table className="sr-only">
        <caption>{titel}</caption>
        <thead>
          <tr>
            <th scope="col">Periode</th>
            <th scope="col">Waarde</th>
          </tr>
        </thead>
        <tbody>
          {punten.map((p, i) => {
            const open = Boolean(p.isLopendeMaand || p.onvolledig);
            const toelichting = p.onvolledigLabel ?? lopendeMaandLabel;
            return (
              <tr key={`${p.label}-${i}`}>
                <th scope="row">{open ? `${p.label} (${toelichting})` : p.label}</th>
                <td>{p.tekst}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </figure>
  );
}
