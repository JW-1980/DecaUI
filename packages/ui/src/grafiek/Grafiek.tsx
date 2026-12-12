import { useEffect, useId, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { Knop } from "../componenten/Knop";
import { Schakelaar } from "../componenten/Schakelaar";
import { Melding } from "../componenten/Status";
import { Tabel, TabelCel, TabelKop, TabelRij } from "../componenten/Tabel";
import { bouwOptie, formatWaarde, GRAFIEKSOORT_LABEL, is3d, type GrafiekBand, type GrafiekEenheid, type GrafiekGegevens, type GrafiekSoort, type GrafiekSoort3D } from "./optie";
import { geladenBasisMotor, laadMotor, type GrafiekInstantie, type GrafiekMotor } from "./laden";
import { AFDRUK_GRAFIEK_THEMA, contrastAdvies, STANDAARD_PALET, useGrafiekThema, type GrafiekThema } from "./palet";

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
  /** Klik of toetsenbordactie op een punt: de categorie (drill naar de bron). */
  onKies?: (categorie: string) => void;
  /** Sleutel van de benadrukte reeks bij scenariovergelijking zonder hermontage. */
  nadrukReeks?: string;
  /** Een extra vergelijkingsreeks met een eigen legenda-entry. */
  vergelijking?: GrafiekVergelijking;
  /** Zoomt in lange reeksen met een schuifbalk en het muiswiel. */
  zoom?: boolean;
  /** Toont knoppen om de grafiek als PNG en de cijfers als CSV te bewaren; een mislukte PNG-export geeft een zichtbare melding. */
  exporteren?: boolean;
  /**
   * Een zacht gevuld vlak tussen twee reeksen (onzekerheidsband), alleen bij lijn, vlak en
   * combinatie. Beide reeksen blijven als lijn en in de tabel staan.
   */
  band?: GrafiekBand;
  /** Alleen tests: een eigen motor in plaats van ECharts (geen canvas in jsdom). */
  motor?: GrafiekMotor;
  /**
   * Statische afdrukweergave zonder knoppen, schakelaars, zoom of animaties (ADR-0007). Ook zonder deze prop
   * schakelt de grafiek bij het afdrukken (`beforeprint` of `matchMedia("print")`) een 3D-soort om naar 2D-SVG,
   * zonder zoom en animatie en met de printtokens; na `afterprint` keert de schermweergave terug.
   */
  afdruk?: boolean;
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
  if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    mq.addEventListener?.("change", melden);
    opruimen.push(() => mq.removeEventListener?.("change", melden));
  }
  return () => opruimen.forEach((f) => f());
}

function leesAfdrukMedia(): boolean {
  return typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("print").matches;
}

// Gezet door beforeprint/afterprint; samen met matchMedia("print") de bron voor useAfdrukModus.
let afdrukGebeurtenis = false;

function afdrukSnapshot(): boolean {
  return afdrukGebeurtenis || leesAfdrukMedia();
}

function abonneerAfdruk(melden: () => void): () => void {
  if (typeof window === "undefined") return () => undefined;
  // Synchroon renderen vóór de printdialoog de pagina opmaakt.
  const voor = () => {
    afdrukGebeurtenis = true;
    flushSync(melden);
  };
  const na = () => {
    afdrukGebeurtenis = false;
    melden();
  };
  const bijMedia = () => {
    if (leesAfdrukMedia()) flushSync(melden);
    else melden();
  };
  window.addEventListener("beforeprint", voor);
  window.addEventListener("afterprint", na);
  const mql = typeof window.matchMedia === "function" ? window.matchMedia("print") : null;
  if (typeof mql?.addEventListener === "function") mql.addEventListener("change", bijMedia);
  return () => {
    window.removeEventListener("beforeprint", voor);
    window.removeEventListener("afterprint", na);
    if (typeof mql?.removeEventListener === "function") mql.removeEventListener("change", bijMedia);
  };
}

/**
 * Of de pagina wordt afgedrukt. Met `useSyncExternalStore` wordt de stand na het abonneren opnieuw gelezen,
 * zodat een printstart tussen render en abonnement niet verloren gaat.
 */
