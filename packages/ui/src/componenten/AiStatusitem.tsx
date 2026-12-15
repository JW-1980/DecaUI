import { ChevronUp, Sparkles, X } from "lucide-react";
import { Statusitem, type StatusitemToon } from "./Statusitem";
import { Tip } from "../animaties/premium";

/** De samenvatting van de AI-stand als koppeling naar de AI-instellingen (*AI: uit*, *AI: Europa*, …). */
export interface AiSamenvatting {
  tekst: string;
  toon: StatusitemToon;
  href: string;
}

/** De voortgang van het installeren van lokale AI (alleen de desktop; de webclient heeft geen lokale engine, WEB-AI-1). */
export interface AiVoortgang {
  soort: "bezig" | "gestopt";
  /** Zichtbare tekst, bijvoorbeeld *AI installeren · 42% · nog 6 min*. */
  tekst: string;
  /** Toegankelijke naam van de knop; begint met de zichtbare tekst (WCAG 2.5.3). */
  label: string;
  /** Afgerond percentage; `null` = onbepaald (geen vulling, geen `aria-valuenow`). */
  procent: number | null;
  /** Naam van de voortgangsbalk, bijvoorbeeld *AI installeren*. */
  voortgangLabel: string;
  /** Heropent het installatievenster. */
  onOpen: () => void;
  /** Verbergt de chip na een fout of na *Stoppen*. */
  onVerberg?: () => void;
  verbergLabel?: string;
  /** `id` van de knop, zodat het venster de focus erop kan terugzetten. */
  id?: string;
}

export interface AiStatusitemProps {
  samenvatting?: AiSamenvatting | null;
  voortgang?: AiVoortgang | null;
}

/**
 * De AI-stand in de statusbalk: de voortgangschip tijdens het installeren en de samenvatting als koppeling. Zonder
 * AI werkt alles, dus *uit* is neutraal. Standaardvariant *Vullende chip* (familie `vulling`, KEUZE-1): de vulling
 * groeit eenmaal tot de waarde en beweegt daarna alleen als de waarde verandert (transform, `--anim-traag`); geen
 * golf of glans. Percentage en tijd staan ook als tekst, dus de voortgang hangt nooit alleen aan kleur.
 */
export function AiStatusitem({ samenvatting, voortgang }: AiStatusitemProps) {
  if (!samenvatting && !voortgang) return null;
  return (
    <>
      {voortgang ? <AiVoortgangschip {...voortgang} /> : null}
      {samenvatting ? (
        <Statusitem icoon={<Sparkles size={14} />} toon={samenvatting.toon} href={samenvatting.href} stand={samenvatting.tekst}>
          {samenvatting.tekst}
        </Statusitem>
      ) : null}
    </>
  );
}

function AiVoortgangschip({ soort, tekst, label, procent, voortgangLabel, onOpen, onVerberg, verbergLabel, id }: AiVoortgang) {
  const gestopt = soort === "gestopt";
  return (
    <span
      data-immersief="vulling"
      className={`relative inline-flex items-center gap-1 overflow-hidden rounded-md border text-label-md ${
        gestopt ? "border-status-aandacht-rand bg-status-aandacht-vlak text-status-aandacht-tekst" : "border-primary bg-status-info-vlak text-primary"
      }`}
    >
      {gestopt ? null : (
        <span
          role="progressbar"
          aria-label={voortgangLabel}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={procent ?? undefined}
          aria-valuetext={tekst}
          data-testid="lokale-ai-chip-voortgang"
          // Eenmaal groeien bij het tonen (keyframe), daarna alleen meebewegen met de waarde (transition).
          className="voortgang-vulling anim-ai-vulling absolute inset-0 origin-left opacity-25"
          style={{ transform: `scaleX(${(procent ?? 0) / 100})` }}
        />
      )}
      <button
        id={id}
        type="button"
        aria-label={label}
        onClick={onOpen}
        className="relative inline-flex min-h-6 min-w-6 items-center gap-1.5 whitespace-nowrap rounded-md px-2 py-0.5 tabular-nums focus-visible:outline-2 focus-visible:outline-secondary"
      >
        {tekst}
        <ChevronUp size={14} aria-hidden="true" />
      </button>
      {gestopt && onVerberg ? (
        <Tip tekst={verbergLabel}><button
          type="button"
          aria-label={verbergLabel}
          onClick={onVerberg}
          className="relative inline-flex min-h-6 min-w-6 items-center justify-center rounded-md px-1 py-0.5 focus-visible:outline-2 focus-visible:outline-secondary"
        >
          <X size={14} aria-hidden="true" />
        </button></Tip>
      ) : null}
    </span>
  );
}
