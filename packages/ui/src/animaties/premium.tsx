import { ArrowUp } from "lucide-react";
import {
  Children,
  Fragment,
  cloneElement,
  isValidElement,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
  type RefObject,
} from "react";
import { createPortal } from "react-dom";
import { useWisselAnimatie } from "./hooks";
import { immersieRolVoor, useImmersieVariant, type ImmersiefOptie } from "./immersie";
import { useAnimatieInstellingen, useAnimatieVoorkeur } from "./voorkeur";

/*
 * Micro-animaties van de ronde 30-11-2026 (tweede deel) die eerst een Stitch-ontwerp vroegen
 * (docs/ANIMATIES-FO.md §7.1 #19, #35, #36, #55, #59, #64, #73; design/REVIEW.md, sectie
 * *Animaties, afgewezen items na Stitch*). Alleen transform en opacity; met *Animaties* uit
 * (html.animaties-uit) staat alles stil of valt het terug op het gewone gedrag.
 */

/** #19 Drie streepjes die als geluidsgolf bewegen terwijl spraak nog wordt herkend. Decoratief. */
export function Luisterstreepjes() {
  return (
    <span aria-hidden="true" data-testid="luisterstreepjes" className="anim-luisteren ml-1 inline-flex h-3 items-center gap-0.5 align-middle">
      <span />
      <span />
      <span />
    </span>
  );
}

export type TipPlaats = "onder" | "boven" | "rechts" | "links";

/** Duur van de hoverbrug zodat de muis zonder flikkeren van de knop naar de tip kan bewegen (WCAG 1.4.13). */
export const TIP_HOVER_BRUG_MS = 120;

const FOCUSBAAR_SELECTOR =
  'button, a[href], input, select, textarea, [role="button"], [role="menuitem"], [tabindex]:not([tabindex="-1"])';

let onderdrukFocusTip = false;
let aanwijzerIngedrukt = false;
let wachtOpRadixAutoFocus = false;
let huidigAutoFocusDoel: EventTarget | null = null;
let aanwijzerVolgerActief = false;

function zorgVoorAanwijzerVolger() {
  if (aanwijzerVolgerActief || typeof window === "undefined") return;
  aanwijzerVolgerActief = true;
  const start = () => {
    aanwijzerIngedrukt = true;
  };
  const einde = () => {
    aanwijzerIngedrukt = false;
  };
  const markeerRadixAutoFocus = () => {
    wachtOpRadixAutoFocus = true;
    huidigAutoFocusDoel = null;
  };
  const bijFocusIn = (e: FocusEvent) => {
    if (wachtOpRadixAutoFocus) {
      wachtOpRadixAutoFocus = false;
      huidigAutoFocusDoel = e.target;
    } else {
      huidigAutoFocusDoel = null;
    }
  };
  window.addEventListener("pointerdown", start, true);
  window.addEventListener("mousedown", start, true);
  window.addEventListener("pointerup", einde, true);
  window.addEventListener("mouseup", einde, true);
  window.addEventListener("pointercancel", einde, true);
  window.addEventListener("keydown", einde, true);
  window.addEventListener("focusScope.autoFocusOnMount", markeerRadixAutoFocus, true);
  window.addEventListener("focusScope.autoFocusOnUnmount", markeerRadixAutoFocus, true);
  window.addEventListener("focusin", bijFocusIn, true);
}

/** Verplaatst de focus programmatisch zonder een omliggende `Tip` te openen. */
export function focusZonderTip(el: HTMLElement | null | undefined, opties?: FocusOptions) {
  if (!el) return;
  onderdrukFocusTip = true;
  try {
    el.focus(opties);
  } finally {
    onderdrukFocusTip = false;
  }
}

/**
 * De bubbel zelf: vast gepositioneerd in `document.body` zodat hij niet door een scrollende zijbalk of een
 * dialoog met `transform` wordt afgeknipt; hij blijft binnen het venster en sluit bij scrollen en vergroten.
 */
