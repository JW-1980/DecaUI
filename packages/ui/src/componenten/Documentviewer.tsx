import { RotateCw, ZoomIn, ZoomOut } from "lucide-react";
import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { Tip } from "../animaties/premium";
import { Knop } from "./Knop";
import { Melding } from "./Status";
import { Laden, Skelet } from "./Toestanden";

/**
 * Een markering op het document: een rechthoek in **relatieve** coördinaten (0–1) van de pagina, met de
 * oorsprong linksboven. `x` en `breedte` zijn een fractie van de paginabreedte, `y` en `hoogte` van de
 * paginahoogte. De rechthoek schaalt mee met zoomen en draaien omdat hij op de pagina zelf ligt.
 *
 * - `gevonden`: de scan vond hier een waarde die letterlijk in de OCR-tekst staat (OCR-regel, CLAUDE.md §0.4).
 * - `hulp`: hier staat iets dat de app niet zeker kon lezen; de gebruiker moet kijken (*Hulp nodig*).
 *
 * De viewer leest of rekent niets: de posities komen van de OCR (woordposities), nooit van een taalmodel.
 */
export interface DocumentMarkering {
  x: number;
  y: number;
  breedte: number;
  hoogte: number;
  soort: "gevonden" | "hulp";
  /** Toegankelijke naam en tooltip, bijvoorbeeld *Totaal € 499,13*. */
  label: string;
}

export type DocumentBron =
  | { soort: "beeld" | "pdf"; url: string }
  | {
      soort: "html";
      /** De volledige HTML van het document (bijvoorbeeld een factuurvoorbeeld). */
      srcDoc: string;
      /** Waarde van het `sandbox`-attribuut; standaard leeg, dus alles uit. */
      sandbox?: string;
    };

export interface DocumentviewerProps {
  /**
   * Het document. `beeld` wordt een `<img>`, `pdf` een `<iframe>` met een titel. `html` wordt een `<iframe srcDoc>`
   * in een zandbak: standaard `sandbox=""` (geen scripts, formulieren, pop-ups of eigen origin); verruim `sandbox`
   * alleen met een reden.
   */
  bron?: DocumentBron;
  /** Toegankelijke naam (alt-tekst van het beeld en naam van het documentvlak). */
  titel: string;
  /** `laden` toont een skelet met `role=status`, `fout` een melding; standaard `klaar`. */
  status?: "laden" | "klaar" | "fout";
  laadTekst?: string;
  foutTekst?: string;
  /** Optionele toelichting bij een laadfout van het documentvoorbeeld. */
  foutUitleg?: ReactNode;
  /** Optionele herstelacties (zoals opnieuw uploaden) in de foutmelding van het documentvoorbeeld. */
  foutActies?: ReactNode;
  /** Wordt aangeroepen wanneer het beeld zelf een laadfout meldt (onError). */
  onFout?: () => void;
  /** Markeringen boven het document; zonder deze prop worden er geen getekend. */
  markeringen?: readonly DocumentMarkering[];
  /** Maximale hoogte van het documentvlak; het document schuift erbinnen. */
  hoogte?: string;
  className?: string;
}

export const DOCUMENT_ZOOMSTAPPEN = [50, 75, 100, 125, 150, 200, 300] as const;

const begrens = (w: number) => Math.min(1, Math.max(0, Number.isFinite(w) ? w : 0));

/**
 * Documentviewer: toont een scan of pdf met uitzoomen, percentage, inzoomen en een kwartslag draaien
 * (catalogus `documentviewer`). Toetsen in het documentvlak: `+`/`=` inzoomen, `-` uitzoomen, `0` terug
 * naar 100%, `r` draaien. Het bestand zelf verandert niet.
 */
