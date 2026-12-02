import { alsAppFout, type Revisie } from "@boekhouder/contracts";
import { Loader2, RotateCcw, Undo2 } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { formatDatumTijd } from "../format";
import { Invoerveld } from "./Invoer";
import { Knop } from "./Knop";
import { Melding } from "./Status";
import { Skelet } from "./Toestanden";
import { UitklapPijl, UitklapVlak, ZONDER_BEWEGING } from "./UitklapVlak";

export type RevisieVergelijk = "regels" | "naast";

export interface RevisiehistorieProps {
  /** `null` betekent: nog aan het laden. */
  revisies: readonly Revisie[] | null;
  /** Leesbare veldnamen voor de diff. */
  veldLabels: Record<string, string>;
  /** Of de gebruiker mag herstellen; zonder dit recht is er geen herstelknop. */
  magHerstellen: boolean;
  /**
   * Herstelt één versie. De teruggegeven tekst is de melding die de lijst toont; `null` betekent
   * geen melding. Een fout wordt in de lijst getoond en niet doorgegeven aan de pagina.
   */
  onHerstel: (revisie: Revisie, reden: string) => Promise<string | null> | string | null;
  /** Draait een eerdere herstelgebeurtenis terug; alleen getoond bij een versie met een reden. */
  onTerugdraaien?: (revisie: Revisie, reden: string) => Promise<string | null> | string | null;
  /** Opnieuw laden na een fout. */
  onOpnieuw?: () => void;
  /** Fout bij het laden van de lijst. */
  fout?: string | null;
  titel?: string;
  uitleg?: string;
  leegTekst?: string;
  /** `regels` toont oud → nieuw; `naast` zet oud en nieuw in twee kolommen. */
  vergelijk?: RevisieVergelijk;
  /** Toont een filter op gebruiker en datum. */
  filterbaar?: boolean;
  filterGebruikerLabel?: string;
  filterVanLabel?: string;
  filterTotLabel?: string;
  alleGebruikersLabel?: string;
  className?: string;
}

interface RevisieMetVerschil {
  revisie: Revisie;
  wijzigingen: { veld: string; oud: string; nieuw: string }[];
}

const AMSTERDAM_DATUM = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Europe/Amsterdam",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

function datumInAmsterdam(iso: string): string {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "" : AMSTERDAM_DATUM.format(d);
}

/**
 * Bewaarde versies van één entiteit als tijdlijn (immersieve standaard *Tijdlijn met uitklapbare versies*): per
 * versie een stip op de lijn; de gewijzigde velden klappen open en de stip kleurt mee. wie, wanneer, de gewijzigde velden en een herstelknop.
 * Herstellen schrijft een nieuwe versie; er wordt niets verwijderd. De lijst is presentatie: het
 * laden en het herstellen blijven bij de aanroeper (en de app-laag controleert het recht opnieuw).
 */
