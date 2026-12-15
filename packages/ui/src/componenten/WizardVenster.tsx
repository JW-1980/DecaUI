import * as RadixDialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import {
  createContext,
  useContext,
  useRef,
  type ReactNode,
  type RefObject,
} from "react";
import { Tip } from "../animaties/premium";

/**
 * Of een component in de vaste voet van een {@link WizardVenster} staat. `FormulierVoet` leest dit: in het venster
 * zorgt de vaste voet van het venster voor de rand en de plaats, zodat de voet geen tweede rand of
 * `sticky` nodig heeft.
 */
const InWizardVenster = createContext(false);

/** `true` in de vaste voet van een {@link WizardVenster}. */
export function useInWizardVenster(): boolean {
  return useContext(InWizardVenster);
}

export type WizardVensterBreedte = "normaal" | "breed" | "vol";

export interface WizardVensterProps {
  /** De titel in de kop; ook de toegankelijke naam van het venster. */
  titel: string;
  /** De huidige stap (1-based); samen met `totaal` geeft dit "Stap X van N" en op een telefoon "X/N". */
  huidig?: number;
  /** Het aantal stappen. */
  totaal?: number;
  /** Eigen ondertitel; zonder deze prop geldt "Stap X van N" (als `huidig` en `totaal` bekend zijn). */
  ondertitel?: ReactNode;
  /** Een pictogram in een getint vlak links in de kop. */
  icoon?: ReactNode;
  /**
   * Sluiten met de sluitknop of Escape. Dit is *annuleren*: de aanroeper beslist wat er met de invoer
   * gebeurt (bijvoorbeeld terug naar de vorige pagina). Een klik op de vervaagde achtergrond sluit het
   * venster bewust niet, zodat een misklik geen ingevulde stappen weggooit.
   *
   * Zonder deze prop is het venster niet te sluiten: er is geen sluitknop en Escape doet niets. Dat is
   * alleen voor een wizard zonder pagina eronder en zonder annuleren, zoals het welkomstscherm bij de
   * eerste start; de weg eruit staat dan in de voet (bijvoorbeeld *Overslaan* of *Later verder*).
   */
  onSluiten?: () => void;
  /** Tijdens een handeling: sluiten en Escape staan uit. */
  bezig?: boolean;
  /**
   * `normaal` is 880 px (Stitch-ontwerp *zichtbaarheid-01*); `breed` (1120 px) en `vol` (1440 px) zijn voor
   * wizards met veel inhoud, zoals een koppeltabel of een voorbeeld naast het formulier.
   */
  breedte?: WizardVensterBreedte;
  /** De stapper en een eventuele voortgangsbalk: staan vast onder de kop en scrollen niet mee. */
  stapper?: ReactNode;
  /**
   * De namen van de stappen. Met deze lijst toont een telefoon (onder 640 px) in plaats van `stapper` een
   * compacte regel "Stap 2: Afschrijving · Volgende: Btw" met een dunne voortgangsbalk (Stitch, mobiele variant).
   */
  stappen?: readonly string[];
  /** De vaste voet (Annuleren en Concept bewaren links, Vorige en Volgende rechts). */
  voet?: ReactNode;
  children: ReactNode;
  /** Of Escape het venster sluit; standaard aan. */
  sluitOpEscape?: boolean;
  /** Label van de sluitknop. */
  sluitLabel?: string;
  /** Element dat bij het openen de focus krijgt; zonder deze prop het eerste bedienbare element. */
  beginFocus?: RefObject<HTMLElement | null>;
  /** Waar de focus heen gaat na het sluiten; anders terug naar wie het venster opende. */
  focusNaSluiten?: () => HTMLElement | null | undefined;
  /** Extra klassen op de inhoud (het scrollende deel). */
  inhoudClassName?: string;
}

const BREEDTE: Record<WizardVensterBreedte, string> = {
  normaal: "sm:w-[min(55rem,calc(100vw-2rem))]",
  breed: "sm:w-[min(70rem,calc(100vw-2rem))]",
  vol: "sm:w-[min(90rem,calc(100vw-2rem))]",
};

