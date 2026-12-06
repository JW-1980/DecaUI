import { Info, Loader2, Sparkles, X } from "lucide-react";
import { useId, useRef, useState, type FocusEvent, type KeyboardEvent } from "react";
import { Knop } from "./Knop";
import { Voortgangsbalk } from "./Voortgangsbalk";

/** Een aangeboden lokale uitvoering (besluit AI-VALBACK-1): nooit automatisch, altijd één klik. */
export interface AiKnopLokaalAlternatief {
  /** Naam van het lokale model, bijvoorbeeld `gemma3:1b`; komt in de knoptekst. */
  model: string;
  /** Wat de knop doet, bijvoorbeeld `Toch lokaal uitvoeren`. */
  label: string;
  onClick: () => void;
}

export interface AiKnopProps {
  /** Zichtbaar tekstlabel; nooit alleen een icoon. */
  label: string;
  /** Wat de knop doet; staat in de popover. */
  uitleg: string;
  /** `false` betekent uitgeschakeld, maar de knop blijft zichtbaar (besluit AI-KNOP-1). */
  beschikbaar: boolean;
  /** Waarom hij uit staat; verplicht tonen zolang `beschikbaar` onwaar is. */
  redenUit?: string;
  /** Bijvoorbeeld `#/instellingen/ai`. */
  instellenHref?: string;
  /** Bijvoorbeeld `AI instellen`. */
  instellenLabel?: string;
  bezig?: boolean;
  variant?: "primair" | "secundair";
  onClick?: () => void;
  /** Aangeboden lokale terugval (AI-VALBACK-1): alleen tonen als dit is gezet. */
  lokaalAlternatief?: AiKnopLokaalAlternatief;
  /** Alleen het pictogram, met de volledige tekst als toegankelijke naam (voor een tabelregel). */
  compact?: boolean;
  /** Een voortgangsregel tijdens een lange taak. */
  voortgang?: { percentage: number | null; tekst?: string };
  /** Welke gegevens de AI-taak gebruikt; verschijnt in het waarom-venster. */
  gebruikteGegevens?: readonly string[];
  /** Toegankelijke naam van de sluitknop van de popover. */
  sluitLabel?: string;
}

/**
 * De AI-knop (besluit AI-KNOP-1, `docs/AI-ARCHITECTUUR.md` §9): altijd zichtbaar, ook als AI uit
 * staat. Uitgeschakeld toont hij bij hover **en** bij toetsenbordfocus een popover met wat hij zou
 * doen, waarom hij uit staat en — waar van toepassing — een knop **AI instellen** en de aangeboden
 * lokale terugval (AI-VALBACK-1).
 *
 * Een uitgeschakelde `button` krijgt geen aanwijzer- of toetsenbordgebeurtenissen; daarom zit hij in
 * een focusbaar omhulsel dat de popover opent. De popover is geen verplichte stap: wie AI al heeft
 * ingesteld, klikt gewoon door.
 */