function berekenTipPlek(
  ankerEl: HTMLElement | null,
  bubbelEl: HTMLElement | null,
  plaats: TipPlaats,
  uitlijning: "midden" | "einde",
  /** Afstand tussen trigger en tip boven of onder (standaard 4 px; `tooltip·1` 10 px, nieuw/tooltip.mjs r.115 en r.118). */
  afstand = 4,
): { top: number; left: number; zijde: TipPlaats } | null {
  const a = ankerEl?.getBoundingClientRect();
  // De maat van de tip zonder transform: tijdens de groei van `tooltip·1` is hij nog geschaald, en dan zou een tip
  // boven de trigger te laag komen en over de focusring vallen (review B6). `offset*` negeert de transform.
  const b = bubbelEl ? { width: bubbelEl.offsetWidth, height: bubbelEl.offsetHeight } : null;
  if (!a || !b) return null;
  const marge = 8;
  if (plaats === "rechts" || plaats === "links") {
    const tussenruimte = 6;
    let left = plaats === "rechts" ? a.right + tussenruimte : a.left - b.width - tussenruimte;
    if (plaats === "rechts" && left + b.width > window.innerWidth - marge) {
      left = a.left - b.width - tussenruimte;
    } else if (plaats === "links" && left < marge) {
      left = a.right + tussenruimte;
    }
    left = Math.max(marge, Math.min(left, window.innerWidth - b.width - marge));
    const ruwTop =
      uitlijning === "einde" ? a.bottom - b.height : a.top + a.height / 2 - b.height / 2;
    const top = Math.max(marge, Math.min(ruwTop, window.innerHeight - b.height - marge));
    return { top, left, zijde: left >= a.right ? "rechts" : "links" };
  }
  let top = plaats === "onder" ? a.bottom + afstand : a.top - b.height - afstand;
  if (plaats === "onder" && top + b.height > window.innerHeight - marge) top = a.top - b.height - afstand;
  if (plaats === "boven" && top < marge) top = a.bottom + afstand;
  const links = uitlijning === "einde" ? a.right - b.width : a.left + a.width / 2 - b.width / 2;
  const left = Math.max(marge, Math.min(links, window.innerWidth - b.width - marge));
  return { top, left, zijde: top >= a.bottom ? "onder" : "boven" };
}

