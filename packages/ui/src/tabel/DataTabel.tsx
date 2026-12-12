import { Fragment, useId, useMemo, useState, type ReactNode } from "react";
import { formatBedrag, formatDatum, formatGetal } from "../format";
import { leesDecimaal, somDecimaal } from "../grafiek/decimaal";
import { Datumveld, Invoerveld, Keuzelijst, MeervoudigeKeuzelijst } from "../componenten/Invoer";
import { Knop } from "../componenten/Knop";
import { Paginering } from "../componenten/Paginering";
import { Selectievakje } from "../componenten/Selectievakje";
import { TabelScroller, werkKolomHoverBij, wisKolomHover } from "../componenten/Tabel";
import { SorteerKop } from "../componenten/Tabelhulp";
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
  /** Afdrukweergave: toont alle verwerkte rijen zonder paginering of werkbalk. */
  afdruk?: boolean;
  /** Houdt de kopregel met matglas bovenaan vast (standaard aan). */
  kleefkop?: boolean;
  /** Optionele maximale hoogte voor verticaal scrollen binnen de tabel. */
  maxHoogte?: string;
  /** Zet rijselectie met live som van bedragkolommen aan. */
  selecteerbaar?: boolean;
  /** Gecontroleerde selectie van rijsleutels. */
  geselecteerd?: ReadonlySet<string>;
  /** Wordt aangeroepen wanneer de rijselectie wijzigt. */
  onSelectie?: (sleutels: Set<string>) => void;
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

/**
 * Herbruikbare gegevenstabel (docs/RAPPORTAGE-FO.md §8a): zebra aan/uit, kolommen tonen, verbergen en
 * verplaatsen, sorteren per kolom (oplopend, aflopend, uit; `aria-sort`), filters per kolom (tekst,
 * getal of bedrag, datumbereik, keuzelijst), paginering met het totaal en optionele rijselectie met
 * exacte som van bedragkolommen. De instellingen zijn van de aanroeper (`instellingen`/`onWijzig`),
 * zodat ze met een rapport of sjabloon mee kunnen.
 */