export function AiKnop({
  label,
  uitleg,
  beschikbaar,
  redenUit,
  instellenHref,
  instellenLabel = "AI instellen",
  bezig = false,
  variant = "secundair",
  onClick,
  lokaalAlternatief,
  compact = false,
  voortgang,
  gebruikteGegevens,
  sluitLabel = "Sluiten",
}: AiKnopProps) {
  const popoverId = useId();
  const knopRef = useRef<HTMLButtonElement>(null);
  const vangerRef = useRef<HTMLSpanElement>(null);

  // Drie oorzaken, één zichtbare toestand: de muis wijst, de focus zit binnen, of de gebruiker heeft
  // de popover zelf dichtgezet (Escape of de sluitknop). Zo sluit de popover niet zodra de muis
  // weggaat terwijl de focus er nog staat.
  const [zweeft, setZweeft] = useState(false);
  const [focusBinnen, setFocusBinnen] = useState(false);
  const [gedwongenDicht, setGedwongenDicht] = useState(false);
  const open = (zweeft || focusBinnen) && !gedwongenDicht;

  const uitgeschakeld = !beschikbaar;
  // Ook tijdens het werk staat de knop uit; het omhulsel blijft dan focusbaar zodat de uitleg
  // bereikbaar blijft.
  const knopUit = uitgeschakeld || bezig;
  const icoon = uitgeschakeld ? (
    <Info size={16} />
  ) : bezig ? (
    <Loader2 size={16} className="animate-spin" />
  ) : (
    <Sparkles size={16} />
  );

  function terugNaarKnop() {
    if (knopUit) vangerRef.current?.focus();
    else knopRef.current?.focus();
  }

  function sluit() {
    setGedwongenDicht(true);
  }

  function sluitEnTerug() {
    sluit();
    terugNaarKnop();
  }

  function bijBlur(event: FocusEvent<HTMLDivElement>) {
    const volgende = event.relatedTarget;
    if (volgende instanceof Node && event.currentTarget.contains(volgende)) return;
    setFocusBinnen(false);
    setGedwongenDicht(false);
  }

  function bijToets(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Escape" || !open) return;
    // De popover is geen modaal venster: alleen de popover sluit, de rest van het scherm blijft.
    event.stopPropagation();
    sluitEnTerug();
  }

  const knop = (
    <Knop
      ref={knopRef}
      variant={variant}
      icoon={icoon}
      disabled={knopUit}
      aria-label={compact ? label : undefined}
      aria-describedby={popoverId}
      onClick={beschikbaar ? onClick : undefined}
      className={compact ? "px-2" : undefined}
    >
      {compact ? <span className="sr-only">{label}</span> : label}
    </Knop>
  );

  return (
    <div
      className="relative inline-flex"
      onMouseEnter={() => {
        setZweeft(true);
        setGedwongenDicht(false);
      }}
      onMouseLeave={() => {
        setZweeft(false);
        setGedwongenDicht(false);
      }}
      onFocus={() => setFocusBinnen(true)}
      onBlur={bijBlur}
      onKeyDown={bijToets}
    >
      {knopUit ? (
        // Een uitgeschakelde knop is niet focusbaar en krijgt geen aanwijzergebeurtenissen; dit
        // omhulsel maakt de uitleg toch bereikbaar met Tab en bij hover.
        <span
          ref={vangerRef}
          tabIndex={0}
          role="group"
          aria-label={label}
          aria-describedby={popoverId}
          className="inline-flex max-w-full rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
        >
          {knop}
        </span>
      ) : (
        knop
      )}

      <div id={popoverId} hidden={!open} className="absolute right-0 top-full z-30 pt-2">
        <div className="relative w-80 max-w-[min(22rem,90vw)] rounded-lg border border-outline bg-surface-container-low p-4 text-on-surface">
          <p className="pr-12 text-body-md">{uitleg}</p>
          {uitgeschakeld && redenUit ? (
            <p className="mt-2 text-body-sm font-medium text-status-aandacht-tekst">{redenUit}</p>
          ) : null}
          {voortgang ? (
            <div className="mt-3">
              <Voortgangsbalk
                label={`Voortgang van ${label}`}
                percentage={voortgang.percentage}
                waardetekst={voortgang.tekst}
              />
              {voortgang.tekst ? <p className="mt-1 text-body-sm text-on-surface-variant">{voortgang.tekst}</p> : null}
            </div>
          ) : null}
          {gebruikteGegevens && gebruikteGegevens.length > 0 ? (
            <div className="mt-3 border-t border-outline-variant pt-2">
              <p className="text-body-sm font-semibold">Gebruikte gegevens</p>
              <ul className="mt-1 list-disc pl-5 text-body-sm text-on-surface-variant">
                {gebruikteGegevens.map((gegeven) => (
                  <li key={gegeven}>{gegeven}</li>
                ))}
              </ul>
            </div>
          ) : null}

          {lokaalAlternatief ? (
            <div className="mt-3 border-t border-outline-variant pt-3">
              <Knop variant="secundair" onClick={lokaalAlternatief.onClick} breed>
                {lokaalAlternatief.label} ({lokaalAlternatief.model})
              </Knop>
            </div>
          ) : null}

          {uitgeschakeld && instellenHref ? (
            <div className="mt-3">
              <a
                href={instellenHref}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-outline bg-surface-container-lowest px-4 text-title-md text-primary hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
              >
                {instellenLabel}
              </a>
            </div>
          ) : null}

          <button
            type="button"
            onClick={sluitEnTerug}
            aria-label={sluitLabel}
            className="absolute top-1 right-1 inline-flex size-11 items-center justify-center rounded-md text-on-surface-variant hover:bg-surface-container-high focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