function TipBubbel({
  id,
  tekst,
  anker,
  plaats,
  uitlijning,
  sluit,
  houdOpen,
  planVerberg,
  variant,
}: {
  id: string;
  tekst: string;
  anker: RefObject<HTMLElement | null>;
  plaats: TipPlaats;
  uitlijning: "midden" | "einde";
  sluit: () => void;
  houdOpen: () => void;
  planVerberg: () => void;
  /** Immersieve variant van de tip (`tooltip·1`); de werkelijke zijde staat in `data-zijde`. */
  variant?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [pos, setPos] = useState<{ top: number; left: number; zijde: TipPlaats } | null>(null);
  // `tooltip·1` staat 10 px van de trigger, zoals de catalogus (`top: calc(100% + 10px)`): zo blijft de focusring
  // (3 px op 2 px) vrij en groeit de tip uit de rand van de trigger.
  const afstand = variant === "tooltip·1" ? 10 : 4;
  useLayoutEffect(() => {
    const nieuw = berekenTipPlek(anker.current, ref.current, plaats, uitlijning, afstand);
    if (nieuw) setPos(nieuw);
  }, [anker, plaats, uitlijning, tekst, afstand]);
  useEffect(() => {
    const bijOvergang = (e: TransitionEvent) => {
      if (e.target instanceof Node && anker.current && e.target.contains(anker.current)) {
        const nieuw = berekenTipPlek(anker.current, ref.current, plaats, uitlijning, afstand);
        if (nieuw) setPos(nieuw);
      }
    };
    document.addEventListener("transitionend", bijOvergang, true);
    window.addEventListener("scroll", sluit, true);
    window.addEventListener("resize", sluit);
    return () => {
      document.removeEventListener("transitionend", bijOvergang, true);
      window.removeEventListener("scroll", sluit, true);
      window.removeEventListener("resize", sluit);
    };
  }, [anker, plaats, uitlijning, sluit, afstand]);
  return createPortal(
    <span
      ref={ref}
      id={id}
      role="tooltip"
      onMouseEnter={houdOpen}
      onMouseLeave={planVerberg}
      data-immersief={variant}
      data-im-rol={variant ? immersieRolVoor(variant) : undefined}
      data-zijde={pos?.zijde ?? plaats}
      style={{ position: "fixed", top: pos?.top ?? 0, left: pos?.left ?? 0, visibility: pos ? "visible" : "hidden" }}
      className="anim-tooltip pointer-events-auto z-[100] w-max max-w-64 rounded-md bg-on-surface px-2 py-1 text-center text-label-sm font-normal normal-case tracking-normal text-surface shadow print:hidden"
    >
      {tekst}
    </span>,
    document.body,
  );
}

/**
 * #35 Tooltip die na een korte pauze invaagt bij aanwijzen of toetsenbordfocus en direct verdwijnt bij
 * weggaan, klikken of Esc (ook als de focus elders staat). Vervangt overal de `title` van de browser
 * (docs/ANIMATIES-FO.md; `title=` op een interactief element laat de test `tipGebruik.test.ts` falen).
 * De knop houdt zijn eigen `aria-label`; de tip is een beschrijving (`aria-describedby`). Op een
 * aanraakapparaat verschijnt de tip na vasthouden (ongeveer een halve seconde) en verdwijnt na enkele
 * seconden vanzelf. De gebruiker kan alle tips uitzetten (*Instellingen → Weergave → Extra functies →
 * Tooltips*, `isExtraAan("tooltips")`); dan blijft alleen het kind staan.
 *
 * - `tekst` leeg of `undefined`: geen tip (het kind blijft hetzelfde staan, zodat de boom niet verandert).
 * - `focusbaar`: voor een kind dat zelf geen focus krijgt (uitleg bij een label of een tekst): de wikkel
 *   krijgt `tabIndex=0` zodat ook het toetsenbord de tip kan tonen.
 * - `plaats`: `"onder"` (standaard), `"boven"`, `"rechts"` (bijvoorbeeld de ingeklapte zijbalk) of `"links"`.
 * - `uitlijning="einde"`: tip rechts uitgelijnd voor knoppen aan de rechterrand.
 * - `className`: de lay-out van de wikkel (standaard `inline-flex`); gebruik dit als het kind de volle
 *   breedte moet houden of zelf positioneert (`flex w-full`, `absolute …`, `hidden sm:flex`).
 */
export function Tip({
  tekst,
  plaats = "onder",
  children,
  className = "inline-flex",
  focusbaar = false,
  uitlijning = "midden",
  laatEscapeBijFocusDoor = false,
  immersief,
}: {
  tekst?: string | null;
  plaats?: TipPlaats;
  children: ReactNode;
  className?: string;
  focusbaar?: boolean;
  /** `einde`: de tip sluit rechts op de wikkel aan (knoppen aan de rechterrand van het scherm of paneel). */
  uitlijning?: "midden" | "einde";
  /** Laat Escape bij toetsenbordfocus door naar een omliggende dialoog (voor de eigen sluitknop van het venster). */
  laatEscapeBijFocusDoor?: boolean;
  /**
   * Immersieve variant (keuze.json): standaard `tooltip·1` *Uitgroeien uit de trigger* (boven en onder); `false` houdt
   * de gewone invaagbeweging.
   */
  immersief?: ImmersiefOptie;
}) {
  const id = useId();
  const immersieVariant = useImmersieVariant("tooltip", immersief);
  const wikkel = useRef<HTMLSpanElement>(null);
  const muisBoven = useRef(false);
  const aan = useAnimatieInstellingen().extra.tooltips !== false;
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sluitTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const brugTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const kanTonen = aan && !!tekst;
  zorgVoorAanwijzerVolger();

  const wisBrug = useCallback(() => {
    if (brugTimer.current) clearTimeout(brugTimer.current);
    brugTimer.current = null;
  }, []);
  const wis = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    if (sluitTimer.current) clearTimeout(sluitTimer.current);
    wisBrug();
    timer.current = null;
    sluitTimer.current = null;
  }, [wisBrug]);
  const toon = useCallback(() => {
    wisBrug();
    if (aan) setOpen(true);
  }, [aan, wisBrug]);
  const bijFocus = useCallback(() => {
    if (onderdrukFocusTip || aanwijzerIngedrukt) return;
    if (
      huidigAutoFocusDoel instanceof Node &&
      wikkel.current?.contains(huidigAutoFocusDoel)
    ) {
      huidigAutoFocusDoel = null;
      return;
    }
    toon();
  }, [toon]);
  const verberg = useCallback(() => {
    wis();
    muisBoven.current = false;
    setOpen(false);
  }, [wis]);
  const planVerberg = useCallback(() => {
    muisBoven.current = false;
    wisBrug();
    brugTimer.current = setTimeout(() => {
      brugTimer.current = null;
      setOpen(false);
    }, TIP_HOVER_BRUG_MS);
  }, [wisBrug]);
  useEffect(() => wis, [wis]);
  const zichtbaar = open && kanTonen;
  useEffect(() => {
    if (!zichtbaar) return;
    const sluit = (e: globalThis.KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (laatEscapeBijFocusDoor && !muisBoven.current) {
        verberg();
        return;
      }
      e.preventDefault();
      e.stopPropagation();
      verberg();
    };
    window.addEventListener("keydown", sluit, true);
    return () => window.removeEventListener("keydown", sluit, true);
  }, [zichtbaar, verberg, laatEscapeBijFocusDoor]);

  const enkelKind =
    !focusbaar &&
    Children.count(children) === 1 &&
    isValidElement<Record<string, unknown>>(children) &&
    children.type !== Fragment;

  // Vangnet voor samengestelde kinderen die geen `aria-describedby` doorsturen naar hun eigen knop of link.
  useLayoutEffect(() => {
    if (!zichtbaar || focusbaar) return;
    const houder = wikkel.current;
    if (!houder) return;
    const doel = houder.querySelector<HTMLElement>(FOCUSBAAR_SELECTOR);
    if (!doel) return;
    const huidig = doel.getAttribute("aria-describedby") ?? "";
    const delen = huidig.split(/\s+/).filter(Boolean);
    if (delen.includes(id)) return;
    doel.setAttribute("aria-describedby", [...delen, id].join(" "));
    return () => {
      const na = (doel.getAttribute("aria-describedby") ?? "")
        .split(/\s+/)
        .filter((d) => d && d !== id);
      if (na.length > 0) doel.setAttribute("aria-describedby", na.join(" "));
      else doel.removeAttribute("aria-describedby");
    };
  }, [zichtbaar, focusbaar, id]);

  let gerenderdKind = children;
  if (enkelKind) {
    const kind = children as ReactElement<Record<string, unknown>>;
    const bestaand =
      typeof kind.props["aria-describedby"] === "string" ? kind.props["aria-describedby"] : undefined;
    const samengesteld = zichtbaar
      ? [bestaand, id].filter(Boolean).join(" ")
      : bestaand;
    gerenderdKind = cloneElement(kind, { "aria-describedby": samengesteld });
  }

  return (
    <span
      ref={wikkel}
      className={className}
      tabIndex={focusbaar && kanTonen ? 0 : undefined}
      onMouseEnter={() => {
        muisBoven.current = true;
        toon();
      }}
      onMouseLeave={planVerberg}
      onFocus={bijFocus}
      onBlur={verberg}
      onClick={() => {
        if (open) verberg();
      }}
      onTouchStart={() => {
        if (!kanTonen) return;
        wis();
        timer.current = setTimeout(() => {
          setOpen(true);
          sluitTimer.current = setTimeout(verberg, 4000);
        }, 450);
      }}
      onTouchEnd={() => {
        if (timer.current) clearTimeout(timer.current);
        timer.current = null;
      }}
      onTouchMove={() => {
        if (timer.current) clearTimeout(timer.current);
        timer.current = null;
      }}
      onKeyDown={(e: KeyboardEvent) => {
        if (e.key === "Escape" && zichtbaar) {
          if (laatEscapeBijFocusDoor && !muisBoven.current) {
            verberg();
            return;
          }
          e.preventDefault();
          e.stopPropagation();
          verberg();
        }
      }}
      aria-describedby={!enkelKind && zichtbaar ? id : undefined}
    >
      {gerenderdKind}
      {zichtbaar ? (
        <TipBubbel
          id={id}
          tekst={tekst ?? ""}
          anker={wikkel}
          plaats={plaats}
          uitlijning={uitlijning}
          sluit={verberg}
          houdOpen={() => {
            muisBoven.current = true;
            wisBrug();
          }}
          planVerberg={planVerberg}
          variant={immersief === false ? undefined : immersieVariant}
        />
      ) : null}
    </span>
  );
}

