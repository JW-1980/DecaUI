import { useId, useState, type ReactNode } from "react";
import { Knop } from "./Knop";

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
    <Knop variant="link" aria-expanded={open} aria-controls={paneelId} onClick={() => setOpen((v) => !v)}>
      {open ? minderLabel : meerLabel}
    </Knop>
  );
  if (grootte === "inleiding") {
    return (
      <div className={className}>
        <p className="mt-1 text-body-lg text-on-surface-variant">
          {kort} {link}
        </p>
        {open || dichtInDom ? (
          <p id={paneelId} hidden={!open} className="mt-1 text-body-md text-on-surface-variant">
            {meer}
          </p>
        ) : null}
      </div>
    );
  }
  return (
    <p className={`text-body-sm text-on-surface-variant ${className}`.trim()}>
      {kort} {link}
      {open || dichtInDom ? (
        <span id={paneelId} hidden={!open} className={open ? "anim-uitklap block" : undefined}>
          {meer}
        </span>
      ) : null}
    </p>
  );
}
