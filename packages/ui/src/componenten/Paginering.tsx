import { ChevronLeft, ChevronRight } from "lucide-react";
import { useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { immersieRolVoor, useImmersieVariant, type ImmersiefOptie } from "../animaties/immersie";
import { magGlijden } from "../animaties/voorkeur";
import { Knop } from "./Knop";

export interface PagineringProps {
  /** Huidige pagina, 1-gebaseerd. */
  pagina: number;
  /** Aantal pagina's; minimaal 1. */
  aantalPaginas: number;
  onPagina: (pagina: number) => void;
  /** Toegankelijke naam van het navigatiegebied. */
  label?: string;
  /** Eigen tekst in plaats van `Pagina {pagina} van {aantal}`. */
  tekst?: ReactNode;
  /** Verberg de teller (bijvoorbeeld als de aanroeper al een `samenvatting` toont). */
  toonAantal?: boolean;
  /** Eigen samenvatting links, bijvoorbeeld `1–25 van 240`. */
  samenvatting?: ReactNode;
  vorigeLabel?: string;
  volgendeLabel?: string;
  /** Optionele pictogrammen bij Vorige en Volgende. */
  vorigeIcoon?: ReactNode;
  volgendeIcoon?: ReactNode;
  /** Toon ook paginanummers tussen Vorige en Volgende. */
  nummers?: boolean;
  /** Verbergt de navigatie als er maar één pagina is. */
  verbergBijEenPagina?: boolean;
  /** Toon de keuze voor het aantal rijen per pagina. */
  grootte?: number;
  groottes?: readonly number[];
  onGrootte?: (grootte: number) => void;
  grootteLabel?: string;
  /** Compacte variant voor telefoons: alleen pijlen en de teller. */
  compact?: boolean;
  /** Toon een invoerveld om direct naar een pagina te gaan (voor grote aantallen). */
  gaNaar?: boolean;
  /** Meer-laden-variant in plaats van paginanummers. */
  oneindig?: boolean;
  onMeer?: () => void;
  meerLabel?: string;
  /** Bij `oneindig`: alles is geladen; de knop verdwijnt en de status wordt voorgelezen. */
  allesGeladen?: boolean;
  allesGeladenLabel?: string;
  className?: string;
  /**
   * Immersieve variant (keuze.json): standaard `paginering·1` *Verschuivende pil* bij paginanummers; `false` houdt de
   * nummers statisch (de huidige pagina als primaire knop, zonder positiebalk).
   */
  immersief?: ImmersiefOptie;
}

/**
 * Eén pagineringsbalk voor lijsten en tabellen: Vorige, de teller, Volgende en eventueel de
 * keuze voor het aantal rijen per pagina. De bediening is minstens 44 px hoog en de teller is een
 * live-regio, zodat een schermlezer de nieuwe pagina hoort.
 */
export function Paginering({
  pagina,
  aantalPaginas,
  onPagina,
  label = "Paginering",
  tekst,
  toonAantal = true,
  samenvatting,
  vorigeLabel = "Vorige",
  volgendeLabel = "Volgende",
  vorigeIcoon,
  volgendeIcoon,
  nummers = false,
  verbergBijEenPagina = false,
  grootte,
  groottes,
  onGrootte,
  grootteLabel = "Rijen per pagina",
  compact = false,
  gaNaar = false,
  oneindig = false,
  onMeer,
  meerLabel = "Meer laden",
  allesGeladen = false,
  allesGeladenLabel = "Alles is geladen.",
  className = "",
  immersief,
}: PagineringProps) {
  const aantal = Number.isFinite(aantalPaginas) ? Math.max(1, Math.trunc(aantalPaginas)) : 1;
  const gevraagd = Number.isFinite(pagina) ? Math.trunc(pagina) : 1;
  const huidig = Math.min(Math.max(1, gevraagd), aantal);
  const gaId = useId();
  const [naar, setNaar] = useState<string | null>(null);
  const [gaFout, setGaFout] = useState(false);
  const naarWaarde = naar ?? String(huidig);
  const immersieVariant = useImmersieVariant("paginering", immersief);
  const pilAan = nummers && !compact && !oneindig && immersieVariant === "paginering·1";
  const rijRef = useRef<HTMLSpanElement>(null);
  const pilRef = useRef<HTMLSpanElement>(null);
  const vorigePil = useRef<{ x: number; y: number; b: number; h: number } | null>(null);
  // Budgetregels 2 en 5 (docs/IMMERSIEF-BEELDTAAL.md §4): de pil glijdt alleen na een handeling van de gebruiker
  // (een nummer, Vorige, Volgende of Ga naar); een pagina die van buiten verandert, staat direct op haar plek.
  const doorGebruiker = useRef(false);
  const wissel = (n: number) => {
    if (n !== huidig) doorGebruiker.current = true;
    setNaar(null);
    setGaFout(false);
    onPagina(n);
  };
  const verstuurGa = () => {
    if (naarWaarde.trim() === "") {
      setNaar(null);
      setGaFout(false);
      return;
    }
    const n = Number(naarWaarde);
    if (!Number.isInteger(n) || n < 1 || n > aantal) {
      setGaFout(true);
      return;
    }
    wissel(n);
  };
  // `paginering·1` Verschuivende pil (tools/componenten/immersief/deel-b.mjs r.50 en r.231–240): de pil ligt onder de
  // huidige pagina en glijdt naar de nieuwe. De catalogus schuift een pil van 44 px met `translateX`; hier kan een
  // nummer breder zijn (drie cijfers) en kan de rij afbreken, dus de pil krijgt de maat en plek van de huidige knop en
  // beweegt met alleen `transform` (FLIP), zoals `knoppengroep·1`.
  useLayoutEffect(() => {
    const rij = rijRef.current;
    const pil = pilRef.current;
    if (!pilAan || !rij || !pil) return;
    const zet = (glij: boolean) => {
      const knop = rij.querySelector<HTMLElement>('[data-paginering-nummer][aria-current="page"]');
      if (!knop || knop.offsetWidth <= 0) {
        pil.style.opacity = "0";
        vorigePil.current = null;
        return;
      }
      const r = rij.getBoundingClientRect();
      const k = knop.getBoundingClientRect();
      const nieuw = { x: k.left - r.left, y: k.top - r.top, b: k.width, h: k.height };
      const oud = vorigePil.current;
      pil.style.opacity = "1";
      pil.style.left = `${nieuw.x}px`;
      pil.style.top = `${nieuw.y}px`;
      pil.style.width = `${nieuw.b}px`;
      pil.style.height = `${nieuw.h}px`;
      if (glij && magGlijden() && oud && (oud.x !== nieuw.x || oud.y !== nieuw.y || oud.b !== nieuw.b || oud.h !== nieuw.h)) {
        pil.style.transition = "none";
        pil.style.transform = `translate(${oud.x - nieuw.x}px, ${oud.y - nieuw.y}px) scale(${oud.b / nieuw.b}, ${oud.h / nieuw.h})`;
        void pil.offsetWidth;
        pil.style.transition = "";
        pil.style.transform = "";
      }
      vorigePil.current = nieuw;
    };
    zet(doorGebruiker.current);
    doorGebruiker.current = false;
    if (typeof ResizeObserver !== "function") return;
    const obs = new ResizeObserver(() => zet(false));
    obs.observe(rij);
    return () => obs.disconnect();
  }, [pilAan, huidig, aantal]);
  if (verbergBijEenPagina && aantal <= 1 && !oneindig) return null;
  const toonGrootte = !compact && grootte !== undefined && groottes !== undefined && onGrootte !== undefined;
  const grootteKeuzes =
    toonGrootte && groottes && !groottes.includes(grootte) && grootte !== undefined
      ? [...groottes, grootte].sort((a, b) => a - b)
      : (groottes ?? []);
  const teller = tekst ?? `Pagina ${huidig} van ${aantal}`;
  if (oneindig) {
    return (
      <nav aria-label={label} className={`flex flex-wrap items-center gap-2 text-body-md print:hidden ${className}`.trim()}>
        {samenvatting ? <span className="text-body-sm text-on-surface-variant">{samenvatting}</span> : null}
        {allesGeladen ? (
          <span role="status" className="text-body-sm text-on-surface-variant">
            {allesGeladenLabel}
          </span>
        ) : (
          <Knop variant="secundair" onClick={onMeer} className="ml-auto">
            {meerLabel}
          </Knop>
        )}
      </nav>
    );
  }
  const vorige = compact ? <ChevronLeft size={18} aria-hidden="true" /> : vorigeIcoon;
  const volgende = compact ? <ChevronRight size={18} aria-hidden="true" /> : volgendeIcoon;
  return (
    <nav
      aria-label={label}
      className={`flex flex-wrap items-center gap-2 text-body-md print:hidden ${className}`.trim()}
      data-immersief={pilAan ? immersieVariant : undefined}
      data-im-rol={pilAan ? immersieRolVoor(immersieVariant) : undefined}
    >
      {samenvatting ? <span className="text-body-sm text-on-surface-variant">{samenvatting}</span> : null}
      <span className={`flex flex-wrap items-center gap-2 ${samenvatting ? "ml-auto" : ""}`.trim()}>
        <Knop
          variant="secundair"
          icoon={vorige}
          onClick={() => wissel(huidig - 1)}
          disabled={huidig <= 1}
          aria-label={compact ? vorigeLabel : undefined}
          className={compact ? "px-2" : undefined}
        >
          {compact ? <span className="sr-only">{vorigeLabel}</span> : vorigeLabel}
        </Knop>
        {nummers && !compact ? (
          <span ref={pilAan ? rijRef : undefined} data-paginering-nummers="" className={pilAan ? "relative flex flex-wrap items-center gap-[2px]" : "flex flex-wrap items-center gap-1"}>
            {pilAan ? <span ref={pilRef} data-paginering-pil="" aria-hidden="true" /> : null}
            {paginanummers(huidig, aantal).map((nummer, index) =>
              nummer === "…" ? (
                <span key={`stippen-${index}`} aria-hidden="true" className="px-1 text-on-surface-variant">
                  …
                </span>
              ) : (
                <Knop
                  key={nummer}
                  variant={pilAan ? "tekst" : nummer === huidig ? "primair" : "tekst"}
                  data-paginering-nummer={pilAan ? "" : undefined}
                  aria-current={nummer === huidig ? "page" : undefined}
                  aria-label={`Pagina ${nummer}`}
                  onClick={() => wissel(nummer)}
                >
                  {String(nummer)}
                </Knop>
              ),
            )}
          </span>
        ) : null}
        <Knop
          variant="secundair"
          icoon={volgende}
          onClick={() => wissel(huidig + 1)}
          disabled={huidig >= aantal}
          aria-label={compact ? volgendeLabel : undefined}
          className={compact ? "px-2" : undefined}
        >
          {compact ? <span className="sr-only">{volgendeLabel}</span> : volgendeLabel}
        </Knop>
        {toonAantal ? (
          <span className="text-on-surface-variant" aria-live="polite">
            {teller}
          </span>
        ) : (
          <span className="sr-only" aria-live="polite">
            {teller}
          </span>
        )}
        {gaNaar && !compact && aantal > 1 ? (
          <label htmlFor={gaId} className="flex items-center gap-2 text-on-surface-variant">
            Ga naar
            <input
              id={gaId}
              type="number"
              inputMode="numeric"
              min={1}
              max={aantal}
              aria-invalid={gaFout || undefined}
              aria-describedby={gaFout ? `${gaId}-fout` : undefined}
              value={naarWaarde}
              onChange={(e) => {
                setNaar(e.target.value);
                setGaFout(false);
              }}
              onBlur={verstuurGa}
              onKeyDown={(e) => {
                if (e.key !== "Enter") return;
                e.preventDefault();
                verstuurGa();
              }}
              className="min-h-11 w-20 rounded-md border border-outline bg-surface-container-lowest px-2 text-on-surface focus-visible:outline-2 focus-visible:outline-secondary"
            />
          </label>
        ) : null}
        {toonGrootte ? (
          <label className="flex items-center gap-2 text-on-surface-variant">
            {grootteLabel}
            <select
              className="min-h-11 rounded-md border border-outline bg-surface-container-lowest px-2 text-on-surface focus-visible:outline-2 focus-visible:outline-secondary"
              value={grootte}
              onChange={(e) => onGrootte(Number(e.target.value))}
            >
              {grootteKeuzes.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </label>
        ) : null}
      </span>
      {pilAan ? (
        // De dunne balk onder de nummers toont de plek van de huidige pagina in de lijst (deel-b.mjs r.53–54 en r.240).
        <span data-paginering-voort="" aria-hidden="true">
          <span data-paginering-voort-vulling="" style={{ transform: `scaleX(${huidig / aantal})` }} />
        </span>
      ) : null}
      {gaFout ? (
        <p id={`${gaId}-fout`} role="alert" className="w-full text-body-sm text-status-kritiek-tekst">
          Kies een heel paginanummer tussen 1 en {aantal}.
        </p>
      ) : null}
    </nav>
  );
}

/** Een korte reeks paginanummers rond de huidige pagina, met stippen voor de gaten. */
function paginanummers(huidig: number, aantal: number): readonly (number | "…")[] {
  if (aantal <= 7) return Array.from({ length: aantal }, (_, i) => i + 1);
  const gekozen = [...new Set([1, aantal, huidig - 1, huidig, huidig + 1])]
    .filter((n) => n >= 1 && n <= aantal)
    .sort((a, b) => a - b);
  const uit: (number | "…")[] = [];
  for (const nummer of gekozen) {
    const vorige = uit[uit.length - 1];
    if (typeof vorige === "number" && nummer - vorige > 1) uit.push("…");
    uit.push(nummer);
  }
  return uit;
}