/** Frames voor een icoon dat wisselt (#36: kopieericoon wordt vinkje). */
const ICOON_IN: Keyframe[] = [
  { opacity: 0, transform: "scale(0.7)" },
  { opacity: 1, transform: "scale(1)" },
];

/** #36 Wikkel voor een icoon dat bij een andere `stand` kort opschaalt en invaagt (nooit bij het eerste tonen). */
export function WisselIcoon({ stand, children }: { stand: string; children: ReactNode }) {
  const ref = useWisselAnimatie<HTMLSpanElement, string>(stand, ICOON_IN);
  return (
    <span ref={ref} data-stand={stand} className="inline-flex">
      {children}
    </span>
  );
}

/**
 * #55 Rijmarkering na opslaan: `markeer(sleutel)` laat die rij één keer zacht oplichten (klasse
 * `anim-rij-bewaard`). Met *Animaties* uit geeft `klasse` altijd een lege tekst.
 */
export function useRijMarkering(duurMs = 1200): { markeer: (sleutel: string) => void; klasse: (sleutel: string) => string } {
  const mag = useAnimatieVoorkeur();
  const [sleutel, setSleutel] = useState<string | null>(null);
  useEffect(() => {
    if (sleutel === null) return;
    const id = setTimeout(() => setSleutel(null), duurMs);
    return () => clearTimeout(id);
  }, [sleutel, duurMs]);
  const markeer = useCallback((s: string) => setSleutel(s), []);
  const klasse = useCallback((s: string) => (mag && sleutel !== null && s === sleutel ? "anim-rij-bewaard" : ""), [mag, sleutel]);
  return { markeer, klasse };
}

