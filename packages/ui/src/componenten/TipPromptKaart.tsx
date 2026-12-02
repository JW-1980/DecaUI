import { useId, useState, type ReactNode } from "react";
import { ChevronDown, ExternalLink, Lightbulb, X } from "lucide-react";
import { Knop } from "./Knop";
import { Tip } from "../animaties/premium";

/**
 * Uitklapbare uitleg "Waarom zie ik dit?" (advertentiekaart, Stitch-ontwerp 5a t/m 5d). Alle tekst
 * komt uit i18n; de kaart zegt zelf niets over wat er wel of niet wordt verstuurd.
 */
export interface TipPromptUitleg {
  knopLabel: string;
  tekst: string;
  /**
   * De concrete redenen (besluit RESTB-2): de open en gedragsregels die op deze computer waar waren,
   * als zinnen uit de rekenkern. Leeg of weggelaten: alleen `tekst`.
   */
  redenen?: string[];
  /** Een regel onder de redenen, bijvoorbeeld dat andere voorwaarden niet worden genoemd. */
  slot?: string;
  instellingenLabel: string;
  instellingenHref: string;
  verbergenLabel: string;
}

export interface TipPromptKaartProps {
  id: string;
  /** Zichtbaar label boven de titel, bijvoorbeeld "Partneraanbod" (P3). */
  label: string;
  titel: string;
  beschrijving: string;
  actieTekst?: string;
  actieUrl?: string;
  /** Zichtbare tekst met de bestemming, bijvoorbeeld "Opent partner.nl in uw browser" (§14.1). */
  actieHostTekst?: string;
  /**
   * Opent de doorklik. In de desktop gaat dat via een Rust-commando naar de systeembrowser; dan
   * wordt de knop een gewone knop en navigeert de webview nooit weg (F425).
   */
  onActieClick?: () => void;
  /** Toont het pictogram "extern" bij de actie (opent in de browser). */
  actieExtern?: boolean;
  /** Uitklapbare uitleg; zonder deze prop verandert de kaart niet. */
  uitleg?: TipPromptUitleg;
  onDismiss: (id: string) => void;
  /** Toegankelijke naam van de sluitknop; verplicht zodat de tekst uit i18n komt. */
  sluitLabel: string;
  /** "Deze partner niet meer tonen" (P8a). */
  partnerUitzettenLabel?: string;
  onPartnerUitzetten?: () => void;
  /** "Alle tips uitzetten" (P2). */
  allesUitzettenLabel?: string;
  onAllesUitzetten?: () => void;
  /** "Tip rapporteren" (P8c). */
  rapporterenLabel?: string;
  /** Met deze callback opent de knop een kort formulier in de kaart; zonder callback is het een gewone knop. */
  onRapporteren?: (reden?: string) => void;
  /** Vraag boven het rapportformulier; alleen dan verschijnt het formulier. */
  rapporteerVraag?: string;
  rapporteerPlaceholder?: string;
  rapporteerVerstuurLabel?: string;
  rapporteerAnnuleerLabel?: string;
  /** Compacte variant voor in een zijbalk. */
  compact?: boolean;
  /** De tip is al gelezen: de kaart verdwijnt, tenzij `toonGelezen` aan staat. */
  gelezen?: boolean;
  toonGelezen?: boolean;
  /** Wordt aangeroepen zodra de gebruiker de uitleg of de actie opent. */
  onGelezen?: (id: string) => void;
  className?: string;
  icoon?: ReactNode;
}

/**
 * Onopvallende tipkaart (P3, P8).
 *
 * De kaart gebruikt `role="note"` in plaats van een verstorende `role="alert"`, blokkeert nooit
 * een boekingsstroom en toont alle tekst via props, zodat de app haar uit i18n levert.
 */
