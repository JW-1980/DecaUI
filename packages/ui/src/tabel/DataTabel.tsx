import { Fragment, useId, useMemo, useState, type ReactNode } from "react";
import { formatBedrag, formatDatum, formatGetal } from "../format";
import { Paginering } from "../componenten/Paginering";
import { TabelScroller } from "../componenten/Tabel";
import { geordendeKolommen, pagina, PAGINAGROOTTES, verwerk, volgendeSortering, type Paginagrootte, type TabelFilter, type TabelGegevens, type TabelInstellingen, type TabelKolom, type TabelWaarde } from "./tabelLogica";

export interface DataTabelProps {
  /** Toegankelijke naam (caption). */
  titel: string;
  kolommen: readonly TabelKolom[];
  rijen: readonly TabelGegevens[];
  instellingen: TabelInstellingen;
  onWijzig: (instellingen: TabelInstellingen) => void;
  /** Eigen celweergave, bijvoorbeeld een statuslabel of een rijactie. */
  celWeergave?: (kolom: TabelKolom, waarde: TabelWaarde, rij: TabelGegevens, index: number) => ReactNode;
  /** Acties per rij; verschijnen in een extra kolom met kop "Acties". */
  rijActies?: (rij: TabelGegevens, index: number) => ReactNode;
  /** Een subtotaal- of groepsrij direct na deze rij; `null` voor geen. */
  subtotaalNa?: (rij: TabelGegevens, index: number) => ReactNode | null;
  /** Stabiele sleutel per rij; nodig om de focus na sorteren op dezelfde rij te houden. */
  rijSleutel?: (rij: TabelGegevens, index: number) => string;
  /** `kaarten` toont elke rij op een smal scherm als kaart met de kolomnaam vóór de waarde. */
  variant?: "tabel" | "kaarten";
}

function cel(w: TabelWaarde, k: TabelKolom): string {
  if (w === null || w === undefined || w === "") return "—";
  try {
    if (k.type === "bedrag" && typeof w === "string") return formatBedrag(w);
    if (k.type === "datum" && typeof w === "string") return formatDatum(w);
  } catch {
    return "—";
  }
  if (k.type === "aantal") {
    try {
      return formatGetal(String(w));
    } catch {
      return String(w);
    }
  }
  return String(w);
}

const RICHTING: Record<"op" | "af", "ascending" | "descending"> = { op: "ascending", af: "descending" };

/**
 * Herbruikbare gegevenstabel (docs/RAPPORTAGE-FO.md §8a): zebra aan/uit, kolommen tonen, verbergen en
 * verplaatsen, sorteren per kolom (oplopend, aflopend, uit; `aria-sort`), filters per kolom (tekst,
 * getal of bedrag, datumbereik, keuzelijst) en paginering met het totaal. De instellingen zijn van de
 * aanroeper (`instellingen`/`onWijzig`), zodat ze met een rapport of sjabloon mee kunnen.
 */
