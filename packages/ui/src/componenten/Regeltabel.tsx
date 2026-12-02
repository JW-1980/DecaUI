import { Plus, Trash2 } from "lucide-react";
import { useId, type CSSProperties, type ReactNode } from "react";
import { Knop } from "./Knop";
import { useMarkeerBijTekstwijziging } from "../animaties/hooks";
import { Tip } from "../animaties/premium";
import { VeldUitlegKnop, type VeldUitlegInhoud } from "./VeldUitleg";

/**
 * Unieke toegankelijke naam voor een veld in een regel: `Omschrijving, regel 4`. De kolomkop is het
 * zichtbare label; deze naam is alleen voor hulpmiddelen (W3C ARIA9, WebAIM, Roselli). Gebruik hem
 * als `label` met `labelZichtbaar={false}`; nooit als zichtbaar label.
 */
export function regelLabel(
  kolom: string,
  nummer: number,
  woord = "regel",
): string {
  return `${kolom}, ${woord} ${nummer}`;
}

export interface RegeltabelCelContext {
  /** Regelnummer vanaf 1. */
  nr: number;
  /** Positie vanaf 0. */
  index: number;
  /** Unieke toegankelijke naam van dit veld: `Kolomkop, regel n`. */
  label: string;
}

export interface RegeltabelKolom<T> {
  id: string;
  /** Zichtbare kop, één keer bovenaan. */
  kop: string;
  /** Rechts uitlijnen (bedragen). */
  uitlijning?: "rechts";
  /** CSS-breedte van de kolom in het raster; standaard `minmax(0,1fr)`. */
  breedte?: string;
  /** De inhoud van de cel; gebruik `ctx.label` met `labelZichtbaar={false}` op het veld. */
  cel: (regel: T, ctx: RegeltabelCelContext) => ReactNode;
  /**
   * Uitleg bij de kolom (ZES-B10): een i-icoon naast de kolomkop, één keer per kolom in plaats van per cel.
   * Op een smal scherm (kaarten) staat het icoon bij de kolomnaam in de eerste regel. De naam van de
   * kolomkop blijft de kop zelf.
   */
  uitleg?: VeldUitlegInhoud;
}

export interface RegeltabelProps<T> {
  /** Toegankelijke naam van de tabel. */
  caption: string;
  kolommen: RegeltabelKolom<T>[];
  regels: T[];
  /** Stabiele sleutel per regel; standaard de positie. */
  sleutel?: (regel: T, index: number) => string | number;
  /** Zonder deze prop geen toevoegknop. */
  onToevoegen?: () => void;
  toevoegenLabel?: string;
  /** Zet de toevoegknop uit, bijvoorbeeld bij een maximum aantal regels. */
  toevoegenUitgeschakeld?: boolean;
  /** Zonder deze prop geen verwijderknop. */
  onVerwijderen?: (index: number, regel: T) => void;
  /** Extra inhoud over de volle breedte onder de velden van een regel (bijvoorbeeld btw-keuze of een regelmelding). */
  detail?: (regel: T, ctx: Omit<RegeltabelCelContext, "label">) => ReactNode;
  /** Bepaalt per regel of verwijderen kan; standaard altijd. */
  kanVerwijderen?: (regel: T, index: number) => boolean;
  /** Toegankelijke naam en tooltip van de verwijderknop; standaard `Regel n verwijderen`. */
  verwijderLabel?: (nr: number) => string;
  /** Het woord in `Kolom, regel n` en in de kaartkop op een smal scherm. */
  regelWoord?: string;
  /** Kop van de eerste kolom; standaard `#`. */
  nummerKop?: string;
  /** Toegankelijke naam van de eerste kolom (de kolom met alleen het nummer). */
  nummerKolomNaam?: string;
  /** Minimale breedte van het raster vanaf 640 px (bijvoorbeeld `64rem`); daaronder scrolt het gebied horizontaal. */
  minBreedte?: string;
  /** Totaalregel onder de tabel. */
  totalen?: ReactNode;
  className?: string;
}

const NUMMER_BREEDTE = "2.5rem";
const ACTIE_BREEDTE = "2.75rem";

/**
 * Tabel waaraan de gebruiker regels toevoegt (factuurregels, journaalregels, opdrachtregels).
 * De kolomkoppen staan één keer bovenaan en zijn het zichtbare label; de velden in een regel hebben
 * geen zichtbaar label maar wel een unieke naam (`regelLabel`). Het regelnummer staat één keer per regel
 * in een smalle eerste kolom. Onder 640 px worden regels kaarten: boven elke kaart "Regel 4" en bij
 * elk veld alleen de kolomnaam, nooit "Label 4".
 */
