import { useId, useState, type ReactNode } from "react";
import { Knop } from "./Knop";

/**
 * Aanraakdoel van minstens 44 x 44 px zonder de regelhoogte te veranderen. De `link`-variant van `Knop` geeft de
 * knop zelf `min-h-11` (een button is `inline-block`), en dat rekt de regel van de korte zin op; die minimummaten
 * gaan hier uit en een onzichtbaar pseudo-element rond de link neemt de tikken aan (N2 van de ontwerpreview van
 * Beveiligingsmeldingen, WCAG 2.5.8).
 */
const AANRAAKDOEL =
  "relative max-sm:min-h-0! max-sm:min-w-0! pointer-coarse:min-h-0! pointer-coarse:min-w-0! before:absolute before:left-1/2 before:top-1/2 before:h-11 before:min-w-11 before:w-full before:-translate-x-1/2 before:-translate-y-1/2 before:content-['']";

export interface MeerUitlegProps {
  /** De ene korte zin die altijd zichtbaar is. */
  kort: ReactNode;
  /** De rest van de uitleg; zichtbaar na "meer…" en ter plaatse uitgeklapt (CLAUDE.md §4.14). */
  meer: ReactNode;
  /** Tekst van de link als de uitleg dicht is; standaard "meer…". */
  meerLabel?: string;
  /** Tekst van de link als de uitleg open is; standaard "minder". */
  minderLabel?: string;
  /** Begint open; standaard dicht. */
  standaardOpen?: boolean;
  /**
   * `klein` (standaard): body-sm in de kleur van bijschriften, voor een uitleg in een kaart.
   * `inleiding`: body-lg met de rest in body-md eronder, voor de inleiding onder een
   * paginatitel.
   */
  grootte?: "klein" | "inleiding";
  /**
   * Houd het dichte paneel in de DOM met `hidden`, zodat `aria-controls` altijd naar een bestaand element wijst. Het
   * paneel blijft dan onzichtbaar voor schermlezers en de tabvolgorde. Standaard staat een dicht paneel niet in de pagina.
   */
  dichtInDom?: boolean;
  /** Een eigen id voor het uitklapdeel (`aria-controls`); standaard een gegenereerd id. */
  id?: string;
  className?: string;
}

/**
 * Eén korte zin met een "meer…"-link die de rest ter plaatse uitklapt; "minder" klapt weer in (besluit operator
 * 28-10-2026, CLAUDE.md §4.14). De link draagt `aria-expanded` en `aria-controls` en haalt de aanraakmaat van 44px.
 */
export function MeerUitleg({
  kort,
  meer,
  meerLabel = "meer…",
  minderLabel = "minder",
  standaardOpen = false,
  grootte = "klein",
  id,
  dichtInDom = false,
  className = "",
}: MeerUitlegProps) {
  const [open, setOpen] = useState(standaardOpen);
  const eigenId = useId();
  const paneelId = id ?? eigenId;
  const link = (
    <Knop variant="link" className={AANRAAKDOEL} aria-expanded={open} aria-controls={paneelId} onClick={() => setOpen((v) => !v)}>
      {open ? minderLabel : meerLabel}
    </Knop>
  );
  if (grootte === "inleiding") {
    return (
      <div className={className} data-immersief="uitklappen">
        <p className="mt-1 text-body-lg text-on-surface-variant">
          {kort} {link}
        </p>
        {open || dichtInDom ? (
          <div
            data-uitklap-inhoud=""
            className={`grid transition-[grid-template-rows,opacity] duration-200 ease-[cubic-bezier(0.2,0,0,1)] [.animaties-uit_&]:transition-none ${
              open ? "grid-rows-[1fr] opacity-100 starting:grid-rows-[0fr] starting:opacity-0" : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <p id={paneelId} hidden={!open} className="mt-1 min-h-0 overflow-hidden border-l-2 border-[var(--immersie-rand)] pl-2.5 text-body-md text-on-surface-variant">
              {meer}
            </p>
          </div>
        ) : null}
      </div>
    );
  }
  return (
    <div className={`text-body-sm text-on-surface-variant ${className}`.trim()} data-immersief="uitklappen">
      <span>
        {kort} {link}
      </span>
      {open || dichtInDom ? (
        <div
          data-uitklap-inhoud=""
          className={`grid transition-[grid-template-rows,opacity] duration-200 ease-[cubic-bezier(0.2,0,0,1)] [.animaties-uit_&]:transition-none ${
            open ? "grid-rows-[1fr] opacity-100 starting:grid-rows-[0fr] starting:opacity-0" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div id={paneelId} hidden={!open} className="mt-0.5 min-h-0 overflow-hidden border-l-2 border-[var(--immersie-rand)] pl-2">
            {meer}
          </div>
        </div>
      ) : null}
    </div>
  );
}
