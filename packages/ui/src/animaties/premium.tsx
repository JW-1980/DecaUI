import { ArrowUp } from "lucide-react";
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode, type RefObject } from "react";
import { createPortal } from "react-dom";
import { useWisselAnimatie } from "./hooks";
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

/**
 * De bubbel zelf: vast gepositioneerd in `document.body` zodat hij niet door een scrollende zijbalk of een
 * dialoog met `transform` wordt afgeknipt; hij blijft binnen het venster en sluit bij scrollen en vergroten.
 */
function TipBubbel({
  id,
  tekst,
  anker,
  plaats,
  uitlijning,
  sluit,
}: {
  id: string;
  tekst: string;
  anker: RefObject<HTMLElement | null>;
  plaats: "onder" | "boven";
  uitlijning: "midden" | "einde";
  sluit: () => void;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);
  useLayoutEffect(() => {
    const a = anker.current?.getBoundingClientRect();
    const b = ref.current?.getBoundingClientRect();
    if (!a || !b) return;
    const marge = 8;
    let top = plaats === "onder" ? a.bottom + 4 : a.top - b.height - 4;
    if (plaats === "onder" && top + b.height > window.innerHeight - marge) top = a.top - b.height - 4;
    if (plaats === "boven" && top < marge) top = a.bottom + 4;
    const links = uitlijning === "einde" ? a.right - b.width : a.left + a.width / 2 - b.width / 2;
    const left = Math.max(marge, Math.min(links, window.innerWidth - b.width - marge));
    setPos({ top, left });
  }, [anker, plaats, uitlijning, tekst]);
  useEffect(() => {
    window.addEventListener("scroll", sluit, true);
    window.addEventListener("resize", sluit);
    return () => {
      window.removeEventListener("scroll", sluit, true);
      window.removeEventListener("resize", sluit);
    };
  }, [sluit]);
  return createPortal(
    <span
      ref={ref}
      id={id}
      role="tooltip"
      style={{ position: "fixed", top: pos?.top ?? 0, left: pos?.left ?? 0, visibility: pos ? "visible" : "hidden" }}
      className="anim-tooltip pointer-events-none z-[100] w-max max-w-64 rounded-md bg-on-surface px-2 py-1 text-center text-label-sm font-normal normal-case tracking-normal text-surface shadow print:hidden"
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
}: {
  tekst?: string | null;
  plaats?: "onder" | "boven";
  children: ReactNode;
  className?: string;
  focusbaar?: boolean;
  /** `einde`: de tip sluit rechts op de wikkel aan (knoppen aan de rechterrand van het scherm of paneel). */
  uitlijning?: "midden" | "einde";
}) {
  const id = useId();
  const wikkel = useRef<HTMLSpanElement>(null);
  const aan = useAnimatieInstellingen().extra.tooltips !== false;
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sluitTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const kanTonen = aan && !!tekst;
  const wis = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    if (sluitTimer.current) clearTimeout(sluitTimer.current);
    timer.current = null;
    sluitTimer.current = null;
  }, []);
  const toon = () => {
    if (kanTonen) setOpen(true);
  };
  const verberg = useCallback(() => {
    wis();
    setOpen(false);
  }, [wis]);
  useEffect(() => wis, [wis]);
  useEffect(() => {
    if (!open) return;
    const sluit = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") verberg();
    };
    document.addEventListener("keydown", sluit);
    return () => document.removeEventListener("keydown", sluit);
  }, [open, verberg]);
  const zichtbaar = open && kanTonen;
  return (
    <span
      ref={wikkel}
      className={className}
      tabIndex={focusbaar && kanTonen ? 0 : undefined}
      onMouseEnter={toon}
      onMouseLeave={verberg}
      onFocus={toon}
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
        if (e.key === "Escape") verberg();
      }}
      aria-describedby={zichtbaar ? id : undefined}
    >
      {children}
      {zichtbaar ? <TipBubbel id={id} tekst={tekst ?? ""} anker={wikkel} plaats={plaats} uitlijning={uitlijning} sluit={verberg} /> : null}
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
    const kijk = () => setZichtbaar(el.scrollTop > drempel);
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
