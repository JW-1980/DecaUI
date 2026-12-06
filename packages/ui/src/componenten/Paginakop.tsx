import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { MeerUitleg } from "./MeerUitleg";

export interface PaginakopTerug {
  /** Zichtbaar label; standaard "Terug". */
  label?: string;
  href?: string;
  onKlik?: () => void;
}

export interface PaginakopProps {
  titel: string;
  /**
   * Korte intro onder de titel: één zin (CLAUDE.md §4.14). Tekst staat in een `<p>`; een element (bijvoorbeeld met
   * een eigen `<p>`) staat in een `<div>`, zodat er nooit een geneste `<p>` ontstaat.
   */
  intro?: ReactNode;
  /** De rest van de intro, achter een "meer…"-link die ter plaatse uitklapt (`MeerUitleg`, dicht paneel in de DOM). */
  introMeer?: ReactNode;
  acties?: ReactNode;
  /** Extra uitleg naast de titel, bijvoorbeeld een begrip-knop van de app. */
  hulp?: ReactNode;
  /** Een terug-link op een vaste plaats boven de titel. */
  terug?: PaginakopTerug;
  /** Een badge of statuslabel naast de titel. */
  status?: ReactNode;
  /** Compacte variant voor instellingenschermen: kleinere titel en minder ruimte. */
  compact?: boolean;
}

/** Kop van een pagina: één titel, een korte intro en de acties; op afdruk verdwijnen de acties. */
export function Paginakop({ titel, intro, introMeer, acties, hulp, terug, status, compact = false }: PaginakopProps) {
  const terugInhoud = (
    <>
      <ArrowLeft size={16} aria-hidden="true" />
      {terug?.label ?? "Terug"}
    </>
  );
  return (
    <div className={`@container border-b border-outline-variant ${compact ? "pb-3" : "pb-4"}`}>
      {terug ? (
        <div className="mb-2 print:hidden">
          {terug.href ? (
            <a
              href={terug.href}
              onClick={(e) => {
                if (terug.onKlik) {
                  e.preventDefault();
                  terug.onKlik();
                }
              }}
              className="inline-flex min-h-11 items-center gap-1 text-body-md text-primary underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-secondary"
            >
              {terugInhoud}
            </a>
          ) : (
            <button
              type="button"
              onClick={terug.onKlik}
              className="inline-flex min-h-11 items-center gap-1 text-body-md text-primary underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-secondary"
            >
              {terugInhoud}
            </button>
          )}
        </div>
      ) : null}
      {/* Titel en acties delen een regel zolang de titel minstens 20rem houdt; anders gaan de acties eronder. Een
          raster met `max-content` voor de acties drukte de titel bij veel filtervelden tot één woord per regel. */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-0 flex-[1_1_20rem]">
          {hulp || status ? (
            <div className="flex flex-wrap items-center gap-2">
              <h1 className={compact ? "text-headline-md text-on-surface" : "text-headline-lg text-on-surface"}>{titel}</h1>
              {status}
              {hulp}
            </div>
          ) : (
            <h1 className={compact ? "text-headline-md text-on-surface" : "text-headline-lg text-on-surface"}>{titel}</h1>
          )}
          {intro && introMeer ? (
            <MeerUitleg kort={intro} meer={introMeer} grootte="inleiding" dichtInDom className="max-w-3xl" />
          ) : intro ? (
            typeof intro === "string" || typeof intro === "number" ? (
              <p className={`mt-1 max-w-3xl text-on-surface-variant ${compact ? "text-body-md" : "text-body-lg"}`}>{intro}</p>
            ) : (
              <div className={`mt-1 max-w-3xl text-on-surface-variant ${compact ? "text-body-md" : "text-body-lg"}`}>{intro}</div>
            )
          ) : null}
        </div>
        {acties ? <div className="flex min-w-0 max-w-full flex-wrap items-center gap-2 print:hidden">{acties}</div> : null}
      </div>
    </div>
  );
}
