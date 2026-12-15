import { Check } from "lucide-react";
import { useId, useLayoutEffect, useRef, type KeyboardEvent, type ReactNode } from "react";
import { immersieRolVoor, useImmersieVariant, type ImmersiefOptie } from "../animaties/immersie";
import { Tip } from "../animaties/premium";
import { magGlijden } from "../animaties/voorkeur";

export interface KnoppengroepOptie {
  waarde: string;
  label: ReactNode;
  /** Pictogram vóór het label; decoratief. */
  icoon?: ReactNode;
  /** Bij alleen een pictogram: de tekst voor schermlezers (en de `Tip`). */
  verborgenLabel?: boolean;
  uitgeschakeld?: boolean;
}

interface KnoppengroepBasis {
  /** Verplichte groepsnaam; zichtbaar of alleen voor schermlezers (`labelZichtbaar={false}`). */
  label: ReactNode;
  labelZichtbaar?: boolean;
  opties: KnoppengroepOptie[];
  /** Aanraakdoel blijft altijd 44 px; `compact` verkleint alleen tekst en padding. */
  grootte?: "normaal" | "compact";
  /** `true`: volle breedte met gelijke opties. `"telefoon"`: alleen onder 520 px. */
  volleBreedte?: boolean | "telefoon";
  /** Hulptekst onder de groep. */
  hulptekst?: ReactNode;
  disabled?: boolean;
  className?: string;
  /**
   * Immersieve variant (keuze.json): standaard `knoppengroep·1` *Glijdende pil* bij één keuze; `false` houdt de groep
   * statisch. Een meerkeuzegroep heeft geen pil (de catalogus kent de pil alleen bij een radiogroep).
   */
  immersief?: ImmersiefOptie;
}

export type KnoppengroepProps =
  | (KnoppengroepBasis & { meervoudig?: false; waarde: string | null; onWijzig: (waarde: string) => void })
  | (KnoppengroepBasis & { meervoudig: true; waarde: string[]; onWijzig: (waarde: string[]) => void });

const groepStijl = "inline-flex max-w-full flex-wrap gap-1 bg-surface-container";
const groepStatisch = "rounded-md p-1";
const optieBasis =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded px-3 transition-[background-color,color,box-shadow] duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-secondary disabled:cursor-not-allowed disabled:text-on-disabled";
const optieGekozen = "bg-surface-container-lowest font-semibold text-primary shadow-sm ring-1 ring-outline-variant";
const optieRust = "text-on-surface-variant enabled:hover:bg-surface-container-low enabled:hover:text-on-surface";
/* `knoppengroep·1` Glijdende pil (tools/componenten/immersief/nieuw/knoppengroep.mjs r.98–103): de groep krijgt de rand
   `outline-variant` en hoek 12 px (r.98; 1 px rand en 3 px binnenruimte in plaats van 4 px binnenruimte, zodat de maat
   gelijk blijft); de opties liggen zonder eigen vlak boven de pil (r.99, `z-index: 1`), de gekozen optie in `primary`
   (r.100) en aanwijzen kleurt alleen de tekst (r.79 met het transparante vlak van r.99). De pil zelf staat in
   animaties.css. */
const groepPil = "relative rounded-[12px] border border-outline-variant p-[3px]";
const optiePilGekozen = "relative z-[1] font-semibold text-primary";
const optiePilRust = "relative z-[1] text-on-surface-variant enabled:hover:text-primary";
/**
 * Knoppengroep (catalogus `knoppengroep`): één keuze uit enkele opties naast elkaar (segmentknop,
 * `role="radiogroup"` met `role="radio"`-knoppen, één tabstop en pijltoetsen) of meerdere aan/uit
 * (`meervoudig`, `role="group"` met `aria-pressed`, een vinkje bij de gekozen opties).
 * Standaardvariant `knoppengroep·1` *Glijdende pil* (keuze.json, IMMERSIEF-BATCH-3): onder de gekozen optie ligt een
 * witte pil die bij een nieuwe keuze naar die optie glijdt; de radio's blijven de bron van waarheid. `immersief={false}`
 * of een meerkeuzegroep: de gekozen optie is zelf een verhoogd vlak, zonder beweging.
 */