export function DataTabel({ titel, kolommen, rijen, instellingen, onWijzig, celWeergave, rijActies, subtotaalNa, rijSleutel, variant = "tabel" }: DataTabelProps) {
  const id = useId();
  const [paginaNr, setPaginaNr] = useState(1);
  const [menuOpen, setMenuOpen] = useState(false);
  const geordend = geordendeKolommen(kolommen, instellingen);
  const zichtbaar = geordend.filter((k) => k.zichtbaar);
  const verwerkt = useMemo(() => verwerk(rijen, kolommen, instellingen), [rijen, kolommen, instellingen]);
  const p = pagina(verwerkt, paginaNr, instellingen.paginagrootte);
  const zet = (deel: Partial<TabelInstellingen>) => {
    setPaginaNr(1);
    onWijzig({ ...instellingen, ...deel });
  };
  const volgorde = geordend.map((k) => ({ id: k.id, zichtbaar: k.zichtbaar }));
  const verplaats = (i: number, stap: -1 | 1) => {
    const j = i + stap;
    if (j < 0 || j >= volgorde.length) return;
    zet({ kolommen: volgorde.map((v, k) => (k === i ? volgorde[j] : k === j ? volgorde[i] : v) ?? v) });
  };
  const zetFilter = (kolom: string, f: TabelFilter | null) => {
    const rest = Object.fromEntries(Object.entries(instellingen.filters).filter(([k]) => k !== kolom));
    zet({ filters: f ? { ...rest, [kolom]: f } : rest });
  };
  const aantalFilters = Object.keys(instellingen.filters).length;
  const sortering = instellingen.sortering;
  const sorteerWaarde = sortering ? `${sortering.kolom}:${sortering.richting}` : "";

  return (
    <div className="flex flex-col gap-2" data-testid="datatabel">
      <div className="flex flex-wrap items-center gap-2 text-sm print:hidden">
        <button type="button" className="min-h-11 rounded-md border border-outline px-3" aria-expanded={menuOpen} aria-controls={`${id}-menu`} onClick={() => setMenuOpen((o) => !o)}>
          {`Tabelinstellingen${aantalFilters ? ` (${aantalFilters} ${aantalFilters === 1 ? "filter" : "filters"})` : ""}`}
        </button>
        <span className="text-[var(--color-on-surface-variant)]" aria-live="polite">{`${verwerkt.length} van ${rijen.length} rijen`}</span>
      </div>
      <div id={`${id}-menu`} hidden={!menuOpen} className="flex flex-col gap-3 rounded-md border border-outline-variant p-3 text-sm print:hidden">
        <label className="flex min-h-11 items-center gap-2">
          <input type="checkbox" checked={instellingen.zebra} onChange={(e) => zet({ zebra: e.target.checked })} />
          Zebrastrepen
        </label>
        <fieldset className="flex flex-col gap-1">
          <legend className="font-semibold">Kolommen</legend>
          {geordend.map((k, i) => (
            <div key={k.id} className="flex flex-wrap items-center gap-2">
              <label className="flex min-h-11 flex-1 items-center gap-2">
                <input type="checkbox" checked={k.zichtbaar} disabled={k.zichtbaar && zichtbaar.length === 1} onChange={(e) => zet({ kolommen: volgorde.map((v) => (v.id === k.id ? { ...v, zichtbaar: e.target.checked } : v)) })} />
                {k.label}
              </label>
              <button type="button" className="min-h-11 min-w-11 rounded-md border border-outline" aria-label={`${k.label} naar links`} disabled={i === 0} onClick={() => verplaats(i, -1)}>
                ↑
              </button>
              <button type="button" className="min-h-11 min-w-11 rounded-md border border-outline" aria-label={`${k.label} naar rechts`} disabled={i === geordend.length - 1} onClick={() => verplaats(i, 1)}>
                ↓
              </button>
            </div>
          ))}
        </fieldset>
        <fieldset className="flex flex-col gap-2">
          <legend className="font-semibold">Filters</legend>
          {geordend.map((k) => (
            <KolomFilter key={k.id} kolom={k} rijen={rijen} filter={instellingen.filters[k.id] ?? null} onZet={(f) => zetFilter(k.id, f)} />
          ))}
          {aantalFilters ? (
            <button type="button" className="min-h-11 self-start underline" onClick={() => zet({ filters: {} })}>
              Alle filters wissen
            </button>
          ) : null}
        </fieldset>
      </div>

      {variant === "kaarten" ? (
        <div className="flex items-center gap-2 text-sm min-[641px]:hidden print:hidden">
          <label htmlFor={`${id}-sorteer`}>Sorteren</label>
          <select
            id={`${id}-sorteer`}
            value={sorteerWaarde}
            onChange={(e) => {
              const [kolom, richting] = e.target.value.split(":");
              zet(e.target.value === "" ? { sortering: null } : { sortering: { kolom: kolom ?? "", richting: richting === "af" ? "af" : "op" } });
            }}
            className="min-h-11 rounded-md border border-outline bg-surface-container-low px-2 text-on-surface focus-visible:outline-2 focus-visible:outline-secondary"
          >
            <option value="">Standaardvolgorde</option>
            {geordend.map((k) => (
              <Fragment key={k.id}>
                <option value={`${k.id}:op`}>{k.label} oplopend</option>
                <option value={`${k.id}:af`}>{k.label} aflopend</option>
              </Fragment>
            ))}
          </select>
        </div>
      ) : null}

      <TabelScroller label={titel}>
        <table role={variant === "kaarten" ? "table" : undefined} className="w-full border-collapse text-body-md" data-variant={variant}>
          <caption className="sr-only">{titel}</caption>
          <thead role={variant === "kaarten" ? "rowgroup" : undefined}>
            <tr role={variant === "kaarten" ? "row" : undefined}>
              {zichtbaar.map((k) => {
                const s = instellingen.sortering?.kolom === k.id ? instellingen.sortering.richting : null;
                const rechts = k.type === "bedrag" || k.type === "aantal";
                return (
                  <th key={k.id} scope="col" role="columnheader" aria-sort={s ? RICHTING[s] : "none"} className={`border-b border-outline-variant px-3 py-2 text-label-md text-on-surface ${rechts ? "text-right" : "text-left"}`}>
                    <button type="button" className="inline-flex min-h-11 items-center gap-1" onClick={() => zet({ sortering: volgendeSortering(instellingen.sortering, k.id) })}>
                      {k.label}
                      <span aria-hidden="true">{s === "op" ? "▲" : s === "af" ? "▼" : "↕"}</span>
                      <span className="sr-only">{s === "op" ? ", oplopend gesorteerd" : s === "af" ? ", aflopend gesorteerd" : ", niet gesorteerd"}</span>
                    </button>
                  </th>
                );
              })}
              {rijActies ? (
                <th scope="col" role="columnheader" className="border-b border-outline-variant px-3 py-2 text-right text-label-md text-on-surface">
                  Acties
                </th>
              ) : null}
            </tr>
          </thead>
          <tbody role={variant === "kaarten" ? "rowgroup" : undefined}>
            {p.rijen.length === 0 ? (
              <tr role={variant === "kaarten" ? "row" : undefined}>
                <td role={variant === "kaarten" ? "cell" : undefined} colSpan={zichtbaar.length + (rijActies ? 1 : 0)} className="px-3 py-4 text-center text-on-surface-variant">
                  {rijen.length === 0
                    ? "Nog geen gegevens."
                    : "Geen rijen die aan de filters voldoen."}
                </td>
              </tr>
            ) : (
              p.rijen.map((r, i) => {
                const echtIndex = (p.nummer - 1) * instellingen.paginagrootte + i;
                const sleutel = rijSleutel?.(r, echtIndex) ?? String(echtIndex);
                const subtotaal = subtotaalNa?.(r, echtIndex) ?? null;
                return (
                  <Fragment key={sleutel}>
                    <tr role={variant === "kaarten" ? "row" : undefined} data-zebra={instellingen.zebra && i % 2 === 1 ? "ja" : undefined} className={instellingen.zebra && i % 2 === 1 ? "bg-[var(--color-tabel-zebra)]" : undefined} data-focus-behoud={sleutel} tabIndex={-1}>
                      {zichtbaar.map((k) => (
                        <td key={k.id} role={variant === "kaarten" ? "cell" : undefined} data-label={k.label} className={`border-b border-outline-variant px-3 py-2 ${k.type === "bedrag" || k.type === "aantal" ? "text-right tabular-nums" : ""}`}>
                          {variant === "kaarten" ? <span data-cel-label="" className="hidden text-label-md text-on-surface-variant">{k.label}</span> : null}
                          {celWeergave ? celWeergave(k, r[k.id] ?? null, r, echtIndex) : cel(r[k.id] ?? null, k)}
                        </td>
                      ))}
                      {rijActies ? <td role={variant === "kaarten" ? "cell" : undefined} className="border-b border-outline-variant px-3 py-2 text-right">{rijActies(r, echtIndex)}</td> : null}
                    </tr>
                    {subtotaal ? (
                      <tr key={`subtotaal-${i}`} role={variant === "kaarten" ? "row" : undefined} data-subtotaal="" className="bg-surface-container-low font-semibold">
                        <td role={variant === "kaarten" ? "cell" : undefined} colSpan={zichtbaar.length + (rijActies ? 1 : 0)} className="border-b border-outline-variant px-3 py-2">
                          {subtotaal}
                        </td>
                      </tr>
                    ) : null}
                  </Fragment>
                );
              })
            )}
          </tbody>
        </table>
      </TabelScroller>

      <Paginering
        pagina={p.nummer}
        aantalPaginas={p.aantalPaginas}
        onPagina={setPaginaNr}
        label={`Pagina's van ${titel}`}
        grootte={instellingen.paginagrootte}
        groottes={PAGINAGROOTTES}
        onGrootte={(g) => zet({ paginagrootte: g as Paginagrootte })}
        className="border-t border-outline-variant pt-2"
      />
    </div>
  );
}