export function TipPromptKaart({
  id,
  label,
  titel,
  beschrijving,
  actieTekst,
  actieUrl,
  actieHostTekst,
  onActieClick,
  actieExtern = false,
  uitleg,
  onDismiss,
  sluitLabel,
  partnerUitzettenLabel,
  onPartnerUitzetten,
  allesUitzettenLabel,
  onAllesUitzetten,
  rapporterenLabel,
  onRapporteren,
  rapporteerVraag,
  rapporteerPlaceholder = "Waarom meldt u deze tip?",
  rapporteerVerstuurLabel = "Melding versturen",
  rapporteerAnnuleerLabel = "Annuleren",
  compact = false,
  gelezen = false,
  toonGelezen = false,
  onGelezen,
  className = "",
  icoon,
}: TipPromptKaartProps) {
  const [uitlegOpen, setUitlegOpen] = useState(false);
  const [rapportOpen, setRapportOpen] = useState(false);
  const [rapportTekst, setRapportTekst] = useState("");
  const uitlegId = useId();
  const rapportId = useId();
  if (gelezen && !toonGelezen && !uitlegOpen && !rapportOpen) return null;
  const extern = actieExtern ? <ExternalLink size={16} aria-hidden="true" className="ml-1.5 shrink-0" /> : null;
  const markeerGelezen = () => onGelezen?.(id);
  const acties = [
    partnerUitzettenLabel && onPartnerUitzetten
      ? { tekst: partnerUitzettenLabel, onClick: onPartnerUitzetten }
      : null,
    allesUitzettenLabel && onAllesUitzetten
      ? { tekst: allesUitzettenLabel, onClick: onAllesUitzetten }
      : null,
    rapporterenLabel && onRapporteren
      ? {
          tekst: rapporterenLabel,
          onClick: () => {
            markeerGelezen();
            if (rapporteerVraag) setRapportOpen((open) => !open);
            else onRapporteren();
          },
        }
      : null,
  ].filter((actie): actie is { tekst: string; onClick: () => void } => actie !== null);

  return (
    <div
      role="note"
      aria-label={`${label}: ${titel}`}
      className={`anim-tip relative flex flex-col sm:flex-row items-start justify-between rounded-lg border border-outline-variant bg-surface-container-low text-on-surface shadow-none ${
        compact ? "gap-2 p-3" : "gap-4 p-4"
      } ${className}`}
    >
      <div className={`flex items-start gap-3 pr-12 sm:pr-0`}>
        <div
          className={`mt-0.5 flex shrink-0 items-center justify-center rounded-full bg-surface-container-highest text-primary ${
            compact ? "size-7" : "size-8"
          }`}
          aria-hidden="true"
        >
          {icoon ?? <Lightbulb size={compact ? 16 : 18} />}
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-label-sm font-semibold tracking-wider text-on-surface-variant">
              {label}
            </span>
            {gelezen ? <span className="text-label-sm text-on-surface-variant">Gelezen</span> : null}
          </div>
          <h3 className={compact ? "text-title-sm font-semibold text-on-surface" : "text-title-md font-semibold text-on-surface"}>{titel}</h3>
          {compact ? null : <p className="text-body-md text-on-surface-variant">{beschrijving}</p>}
          {actieTekst && (onActieClick || actieUrl) ? (
            <div className="pt-2">
              {onActieClick ? (
                <Knop
                  variant="secundair"
                  onClick={() => {
                    markeerGelezen();
                    onActieClick();
                  }}
                >
                  {actieTekst}
                  {extern}
                </Knop>
              ) : (
                <a
                  href={actieUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  referrerPolicy="no-referrer"
                  className="inline-flex items-center text-body-md font-medium text-primary underline-offset-2 hover:underline"
                >
                  {actieTekst}
                  {extern}
                </a>
              )}
              {actieHostTekst ? (
                <p className="pt-1 text-body-sm text-on-surface-variant">{actieHostTekst}</p>
              ) : null}
            </div>
          ) : null}
          {uitleg ? (
            <div className="pt-1">
              <button
                type="button"
                aria-expanded={uitlegOpen}
                aria-controls={uitlegId}
                onClick={() => {
                  if (!uitlegOpen) markeerGelezen();
                  setUitlegOpen((open) => !open);
                }}
                className="inline-flex min-h-11 items-center gap-1 text-body-sm font-medium text-primary underline-offset-2 hover:underline focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {uitleg.knopLabel}
                <ChevronDown
                  size={16}
                  aria-hidden="true"
                  className={`transition-transform motion-reduce:transition-none ${uitlegOpen ? "rotate-180" : ""}`}
                />
              </button>
              <div
                id={uitlegId}
                hidden={!uitlegOpen}
                className="mt-1 space-y-2 rounded-md bg-surface-container-high p-3"
              >
                <p className="text-body-sm text-on-surface">{uitleg.tekst}</p>
                {uitleg.redenen && uitleg.redenen.length > 0 ? (
                  <ul className="list-disc space-y-1 pl-5 text-body-sm text-on-surface">
                    {uitleg.redenen.map((reden) => (
                      <li key={reden}>{reden}</li>
                    ))}
                  </ul>
                ) : null}
                {uitleg.slot ? <p className="text-body-sm text-on-surface-variant">{uitleg.slot}</p> : null}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <a
                    href={uitleg.instellingenHref}
                    className="inline-flex min-h-11 items-center text-body-sm font-medium text-primary underline underline-offset-2 focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    {uitleg.instellingenLabel}
                  </a>
                  <button
                    type="button"
                    onClick={() => onDismiss(id)}
                    className="inline-flex min-h-11 items-center text-body-sm font-medium text-on-surface-variant underline underline-offset-2 hover:text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    {uitleg.verbergenLabel}
                  </button>
                </div>
              </div>
            </div>
          ) : null}
          {acties.length > 0 ? (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-2">
              {acties.map((actie) => (
                <button
                  key={actie.tekst}
                  type="button"
                  onClick={actie.onClick}
                  className="inline-flex min-h-11 items-center text-body-sm font-medium text-on-surface-variant underline underline-offset-2 hover:text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {actie.tekst}
                </button>
              ))}
            </div>
          ) : null}
          {rapportOpen && rapporteerVraag && onRapporteren ? (
            <form
              className="mt-2 space-y-2 rounded-md border border-status-aandacht-rand bg-status-aandacht-vlak p-3"
              onSubmit={(e) => {
                e.preventDefault();
                onRapporteren(rapportTekst.trim());
                setRapportOpen(false);
                setRapportTekst("");
              }}
            >
              <p id={rapportId} className="text-body-md text-on-surface">
                {rapporteerVraag}
              </p>
              <textarea
                aria-labelledby={rapportId}
                value={rapportTekst}
                maxLength={500}
                placeholder={rapporteerPlaceholder}
                onChange={(e) => setRapportTekst(e.target.value)}
                className="min-h-11 w-full rounded-md border border-outline bg-surface-container-lowest px-2 py-1 text-body-md text-on-surface"
              />
              <div className="flex flex-wrap justify-end gap-2">
                <Knop variant="secundair" onClick={() => setRapportOpen(false)}>
                  {rapporteerAnnuleerLabel}
                </Knop>
                <Knop type="submit" disabled={rapportTekst.trim() === ""}>
                  {rapporteerVerstuurLabel}
                </Knop>
              </div>
            </form>
          ) : null}
        </div>
      </div>

      <Tip tekst={sluitLabel} className="absolute top-3 right-3 sm:static sm:top-auto sm:right-auto flex shrink-0" uitlijning="einde">
        <button
          type="button"
          onClick={() => onDismiss(id)}
          aria-label={sluitLabel}
          className="flex size-11 shrink-0 items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container-high transition-colors focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </Tip>
    </div>
  );
}