export function Revisiehistorie({
  revisies,
  veldLabels,
  magHerstellen,
  onHerstel,
  onTerugdraaien,
  onOpnieuw,
  fout,
  titel = "Bewaard",
  uitleg = "Elke versie blijft bewaard. Herstellen schrijft een nieuwe versie; er wordt niets verwijderd.",
  leegTekst = "Nog geen bewaarde versies.",
  vergelijk = "regels",
  filterbaar = false,
  filterGebruikerLabel = "Gebruiker",
  filterVanLabel = "Vanaf",
  filterTotLabel = "Tot en met",
  alleGebruikersLabel = "Alle gebruikers",
  className = "",
}: RevisiehistorieProps) {
  const id = useId();
  const [herstelVan, setHerstelVan] = useState<Revisie | null>(null);
  const [reden, setReden] = useState("");
  const [terugVan, setTerugVan] = useState<Revisie | null>(null);
  const [terugReden, setTerugReden] = useState("");
  const [bezig, setBezig] = useState(false);
  const [melding, setMelding] = useState<string | null>(null);
  const [herstelFout, setHerstelFout] = useState<string | null>(null);
  const [filterGebruiker, setFilterGebruiker] = useState("");
  const [filterVan, setFilterVan] = useState("");
  const [filterTot, setFilterTot] = useState("");
  const [openIds, setOpenIds] = useState<ReadonlySet<string>>(new Set());
  const wisselOpen = (rid: string) =>
    setOpenIds((huidig) => {
      const volgend = new Set(huidig);
      if (volgend.has(rid)) volgend.delete(rid);
      else volgend.add(rid);
      return volgend;
    });
  const herstelKnoppen = useRef(new Map<string, HTMLButtonElement>());
  const vorigeHerstelId = useRef<string | null>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (wasOpen.current && herstelVan === null && vorigeHerstelId.current) {
      herstelKnoppen.current.get(vorigeHerstelId.current)?.focus();
    }
    wasOpen.current = herstelVan !== null;
  }, [herstelVan]);

  const metVerschil = useMemo<RevisieMetVerschil[]>(() => {
    if (revisies === null) return [];
    return revisies.map((revisie, nummer) => ({
      revisie,
      wijzigingen: verschil(revisies[nummer + 1]?.snapshot ?? null, revisie.snapshot, veldLabels),
    }));
  }, [revisies, veldLabels]);

  const gebruikers = useMemo(
    () => [...new Set((revisies ?? []).map((r) => r.gebruikerNaam ?? "onbekend"))].sort((a, b) => a.localeCompare(b, "nl")),
    [revisies],
  );

  const zichtbaar = metVerschil.filter(({ revisie }) => {
    if (filterGebruiker && (revisie.gebruikerNaam ?? "onbekend") !== filterGebruiker) return false;
    const datum = datumInAmsterdam(revisie.tijdstipUtc);
    if (filterVan && datum < filterVan) return false;
    if (filterTot && datum > filterTot) return false;
    return true;
  });

  async function herstel() {
    if (!herstelVan) return;
    const tekst = reden.trim();
    if (!tekst) return;
    setBezig(true);
    setHerstelFout(null);
    try {
      const uitkomst = await onHerstel(herstelVan, tekst);
      setMelding(uitkomst);
      setHerstelVan(null);
      setReden("");
    } catch (e) {
      setHerstelFout(alsAppFout(e).melding);
    } finally {
      setBezig(false);
    }
  }

  async function draaiTerug() {
    if (!terugVan || !onTerugdraaien) return;
    const tekst = terugReden.trim();
    if (!tekst) return;
    setBezig(true);
    setHerstelFout(null);
    try {
      const uitkomst = await onTerugdraaien(terugVan, tekst);
      setMelding(uitkomst);
      setTerugVan(null);
      setTerugReden("");
    } catch (e) {
      setHerstelFout(alsAppFout(e).melding);
    } finally {
      setBezig(false);
    }
  }

  return (
    <section aria-labelledby={`${id}-kop`} className={className}>
      <h3 id={`${id}-kop`} className="text-title-md text-on-surface">
        {titel}
      </h3>
      <p className="mt-1 text-body-sm text-on-surface-variant">{uitleg}</p>

      {filterbaar && revisies !== null && revisies.length > 0 ? (
        <div className="mt-3 flex flex-wrap items-end gap-3 rounded-md border border-outline-variant bg-surface-container-low p-3">
          <label className="flex flex-col gap-1 text-label-md text-on-surface">
            {filterGebruikerLabel}
            <select
              value={filterGebruiker}
              onChange={(e) => setFilterGebruiker(e.target.value)}
              className="min-h-11 rounded-md border border-outline bg-surface-container-lowest px-2 text-body-md text-on-surface"
            >
              <option value="">{alleGebruikersLabel}</option>
              {gebruikers.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1 text-label-md text-on-surface">
            {filterVanLabel}
            <input
              type="date"
              value={filterVan}
              onChange={(e) => setFilterVan(e.target.value)}
              className="min-h-11 rounded-md border border-outline bg-surface-container-lowest px-2 text-body-md text-on-surface"
            />
          </label>
          <label className="flex flex-col gap-1 text-label-md text-on-surface">
            {filterTotLabel}
            <input
              type="date"
              value={filterTot}
              onChange={(e) => setFilterTot(e.target.value)}
              className="min-h-11 rounded-md border border-outline bg-surface-container-lowest px-2 text-body-md text-on-surface"
            />
          </label>
          {filterGebruiker || filterVan || filterTot ? (
            <Knop
              variant="tekst"
              onClick={() => {
                setFilterGebruiker("");
                setFilterVan("");
                setFilterTot("");
              }}
            >
              Filter wissen
            </Knop>
          ) : null}
        </div>
      ) : null}

      {revisies === null && !fout ? (
        <div className="mt-3 space-y-2" aria-busy="true">
          <p className="text-body-md text-on-surface-variant">Bewaarde versies laden…</p>
          <Skelet className="h-10" />
          <Skelet className="h-10" />
          <Skelet className="h-10" />
        </div>
      ) : null}

      {fout ? (
        <div className="mt-3 space-y-2">
          <Melding toon="kritiek" titel="De bewaarde versies konden niet worden geladen.">
            {fout}
          </Melding>
          {onOpnieuw ? (
            <Knop variant="secundair" onClick={onOpnieuw}>
              Opnieuw laden
            </Knop>
          ) : null}
        </div>
      ) : null}

      {herstelFout ? (
        <div className="mt-3">
          <Melding toon="kritiek" titel="Herstellen is niet gelukt.">
            {herstelFout}
          </Melding>
        </div>
      ) : null}

      {revisies !== null && revisies.length === 0 ? <p className="mt-3 text-body-md text-on-surface-variant">{leegTekst}</p> : null}
      {revisies !== null && revisies.length > 0 && zichtbaar.length === 0 ? (
        <p className="mt-3 text-body-md text-on-surface-variant">Geen versies die aan het filter voldoen.</p>
      ) : null}

      {zichtbaar.length > 0 ? (
        <ol className="mt-3 list-none p-0" data-weergave-revisies="tijdlijn">
          {zichtbaar.map(({ revisie, wijzigingen }, nummer) => (
            <li key={revisie.id} className="relative pb-3 pl-7 last:pb-0" data-open={openIds.has(revisie.id) ? "" : undefined}>
              {nummer < zichtbaar.length - 1 ? <span aria-hidden="true" className="absolute top-6 bottom-0 left-[7px] w-px bg-on-surface/[0.12]" /> : null}
              <span
                aria-hidden="true"
                data-revisie-stip=""
                className={`absolute top-1.5 left-0 size-[15px] rounded-full border-2 border-primary transition-[background-color,transform] duration-200 ${ZONDER_BEWEGING} ${
                  openIds.has(revisie.id) ? "scale-110 bg-primary" : "bg-surface-container-lowest"
                }`}
              />
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span id={`${id}-versie-${revisie.id}`} className="text-title-md text-on-surface">
                  Versie {revisie.versie}
                </span>
                <span className="text-body-sm text-on-surface-variant">{formatDatumTijd(revisie.tijdstipUtc)}</span>
                <span className="text-body-sm text-on-surface-variant">
                  {`Door ${revisie.gebruikerNaam ?? "onbekend"}${revisie.rol ? ` (${revisie.rol})` : ""}`}
                </span>
                <span className="ml-auto text-body-sm text-on-surface-variant">
                  {wijzigingen.length === 0 ? "Geen veld gewijzigd" : wijzigingen.length === 1 ? "1 gewijzigd veld" : `${wijzigingen.length} gewijzigde velden`}
                </span>
              </div>
              {revisie.reden ? <p className="mt-1 text-body-sm text-on-surface-variant">Reden: {revisie.reden}</p> : null}
              {wijzigingen.length ? (
                <div className="mt-1">
                  <button
                    type="button"
                    aria-expanded={openIds.has(revisie.id)}
                    aria-controls={`${id}-diff-${revisie.id}`}
                    aria-describedby={`${id}-versie-${revisie.id}`}
                    onClick={() => wisselOpen(revisie.id)}
                    className="inline-flex min-h-11 items-center gap-1 rounded-md px-1 text-body-sm text-primary hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-secondary"
                  >
                    Gewijzigde velden tonen
                    <UitklapPijl open={openIds.has(revisie.id)} />
                  </button>
                  <UitklapVlak id={`${id}-diff-${revisie.id}`} open={openIds.has(revisie.id)}>
                    <div className="rounded-md bg-on-surface/[0.04] p-2">
                      <Wijzigingen wijzigingen={wijzigingen} veldLabels={veldLabels} modus={vergelijk} />
                    </div>
                  </UitklapVlak>
                </div>
              ) : null}
              {magHerstellen && herstelVan?.id !== revisie.id && terugVan?.id !== revisie.id ? (
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <Knop
                    ref={(el) => {
                      if (el) herstelKnoppen.current.set(revisie.id, el);
                      else herstelKnoppen.current.delete(revisie.id);
                    }}
                    variant="tekst"
                    onClick={() => {
                      vorigeHerstelId.current = revisie.id;
                      setHerstelVan(revisie);
                      setReden("");
                      setMelding(null);
                      setHerstelFout(null);
                    }}
                    icoon={<RotateCcw size={16} />}
                    aria-describedby={`${id}-versie-${revisie.id}`}
                  >
                    Deze versie herstellen
                  </Knop>
                </div>
              ) : null}
              {onTerugdraaien && revisie.reden && herstelVan?.id !== revisie.id && terugVan?.id !== revisie.id ? (
                <div className="mt-2">
                  <Knop
                    variant="tekst"
                    onClick={() => {
                      setTerugVan(revisie);
                      setTerugReden("");
                      setMelding(null);
                      setHerstelFout(null);
                    }}
                    icoon={<Undo2 size={16} />}
                  >
                    Herstel ongedaan maken
                  </Knop>
                </div>
              ) : null}
              {magHerstellen && herstelVan?.id === revisie.id ? (
                <form
                  aria-labelledby={`${id}-herstelvraag`}
                  className="mt-3 space-y-3 rounded-md border border-status-aandacht-rand bg-status-aandacht-vlak p-3"
                  onSubmit={(e) => {
                    e.preventDefault();
                    void herstel();
                  }}
                >
                  <p id={`${id}-herstelvraag`} className="text-body-md">
                    Weet u zeker dat u naar versie {revisie.versie} wilt teruggaan?
                  </p>
                  <Invoerveld
                    label="Reden van het herstel"
                    hulptekst="Deze reden komt in de nieuwe versie te staan."
                    placeholder="Bijvoorbeeld: typefout in de naam hersteld"
                    value={reden}
                    maxLength={200}
                    onChange={(e) => setReden(e.target.value)}
                    autoFocus
                    required
                  />
                  <div className="flex flex-wrap justify-end gap-2">
                    <Knop
                      variant="secundair"
                      onClick={() => {
                        setHerstelVan(null);
                        setReden("");
                      }}
                      disabled={bezig}
                    >
                      Annuleren
                    </Knop>
                    <Knop type="submit" disabled={bezig || !reden.trim()} icoon={bezig ? <Loader2 size={16} className="animate-spin" /> : undefined}>
                      Herstellen
                    </Knop>
                  </div>
                </form>
              ) : null}
              {onTerugdraaien && terugVan?.id === revisie.id ? (
                <form
                  aria-labelledby={`${id}-terugvraag`}
                  className="mt-3 space-y-3 rounded-md border border-status-aandacht-rand bg-status-aandacht-vlak p-3"
                  onSubmit={(e) => {
                    e.preventDefault();
                    void draaiTerug();
                  }}
                >
                  <p id={`${id}-terugvraag`} className="text-body-md">
                    Weet u zeker dat u deze herstelgebeurtenis wilt terugdraaien?
                  </p>
                  <Invoerveld
                    label="Reden van het terugdraaien"
                    hulptekst="Deze reden komt in de nieuwe versie te staan."
                    value={terugReden}
                    maxLength={200}
                    onChange={(e) => setTerugReden(e.target.value)}
                    autoFocus
                    required
                  />
                  <div className="flex flex-wrap justify-end gap-2">
                    <Knop
                      variant="secundair"
                      onClick={() => {
                        setTerugVan(null);
                        setTerugReden("");
                      }}
                      disabled={bezig}
                    >
                      Annuleren
                    </Knop>
                    <Knop type="submit" disabled={bezig || !terugReden.trim()} icoon={bezig ? <Loader2 size={16} className="animate-spin" /> : undefined}>
                      Terugdraaien
                    </Knop>
                  </div>
                </form>
              ) : null}
            </li>
          ))}
        </ol>
      ) : null}
      <p role="status" aria-live="polite" className="mt-2 min-h-5 text-body-sm text-status-succes-tekst">
        {melding}
      </p>
    </section>
  );
}