/**
 * #59 Naar-boven-knop voor een scrollcontainer (standaard het hoofdgebied `#hoofdinhoud`). Verschijnt
 * na `drempel` pixels scrollen; zet de focus na het scrollen op de container zelf. Plaats hem als
 * laatste kind van de container: hij is `sticky` en neemt geen ruimte in.
 */
export function NaarBovenKnop({ containerId = "hoofdinhoud", drempel = 800, label = "Naar boven" }: { containerId?: string; drempel?: number; label?: string }) {
  const [zichtbaar, setZichtbaar] = useState(false);
  const mag = useAnimatieVoorkeur();
  useEffect(() => {
    const el = document.getElementById(containerId);
    if (!el) return;
    // Met een vaste formuliervoet staat de knop nergens vrij (hij bedekt een voetknop of een kaart); de
    // voet en de vaste paginakop maken hem daar overbodig (PODIUMNEXT-1, herstelronde 4, F-E).
    const kijk = () => setZichtbaar(el.scrollTop > drempel && !el.querySelector("[data-formuliervoet][data-vast]"));
    kijk();
    el.addEventListener("scroll", kijk, { passive: true });
    return () => el.removeEventListener("scroll", kijk);
  }, [containerId, drempel]);
  if (!zichtbaar) return null;
  const naarBoven = () => {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.scrollTo({ top: 0, behavior: mag ? "smooth" : "auto" });
    el.focus({ preventScroll: true });
  };
  return (
    <div className="pointer-events-none sticky bottom-4 z-20 flex h-0 justify-end print:hidden">
      <Tip tekst={label} plaats="boven">
      <button
        type="button"
        aria-label={label}
        onClick={naarBoven}
        className="anim-naar-boven anim-druk pointer-events-auto mb-2 inline-flex size-12 -translate-y-full items-center justify-center rounded-full border border-outline-variant bg-surface-container-lowest text-primary shadow-md hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
      >
        <ArrowUp size={20} aria-hidden="true" />
      </button>
      </Tip>
    </div>
  );
}

/**
 * #64 Vasthouden om te bevestigen (alleen niet-fiscale verwijderingen, besluit in docs/BESLUITEN.md).
 * Ingedrukt houden (muis, aanraking, spatie of Enter) vult de knop in `duurMs`; loslaten vóór het einde
 * annuleert. Met *Animaties* uit is het een gewone knop die `terugval` aanroept (de bevestigingsvraag).
 */