/**
 * Het venster van elke wizard en elk meerstapsformulier (verzoek van de operator 25-11-2026; Stitch-ontwerp
 * `design/stitch/zichtbaarheid-01-wizard-modaal.png`, `design/REVIEW.md` sectie *Zichtbaarheid van wizards,
 * formulieren en regeltabellen*). Een wizard ging op in de pagina; in een venster boven een licht vervaagde
 * pagina valt hij op en is duidelijk dat de gebruiker in een afgebakende taak zit.
 *
 * - Vanaf 640 px: een gecentreerd wit venster van 880 px (of `breedte`), hoogstens 90vh, met een vaste kop
 *   (icoonvlak, titel, "Stap X van N", sluitknop), een accentlijn, een vaste stapperband, een scrollende
 *   inhoud en een vaste voet.
 * - Onder 640 px: het venster vult het scherm, met een compacte kop op één regel (sluiten, titel, "2/4") en
 *   een vaste voet.
 * - De achtergrond is de vervaagde pagina (`glas-deklaag`, 6 px) met een deklaag in `--color-overlay` op 32%.
 *   Het glaseffect volgt de bestaande voorkeur (`data-glas="uit"`, Hoog contrast,
 *   `prefers-reduced-transparency`): dan blijft alleen de effen deklaag. Animaties volgen `animaties.css`.
 *
 * Radix Dialog levert `role="dialog"`, `aria-modal`, de focusval, Escape, het terugzetten van de focus en
 * het verbergen van de pagina voor een schermlezer; de titel is de toegankelijke naam.
 */
