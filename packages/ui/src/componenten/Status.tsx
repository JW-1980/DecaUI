import { AlertTriangle, CheckCircle2, Info, OctagonAlert, Circle, X, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode, type Ref } from "react";
import { useWisselAnimatie, WISSEL_FRAMES } from "../animaties/hooks";
import { Tip } from "../animaties/premium";
import { useImmersieVariant, type ImmersiefOptie } from "../animaties/immersie";

export type Toon = "succes" | "aandacht" | "kritiek" | "info" | "neutraal";

const stijl: Record<Toon, string> = {
  succes: "bg-status-succes-vlak text-status-succes-tekst border-status-succes-rand",
  aandacht: "bg-status-aandacht-vlak text-status-aandacht-tekst border-status-aandacht-rand",
  kritiek: "bg-status-kritiek-vlak text-status-kritiek-tekst border-status-kritiek-rand",
  info: "bg-status-info-vlak text-status-info-tekst border-status-info-rand",
  neutraal: "bg-surface-container-low text-on-surface-variant border-outline-variant",
};

/**
 * Een statuslabel is rustig: een neutraal vlak met gewone tekst, en de toon in het pictogram. De status blijft
 * zo ook zonder kleur leesbaar (pictogram + tekst, D-4) en de kleur is een accent in plaats van een vlak. Een
 * melding (alarm, uitleg) houdt de volle toonkleuren hierboven.
 */
const LABEL_BASIS = "bg-on-surface/[0.06] border-transparent";
const labelStijl = (toon: Toon): string => `${LABEL_BASIS} ${toon === "neutraal" ? "text-on-surface-variant" : "text-on-surface"}`;

const icoonKleur: Record<Toon, string> = {
  succes: "text-status-succes-tekst",
  aandacht: "text-status-aandacht-tekst",
  kritiek: "text-status-kritiek-tekst",
  info: "text-status-info-tekst",
  neutraal: "text-on-surface-variant",
};

export function toonIcoon(toon: Toon, grootte = 14): ReactNode {
  switch (toon) {
    case "succes":
      return <CheckCircle2 size={grootte} />;
    case "aandacht":
      return <AlertTriangle size={grootte} />;
    case "kritiek":
      return <OctagonAlert size={grootte} />;
    case "info":
      return <Info size={grootte} />;
    case "neutraal":
      return <Circle size={grootte} />;
  }
}

/**
 * De vaste koppeling van domeinstatussen aan een toon (concept, definitief, betaald, ...). Eén bron
 * voor alle schermen, zodat dezelfde status nooit op twee plekken een andere kleur of pictogram krijgt.
 */
export const STATUS_TONEN: Readonly<Record<string, Toon>> = {
  concept: "info",
  nieuw: "info",
  aangemaakt: "info",
  in_behandeling: "info",
  bezig: "info",
  verzonden: "info",
  ingediend: "info",
  goedgekeurd: "succes",
  geaccepteerd: "succes",
  definitief: "succes",
  betaald: "succes",
  afgerond: "succes",
  voltooid: "succes",
  actief: "succes",
  open: "aandacht",
  openstaand: "aandacht",
  te_laat: "kritiek",
  verlopen: "kritiek",
  geblokkeerd: "kritiek",
  geweigerd: "kritiek",
  afgewezen: "kritiek",
  mislukt: "kritiek",
  vervallen: "neutraal",
  geannuleerd: "neutraal",
  gearchiveerd: "neutraal",
  onbekend: "neutraal",
};

/** De toon bij een domeinstatus; onbekende statussen zijn neutraal en verzinnen geen betekenis. */
export function statusToon(status: string): Toon {
  const sleutel = status.trim().toLowerCase().replace(/[\s-]+/g, "_");
  return STATUS_TONEN[sleutel] ?? "neutraal";
}