function KolomFilter({ kolom, rijen, filter, onZet }: { kolom: TabelKolom; rijen: readonly TabelGegevens[]; filter: TabelFilter | null; onZet: (f: TabelFilter | null) => void }) {
  const invoer = "min-h-11 rounded-md border border-outline px-2";
  if (kolom.type === "bedrag" || kolom.type === "aantal") {
    const f = filter?.soort === "vergelijk" ? filter : { soort: "vergelijk" as const, operator: ">=" as const, waarde: "" };
    return (
      <div className="flex flex-wrap items-center gap-2">
        <span className="min-w-32">{kolom.label}</span>
        <select aria-label={`Vergelijking voor ${kolom.label}`} className={invoer} value={f.operator} onChange={(e) => onZet({ ...f, operator: e.target.value as "=" | ">=" | "<=" })}>
          <option value=">=">minstens</option>
          <option value="<=">hoogstens</option>
          <option value="=">gelijk aan</option>
        </select>
        <input aria-label={`Waarde voor ${kolom.label}`} inputMode="decimal" className={`${invoer} w-28`} value={f.waarde} onChange={(e) => onZet(e.target.value === "" ? null : { ...f, waarde: e.target.value })} />
      </div>
    );
  }
  if (kolom.type === "datum") {
    const f = filter?.soort === "datum" ? filter : { soort: "datum" as const, van: null, tot: null };
    return (
      <div className="flex flex-wrap items-center gap-2">
        <span className="min-w-32">{kolom.label}</span>
        <input type="date" aria-label={`${kolom.label} vanaf`} className={invoer} value={f.van ?? ""} onChange={(e) => onZet(!e.target.value && !f.tot ? null : { ...f, van: e.target.value || null })} />
        <input type="date" aria-label={`${kolom.label} tot en met`} className={invoer} value={f.tot ?? ""} onChange={(e) => onZet(!e.target.value && !f.van ? null : { ...f, tot: e.target.value || null })} />
      </div>
    );
  }
  const waarden = [...new Set(rijen.map((r) => (r[kolom.id] === null || r[kolom.id] === undefined ? "" : String(r[kolom.id]))))].filter(Boolean);
  if (waarden.length > 0 && waarden.length <= 12) {
    const gekozen = filter?.soort === "keuze" ? filter.waarden : [];
    return (
      <div className="flex flex-wrap items-center gap-2">
        <span className="min-w-32">{kolom.label}</span>
        <select multiple aria-label={`Waarden voor ${kolom.label}`} className={`${invoer} min-w-40`} value={gekozen} onChange={(e) => {
          const w = [...e.target.selectedOptions].map((o) => o.value);
          onZet(w.length ? { soort: "keuze", waarden: w } : null);
        }}>
          {waarden.map((w) => (
            <option key={w} value={w}>
              {w}
            </option>
          ))}
        </select>
      </div>
    );
  }
  const f = filter?.soort === "bevat" ? filter : { soort: "bevat" as const, waarde: "" };
  return (
    <label className="flex flex-wrap items-center gap-2">
      <span className="min-w-32">{kolom.label}</span>
      <input aria-label={`${kolom.label} bevat`} className={invoer} value={f.waarde} onChange={(e) => onZet(e.target.value === "" ? null : { soort: "bevat", waarde: e.target.value })} />
    </label>
  );
}