export function Regeltabel<T>({
  caption,
  kolommen,
  regels,
  sleutel,
  onToevoegen,
  toevoegenLabel = "Regel toevoegen",
  toevoegenUitgeschakeld = false,
  onVerwijderen,
  detail,
  kanVerwijderen,
  verwijderLabel = (nr) => `Regel ${nr} verwijderen`,
  regelWoord = "regel",
  nummerKop = "#",
  nummerKolomNaam = "Regelnummer",
  minBreedte,
  totalen,
  className = "",
}: RegeltabelProps<T>) {
  // Totaal wijzigt (ANIMATIES-FO §7.1 #54): korte markering van de totaalregel na een wijziging.
  const totaalRef = useMarkeerBijTekstwijziging<HTMLDivElement>();
  const kaartWoord = regelWoord.charAt(0).toUpperCase() + regelWoord.slice(1);
  const basisId = useId();
  const raster = [
    NUMMER_BREEDTE,
    ...kolommen.map((k) => k.breedte ?? "minmax(0,1fr)"),
    ...(onVerwijderen ? [ACTIE_BREEDTE] : []),
  ].join(" ");
  const rasterStijl = {
    "--regel-kolommen": raster,
    ...(minBreedte ? { "--regel-min": minBreedte } : {}),
  } as CSSProperties;
  const rij =
    "grid gap-x-3 gap-y-2 max-sm:grid-cols-[1fr_auto] sm:[grid-template-columns:var(--regel-kolommen)]";

  return (
    <div className={className} style={rasterStijl}>
      <div
        {...(minBreedte
          ? { role: "region", tabIndex: 0, "aria-label": caption }
          : {})}
        className={
          minBreedte
            ? "overflow-x-auto rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
            : undefined
        }
      >
        <div
          role="table"
          aria-label={caption}
          aria-rowcount={regels.length + 1}
          className={`rounded-md border border-outline-variant bg-surface-container-lowest ${minBreedte ? "sm:min-w-[var(--regel-min)]" : ""}`}
        >
          <div role="rowgroup">
            <div
              role="row"
              className={`${rij} items-center border-b border-outline-variant bg-surface-container-low px-3 py-2 max-sm:sr-only`}
            >
              <div
                role="columnheader"
                aria-label={nummerKolomNaam}
                className="text-center text-label-md text-on-surface-variant"
              >
                {nummerKop}
              </div>
              {kolommen.map((k) =>
                k.uitleg ? (
                  // De kop heeft een eigen id: zo blijft "Uitleg over …" buiten de naam van de kolomkop.
                  <div
                    key={k.id}
                    role="columnheader"
                    aria-labelledby={`${basisId}-kop-${k.id}`}
                    className={`flex items-center gap-0.5 text-label-md text-on-surface-variant ${k.uitlijning === "rechts" ? "justify-end text-right" : "text-left"}`}
                  >
                    <span id={`${basisId}-kop-${k.id}`}>{k.kop}</span>
                    <span className="max-sm:hidden">
                      <VeldUitlegKnop label={k.uitleg.titel ?? k.kop} uitleg={k.uitleg} />
                    </span>
                  </div>
                ) : (
                  <div
                    key={k.id}
                    role="columnheader"
                    className={`text-label-md text-on-surface-variant ${k.uitlijning === "rechts" ? "text-right" : "text-left"}`}
                  >
                    {k.kop}
                  </div>
                ),
              )}
              {onVerwijderen ? (
                <div role="columnheader" aria-hidden="true" />
              ) : null}
            </div>
          </div>
          <div role="rowgroup">
            {regels.map((regel, index) => {
              const nr = index + 1;
              const mag = onVerwijderen
                ? kanVerwijderen
                  ? kanVerwijderen(regel, index)
                  : true
                : false;
              return (
                <div
                  key={sleutel ? sleutel(regel, index) : index}
                  role="row"
                  data-regel={nr}
                  className={`${rij} items-start border-b border-outline-variant px-3 py-2 last:border-b-0 max-sm:py-3`}
                >
                  <div
                    role="cell"
                    className="self-center text-center font-mono text-numeric-table text-on-surface-variant max-sm:text-left max-sm:font-sans max-sm:text-label-md max-sm:font-semibold max-sm:text-on-surface"
                  >
                    <span className="sm:hidden">{kaartWoord} </span>
                    {nr}
                  </div>
                  {kolommen.map((k) => (
                    <div
                      key={k.id}
                      role="cell"
                      className={`min-w-0 max-sm:col-span-2 ${k.uitlijning === "rechts" ? "sm:text-right" : ""}`}
                    >
                      {k.uitleg && index === 0 ? (
                        <span className="mb-1 flex items-center gap-0.5 text-label-md text-on-surface-variant sm:hidden">
                          <span aria-hidden="true">{k.kop}</span>
                          <VeldUitlegKnop label={k.uitleg.titel ?? k.kop} uitleg={k.uitleg} />
                        </span>
                      ) : (
                        <span
                          aria-hidden="true"
                          className="mb-1 block text-label-md text-on-surface-variant sm:hidden"
                        >
                          {k.kop}
                        </span>
                      )}
                      {k.cel(regel, {
                        nr,
                        index,
                        label: regelLabel(k.kop, nr, regelWoord),
                      })}
                    </div>
                  ))}
                  {onVerwijderen ? (
                    <div
                      role="cell"
                      className="flex justify-end max-sm:col-start-2 max-sm:row-start-1 sm:self-center"
                    >
                      <Tip tekst={verwijderLabel(nr)}><Knop
                        variant="tekst"
                        type="button"
                        aria-label={verwijderLabel(nr)}
                        disabled={!mag}
                        onClick={() => onVerwijderen(index, regel)}
                        icoon={<Trash2 size={16} />}
                        className="!px-2"
                      >
                        {""}
                      </Knop></Tip>
                    </div>
                  ) : null}
                  {(() => {
                    const extra = detail?.(regel, { nr, index });
                    return extra ? (
                      <div role="cell" className="min-w-0 [grid-column:1/-1]">
                        {extra}
                      </div>
                    ) : null;
                  })()}
                </div>
              );
            })}
          </div>
        </div>
      </div>
      {onToevoegen ? (
        <button
          type="button"
          onClick={onToevoegen}
          disabled={toevoegenUitgeschakeld}
          className="mt-2 flex min-h-11 w-full items-center justify-center gap-2 rounded-md border border-dashed border-outline px-3 text-label-lg text-primary hover:bg-surface-container-low disabled:cursor-not-allowed disabled:text-on-disabled focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
        >
          <Plus size={16} aria-hidden="true" />
          {toevoegenLabel}
        </button>
      ) : null}
      {totalen ? (
        <div ref={totaalRef} className="mt-2 rounded-md bg-surface-container-low px-3 py-2">
          {totalen}
        </div>
      ) : null}
    </div>
  );
}