export interface StatuslabelProps {
  /** Semantische kleur en pictogram; zonder `toon` wordt de toon uit `status` afgeleid. */
  toon?: Toon;
  /** Domeinstatus (bijvoorbeeld `concept` of `betaald`) waaruit de toon volgt. */
  status?: string;
  children: ReactNode;
  /** Ander pictogram dan het standaardpictogram van de toon. */
  icoon?: ReactNode;
  /**
   * Laat de tekst over meer regels lopen in plaats van op één regel te blijven. Voor een label met
   * lange of variabele tekst (bijvoorbeeld een e-mailadres) dat anders op een telefoon buiten beeld valt.
   */
  afbreken?: boolean;
  /**
   * Voor een status die tijdens het gebruik verandert (OCR, validatie, synchronisatie): lees de
   * nieuwe waarde voor met een live-regio. Stilstaande labels blijven stil.
   */
  live?: boolean;
  /** Een teller achter de tekst, bijvoorbeeld het aantal rijen achter een filter. */
  teller?: number;
  /** Maakt het label tijdelijk: het krijgt een verwijderknop. */
  verwijderbaar?: boolean;
  onVerwijderen?: () => void;
  /** Toegankelijke naam van de verwijderknop; `{label}` wordt vervangen door de tekst. */
  verwijderLabel?: string;
  /**
   * Maakt het hele label een knop (met pijltje) die iets opent, bijvoorbeeld de uitleg van een score in een
   * venster. Aanraakdoel 44 px. Niet samen met `verwijderbaar`: dan geldt alleen de verwijderknop.
   */
  onKlik?: () => void;
  /** Toegankelijke naam van de knop bij `onKlik`; standaard de tekst van het label. */
  klikLabel?: string;
  /** Wat de knop opent; standaard `dialog`. */
  opent?: "dialog" | "menu";
  /**
   * Immersieve variant (IMMERSIEF-STANDAARD-1): standaard `statuslabel·4` *Statuswissel* (bij een andere status
   * vloeien kleur, pictogram en tekst op dezelfde plek over). `false` laat het label statisch.
   */
  immersief?: ImmersiefOptie;
}