function useAfdrukModus(): boolean {
  return useSyncExternalStore(abonneerAfdruk, afdrukSnapshot, () => false);
}

type Toestand = { soort: "laden" } | { soort: "klaar" } | { soort: "fout"; melding: string } ;

/**
 * Herbruikbare grafiek (docs/RAPPORTAGE-FO.md §8). Tekent met ECharts (3D met echarts-gl, beide lazy
 * geladen) en toont altijd een tabel met dezelfde cijfers als tekst, zodat niets alleen via kleur of
 * canvas leesbaar is.
 */
export function Grafiek({ soort: gevraagd, gegevens, titel, eenheid = "euro", kleuren, beweging = "statisch", hoogte = 320, meterMaximum, onKies, nadrukReeks, vergelijking, zoom = false, exporteren = false, band, motor, afdruk = false }: GrafiekProps) {
  const vlak = useRef<HTMLDivElement>(null);
  const instantie = useRef<GrafiekInstantie | null>(null);
  const actieveRenderer = useRef<"canvas" | "svg" | null>(null);
  const actieveMotor = useRef<GrafiekMotor | null>(null);
  const actieveMotorInit = useRef<GrafiekMotor["init"] | undefined>(undefined);
  const vorigeSoort = useRef<GrafiekSoort | null>(null);
  const vorigeMetZoom = useRef<boolean | null>(null);
  const vorigeInAfdruk = useRef<boolean | null>(null);
  const [exportFout, setExportFout] = useState<string | null>(null);
  const effectieveOnKies = afdruk ? undefined : onKies;
  const onKiesRef = useRef(effectieveOnKies);
  useEffect(() => {
    onKiesRef.current = effectieveOnKies;
  }, [effectieveOnKies]);
  const tabelId = useId();
  const [toestand, setToestand] = useState<Toestand>({ soort: "laden" });
  const [tabelOpen, setTabelOpen] = useState(false);
  const [kanExporteren, setKanExporteren] = useState(false);
  // 3D staat standaard aan; de schakelaar naar 2D is altijd zichtbaar bij een 3D-grafiek.
  const [alsTweeD, setAlsTweeD] = useState(false);
  const inAfdrukModus = useAfdrukModus();
  const effectieveAfdruk = afdruk || inAfdrukModus;
  const soort: GrafiekSoort = is3d(gevraagd) && (alsTweeD || effectieveAfdruk) ? TWEE_D_VOOR[gevraagd] : gevraagd;
  const bewegenToegestaan = useSyncExternalStore(abonneerBeweging, magBewegen, () => false);
  const thema = useGrafiekThema(vlak, effectieveAfdruk);
  const inAfdruk = effectieveAfdruk || Boolean(thema.afdruk);
  const bewegen = !inAfdruk && beweging === "bewegend" && bewegenToegestaan;
  const alleGegevens: GrafiekGegevens = vergelijking
    ? { ...gegevens, reeksen: [...gegevens.reeksen, { sleutel: "vergelijking", naam: vergelijking.naam, waarden: vergelijking.waarden }] }
    : gegevens;
  const optie = bouwOptie({ soort, gegevens: alleGegevens, eenheid, kleuren, bewegen, meterMaximum, zoom: !inAfdruk && zoom, band, thema, nadrukReeks, afdruk: inAfdruk });
  const ongeschikt = optie === null;
  const optieSleutel = JSON.stringify(optie, (_k, v: unknown) => (typeof v === "function" ? String(v) : v));

  useLayoutEffect(() => {
    if (!optie) return;
    const gewensteRenderer: "canvas" | "svg" = is3d(soort) ? "canvas" : "svg";
    let actief = true;
    const pasToe = (m: GrafiekMotor) => {
      if (!actief || typeof window === "undefined" || !vlak.current) return;
      actieveMotor.current = m;
      try {
        const moetNieuweInstantie = !instantie.current || actieveRenderer.current !== gewensteRenderer || actieveMotorInit.current !== m.init;
        if (moetNieuweInstantie) {
          // Wisselen tussen 2D (SVG) en 3D (WebGL/canvas) of een andere motor vraagt een nieuwe instantie.
          instantie.current?.dispose();
          const inst = m.init(vlak.current, null, { renderer: gewensteRenderer });
          instantie.current = inst;
          actieveRenderer.current = gewensteRenderer;
          actieveMotorInit.current = m.init;
          vorigeSoort.current = soort;
          vorigeMetZoom.current = "dataZoom" in optie;
          vorigeInAfdruk.current = inAfdruk;
          inst.on("click", (p) => {
            if (p.name && onKiesRef.current) onKiesRef.current(p.name);
          });
          inst.setOption(optie, true);
        } else {
          // Zelfde renderer: bijwerken zonder hermontage zodat zoompositie en het SVG-element behouden blijven.
          const soortGewijzigd = vorigeSoort.current !== soort;
          vorigeSoort.current = soort;
          // Samenvoegen laat een verdwenen dataZoom of afdrukstijl staan; bij wissel volledig vervangen.
          const metZoom = "dataZoom" in optie;
          const zoomGewijzigd = vorigeMetZoom.current !== metZoom;
          vorigeMetZoom.current = metZoom;
          const afdrukGewijzigd = vorigeInAfdruk.current !== inAfdruk;
          vorigeInAfdruk.current = inAfdruk;
          instantie.current?.setOption(optie, soortGewijzigd || zoomGewijzigd || afdrukGewijzigd);
        }
        const heeftExport = typeof (instantie.current as GrafiekInstantie & { getDataURL?: unknown }).getDataURL === "function";
        setKanExporteren((v) => (v === heeftExport ? v : heeftExport));
        setToestand((v) => (v.soort === "klaar" ? v : { soort: "klaar" }));
      } catch (e: unknown) {
        if (actief && typeof window !== "undefined") setToestand({ soort: "fout", melding: e instanceof Error ? e.message : String(e) });
      }
    };

    const directeMotor = motor ?? (!is3d(soort) ? geladenBasisMotor() : null);
    if (directeMotor) {
      pasToe(directeMotor);
      return () => {
        actief = false;
      };
    }

    laadMotor(soort)
      .then(pasToe)
      .catch((e: unknown) => {
        if (actief && typeof window !== "undefined") setToestand({ soort: "fout", melding: e instanceof Error ? e.message : String(e) });
      });
    return () => {
      actief = false;
    };
    // optieSleutel vat soort, gegevens, kleuren, thema, afdruk, nadrukReeks en beweging samen.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [optieSleutel, motor?.init]);

  useEffect(() => {
    const el = vlak.current;
    const ro = el && typeof ResizeObserver === "function" ? new ResizeObserver(() => instantie.current?.resize()) : null;
    if (el && ro) ro.observe(el);
    return () => {
      ro?.disconnect();
      instantie.current?.dispose();
      instantie.current = null;
      actieveRenderer.current = null;
      actieveMotor.current = null;
      actieveMotorInit.current = undefined;
      vorigeSoort.current = null;
      vorigeMetZoom.current = null;
      vorigeInAfdruk.current = null;
    };
  }, []);

  return (
    <figure className="grafiek m-0 flex flex-col gap-2" data-soort={soort} data-bewegend={bewegen ? "ja" : "nee"}>
      {is3d(gevraagd) && !afdruk ? (
        <Schakelaar
          indeling="inline"
          label="In 2D tonen (sneller op trage apparaten)"
          aan={alsTweeD}
          onWijzig={setAlsTweeD}
          className="self-start print:hidden"
        />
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
        <Melding
          toon="kritiek"
          compact
          titel={`De grafiek kon niet worden geladen${is3d(soort) ? " (3D vraagt WebGL)" : ""}. De cijfers staan in de tabel hieronder.`}
        />
      ) : null}
      <div
        ref={vlak}
        data-vector-grafiek="echarts"
        role="img"
        aria-label={afdruk ? `${titel}: ${GRAFIEKSOORT_LABEL[soort]}.` : `${titel}: ${GRAFIEKSOORT_LABEL[soort]}. De cijfers kunt u als tabel openen.`}
        aria-busy={!ongeschikt && toestand.soort === "laden"}
        className="print:pointer-events-none"
        style={{ height: ongeschikt ? 0 : hoogte, width: "100%" }}
      />
      {alleGegevens.markering && alleGegevens.categorieen[alleGegevens.markering.categorieIndex] !== undefined ? (
        <p className="sr-only" data-grafiek-markering="">
          {`${alleGegevens.markering.label}: ${alleGegevens.categorieen[alleGegevens.markering.categorieIndex]}`}
        </p>
      ) : null}
      {alleGegevens.onvolledigSlot ? (
        <div
          aria-hidden="true"
          data-trendlijn-onvolledig=""
          data-trendlijn-lopend=""
          className="flex justify-end text-xs font-medium text-[var(--color-on-surface-variant)]"
        >
          <span>{alleGegevens.onvolledigSlot}</span>
        </div>
      ) : null}
      {!afdruk ? (
        <Knop
          variant="link"
          className="self-start text-sm print:hidden"
          aria-expanded={tabelOpen || ongeschikt || toestand.soort === "fout"}
          aria-controls={tabelId}
          onClick={() => setTabelOpen((o) => !o)}
        >
          {tabelOpen ? "Tabel verbergen" : "Cijfers als tabel"}
        </Knop>
      ) : null}
      {exporteren && !afdruk ? (
        <div className="flex flex-wrap gap-2 print:hidden">
          <Knop
            variant="secundair"
            className="px-3 text-body-sm"
            disabled={!kanExporteren}
            onClick={() => {
              setExportFout(null);
              bewaarPng({
                instantie: instantie.current,
                motor: actieveMotor.current,
                titel,
                thema,
                container: vlak.current,
                hoogte,
                soort,
                gegevens: alleGegevens,
                eenheid,
                kleuren,
                meterMaximum,
                band,
                nadrukReeks,
                meldFout: setExportFout,
              });
            }}
          >
            Bewaar als PNG
          </Knop>
          <Knop
            variant="secundair"
            className="px-3 text-body-sm"
            onClick={() => bewaarCsv(alleGegevens, titel)}
          >
            Bewaar cijfers als CSV
          </Knop>
          {exportFout ? <Melding toon="kritiek" compact titel={exportFout} /> : null}
        </div>
      ) : null}
      <div id={tabelId} className={tabelOpen || ongeschikt || toestand.soort === "fout" ? "overflow-x-auto" : "sr-only"}>
        <Tabel caption={titel} className="text-sm">
          <thead>
            <TabelRij>
              <TabelKop aria-label="Categorie" className="p-1" />
              {alleGegevens.reeksen.map((r) => (
                <TabelKop key={r.sleutel} bedrag className="p-1">
                  {r.naam}
                </TabelKop>
              ))}
              {effectieveOnKies ? (
                <TabelKop bedrag className="p-1 print:hidden">
                  Actie
                </TabelKop>
              ) : null}
            </TabelRij>
          </thead>
          <tbody>
            {alleGegevens.categorieen.map((c, i) => (
              <TabelRij
                key={`${c}-${i}`}
                data-lopend={alleGegevens.onvolledigSlot && i === alleGegevens.categorieen.length - 1 ? "true" : undefined}
                data-markering={alleGegevens.markering?.categorieIndex === i ? "" : undefined}
              >
                <TabelKop rijkop className="p-1 font-normal">
                  {alleGegevens.onvolledigSlot && i === alleGegevens.categorieen.length - 1 ? `${c} (${alleGegevens.onvolledigSlot})` : c}
                </TabelKop>
                {alleGegevens.reeksen.map((r) => (
                  <TabelCel key={r.sleutel} variant="bedrag" className="p-1">
                    {formatWaarde(r.waarden[i] ?? null, eenheid)}
                  </TabelCel>
                ))}
                {effectieveOnKies ? (
                  <TabelCel variant="bedrag" className="p-1 print:hidden">
                    <Knop
                      variant="secundair"
                      aria-label={`Bronregels ${c}`}
                      onClick={() => effectieveOnKies(c)}
                      className="min-h-11 min-w-11 px-3 text-sm font-medium text-primary"
                    >
                      Bronregels
                    </Knop>
                  </TabelCel>
                ) : null}
              </TabelRij>
            ))}
          </tbody>
        </Tabel>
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

const PNG_EXPORT_SCHAAL = 2;

/**
 * Lichte exportstijl voor een PNG vanuit een donker thema: papiervlak, tekst en assen van het afdrukthema,
 * maar met de gewone schermvullingen (`STANDAARD_PALET`) in plaats van de tonerbesparende afdrukstijl.
 */
const PNG_EXPORT_THEMA: GrafiekThema = { ...AFDRUK_GRAFIEK_THEMA, afdruk: false, vullingen: undefined, palet: STANDAARD_PALET, themaSwatches: STANDAARD_PALET };

const PNG_FOUT = "De afbeelding kon niet worden gemaakt. Probeer het opnieuw of bewaar de cijfers als CSV.";

interface PngExportContext {
  instantie: GrafiekInstantie | null;
  motor: GrafiekMotor | null;
  titel: string;
  thema: GrafiekThema;
  container: HTMLElement | null;
  hoogte: number;
  soort: GrafiekSoort;
  gegevens: GrafiekGegevens;
  eenheid: GrafiekEenheid;
  kleuren?: Readonly<Record<string, string>>;
  meterMaximum?: string;
  band?: GrafiekBand;
  nadrukReeks?: string;
  meldFout: (melding: string) => void;
}

function exportKleuren(kleuren: Readonly<Record<string, string>> | undefined, vlak: string): Readonly<Record<string, string>> | undefined {
  if (!kleuren) return undefined;
  const resultaat: Record<string, string> = {};
  for (const [sleutel, kleur] of Object.entries(kleuren)) {
    resultaat[sleutel] = contrastAdvies(kleur, vlak) ?? kleur;
  }
  return resultaat;
}

function verwerkExportDataUrl(
  data: string | undefined,
  titel: string,
  achtergrond: string,
  container: HTMLElement | null,
  meldFout: (melding: string) => void,
): void {
  if (!data) {
    meldFout(PNG_FOUT);
    return;
  }
  const bestandsnaam = `${veiligeBestandsnaam(titel)}.png`;
  if (/^data:image\/png\b/i.test(data)) {
    download(data, bestandsnaam);
    return;
  }
  if (!/^data:image\/svg\+xml\b/i.test(data)) {
    meldFout(PNG_FOUT);
    return;
  }
  rasteriseerSvgNaarPng(data, bestandsnaam, achtergrond, container, meldFout);
}

function bewaarPng(ctx: PngExportContext): void {
  if (!ctx.thema.donker) {
    let data: string | undefined;
    try {
      data = ctx.instantie?.getDataURL?.({
        type: "png",
        pixelRatio: PNG_EXPORT_SCHAAL,
        backgroundColor: ctx.thema.vlak,
      });
    } catch {
      ctx.meldFout(PNG_FOUT);
      return;
    }
    verwerkExportDataUrl(data, ctx.titel, ctx.thema.vlak, ctx.container, ctx.meldFout);
    return;
  }

  if (typeof document === "undefined" || !ctx.motor) {
    ctx.meldFout(PNG_FOUT);
    return;
  }
  const exportSoort: GrafiekSoort = is3d(ctx.soort) ? TWEE_D_VOOR[ctx.soort] : ctx.soort;
  const exportOptie = bouwOptie({
    soort: exportSoort,
    gegevens: ctx.gegevens,
    eenheid: ctx.eenheid,
    kleuren: exportKleuren(ctx.kleuren, PNG_EXPORT_THEMA.vlak),
    bewegen: false,
    meterMaximum: ctx.meterMaximum,
    zoom: false,
    band: ctx.band,
    thema: PNG_EXPORT_THEMA,
    nadrukReeks: ctx.nadrukReeks,
  });
  if (!exportOptie) {
    ctx.meldFout(PNG_FOUT);
    return;
  }

  const breedte = ctx.container?.clientWidth || 640;
  const hoogtePx = ctx.container?.clientHeight || ctx.hoogte;
  const tijdelijk = document.createElement("div");
  tijdelijk.style.position = "fixed";
  tijdelijk.style.left = "-10000px";
  tijdelijk.style.top = "0";
  tijdelijk.style.width = `${breedte}px`;
  tijdelijk.style.height = `${hoogtePx}px`;
  tijdelijk.style.pointerEvents = "none";
  tijdelijk.style.visibility = "hidden";
  tijdelijk.setAttribute("aria-hidden", "true");
  document.body.appendChild(tijdelijk);

  let tijdelijkeInstantie: GrafiekInstantie | null = null;
  let data: string | undefined;
  try {
    tijdelijkeInstantie = ctx.motor.init(tijdelijk, null, { renderer: "svg" });
    tijdelijkeInstantie.setOption(exportOptie, true);
    data = tijdelijkeInstantie.getDataURL?.({
      type: "png",
      pixelRatio: PNG_EXPORT_SCHAAL,
      backgroundColor: PNG_EXPORT_THEMA.vlak,
    });
  } catch {
    ctx.meldFout(PNG_FOUT);
    return;
  } finally {
    tijdelijkeInstantie?.dispose();
    tijdelijk.remove();
  }

  verwerkExportDataUrl(data, ctx.titel, PNG_EXPORT_THEMA.vlak, ctx.container, ctx.meldFout);
}

function rasteriseerSvgNaarPng(
  svgDataUrl: string,
  bestandsnaam: string,
  achtergrond: string,
  container: HTMLElement | null,
  meldFout: (melding: string) => void,
): void {
  if (typeof document === "undefined" || typeof Image === "undefined") {
    meldFout(PNG_FOUT);
    return;
  }
  const afbeelding = new Image();
  afbeelding.onload = () => {
    const breedte = afbeelding.naturalWidth || container?.clientWidth || 0;
    const hoogte = afbeelding.naturalHeight || container?.clientHeight || 0;
    const canvas = breedte > 0 && hoogte > 0 ? document.createElement("canvas") : null;
    if (canvas) {
      canvas.width = Math.round(breedte * PNG_EXPORT_SCHAAL);
      canvas.height = Math.round(hoogte * PNG_EXPORT_SCHAAL);
    }
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) {
      meldFout(PNG_FOUT);
      return;
    }
    ctx.fillStyle = achtergrond;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(afbeelding, 0, 0, canvas.width, canvas.height);
    try {
      const pngDataUrl = canvas.toDataURL("image/png");
      if (!/^data:image\/png\b/i.test(pngDataUrl)) {
        meldFout(PNG_FOUT);
        return;
      }
      download(pngDataUrl, bestandsnaam);
    } catch (e: unknown) {
      console.error("PNG-export van grafiek mislukt", e);
      meldFout(PNG_FOUT);
    }
  };
  afbeelding.onerror = () => {
    // Rasterisatie mislukt: geen onbruikbare SVG onder een .png-naam bewaren, wel zichtbaar melden.
    meldFout(PNG_FOUT);
  };
  afbeelding.src = svgDataUrl;
}

function csvNlGetal(waarde: string): string {
  const schoon = waarde.trim();
  if (schoon === "") return "";
  return /^-?\d+\.\d+$/.test(schoon) ? schoon.replace(".", ",") : waarde;
}

function bewaarCsv(gegevens: GrafiekGegevens, titel: string): void {
  const kop = ["Categorie", ...gegevens.reeksen.map((r) => r.naam)];
  const rijen = gegevens.categorieen.map((categorie, i) => [
    gegevens.onvolledigSlot && i === gegevens.categorieen.length - 1 ? `${categorie} (${gegevens.onvolledigSlot})` : categorie,
    ...gegevens.reeksen.map((r) => csvNlGetal(r.waarden[i] ?? "")),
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
