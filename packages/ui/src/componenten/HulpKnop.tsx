import { CircleHelp, X } from "lucide-react";
import { useRef, useState, type ReactNode, type RefObject } from "react";
import { Tip } from "../animaties/premium";
import { HulpPaneel, type HulpGerelateerd, type HulpMeta, type HulpTerugkoppeling } from "./HulpPaneel";
import type { Schermhulpinhoud } from "./Schermhulp";

export interface HulpKnopProps {
  /** Titel van het hulppaneel en basis voor de toegankelijke naam. */
  titel: string;
  /** De korte uitleg: wat doet dit scherm, wat moet de gebruiker doen. Weglaten als `inhoud` is gegeven. */
  kort?: string;
  /** De uitgebreide uitleg, alinea voor alinea. Weglaten als `inhoud` is gegeven. */
  uitgebreid?: readonly string[];
  /** Dezelfde inhoud als `Schermhulp` (kort, velden, regels, let op); heeft voorrang op `kort` en `uitgebreid`. */
  inhoud?: Schermhulpinhoud;
  /**
   * Aanraakdoel: `standaard` is 44 px (web en desktop), `mobiel` is 48 px (mobiele app, UI-spec §7b).
   */
  aanraakdoel?: "standaard" | "mobiel";
  /** Zichtbaar label; standaard "Uitleg". */
  label?: string;
  /** Toegankelijke naam; standaard "Uitleg over {titel}". */
  ariaLabel?: string;
  /** Regel onder de titel in het paneel. */
  ondertitel?: string;
  sluitLabel?: string;
  meerLabel?: string;
  minderLabel?: string;
  /** Alleen het pictogram, met een aanraakdoel van 44 × 44 px (48 × 48 px met `aanraakdoel="mobiel"`). */
  compact?: boolean;
  /** Geen hulp op deze pagina: de knop rendert niets. */
  onzichtbaar?: boolean;
  /** Toont een zoekveld in het hulppaneel. */
  zoekbaar?: boolean;
  /** Opent de lange uitleg meteen bij deze alinea (1-gebaseerd). */
  beginBijAlinea?: number;
  /**
   * Gestuurd gebruik: de aanroeper bepaalt of het paneel open is (bijvoorbeeld om de inhoud eerst te
   * laden, of om het paneel vanuit een veldhulp, F1 of een deep link te openen). Zonder `open` beheert
   * de knop zijn eigen stand.
   */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  icoon?: ReactNode;
  className?: string;
  /** Versie, datum en status van de tekst (HULP-8). */
  meta?: HulpMeta;
  /** Hoogstens drie verwante hulppagina's (HULP-8). */
  gerelateerd?: readonly HulpGerelateerd[];
  gerelateerdLabel?: string;
  /** "Was deze uitleg nuttig?" (HULP-8). */
  terugkoppeling?: HulpTerugkoppeling;
  /** Laat het paneel zelf weg wanneer de schil (zoals `Frame`) het als ingebedde kolom monteert. */
  zonderPaneel?: boolean;
  /** Externe referentie op de knop, zodat een elders gemonteerd paneel de focus bij sluiten kan teruggeven. */
  knopRef?: RefObject<HTMLButtonElement | null>;
}

/**
 * Het standaard help-icoon met label. Opent het niet-modale hulppaneel van dit scherm; "Meer uitleg"
 * ontsluit de lange tekst. De knop is minstens 44 px en geeft de focus bij sluiten terug.
 *
 * De inhoud komt van de aanroeper: `packages/ui` kent geen schermen of routes. De app kiest de tekst
 * uit haar hulpregister en geeft die hier door.
 */
export function HulpKnop({
  titel,
  kort,
  uitgebreid,
  inhoud,
  aanraakdoel = "standaard",
  label = "Uitleg",
  ariaLabel = `Uitleg over ${titel}`,
  ondertitel = "Uitleg over deze pagina",
  sluitLabel = "Uitleg sluiten",
  meerLabel = "Meer uitleg",
  minderLabel = "Minder uitleg",
  compact = false,
  onzichtbaar = false,
  zoekbaar = false,
  beginBijAlinea,
  open: gestuurdOpen,
  onOpenChange,
  icoon,
  className = "",
  meta,
  gerelateerd,
  gerelateerdLabel,
  terugkoppeling,
  zonderPaneel = false,
  knopRef,
}: HulpKnopProps) {
  const [eigenOpen, setEigenOpen] = useState(false);
  const open = gestuurdOpen ?? eigenOpen;
  const setOpen = (nieuw: boolean) => {
    if (gestuurdOpen === undefined) setEigenOpen(nieuw);
    onOpenChange?.(nieuw);
  };
  const eigenKnop = useRef<HTMLButtonElement>(null);
  const knop = knopRef ?? eigenKnop;
  if (onzichtbaar) return null;
  const mobiel = aanraakdoel === "mobiel";
  const grootteKlasse = compact ? (mobiel ? "size-12" : "size-11") : mobiel ? "min-h-12 border border-outline px-3 text-title-md" : "min-h-11 border border-outline px-3 text-title-md";

  const actieveStijl = open
    ? "bg-primary-tint text-on-primary-tint hover:bg-primary-tint-strong"
    : "text-on-surface-variant hover:bg-surface-container-low";

  return (
    <>
      <Tip tekst={open && compact ? sluitLabel : ariaLabel}><button
        ref={knop}
        type="button"
        onClick={() => setOpen(!open)}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={ariaLabel}
        className={`anim-druk inline-flex items-center justify-center gap-2 rounded-md ${actieveStijl} ${grootteKlasse} ${className}`.trim()}
      >
        <span
          aria-hidden="true"
          data-hulp-pictogram={open ? "kruis" : "vraagteken"}
          className="relative inline-flex size-[18px] shrink-0 items-center justify-center"
        >
          <span
            className={`absolute inset-0 inline-flex items-center justify-center transition-[opacity,transform] duration-200 motion-reduce:transition-none [.animaties-uit_&]:transition-none ${open ? "-rotate-90 scale-75 opacity-0" : "opacity-100"}`}
          >
            {icoon ?? <CircleHelp size={18} aria-hidden="true" />}
          </span>
          <span
            className={`absolute inset-0 inline-flex items-center justify-center transition-[opacity,transform] duration-200 motion-reduce:transition-none [.animaties-uit_&]:transition-none ${open ? "opacity-100" : "rotate-90 scale-75 opacity-0"}`}
          >
            <X size={18} aria-hidden="true" />
          </span>
        </span>
        {compact ? null : <span>{label}</span>}
      </button></Tip>
      {zonderPaneel ? null : (
        <HulpPaneel
          open={open}
          onOpenChange={setOpen}
          titel={titel}
          ondertitel={ondertitel}
          kort={kort}
          uitgebreid={uitgebreid}
          inhoud={inhoud}
          sluitLabel={sluitLabel}
          meerLabel={meerLabel}
          minderLabel={minderLabel}
          terugNaar={knop}
          zoekbaar={zoekbaar}
          beginBijAlinea={beginBijAlinea}
          meta={meta}
          gerelateerd={gerelateerd}
          gerelateerdLabel={gerelateerdLabel}
          terugkoppeling={terugkoppeling}
        />
      )}
    </>
  );
}