export function VasthoudKnop({
  children,
  icoon,
  onVoltooid,
  terugval,
  duurMs = 1200,
  disabled = false,
  losgelatenTekst = "Houd de knop vast tot hij vol is.",
}: {
  children: ReactNode;
  icoon?: ReactNode;
  onVoltooid: () => void;
  terugval: () => void;
  duurMs?: number;
  disabled?: boolean;
  losgelatenTekst?: string;
}) {
  const mag = useAnimatieVoorkeur();
  const [vast, setVast] = useState(false);
  const [losgelaten, setLosgelaten] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  const start = () => {
    if (disabled || timer.current) return;
    setVast(true);
    setLosgelaten(false);
    timer.current = setTimeout(() => {
      timer.current = null;
      setVast(false);
      onVoltooid();
    }, duurMs);
  };
  const stop = () => {
    if (!timer.current) return;
    clearTimeout(timer.current);
    timer.current = null;
    setVast(false);
    setLosgelaten(true);
  };
  const klasse =
    "anim-druk relative inline-flex min-h-11 items-center gap-2 overflow-hidden rounded-md border border-status-kritiek-tekst px-4 text-title-md text-status-kritiek-tekst hover:bg-status-kritiek-tekst/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary disabled:opacity-60";
  if (!mag) {
    return (
      <button type="button" className={klasse} onClick={terugval} disabled={disabled}>
        {icoon}
        <span>{children}</span>
      </button>
    );
  }
  return (
    <span className="inline-flex flex-col items-start gap-1">
      <button
        type="button"
        className={klasse}
        disabled={disabled}
        data-vast={vast ? "ja" : "nee"}
        onPointerDown={start}
        onPointerUp={stop}
        onPointerLeave={stop}
        onPointerCancel={stop}
        onKeyDown={(e) => {
          if ((e.key === " " || e.key === "Enter") && !e.repeat) {
            e.preventDefault();
            start();
          }
        }}
        onKeyUp={(e) => {
          if (e.key === " " || e.key === "Enter") stop();
        }}
        onContextMenu={(e) => e.preventDefault()}
      >
        <span
          aria-hidden="true"
          className="anim-vasthoud-vulling pointer-events-none absolute inset-0 origin-left bg-status-kritiek-tekst/15"
          style={{ transform: vast ? "scaleX(1)" : "scaleX(0)", transitionDuration: vast ? `${duurMs}ms` : "180ms" }}
        />
        <span className="relative inline-flex items-center gap-2">
          {icoon}
          {children}
        </span>
      </button>
      <span role="status" aria-live="polite" className="text-body-sm text-on-surface-variant">
        {losgelaten ? losgelatenTekst : ""}
      </span>
    </span>
  );
}

const WACHTTEKST_FRAMES: Keyframe[] = [
  { opacity: 0, transform: "translateY(4px)" },
  { opacity: 1, transform: "none" },
];

/**
 * #73 Wisselende wachttekst bij een lange handeling. De eerste tekst wordt aangekondigd (`role=status`);
 * de volgende teksten wisselen alleen zichtbaar (geen herhaalde voorleesmeldingen). Blijft op de laatste
 * tekst staan. Met *Animaties* uit wisselt de tekst zonder beweging.
 */
export function WisselendeWachttekst({ teksten, intervalMs = 3500, className = "" }: { teksten: readonly string[]; intervalMs?: number; className?: string }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (i >= teksten.length - 1) return;
    const id = setTimeout(() => setI((x) => x + 1), intervalMs);
    return () => clearTimeout(id);
  }, [i, teksten.length, intervalMs]);
  const ref = useWisselAnimatie<HTMLSpanElement, number>(i, WACHTTEKST_FRAMES);
  return (
    <p className={className}>
      <span role="status" className="sr-only">
        {teksten[0]}
      </span>
      <span ref={ref} aria-hidden="true" className="inline-block" data-testid="wachttekst">
        {teksten[Math.min(i, teksten.length - 1)]}
      </span>
    </p>
  );
}