export function WizardVenster({
  titel,
  huidig,
  totaal,
  ondertitel,
  icoon,
  onSluiten,
  bezig = false,
  breedte = "normaal",
  stapper,
  stappen,
  voet,
  children,
  sluitOpEscape = true,
  sluitLabel = "Sluiten",
  beginFocus,
  focusNaSluiten,
  inhoudClassName = "",
}: WizardVensterProps) {
  const terug = useRef<HTMLElement | null>(null);
  const stapBekend = huidig !== undefined && totaal !== undefined && totaal > 0;
  const stapNummer = stapBekend ? Math.min(Math.max(huidig, 1), totaal) : 0;
  const onderregel =
    ondertitel ?? (stapBekend ? `Stap ${stapNummer} van ${totaal}` : null);
  // De compacte stapregel op een telefoon kan alleen als de namen bij het aantal stappen passen.
  const stapNamen = stapBekend && stappen !== undefined && stappen.length === totaal ? stappen : null;
  const compact = stapNamen !== null;
  const aantal = totaal ?? 0;
  const sluitbaar = onSluiten !== undefined;
  return (
    <RadixDialog.Root
      open
      onOpenChange={(open) => {
        if (!open && !bezig) onSluiten?.();
      }}
    >
      <RadixDialog.Portal>
        <RadixDialog.Overlay
          data-wizard-deklaag=""
          className="glas-deklaag anim-overlay fixed inset-0 z-40 bg-overlay/30 print:hidden"
        />
        <RadixDialog.Content
          aria-modal="true"
          aria-busy={bezig || undefined}
          data-wizard-venster=""
          data-breedte={breedte}
          {...(onderregel ? {} : { "aria-describedby": undefined })}
          onEscapeKeyDown={(e) => {
            if (!sluitbaar || !sluitOpEscape || bezig) e.preventDefault();
            // Een paneel in het venster dat Escape zelf afhandelt (bijvoorbeeld de bewaargeschiedenis) sluit eerst.
            else if (document.activeElement?.closest("[data-sluit-escape-zelf]")) e.preventDefault();
          }}
          onInteractOutside={(e) => e.preventDefault()}
          onOpenAutoFocus={(e) => {
            terug.current =
              document.activeElement instanceof HTMLElement
                ? document.activeElement
                : null;
            if (beginFocus?.current) {
              e.preventDefault();
              beginFocus.current.focus();
            }
          }}
          onCloseAutoFocus={(e) => {
            const doel = focusNaSluiten?.();
            if (doel?.isConnected) {
              e.preventDefault();
              doel.focus();
              return;
            }
            if (terug.current?.isConnected) {
              e.preventDefault();
              terug.current.focus();
            }
          }}
          className={`anim-dialoog fixed inset-0 z-50 flex h-dvh w-full flex-col focus:outline-none sm:inset-auto sm:left-1/2 sm:top-1/2 sm:h-auto sm:max-h-[90vh] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-xl sm:border ${BREEDTE[breedte]} print:static print:inset-auto print:h-auto print:max-h-none print:w-full print:translate-x-0 print:translate-y-0 print:rounded-none print:border-0 print:shadow-none`}
        >
          <div className="relative flex shrink-0 items-center gap-2 border-b border-outline-variant px-2 py-1.5 sm:items-start sm:gap-4 sm:px-6 sm:py-4">
            {sluitbaar ? (
            <Tip tekst={sluitLabel} className="order-first inline-flex shrink-0 sm:order-last print:hidden" uitlijning="einde" laatEscapeBijFocusDoor>
              <RadixDialog.Close
                disabled={bezig}
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-md text-on-surface-variant hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-secondary disabled:opacity-50 print:hidden"
                aria-label={sluitLabel}
              >
                <X size={20} aria-hidden="true" />
              </RadixDialog.Close>
            </Tip>
            ) : null}
            {icoon ? (
              <span
                aria-hidden="true"
                data-wizard-icoon=""
                className="hidden size-11 shrink-0 items-center justify-center rounded-lg bg-surface-container-high text-primary sm:flex"
              >
                {icoon}
              </span>
            ) : null}
            <div className="min-w-0 flex-1">
              <RadixDialog.Title className="truncate text-title-md text-on-surface sm:whitespace-normal sm:text-headline-md">
                {titel}
              </RadixDialog.Title>
              {onderregel ? (
                <RadixDialog.Description className="max-sm:sr-only mt-0.5 text-body-md text-on-surface-variant">
                  {onderregel}
                </RadixDialog.Description>
              ) : null}
            </div>
            {stapBekend ? (
              <span
                aria-hidden="true"
                data-wizard-teller=""
                className="shrink-0 pr-3 font-mono text-label-md text-on-surface-variant sm:hidden print:hidden"
              >
                {stapNummer}/{totaal}
              </span>
            ) : null}
            <span
              aria-hidden="true"
              data-wizard-accent=""
              className="pointer-events-none absolute inset-x-0 -bottom-px h-0.5 bg-gradient-to-r from-primary to-secondary print:hidden"
            />
          </div>
          {stapper ? (
            <div
              data-wizard-stapper=""
              className={`shrink-0 border-b border-outline-variant px-4 py-3 sm:px-6 print:hidden ${compact ? "max-sm:hidden" : ""}`.trim()}
            >
              {stapper}
            </div>
          ) : null}
          {compact ? (
            <div data-wizard-stapregel="" aria-hidden="true" className="shrink-0 border-b border-outline-variant sm:hidden print:hidden">
              <div className="flex items-center justify-between gap-3 px-4 py-2 text-body-sm">
                <span className="min-w-0 truncate font-semibold text-on-surface">
                  Stap {stapNummer}: {stapNamen?.[stapNummer - 1]}
                </span>
                {stapNummer < aantal ? (
                  <span className="shrink-0 truncate text-on-surface-variant">Volgende: {stapNamen?.[stapNummer]}</span>
                ) : null}
              </div>
              <div className="h-1 bg-surface-container-high">
                <div className="h-full bg-primary" style={{ width: `${(stapNummer / aantal) * 100}%` }} />
              </div>
            </div>
          ) : null}
          <div
            data-wizard-inhoud=""
            className={`min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-5 print:overflow-visible ${inhoudClassName}`.trim()}
          >
            {children}
          </div>
          {voet ? (
            <InWizardVenster.Provider value={true}>
              <div
                data-wizard-voet=""
                className="shrink-0 border-t border-outline-variant bg-surface-container-lowest px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-6 sm:py-4 print:hidden"
              >
                {voet}
              </div>
            </InWizardVenster.Provider>
          ) : null}
        </RadixDialog.Content>
      </RadixDialog.Portal>
    </RadixDialog.Root>
  );
}

/**
 * De standaardindeling van knoppen in de voet van een {@link WizardVenster}: links Annuleren of Concept
 * bewaren, rechts Vorige en Volgende. Voor schermen die hun knoppen zelf samenstellen.
 */
export function WizardVensterKnoppen({
  links,
  rechts,
}: {
  links?: ReactNode;
  rechts?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-wrap items-center gap-2">{links}</div>
      <div className="ml-auto flex flex-wrap items-center gap-2">{rechts}</div>
    </div>
  );
}