export function DataTabel({
  titel,
  kolommen,
  rijen,
  instellingen,
  onWijzig,
  celWeergave,
  rijActies,
  subtotaalNa,
  rijSleutel,
  variant = "tabel",
  afdruk = false,
  kleefkop = true,
  maxHoogte,
  selecteerbaar = false,
  geselecteerd,
  onSelectie,
}: DataTabelProps) {
  const id = useId();
  const [paginaNr, setPaginaNr] = useState(1);
  const [menuOpen, setMenuOpen] = useState(false);
  const [eigenSelectie, setEigenSelectie] = useState<Set<string>>(() => new Set());
  const actieveSelectie = geselecteerd ?? eigenSelectie;
  const zetSelectie = (volgende: Set<string>) => {
    if (!geselecteerd) setEigenSelectie(volgende);
    onSelectie?.(volgende);
  };

  const geordend = geordendeKolommen(kolommen, instellingen);
  const zichtbaar = geordend.filter((k) => k.zichtbaar);
  const verwerkt = useMemo(() => verwerk(rijen, kolommen, instellingen), [rijen, kolommen, instellingen]);
  const p = pagina(verwerkt, paginaNr, instellingen.paginagrootte);
  const startIndex = (p.nummer - 1) * instellingen.paginagrootte;
  const eindIndex = startIndex + instellingen.paginagrootte;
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
  const sorteerZichtbaar = sortering && zichtbaar.some((k) => k.id === sortering.kolom);
  const sorteerWaarde = sorteerZichtbaar ? `${sortering.kolom}:${sortering.richting}` : "";

  const sleutelVoorRij = (r: TabelGegevens, index: number) => rijSleutel?.(r, index) ?? String(index);
  const paginaSleutels = p.rijen.map((r, i) => sleutelVoorRij(r, (p.nummer - 1) * instellingen.paginagrootte + i));
  const gekozenOpPagina = paginaSleutels.filter((s) => actieveSelectie.has(s));
  const allesOpPaginaAan = paginaSleutels.length > 0 && gekozenOpPagina.length === paginaSleutels.length;
  const deelOpPaginaAan = gekozenOpPagina.length > 0 && !allesOpPaginaAan;

  const geselecteerdeRijen: TabelGegevens[] = [];
  if (selecteerbaar && actieveSelectie.size > 0) {
    verwerkt.forEach((r, idx) => {
      if (actieveSelectie.has(sleutelVoorRij(r, idx))) geselecteerdeRijen.push(r);
    });
  }

  const bedragSommen =
    geselecteerdeRijen.length === 0
      ? []
      : zichtbaar
          .filter((k) => k.type === "bedrag")
          .map((k) => {
            const bedragen = geselecteerdeRijen
              .map((r) => r[k.id])
              .filter((w): w is string => typeof w === "string" && leesDecimaal(w) !== null);
            return { id: k.id, label: k.label, som: formatBedrag(somDecimaal(bedragen)) };
          });

  const toonSelectie = selecteerbaar && !afdruk;
  const aantalKolommen = zichtbaar.length + (rijActies && !afdruk ? 1 : 0) + (toonSelectie ? 1 : 0);
  const kopKleefKlassen = kleefkop
    ? "sticky top-0 z-10 bg-[var(--immersie-glas)] backdrop-blur-md print:static print:backdrop-blur-none"
    : "";

  return (
    <div className="flex flex-col gap-2" data-testid="datatabel" data-immersief="aanwijzen">
      {!afdruk ? (
        <>
          <div className="flex flex-wrap items-center gap-2 text-sm print:hidden">
            <Knop variant="secundair" className="px-3 text-body-sm" aria-expanded={menuOpen} aria-controls={`${id}-menu`} onClick={() => setMenuOpen((o) => !o)}>
              {`Tabelinstellingen${aantalFilters ? ` (${aantalFilters} ${aantalFilters === 1 ? "filter" : "filters"})` : ""}`}
            </Knop>
            <span className="text-[var(--color-on-surface-variant)]" aria-live="polite">{`${verwerkt.length} van ${rijen.length} rijen`}</span>
          </div>
          <div id={`${id}-menu`} hidden={!menuOpen} className="flex flex-col gap-3 rounded-md border border-outline-variant p-3 text-sm print:hidden">
            <Selectievakje label="Zebrastrepen" checked={instellingen.zebra} onChange={(e) => zet({ zebra: e.target.checked })} />
            <fieldset className="flex flex-col gap-1">
              <legend className="font-semibold">Kolommen</legend>
              {geordend.map((k, i) => (
                <div key={k.id} className="flex flex-wrap items-center gap-2">
                  <Selectievakje
                    label={k.label}
                    className="flex-1"
                    checked={k.zichtbaar}
                    disabled={k.zichtbaar && zichtbaar.length === 1}
                    onChange={(e) => zet({ kolommen: volgorde.map((v) => (v.id === k.id ? { ...v, zichtbaar: e.target.checked } : v)) })}
                  />
                  <Knop variant="secundair" className="min-w-11 px-2 text-body-sm" aria-label={`${k.label} omhoog`} disabled={i === 0} onClick={() => verplaats(i, -1)}>
                    ↑
                  </Knop>
                  <Knop variant="secundair" className="min-w-11 px-2 text-body-sm" aria-label={`${k.label} omlaag`} disabled={i === geordend.length - 1} onClick={() => verplaats(i, 1)}>
                    ↓
                  </Knop>
                </div>
              ))}
            </fieldset>
            <fieldset className="flex flex-col gap-3">
              <legend className="font-semibold">Filters</legend>
              {geordend.map((k) => (
                <KolomFilter key={k.id} kolom={k} rijen={rijen} filter={instellingen.filters[k.id] ?? null} onZet={(f) => zetFilter(k.id, f)} />
              ))}
              {aantalFilters ? (
                <Knop variant="tekst" className="self-start px-2 text-body-sm underline" onClick={() => zet({ filters: {} })}>
                  Alle filters wissen
                </Knop>
              ) : null}
            </fieldset>
          </div>

          {toonSelectie && geselecteerdeRijen.length > 0 ? (
            <div
              role="status"
              aria-live="polite"
              data-selectie-samenvatting=""
              className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-outline-variant bg-surface-container-low px-3 py-2 text-body-sm text-on-surface print:hidden"
            >
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="font-semibold">
                  {`${geselecteerdeRijen.length} ${geselecteerdeRijen.length === 1 ? "rij" : "rijen"} geselecteerd`}
                </span>
                {bedragSommen.map((b) => (
                  <span key={b.id} className="tabular-nums">
                    <span className="text-on-surface-variant">{b.label}: </span>
                    <span className="font-semibold">{b.som}</span>
                  </span>
                ))}
              </div>
              <Knop variant="tekst" className="px-2 text-body-sm" onClick={() => zetSelectie(new Set())}>
                Selectie wissen
              </Knop>
            </div>
          ) : null}

          {variant === "kaarten" ? (
            <div className="flex items-center gap-2 text-sm md:hidden print:hidden">
              <Keuzelijst
                id={`${id}-sorteer`}
                label="Sorteren"
                grootte="compact"
                value={sorteerWaarde}
                onChange={(e) => {
                  const [kolom, richting] = e.target.value.split(":");
                  zet(e.target.value === "" || !kolom ? { sortering: null } : { sortering: { kolom, richting: richting === "af" ? "af" : "op" } });
                }}
                opties={[
                  { waarde: "", label: "Standaardvolgorde" },
                  ...zichtbaar.flatMap((k) => [
                    { waarde: `${k.id}:op`, label: `${k.label} oplopend` },
                    { waarde: `${k.id}:af`, label: `${k.label} aflopend` },
                  ]),
                ]}
              />
            </div>
          ) : null}
        </>
      ) : null}

      <TabelScroller label={titel} maxHoogte={maxHoogte}>
        <table
          role={variant === "kaarten" ? "table" : undefined}
          className="w-full border-collapse text-body-md [&_tbody>tr:hover]:bg-[var(--immersie-gloed)] print:[&_tbody>tr:hover]:bg-transparent [&_[data-kolom-hover]]:bg-[var(--immersie-gloed)] print:[&_[data-kolom-hover]]:bg-transparent"
          data-variant={variant}
          data-geen-zebra={instellingen.zebra ? undefined : ""}
          onPointerOver={(e) => {
            const inKaartModus =
              variant === "kaarten" &&
              typeof window !== "undefined" &&
              typeof window.matchMedia === "function" &&
              window.matchMedia("(max-width: 767px)").matches;
            werkKolomHoverBij(e.currentTarget, e.target, inKaartModus ? "kaarten" : "tabel");
          }}
          onPointerLeave={(e) => wisKolomHover(e.currentTarget)}
        >
          <caption className="sr-only">{titel}</caption>
          <thead role={variant === "kaarten" ? "rowgroup" : undefined}>
            <tr role={variant === "kaarten" ? "row" : undefined}>
              {toonSelectie ? (
                <th scope="col" role="columnheader" className={`w-12 border-b border-outline-variant px-3 py-1 text-left print:hidden ${kopKleefKlassen}`}>
                  <Selectievakje
                    label="Alle zichtbare rijen selecteren"
                    labelZichtbaar={false}
                    checked={allesOpPaginaAan}
                    onbepaald={deelOpPaginaAan}
                    disabled={paginaSleutels.length === 0}
                    onChange={() => {
                      const volgende = new Set(actieveSelectie);
                      if (allesOpPaginaAan) {
                        for (const s of paginaSleutels) volgende.delete(s);
                      } else {
                        for (const s of paginaSleutels) volgende.add(s);
                      }
                      zetSelectie(volgende);
                    }}
                  />
                </th>
              ) : null}
              {zichtbaar.map((k) => {
                const s = instellingen.sortering?.kolom === k.id ? instellingen.sortering.richting : null;
                const richting = s === "op" ? "oplopend" : s === "af" ? "aflopend" : null;
                const rechts = k.type === "bedrag" || k.type === "aantal";
                return (
                  afdruk ? (
                    <th key={k.id} scope="col" role="columnheader" aria-sort={richting ? (richting === "oplopend" ? "ascending" : "descending") : "none"} className={`border-b border-outline-variant px-3 py-2 text-label-md text-on-surface ${rechts ? "text-right" : "text-left"} ${kopKleefKlassen}`}>
                      <span>{k.label}</span>
                    </th>
                  ) : (
                    <SorteerKop
                      key={k.id}
                      bedrag={rechts}
                      richting={richting}
                      className={kopKleefKlassen}
                      role={variant === "kaarten" ? "columnheader" : undefined}
                      onSorteer={() => zet({ sortering: volgendeSortering(instellingen.sortering, k.id) })}
                    >
                      {k.label}
                    </SorteerKop>
                  )
                );
              })}
              {rijActies && !afdruk ? (
                <th scope="col" role="columnheader" className={`border-b border-outline-variant px-3 py-2 text-right text-label-md text-on-surface print:hidden ${kopKleefKlassen}`}>
                  Acties
                </th>
              ) : null}
            </tr>
          </thead>
          <tbody role={variant === "kaarten" ? "rowgroup" : undefined}>
            {verwerkt.length === 0 ? (
              <tr role={variant === "kaarten" ? "row" : undefined}>
                <td role={variant === "kaarten" ? "cell" : undefined} colSpan={aantalKolommen} className="px-3 py-4 text-center text-on-surface-variant">
                  {rijen.length === 0
                    ? "Nog geen gegevens."
                    : "Geen rijen die aan de filters voldoen."}
                </td>
              </tr>
            ) : (
              verwerkt.map((r, echtIndex) => {
                const opPagina = afdruk || (echtIndex >= startIndex && echtIndex < eindIndex);
                const zebraIndex = afdruk ? echtIndex : opPagina ? echtIndex - startIndex : echtIndex;
                const zebraActief = instellingen.zebra && zebraIndex % 2 === 1;
                const sleutel = sleutelVoorRij(r, echtIndex);
                const isGeselecteerd = toonSelectie && actieveSelectie.has(sleutel);
                const subtotaal = subtotaalNa?.(r, echtIndex) ?? null;
                const vervolgClass = !opPagina ? "print:table-row" : "";
                return (
                  <Fragment key={sleutel}>
                    <tr
                      role={variant === "kaarten" ? "row" : undefined}
                      hidden={!opPagina ? true : undefined}
                      data-afdruk-vervolg={!opPagina ? "" : undefined}
                      data-zebra={opPagina && zebraActief ? "ja" : undefined}
                      data-gemarkeerd={opPagina && isGeselecteerd ? "" : undefined}
                      className={[zebraActief ? "bg-[var(--color-tabel-zebra)]" : "", vervolgClass].filter(Boolean).join(" ") || undefined}
                      data-focus-behoud={sleutel}
                      tabIndex={-1}
                    >
                      {toonSelectie ? (
                        <td role={variant === "kaarten" ? "cell" : undefined} className="border-b border-outline-variant px-3 py-1 print:hidden">
                          {opPagina ? (
                            <Selectievakje
                              label={`Selecteer rij ${sleutel}`}
                              labelZichtbaar={false}
                              checked={isGeselecteerd}
                              onChange={(e) => {
                                const volgende = new Set(actieveSelectie);
                                if (e.target.checked) volgende.add(sleutel);
                                else volgende.delete(sleutel);
                                zetSelectie(volgende);
                              }}
                            />
                          ) : null}
                        </td>
                      ) : null}
                      {zichtbaar.map((k) => (
                        <td key={k.id} role={variant === "kaarten" ? "cell" : undefined} data-label={k.label} className={`border-b border-outline-variant px-3 py-2 ${k.type === "bedrag" || k.type === "aantal" ? "text-right tabular-nums" : ""}`}>
                          {variant === "kaarten" ? <span data-cel-label="" className="hidden text-label-md text-on-surface-variant">{k.label}</span> : null}
                          {celWeergave ? celWeergave(k, r[k.id] ?? null, r, echtIndex) : cel(r[k.id] ?? null, k)}
                        </td>
                      ))}
                      {rijActies && !afdruk ? (
                        <td role={variant === "kaarten" ? "cell" : undefined} data-label="Acties" className="border-b border-outline-variant px-3 py-2 text-right print:hidden">
                          {variant === "kaarten" ? <span data-cel-label="" className="hidden text-label-md text-on-surface-variant">Acties</span> : null}
                          {rijActies(r, echtIndex)}
                        </td>
                      ) : null}
                    </tr>
                    {subtotaal ? (
                      <tr
                        key={`subtotaal-${echtIndex}`}
                        role={variant === "kaarten" ? "row" : undefined}
                        hidden={!opPagina ? true : undefined}
                        data-afdruk-vervolg={!opPagina ? "" : undefined}
                        data-subtotaal=""
                        className={["bg-surface-container-low font-semibold", vervolgClass].filter(Boolean).join(" ")}
                      >
                        <td role={variant === "kaarten" ? "cell" : undefined} colSpan={aantalKolommen} className="border-b border-outline-variant px-3 py-2">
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

      {!afdruk ? (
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
      ) : null}
    </div>
  );
}

function KolomFilter({ kolom, rijen, filter, onZet }: { kolom: TabelKolom; rijen: readonly TabelGegevens[]; filter: TabelFilter | null; onZet: (f: TabelFilter | null) => void }) {
  if (kolom.type === "bedrag" || kolom.type === "aantal") {
    const f = filter?.soort === "vergelijk" ? filter : { soort: "vergelijk" as const, operator: ">=" as const, waarde: "" };
    return (
      <div className="flex flex-wrap items-center gap-2">
        <span className="min-w-32">{kolom.label}</span>
        <Keuzelijst
          label={`Vergelijking voor ${kolom.label}`}
          labelZichtbaar={false}
          grootte="compact"
          value={f.operator}
          onChange={(e) => onZet({ ...f, operator: e.target.value as "=" | ">=" | "<=" })}
          opties={[
            { waarde: ">=", label: "minstens" },
            { waarde: "<=", label: "hoogstens" },
            { waarde: "=", label: "gelijk aan" },
          ]}
        />
        <Invoerveld
          label={`Waarde voor ${kolom.label}`}
          labelZichtbaar={false}
          grootte="compact"
          inputMode="decimal"
          className="w-28"
          value={f.waarde}
          onChange={(e) => onZet(e.target.value === "" ? null : { ...f, waarde: e.target.value })}
        />
      </div>
    );
  }
  if (kolom.type === "datum") {
    const f = filter?.soort === "datum" ? filter : { soort: "datum" as const, van: null, tot: null };
    return (
      <div className="flex flex-wrap items-start gap-2">
        <span className="min-w-32 pt-2.5">{kolom.label}</span>
        <Datumveld
          label={`${kolom.label} vanaf`}
          labelZichtbaar={false}
          grootte="compact"
          hulptekst=""
          className="w-44"
          iso={f.van}
          onIso={(iso) => onZet(!iso && !f.tot ? null : { ...f, van: iso })}
        />
        <Datumveld
          label={`${kolom.label} tot en met`}
          labelZichtbaar={false}
          grootte="compact"
          hulptekst=""
          className="w-44"
          iso={f.tot}
          onIso={(iso) => onZet(!iso && !f.van ? null : { ...f, tot: iso })}
        />
      </div>
    );
  }
  const waarden = [...new Set(rijen.map((r) => (r[kolom.id] === null || r[kolom.id] === undefined ? "" : String(r[kolom.id]))))].filter(Boolean);
  if (waarden.length > 0 && waarden.length <= 12) {
    const gekozen = filter?.soort === "keuze" ? filter.waarden : [];
    return (
      <div className="flex flex-wrap items-start gap-2">
        <span className="min-w-32 pt-2.5">{kolom.label}</span>
        <MeervoudigeKeuzelijst
          label={`Waarden voor ${kolom.label}`}
          grootte="compact"
          className="min-w-56 flex-1"
          opties={waarden.map((w) => ({ waarde: w, label: w }))}
          waarden={gekozen}
          onWijzig={(w) => onZet(w.length ? { soort: "keuze", waarden: w } : null)}
        />
      </div>
    );
  }
  const f = filter?.soort === "bevat" ? filter : { soort: "bevat" as const, waarde: "" };
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="min-w-32">{kolom.label}</span>
      <Invoerveld
        label={`${kolom.label} bevat`}
        labelZichtbaar={false}
        grootte="compact"
        value={f.waarde}
        onChange={(e) => onZet(e.target.value === "" ? null : { soort: "bevat", waarde: e.target.value })}
      />
    </div>
  );
}