export function Documentviewer({
  bron,
  titel,
  status = "klaar",
  laadTekst = "Het document wordt geladen.",
  foutTekst = "Het document kan niet worden getoond.",
  foutUitleg,
  foutActies,
  onFout,
  markeringen,
  hoogte = "70vh",
  className = "",
}: DocumentviewerProps) {
  const [stap, setStap] = useState(DOCUMENT_ZOOMSTAPPEN.indexOf(100));
  const [draai, setDraai] = useState(0);
  const [vlakBreedte, setVlakBreedte] = useState(0);
  const [natuurlijk, setNatuurlijk] = useState<{ sleutel: string; b: number; h: number } | null>(null);
  const [beeldFoutSleutel, setBeeldFoutSleutel] = useState<string | null>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const zoom = DOCUMENT_ZOOMSTAPPEN[stap] ?? 100;
  const vlakId = useId();
  if ((status === "laden" || bron === undefined) && beeldFoutSleutel !== null) {
    setBeeldFoutSleutel(null);
  }
  const bronSleutel = bron ? (bron.soort === "html" ? `html:${bron.srcDoc.length}` : `${bron.soort}:${bron.url}`) : "";
  const beeldFout = bron?.soort === "beeld" && beeldFoutSleutel === bronSleutel;
  const heeftFout = status === "fout" || bron === undefined || beeldFout;
  const kan = status === "klaar" && bron !== undefined && !beeldFout;

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const meet = () => setVlakBreedte(el.clientWidth);
    const frame = requestAnimationFrame(meet);
    if (typeof ResizeObserver === "undefined") return () => cancelAnimationFrame(frame);
    const obs = new ResizeObserver(() => meet());
    obs.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      obs.disconnect();
    };
  }, [kan, status]);

  const leesBeeldMaat = () => {
    const img = imgRef.current;
    if (img && img.naturalWidth > 0 && img.naturalHeight > 0) {
      setNatuurlijk((oud) =>
        oud?.sleutel === bronSleutel && oud.b === img.naturalWidth && oud.h === img.naturalHeight
          ? oud
          : { sleutel: bronSleutel, b: img.naturalWidth, h: img.naturalHeight },
      );
    }
  };

  useEffect(() => {
    leesBeeldMaat();
  });

  const actiefNatuurlijk = bron?.soort === "beeld" && natuurlijk?.sleutel === bronSleutel ? natuurlijk : null;
  const mediaMaat = bron?.soort === "beeld" ? actiefNatuurlijk : bron ? { b: 1000, h: 1414 } : null;
  const basisBreedte = vlakBreedte > 0 ? vlakBreedte : mediaMaat && draai !== 0 ? mediaMaat.b : 0;
  const paginaB = mediaMaat && basisBreedte > 0 ? Math.round((basisBreedte * zoom) / 100) : 0;
  const paginaH = mediaMaat && paginaB > 0 ? Math.round((paginaB * mediaMaat.h) / mediaMaat.b) : 0;
  const heeftMaat = paginaB > 0 && paginaH > 0;
  const kwartslag = draai === 90 || draai === 270;
  const buitenB = kwartslag ? paginaH : paginaB;
  const buitenH = kwartslag ? paginaB : paginaH;
  const draaiTransform =
    !heeftMaat
      ? draai
        ? `rotate(${draai}deg)`
        : undefined
      : draai === 90
        ? `translate(${paginaH}px, 0px) rotate(90deg)`
        : draai === 180
          ? `translate(${paginaB}px, ${paginaH}px) rotate(180deg)`
          : draai === 270
            ? `translate(${0}px, ${paginaB}px) rotate(270deg)`
            : undefined;

  const uit = () => {
    leesBeeldMaat();
    setStap((s) => Math.max(0, s - 1));
  };
  const in_ = () => {
    leesBeeldMaat();
    setStap((s) => Math.min(DOCUMENT_ZOOMSTAPPEN.length - 1, s + 1));
  };
  const draaien = () => {
    leesBeeldMaat();
    setDraai((d) => (d + 90) % 360);
  };

  const toets = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "+" || e.key === "=") in_();
    else if (e.key === "-") uit();
    else if (e.key === "0") setStap(DOCUMENT_ZOOMSTAPPEN.indexOf(100));
    else if (e.key === "r" || e.key === "R") draaien();
    else return;
    e.preventDefault();
  };

  return (
    <div className={`min-w-0 ${className}`}>
      <div role="group" aria-label="Weergave van het document" aria-controls={kan ? vlakId : undefined} className="mb-2 flex flex-wrap items-center gap-1 print:hidden">
        <Tip tekst="Uitzoomen">
          <Knop variant="tekst" alleenIcoon icoon={<ZoomOut size={18} />} aria-label="Uitzoomen" onClick={uit} disabled={!kan || stap === 0} />
        </Tip>
        <span className="min-w-[3.5rem] text-center font-mono text-body-sm tabular-nums text-on-surface" aria-live="polite">
          {zoom}%
        </span>
        <Tip tekst="Inzoomen">
          <Knop
            variant="tekst"
            alleenIcoon
            icoon={<ZoomIn size={18} />}
            aria-label="Inzoomen"
            onClick={in_}
            disabled={!kan || stap === DOCUMENT_ZOOMSTAPPEN.length - 1}
          />
        </Tip>
        <Tip tekst="Draaien">
          <Knop variant="tekst" alleenIcoon icoon={<RotateCw size={18} />} aria-label="Een kwartslag draaien" onClick={draaien} disabled={!kan} />
        </Tip>
      </div>
      {status === "laden" ? (
        <Laden label={laadTekst}>
          <Skelet className="h-64" />
        </Laden>
      ) : heeftFout ? (
        <Melding toon="kritiek" titel={foutTekst} acties={foutActies}>
          {foutUitleg}
        </Melding>
      ) : (
        <div
          ref={scrollerRef}
          id={vlakId}
          role="region"
          aria-label={titel}
          tabIndex={0}
          onKeyDown={toets}
          style={{ "--documentviewer-hoogte": hoogte } as CSSProperties}
          className="documentviewer-vlak overflow-auto rounded-md border border-outline-variant bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 print:max-h-none print:overflow-visible print:border-0"
        >
          <div
            data-testid="documentviewer-omslag"
            className={heeftMaat && buitenB <= vlakBreedte ? "relative mx-auto" : "relative"}
            style={heeftMaat ? { width: `${buitenB}px`, height: `${buitenH}px` } : undefined}
          >
            <div
              data-zoom={zoom}
              data-draai={draai}
              className={heeftMaat ? "relative origin-top-left" : "relative mx-auto origin-center transition-transform motion-reduce:transition-none"}
              style={
                heeftMaat
                  ? { width: `${paginaB}px`, height: `${paginaH}px`, transform: draaiTransform }
                  : { width: `${zoom}%`, transform: draaiTransform }
              }
            >
              {bron.soort === "beeld" ? (
                <img
                  ref={imgRef}
                  src={bron.url}
                  alt={titel}
                  onLoad={(e) => {
                    setBeeldFoutSleutel((oud) => (oud === bronSleutel ? null : oud));
                    const { naturalWidth, naturalHeight } = e.currentTarget;
                    if (naturalWidth > 0 && naturalHeight > 0) {
                      setNatuurlijk({ sleutel: bronSleutel, b: naturalWidth, h: naturalHeight });
                    }
                  }}
                  onError={() => {
                    setBeeldFoutSleutel(bronSleutel);
                    onFout?.();
                  }}
                  className="block h-auto w-full"
                />
              ) : bron.soort === "html" ? (
                <iframe srcDoc={bron.srcDoc} sandbox={bron.sandbox ?? ""} title={titel} className="block aspect-[1/1.414] w-full border-0 bg-surface-container-lowest" />
              ) : (
                <iframe src={bron.url} title={titel} className="block aspect-[1/1.414] w-full border-0 bg-surface-container-lowest" />
              )}
              {markeringen && markeringen.length > 0 ? (
                <ul aria-label="Markeringen op het document" className="m-0 list-none p-0">
                  {markeringen.map((m, i) => (
                    <li
                      key={`${m.soort}-${i}`}
                      data-soort={m.soort}
                      className={`pointer-events-none absolute rounded-sm border-2 ${
                        m.soort === "gevonden"
                          ? "border-status-succes-rand bg-status-succes-vlak/40"
                          : "border-dashed border-status-aandacht-rand bg-status-aandacht-vlak/40"
                      }`}
                      style={{
                        left: `${begrens(m.x) * 100}%`,
                        top: `${begrens(m.y) * 100}%`,
                        width: `${begrens(m.breedte) * 100}%`,
                        height: `${begrens(m.hoogte) * 100}%`,
                      }}
                    >
                      <span className="sr-only">
                        {m.soort === "gevonden" ? "Gevonden: " : "Hulp nodig: "}
                        {m.label}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