export function Knoppengroep(props: KnoppengroepProps) {
  const { label, labelZichtbaar = true, opties, grootte = "normaal", volleBreedte = false, hulptekst, disabled = false, className = "", immersief } = props;
  const id = useId();
  const knoppen = useRef(new Map<string, HTMLButtonElement>());
  const immersieVariant = useImmersieVariant("knoppengroep", immersief);
  const pilAan = !props.meervoudig && immersieVariant === "knoppengroep·1";
  const rijRef = useRef<HTMLDivElement>(null);
  const pilRef = useRef<HTMLSpanElement>(null);
  const vorigePil = useRef<{ x: number; y: number; b: number; h: number } | null>(null);
  const gekozenWaarde = props.meervoudig ? null : props.waarde;
  const bruikbaar = opties.filter((o) => !o.uitgeschakeld && !disabled);
  const gekozen = (w: string) => (props.meervoudig ? props.waarde.includes(w) : props.waarde === w);
  // Roving tabindex (radiogroep): de gekozen optie, anders de eerste bruikbare.
  const tabstop = props.meervoudig ? null : (bruikbaar.find((o) => o.waarde === props.waarde) ?? bruikbaar[0])?.waarde;

  // Budgetregels 2 en 5 (docs/IMMERSIEF-BEELDTAAL.md §4): de pil glijdt alleen na een handeling van de gebruiker op
  // een optie (klik of toets). Verandert de waarde van buiten (een geladen instelling, een prop), dan staat de pil direct
  // op de nieuwe plek.
  const doorGebruiker = useRef(false);

  function kies(w: string) {
    // Een klik op de al gekozen optie verandert niets; dan blijft de vlag uit, zodat een latere wijziging van buiten
    // niet alsnog glijdt.
    if (props.meervoudig || w !== props.waarde) doorGebruiker.current = true;
    if (props.meervoudig) {
      props.onWijzig(props.waarde.includes(w) ? props.waarde.filter((x) => x !== w) : [...props.waarde, w]);
    } else {
      props.onWijzig(w);
    }
  }

  function toets(e: KeyboardEvent<HTMLButtonElement>, w: string) {
    if (props.meervoudig || bruikbaar.length === 0) return;
    const i = bruikbaar.findIndex((o) => o.waarde === w);
    let doel: KnoppengroepOptie | undefined;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") doel = bruikbaar[(i + 1) % bruikbaar.length];
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") doel = bruikbaar[(i - 1 + bruikbaar.length) % bruikbaar.length];
    else if (e.key === "Home") doel = bruikbaar[0];
    else if (e.key === "End") doel = bruikbaar[bruikbaar.length - 1];
    if (!doel) return;
    e.preventDefault();
    if (doel.waarde !== props.waarde) doorGebruiker.current = true;
    props.onWijzig(doel.waarde);
    knoppen.current.get(doel.waarde)?.focus();
  }

  // De pil volgt de gekozen optie. De catalogus schuift een pil van een derde breedte met `translateX` (r.101–103); de
  // opties zijn hier zo breed als hun tekst en kunnen afbreken naar een tweede regel, dus de pil krijgt de maat en plek
  // van de gekozen optie en glijdt met alleen `transform` (verschuiven en schalen vanaf de vorige optie, FLIP) in 380 ms
  // (r.101). Met *Animaties* uit of minder beweging staat hij direct op zijn plek (de overgangsduur is dan 0,01 ms).
  useLayoutEffect(() => {
    const rij = rijRef.current;
    const pil = pilRef.current;
    if (!pilAan || !rij || !pil) return;
    const zet = (glij: boolean) => {
      const knop = gekozenWaarde !== null ? knoppen.current.get(gekozenWaarde) : undefined;
      if (!knop || knop.offsetWidth <= 0) {
        pil.style.opacity = "0";
        vorigePil.current = null;
        return;
      }
      const r = rij.getBoundingClientRect();
      const k = knop.getBoundingClientRect();
      const nieuw = { x: k.left - r.left - rij.clientLeft, y: k.top - r.top - rij.clientTop, b: k.width, h: k.height };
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
    // Ook de opties zelf: de gekozen optie wordt vet en dus iets breder, waardoor de opties erna verschuiven terwijl
    // de maat van de rij gelijk blijft.
    for (const knop of knoppen.current.values()) obs.observe(knop);
    return () => obs.disconnect();
  }, [pilAan, gekozenWaarde, opties, grootte, volleBreedte]);

  const breedte = volleBreedte === true ? "flex w-full" : volleBreedte === "telefoon" ? "max-[520px]:flex max-[520px]:w-full" : "";
  const optieBreedte = volleBreedte === true ? "flex-1" : volleBreedte === "telefoon" ? "max-[520px]:flex-1" : "";
  const tekst = grootte === "compact" ? "text-label-md" : "text-label-lg";

  return (
    <div className={className}>
      <span id={`${id}-label`} className={labelZichtbaar ? "mb-1 block text-label-md font-semibold text-on-surface" : "sr-only"}>
        {label}
      </span>
      <div
        ref={rijRef}
        role={props.meervoudig ? "group" : "radiogroup"}
        aria-labelledby={`${id}-label`}
        aria-describedby={hulptekst ? `${id}-hulp` : undefined}
        aria-disabled={disabled || undefined}
        data-immersief={pilAan ? immersieVariant : undefined}
        data-im-rol={pilAan ? immersieRolVoor(immersieVariant) : undefined}
        className={`${groepStijl} ${pilAan ? groepPil : groepStatisch} ${breedte}`}
      >
        {pilAan ? <span ref={pilRef} data-knoppengroep-pil="" aria-hidden="true" /> : null}
        {opties.map((o) => {
          const aan = gekozen(o.waarde);
          const uit = disabled || o.uitgeschakeld;
          const naam = o.verborgenLabel && typeof o.label === "string" ? o.label : undefined;
          const knop = (
            <button
              key={naam ? undefined : o.waarde}
              ref={(el) => {
                if (el) knoppen.current.set(o.waarde, el);
                else knoppen.current.delete(o.waarde);
              }}
              type="button"
              role={props.meervoudig ? undefined : "radio"}
              aria-checked={props.meervoudig ? undefined : aan}
              aria-pressed={props.meervoudig ? aan : undefined}
              aria-label={naam}
              tabIndex={props.meervoudig ? undefined : o.waarde === tabstop ? 0 : -1}
              disabled={uit}
              data-gekozen={aan ? "" : undefined}
              onClick={() => kies(o.waarde)}
              onKeyDown={(e) => toets(e, o.waarde)}
              className={`anim-druk ${optieBasis} ${tekst} ${optieBreedte} ${pilAan ? (aan ? optiePilGekozen : optiePilRust) : aan ? optieGekozen : optieRust}`}
            >
              {props.meervoudig && aan ? <Check size={16} aria-hidden="true" /> : null}
              {o.icoon ? <span aria-hidden="true">{o.icoon}</span> : null}
              {o.verborgenLabel ? (naam ? null : <span className="sr-only">{o.label}</span>) : <span>{o.label}</span>}
            </button>
          );
          return naam ? (
            <Tip key={o.waarde} tekst={naam}>
              {knop}
            </Tip>
          ) : (
            knop
          );
        })}
      </div>
      {hulptekst ? (
        <p id={`${id}-hulp`} className="mt-1 text-body-sm text-on-surface-variant">
          {hulptekst}
        </p>
      ) : null}
    </div>
  );
}

export interface KnoppenrijProps {
  /** Toegankelijke naam van de groep (`role="group"`). */
  label: string;
  children: ReactNode;
  /** Uitlijning; standaard `begin`. Op een telefoon breken de knoppen af naar een volgende regel. */
  uitlijning?: "begin" | "einde" | "tussen";
  className?: string;
}

/** Een gewone groep losse knoppen (`role="group"` met naam), met vaste tussenruimte. */
export function Knoppenrij({ label, children, uitlijning = "begin", className = "" }: KnoppenrijProps) {
  const uitl = uitlijning === "einde" ? "justify-end" : uitlijning === "tussen" ? "justify-between" : "justify-start";
  return (
    <div role="group" aria-label={label} className={`flex flex-wrap items-center gap-2 ${uitl} ${className}`}>
      {children}
    </div>
  );
}