/** Statuswissel (`statuslabel·4`): de nieuwe inhoud rijst 5 px op en vaagt in, 400 ms (catalogus extra/statuslabel). */
const STATUSWISSEL_FRAMES: Keyframe[] = [{ opacity: 0, transform: "translateY(5px)" }, { opacity: 1, transform: "none" }];
const STATUSWISSEL_OPTIES: KeyframeAnimationOptions = { duration: 400, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" };

/** Statuslabel: altijd pictogram + tekst + kleur, nooit kleur alleen (D-4). */
export function Statuslabel({
  toon,
  status,
  children,
  icoon,
  afbreken = false,
  live = false,
  teller,
  verwijderbaar = false,
  onVerwijderen,
  verwijderLabel = "Verwijder {label}",
  onKlik,
  klikLabel,
  opent = "dialog",
  immersief,
}: StatuslabelProps) {
  const immersieVariant = useImmersieVariant("statuslabel", immersief);
  const statuswissel = immersief !== false && immersieVariant === "statuslabel·4";
  const gekozenToon = toon ?? (status ? statusToon(status) : "neutraal");
  const tekst = typeof children === "string" ? children : "status";
  // Statuslabel wisselt (ANIMATIES-FO §7.1 #53): een korte markering als toon of tekst verandert, niet bij het eerste tonen.
  // Met de Statuswissel (`statuslabel·4`) rijst de nieuwe inhoud op in plaats van de korte markering.
  const wisselRef = useWisselAnimatie<HTMLSpanElement, string>(
    `${gekozenToon}|${tekst}`,
    statuswissel ? STATUSWISSEL_FRAMES : WISSEL_FRAMES.markeren,
    statuswissel ? STATUSWISSEL_OPTIES : undefined,
  );
  const klikbaar = onKlik !== undefined && !verwijderbaar;
  const label = (
    <span
      ref={wisselRef}
      role={live ? "status" : undefined}
      aria-live={live ? "polite" : undefined}
      aria-atomic={live ? true : undefined}
      data-statuslabel=""
      data-immersief={immersief === false ? undefined : (immersieVariant ?? "toestand")}
      data-im-rol={immersief === false ? undefined : "functioneel"}
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-label-md ${
        afbreken ? "max-w-full [overflow-wrap:anywhere]" : "whitespace-nowrap"
      } ${labelStijl(gekozenToon)}`}
    >
      <span aria-hidden="true" className={`inline-flex shrink-0 ${icoonKleur[gekozenToon]}`}>
        {icoon ?? toonIcoon(gekozenToon)}
      </span>
      {children}
      {teller !== undefined ? (
        <span className="ml-0.5 rounded-full bg-surface-container-lowest/70 px-1.5 text-label-sm tabular-nums" aria-label={`${teller} ${teller === 1 ? "resultaat" : "resultaten"}`}>
          {teller}
        </span>
      ) : null}
      {verwijderbaar ? (
        <button
          type="button"
          onClick={onVerwijderen}
          aria-label={verwijderLabel.replace("{label}", tekst)}
          className="-my-1 -mr-2 ml-0.5 inline-flex size-11 items-center justify-center rounded hover:bg-surface-container-high focus-visible:outline-2 focus-visible:outline-secondary"
        >
          <X size={12} aria-hidden="true" />
        </button>
      ) : null}
      {klikbaar ? <ChevronRight size={14} aria-hidden="true" className="-mr-1 opacity-70" /> : null}
    </span>
  );
  if (!klikbaar) return label;
  return (
    <button
      type="button"
      onClick={onKlik}
      aria-haspopup={opent}
      aria-label={klikLabel}
      className="group -my-3 inline-flex min-h-11 items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <span className="inline-flex transition-[filter] group-hover:brightness-95">{label}</span>
    </button>
  );
}



/** Een statuslabel dat zijn toon uit de domeinstatus haalt. */
export function Domeinstatus({ status, children, ...rest }: Omit<StatuslabelProps, "toon" | "status"> & { status: string }) {
  return (
    <Statuslabel {...rest} status={status}>
      {children}
    </Statuslabel>
  );
}

export interface MeldingProps {
  toon: Exclude<Toon, "neutraal">;
  /**
   * Kop van de melding. Zonder titel staat de inhoud naast het pictogram (een korte melding van één
   * of twee zinnen, zoals in de mobiele app).
   */
  titel?: ReactNode;
  /**
   * Overschrijft de live-regio: standaard `alert` bij kritiek en aandacht en anders `status`. De
   * mobiele app meldt een waarschuwing als `status` (MOB-UI-1b), zodat een schermlezer niet onderbreekt.
   */
  rol?: "alert" | "status";
  /** Label naast de titel, bijv. "Fout" of "Offline". */
  label?: string;
  children?: ReactNode;
  acties?: ReactNode;
  /**
   * Zonder live-regio: voor een uitkomst die bij elke invoer opnieuw wordt berekend (bijvoorbeeld een
   * contrastmeting tijdens het kiezen van een kleur), zodat een schermlezer niet steeds wordt onderbroken.
   */
  stil?: boolean;
  /** Toont een vaste sluitknop; de melding kan dan weg. */
  sluitbaar?: boolean;
  onSluiten?: () => void;
  sluitLabel?: string;
  /**
   * Verdwijnt na zoveel milliseconden, uitsluitend bij een succesmelding. Een fout of waarschuwing
   * blijft staan tot de gebruiker haar wegklikt.
   */
  duur?: number;
  /** Een technische code voor support, los van de begrijpelijke uitleg. */
  foutcode?: string;
  /** Een eigen eenmalige sleutel; gebruik dit als dezelfde melding opnieuw moet verschijnen. */
  sleutel?: string | number;
  /**
   * Compacte inline-variant voor een rij of cel: één regel tekst met pictogram in de toonkleur, als
   * `span`, zonder kader, label, acties of sluitknop. `children` wordt na de titel getoond.
   */
  compact?: boolean;
  /** Eigen id, bijvoorbeeld voor `aria-describedby` van een veld. */
  id?: string;
  /** Maakt de melding focusbaar (`-1`), zodat een scherm de focus erheen kan zetten. */
  tabIndex?: number;
  ref?: Ref<HTMLElement>;
  /**
   * Immersieve variant (IMMERSIEF-STANDAARD-1): standaard `melding·8` *Stil bijwerkend* (een melding die van uitkomst
   * verandert, kleurt in 400 ms zacht om op dezelfde plek, zonder knipperende markering). `false` laat haar statisch.
   */
  immersief?: ImmersiefOptie;
}

const compactTekst: Record<Exclude<Toon, "neutraal">, string> = {
  succes: "text-status-succes-tekst",
  aandacht: "text-status-aandacht-tekst",
  kritiek: "text-status-kritiek-tekst",
  info: "text-status-info-tekst",
};

/**
 * Banner/melding. Kritiek en aandacht worden als `alert` voorgelezen; info als `status`.
 * Een foutmelding vertelt wat er mis is, wat het betekent en wat nu te doen (UI-spec §6).
 */
export function Melding({
  toon,
  titel,
  label,
  children,
  acties,
  stil = false,
  sluitbaar = false,
  onSluiten,
  sluitLabel = "Melding sluiten",
  duur,
  foutcode,
  sleutel: eigenSleutel,
  rol: eigenRol,
  compact = false,
  id,
  tabIndex,
  ref,
  immersief,
}: MeldingProps) {
  const immersieVariant = useImmersieVariant("melding", immersief);
  const stilBijwerkend = immersief !== false && immersieVariant === "melding·8";
  const immersieAttr = immersief === false ? undefined : (immersieVariant ?? "toestand");
  const immersieRol = immersief === false ? undefined : "functioneel";
  const onSluitenRef = useRef(onSluiten);
  useEffect(() => {
    onSluitenRef.current = onSluiten;
  }, [onSluiten]);
  const sleutel = eigenSleutel !== undefined ? String(eigenSleutel) : `${toon}:${typeof titel === "string" ? titel : ""}:${typeof children === "string" ? children : ""}`;
  const [geslotenVoor, setGeslotenVoor] = useState<string | null>(null);
  const gesloten = geslotenVoor === sleutel;
  const elementRef = useRef<HTMLElement | null>(null);
  // Stil bijwerkend (`melding·8`): de kleurovergang in CSS draagt de wissel; geen extra markering erbovenop (budgetregel 1).
  useWisselAnimatie<HTMLElement, string>(stilBijwerkend ? "stil" : `${toon}|${sleutel}`, WISSEL_FRAMES.markeren, undefined, elementRef);
  useEffect(() => {
    if (duur === undefined || toon !== "succes") return;
    const wekker = window.setTimeout(() => {
      setGeslotenVoor(sleutel);
      onSluitenRef.current?.();
    }, Math.max(0, duur));
    return () => window.clearTimeout(wekker);
  }, [duur, toon, sleutel]);
  if (gesloten) return null;
  const rol = stil ? undefined : eigenRol ?? (toon === "kritiek" || toon === "aandacht" ? "alert" : "status");
  const zetRefs = (el: HTMLElement | null) => {
    elementRef.current = el;
    if (typeof ref === "function") ref(el);
    else if (ref) (ref as { current: HTMLElement | null }).current = el;
  };
  if (compact) {
    return (
      <span
        ref={zetRefs as Ref<HTMLSpanElement>}
        id={id}
        tabIndex={tabIndex}
        role={rol}
        data-melding-compact=""
        data-immersief={immersieAttr}
        data-im-rol={immersieRol}
        className={`inline-flex items-start gap-1 text-body-sm transition-[opacity,transform] duration-150 starting:translate-y-0.5 starting:opacity-0 [.animaties-uit_&]:transition-none ${compactTekst[toon]}`}
      >
        <span aria-hidden="true" className="mt-0.5 inline-flex shrink-0">
          {toonIcoon(toon, 14)}
        </span>
        <span className="min-w-0 [overflow-wrap:anywhere]">
          {titel}
          {children ? <> {children}</> : null}
        </span>
      </span>
    );
  }
  return (
    <div
      ref={zetRefs as Ref<HTMLDivElement>}
      id={id}
      tabIndex={tabIndex}
      role={rol}
      data-melding=""
      data-immersief={immersieAttr}
      data-im-rol={immersieRol}
      className={`relative rounded-lg border border-l-4 p-4 shadow-[0_2px_10px_-4px_var(--immersie-schaduw)] transition-[opacity,transform,background-color,border-color] duration-150 starting:translate-y-0.5 starting:opacity-0 print:shadow-none [.animaties-uit_&]:transition-none ${sluitbaar ? "pr-14" : ""} ${stijl[toon]}`}
    >
      {/* R13-2: het pictogram staat altijd in een eigen kolom naast titel en tekst, zonder wrap. */}
      <div className="flex items-start gap-2">
        <span aria-hidden="true" className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-surface-container-lowest/70">
          {toonIcoon(toon, 18)}
        </span>
        {titel === undefined || titel === null ? (
          <>
            {label ? <span className="self-center text-label-sm uppercase">{label}</span> : null}
            {children ? <div className="min-w-0 flex-1 self-center text-body-md text-on-surface [overflow-wrap:anywhere]">{children}</div> : null}
          </>
        ) : (
          <div className="min-w-0 flex-1 pt-0.5">
            {label ? <span className="block text-label-sm uppercase">{label}</span> : null}
            <p className="text-title-md text-on-surface [overflow-wrap:anywhere]">{titel}</p>
            {children ? <div className="mt-2 text-body-md text-on-surface [overflow-wrap:anywhere]">{children}</div> : null}
          </div>
        )}
      </div>
      {foutcode ? (
        <p className="mt-2 font-mono text-body-sm text-on-surface-variant" data-foutcode="">
          Foutcode: {foutcode}
        </p>
      ) : null}
      {acties ? <div className="mt-3 flex flex-wrap gap-2">{acties}</div> : null}
      {sluitbaar ? (
        <Tip tekst={sluitLabel} className="absolute top-2 right-2 inline-flex" uitlijning="einde">
          <button
            type="button"
            aria-label={sluitLabel}
            onClick={() => {
              setGeslotenVoor(sleutel);
              onSluitenRef.current?.();
            }}
            className="inline-flex size-11 items-center justify-center rounded-md text-on-surface-variant hover:bg-surface-container-high focus-visible:outline-2 focus-visible:outline-secondary"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </Tip>
      ) : null}
    </div>
  );
}