function Wijzigingen({
  wijzigingen,
  veldLabels,
  modus,
}: {
  wijzigingen: readonly { veld: string; oud: string; nieuw: string }[];
  veldLabels: Record<string, string>;
  modus: RevisieVergelijk;
}) {
  if (modus === "naast") {
    return (
      <table className="mt-2 w-full border-collapse text-body-sm">
        <caption className="sr-only">Gewijzigde velden, oud en nieuw naast elkaar</caption>
        <thead>
          <tr>
            <th scope="col" className="border-b border-outline-variant px-2 py-1 text-left">Veld</th>
            <th scope="col" className="border-b border-outline-variant px-2 py-1 text-left">Oud</th>
            <th scope="col" className="border-b border-outline-variant px-2 py-1 text-left">Nieuw</th>
          </tr>
        </thead>
        <tbody>
          {wijzigingen.map(({ veld, oud, nieuw }) => (
            <tr key={veld}>
              <th scope="row" className="border-b border-outline-variant px-2 py-1 text-left font-semibold">{veldLabels[veld] ?? veld}</th>
              <td className="border-b border-outline-variant px-2 py-1 text-status-kritiek-tekst">{oud}</td>
              <td className="border-b border-outline-variant px-2 py-1 text-status-succes-tekst">{nieuw}</td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  return (
    <dl className="mt-2 grid gap-1 text-body-sm">
      {wijzigingen.map(({ veld, oud, nieuw }) => (
        <div key={veld} className="flex flex-wrap gap-x-2">
          <dt className="font-semibold">{veldLabels[veld] ?? veld}:</dt>
          <dd>
            <span className="sr-only">Oude waarde</span>
            <span className="text-status-kritiek-tekst">{oud}</span>
            <span aria-hidden="true"> → </span>
            <span className="sr-only">Nieuwe waarde</span>
            <span className="text-status-succes-tekst">{nieuw}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * De gewijzigde velden tussen twee momentopnamen. De eerste versie vergelijkt met leeg. Alleen
 * velden die echt verschillen tellen mee; een lege waarde heet "leeg", geen "undefined".
 */
export function verschil(
  ouder: string | null,
  nieuw: string,
  labels: Record<string, string>,
): { veld: string; oud: string; nieuw: string }[] {
  const oudObj = leesSnapshot(ouder);
  const nieuwObj = leesSnapshot(nieuw);
  const velden = new Set([...Object.keys(oudObj), ...Object.keys(nieuwObj)]);
  const uit: { veld: string; oud: string; nieuw: string }[] = [];
  for (const veld of velden) {
    if (!(veld in labels)) continue;
    const voor = waardeTekst(oudObj[veld]);
    const na = waardeTekst(nieuwObj[veld]);
    if (voor !== na) uit.push({ veld, oud: voor, nieuw: na });
  }
  return uit;
}

function leesSnapshot(snapshot: string | null): Record<string, unknown> {
  if (!snapshot) return {};
  try {
    const waarde: unknown = JSON.parse(snapshot);
    return typeof waarde === "object" && waarde !== null && !Array.isArray(waarde) ? (waarde as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}

function waardeTekst(waarde: unknown): string {
  if (waarde === undefined || waarde === null || waarde === "") return "leeg";
  if (typeof waarde === "boolean") return waarde ? "ja" : "nee";
  if (typeof waarde === "object") return JSON.stringify(waarde);
  return String(waarde);
}
