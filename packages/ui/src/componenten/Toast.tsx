import { Undo2, X } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

import { immersieRolVoor, useImmersieVariant, type ImmersiefOptie } from "../animaties/immersie";
import { isModaleDialoogOpen } from "./Dialoog";
import { Knop } from "./Knop";
import { toonIcoon, type Toon } from "./Status";

export type ToastToon = Extract<Toon, "succes" | "info" | "aandacht" | "kritiek">;

export interface ToastActie {
  label: string;
  onKlik: () => void;
}

export interface ToastOpties {
  toon: ToastToon;
  titel: string;
  tekst?: string;
  actie?: ToastActie;
  /**
   * Ongedaan maken: een knop *Ongedaan maken* met de resterende tijd (ring, of tekst bij minder beweging). Sluit de
   * toast na de klik. Zo'n toast staat minstens 10 s, pauzeert bij aanwijzen en focus en wordt nooit verdrongen. Het
   * is een tijdelijke snelkoppeling direct na een handeling; de blijvende route is het register van handelingen
   * (Handelingregel, *Administratie → Logs*).
   */
  ongedaan?: () => void;
  /**
   * Opnieuw doen na ongedaan maken (UNDO-SNELTOETS-1): na Ctrl+Z verschijnt een melding met *Opnieuw doen*, en Ctrl+Y
   * (of Ctrl/Cmd+Shift+Z) voert deze functie uit. Zonder deze functie is er na ongedaan maken geen opnieuw doen.
   */
  opnieuw?: () => void;
  /** Label van de ongedaan-knop; standaard "Ongedaan maken". */
  ongedaanLabel?: string;
  /** Alleen voor succes en info; standaard 5000 ms, met ongedaan minstens 10 000 ms. Aandacht en kritiek blijven staan. */
  duur?: number;
  /** Herhalingen met dezelfde sleutel worden binnen de duur samengevoegd. */
  sleutel?: string;
}

interface ToastItem extends ToastOpties {
  id: number;
  aantal: number;
}

export interface ToastHouderContext {
  toon: (opties: ToastOpties) => number;
  sluit: (id: number) => void;
  bijwerken: (id: number, opties: Partial<ToastOpties>) => void;
  /**
   * Pauzeert of hervat de timer van een toast namens één bron (bijvoorbeeld `aanwijzen`, `focus`, `stapel`, `achter`).
   * De timer loopt alleen als geen enkele bron pauzeert; dubbel pauzeren of hervatten namens dezelfde bron doet niets.
   */
  pauzeer: (id: number, pauzeer: boolean, bron?: string) => void;
  /** De resterende tijd in ms van een toast met timer, of null zonder timer. */
  resterend: (id: number) => number | null;
  /** De id's van toasts waarvan de timer nu stilstaat. */
  gepauzeerd: ReadonlySet<number>;
  actieve: ToastItem[];
}

const Context = createContext<ToastHouderContext | null>(null);

/** Toegang tot de toaststapel; alleen binnen een {@link ToastHouder}. */
export function useToast(): ToastHouderContext {
  const context = useContext(Context);
  if (!context) throw new Error("useToast moet binnen een ToastHouder staan.");
  return context;
}

/**
 * Zorgt dat `children` binnen een {@link ToastHouder} staan: hergebruikt een al aanwezige houder hoger
 * in de boom en plaatst er alleen één wanneer die ontbreekt (bijv. in losse componenttests).
 */
export function MetToastHouder({ children }: { children: ReactNode }) {
  const bestaand = useContext(Context);
  if (bestaand) return <>{children}</>;
  return <ToastHouder>{children}</ToastHouder>;
}

export interface ToastHouderProps {
  children: ReactNode;
  /** Standaard rechtsonder op desktop; onder een sm-breedte altijd onderaan. */
  positie?: "rechtsonder" | "onder" | "boven";
  /** Hoogstens zichtbaar tegelijk; standaard 3. Toasts met *Ongedaan maken* worden nooit verdrongen. */
  max?: number;
  /**
   * Immersieve variant (keuze.json): standaard `toast·1` *Stapel met diepte*; `false` houdt de stapel statisch (de
   * toasts liggen op dezelfde plek, zonder overgang bij het uitwaaieren).
   */
  immersief?: ImmersiefOptie;
}

const positieklasse = {
  rechtsonder: "sm:right-6 sm:bottom-6 sm:left-auto sm:w-[min(28rem,calc(100vw-3rem))]",
  onder: "bottom-4 left-4 right-4",
  boven: "top-4 left-4 right-4",
} as const;

const stijl: Record<ToastToon, string> = {
  succes: "border-status-succes-rand bg-status-succes-vlak text-status-succes-tekst",
  info: "border-status-info-rand bg-status-info-vlak text-status-info-tekst",
  aandacht: "border-status-aandacht-rand bg-status-aandacht-vlak text-status-aandacht-tekst",
  kritiek: "border-status-kritiek-rand bg-status-kritiek-vlak text-status-kritiek-tekst",
};

/** Minimale duur van een toast met *Ongedaan maken* (WCAG 2.2.1: genoeg tijd). */
export const ONGEDAAN_MIN_DUUR = 10_000;

/** De duur van een toast: 0 (blijft staan) voor aandacht en kritiek; met ongedaan minstens 10 s. */
export function toastDuur(opties: Pick<ToastOpties, "toon" | "duur" | "ongedaan">): number {
  if (opties.toon !== "succes" && opties.toon !== "info") return 0;
  const duur = opties.duur ?? (opties.ongedaan ? ONGEDAAN_MIN_DUUR : 5000);
  return opties.ongedaan ? Math.max(ONGEDAAN_MIN_DUUR, duur) : duur;
}

/** Een tekstveld, tekstvak, keuzelijst of bewerkbaar element houdt zijn eigen Ctrl+Z/Ctrl+Y. */
function inBewerkbaarVeld(doel: EventTarget | null): boolean {
  if (!(doel instanceof HTMLElement)) return false;
  return doel.isContentEditable || Boolean(doel.closest("input, textarea, select, [contenteditable]:not([contenteditable='false'])"));
}

/** Binnen of tijdens een open dialoog geen domein-undo. */
function dialoogOpen(doel: EventTarget | null): boolean {
  if (doel instanceof HTMLElement && doel.closest("dialog, [role='dialog'], [role='alertdialog']")) return true;
  return isModaleDialoogOpen();
}

interface Timer {
  duur: number;
  rest: number;
  /** Tijdstip waarop de lopende timer afloopt; null als hij stilstaat. */
  eind: number | null;
  handle: number | null;
  bronnen: Set<string>;
}

/**
 * Eén vaste stapel voor korte, niet-blokkerende terugkoppeling. Succes en info verdwijnen vanzelf
 * en pauzeren bij aanwijzen of focus; aandacht en kritiek blijven staan tot de gebruiker ze sluit.
 * De houder neemt de focus nooit uit zichzelf. Ctrl/Cmd+Z buiten een tekstveld en buiten een dialoog maakt de nieuwste
 * handeling met *Ongedaan maken* ongedaan; Ctrl+Y of Ctrl/Cmd+Shift+Z doet haar opnieuw (UNDO-SNELTOETS-1). Een
 * eerdere handler (invoer-undo van een formulier) die de toets al afhandelt, gaat voor. Herhalingen met dezelfde
 * sleutel worden samengevoegd.
 */
export function ToastHouder({ children, positie = "rechtsonder", max = 3, immersief }: ToastHouderProps) {
  const immersieVariant = useImmersieVariant("toast", immersief);
  const [actieve, setActieve] = useState<ToastItem[]>([]);
  const [gepauzeerd, setGepauzeerd] = useState<ReadonlySet<number>>(new Set());
  const volgendeId = useRef(1);
  const timers = useRef(new Map<number, Timer>());
  const laatsteSleutel = useRef(new Map<string, number>());

  const markeer = useCallback((id: number, stil: boolean) => {
    setGepauzeerd((oud) => {
      if (oud.has(id) === stil) return oud;
      const nieuw = new Set(oud);
      if (stil) nieuw.add(id);
      else nieuw.delete(id);
      return nieuw;
    });
  }, []);

  const wisTimer = useCallback((id: number) => {
    const t = timers.current.get(id);
    if (t?.handle != null) window.clearTimeout(t.handle);
    timers.current.delete(id);
  }, []);

  const sluit = useCallback(
    (id: number) => {
      wisTimer(id);
      markeer(id, false);
      for (const [sleutel, sid] of laatsteSleutel.current) if (sid === id) laatsteSleutel.current.delete(sleutel);
      setActieve((huidig) => huidig.filter((t) => t.id !== id));
    },
    [markeer, wisTimer],
  );

  const laatLopen = useCallback(
    (id: number, t: Timer) => {
      if (t.handle != null) window.clearTimeout(t.handle);
      t.eind = Date.now() + t.rest;
      t.handle = window.setTimeout(() => sluit(id), t.rest);
      markeer(id, false);
    },
    [markeer, sluit],
  );

  /** (Her)start de timer met de volle duur; bestaande pauzebronnen blijven gelden. */
  const planTimer = useCallback(
    (id: number, duur: number) => {
      const oud = timers.current.get(id);
      if (oud?.handle != null) window.clearTimeout(oud.handle);
      if (duur <= 0) {
        timers.current.delete(id);
        return;
      }
      const t: Timer = { duur, rest: duur, eind: null, handle: null, bronnen: oud?.bronnen ?? new Set() };
      timers.current.set(id, t);
      if (t.bronnen.size === 0) laatLopen(id, t);
      else markeer(id, true);
    },
    [laatLopen, markeer],
  );

  const toon = useCallback(
    (opties: ToastOpties) => {
      const duur = toastDuur(opties);
      const bestaandeSleutel = opties.sleutel ? laatsteSleutel.current.get(opties.sleutel) : undefined;
      if (bestaandeSleutel !== undefined) {
        setActieve((huidig) => huidig.map((t) => (t.id === bestaandeSleutel ? { ...t, ...opties, aantal: t.aantal + 1 } : t)));
        planTimer(bestaandeSleutel, duur);
        return bestaandeSleutel;
      }
      const id = volgendeId.current++;
      if (opties.sleutel) laatsteSleutel.current.set(opties.sleutel, id);
      // Verdring de oudste toasts zonder ongedaan; een toast met ongedaan blijft tot hij afloopt of sluit.
      setActieve((huidig) => {
        const lijst = [...huidig, { ...opties, id, aantal: 1 }];
        let teVeel = lijst.length - Math.max(1, max);
        const weg = new Set<number>();
        for (const t of lijst) {
          if (teVeel <= 0) break;
          if (t.ongedaan || t.id === id) continue;
          weg.add(t.id);
          teVeel -= 1;
        }
        return weg.size ? lijst.filter((t) => !weg.has(t.id)) : lijst;
      });
      planTimer(id, duur);
      return id;
    },
    [max, planTimer],
  );

  // Timers van verdrongen toasts opruimen.
  useEffect(() => {
    const ids = new Set(actieve.map((t) => t.id));
    for (const id of [...timers.current.keys()]) if (!ids.has(id)) wisTimer(id);
  }, [actieve, wisTimer]);

  const bijwerken = useCallback((id: number, opties: Partial<ToastOpties>) => {
    setActieve((huidig) => huidig.map((t) => (t.id === id ? { ...t, ...opties } : t)));
  }, []);

  const pauzeer = useCallback(
    (id: number, pauzeren: boolean, bron = "extern") => {
      const t = timers.current.get(id);
      if (!t) return;
      if (pauzeren) {
        if (t.bronnen.has(bron)) return;
        t.bronnen.add(bron);
        if (t.handle != null && t.eind != null) {
          window.clearTimeout(t.handle);
          t.rest = Math.max(0, t.eind - Date.now());
          t.handle = null;
          t.eind = null;
        }
        markeer(id, true);
      } else {
        if (!t.bronnen.delete(bron)) return;
        if (t.bronnen.size === 0 && t.handle == null) laatLopen(id, t);
      }
    },
    [laatLopen, markeer],
  );

  const resterend = useCallback((id: number) => {
    const t = timers.current.get(id);
    if (!t) return null;
    return t.eind != null ? Math.max(0, t.eind - Date.now()) : t.rest;
  }, []);

  useEffect(
    () => () => {
      for (const t of timers.current.values()) if (t.handle != null) window.clearTimeout(t.handle);
    },
    [],
  );

  const actieveRef = useRef(actieve);
  useEffect(() => {
    actieveRef.current = actieve;
  }, [actieve]);
  /** De laatst ongedaan gemaakte handeling die opnieuw kan. */
  const laatsteOngedaan = useRef<{ titel: string; opnieuw: () => void } | null>(null);

  const doeOpnieuw = useCallback(() => {
    const r = laatsteOngedaan.current;
    if (!r) return false;
    laatsteOngedaan.current = null;
    r.opnieuw();
    toon({ toon: "info", titel: `Opnieuw gedaan: ${r.titel}` });
    return true;
  }, [toon]);

  // Ctrl/Cmd+Z en Ctrl+Y of Ctrl/Cmd+Shift+Z (UNDO-SNELTOETS-1); in een veld of dialoog niet.
  useEffect(() => {
    const opToets = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || !(e.ctrlKey || e.metaKey)) return;
      const toets = e.key.toLowerCase();
      const ongedaan = toets === "z" && !e.shiftKey;
      const opnieuw = (toets === "y" && !e.shiftKey) || (toets === "z" && e.shiftKey);
      if (!ongedaan && !opnieuw) return;
      if (inBewerkbaarVeld(e.target) || dialoogOpen(e.target)) return;
      if (opnieuw) {
        if (laatsteOngedaan.current) {
          e.preventDefault();
          doeOpnieuw();
        }
        return;
      }
      const doel = [...actieveRef.current].reverse().find((t) => t.ongedaan);
      if (!doel?.ongedaan) return;
      e.preventDefault();
      doel.ongedaan();
      sluit(doel.id);
      laatsteOngedaan.current = doel.opnieuw ? { titel: doel.titel, opnieuw: doel.opnieuw } : null;
      toon({
        toon: "info",
        titel: `Ongedaan gemaakt: ${doel.titel}`,
        ...(doel.opnieuw ? { actie: { label: "Opnieuw doen", onKlik: () => void doeOpnieuw() } } : {}),
      });
    };
    window.addEventListener("keydown", opToets);
    return () => window.removeEventListener("keydown", opToets);
  }, [doeOpnieuw, sluit, toon]);

  const context = useMemo<ToastHouderContext>(
    () => ({ toon, sluit, bijwerken, pauzeer, resterend, gepauzeerd, actieve }),
    [actieve, bijwerken, gepauzeerd, pauzeer, resterend, sluit, toon],
  );

  return (
    <Context.Provider value={context}>
      {children}
      {/* Geen aria-live hier: elke toast is zelf `status` of `alert`, anders wordt hij dubbel voorgelezen. */}
      <div
        className={`pointer-events-none fixed z-[70] flex max-h-[80vh] w-[calc(100vw-2rem)] flex-col gap-2 left-4 right-4 bottom-4 ${positieklasse[positie]}`}
        role="region"
        aria-label="Meldingen"
      >
        <Stapel actieve={actieve} sluit={sluit} pauzeer={pauzeer} variant={immersief === false ? undefined : immersieVariant} />
      </div>
    </Context.Provider>
  );
}

/**
 * Immersieve standaard *Stapel met diepte* (familie overlay): een nieuwe toast ligt vóór de vorige; de oudere liggen
 * met een kleine verschuiving en schaal erachter. Aanwijzen, focus of de knop *Alle meldingen tonen* waaiert de stapel
 * uit; uitgewaaierd pauzeren alle timers. Achterliggende toasts zijn `inert` tot de stapel open is; een achterliggende
 * toast met *Ongedaan maken* pauzeert zolang hij niet bedienbaar is. Eén stabiele lijst (zelfde ouder en key): alleen
 * de stijl wisselt, zodat focus, timer en aankondiging blijven.
 *
 * Maat en beweging van `toast·1` letterlijk uit tools/componenten/immersief/nieuw/toast.mjs r.81–86: elke laag erachter
 * 12 px hoger en 5 % kleiner, geschaald vanaf het midden onderaan; tekst en sluitknop van de achterste lagen vagen weg.
 * De overgang is 300 ms (catalogus 400 ms, begrensd door het bewegingsbudget). Zonder variant (`immersief={false}`)
 * blijft de stapel gelijk van vorm, zonder overgang.
 */
function Stapel({
  actieve,
  sluit,
  pauzeer,
  variant,
}: {
  actieve: ToastItem[];
  sluit: (id: number) => void;
  pauzeer: (id: number, p: boolean, bron?: string) => void;
  variant?: string;
}) {
  const beweegt = variant === "toast·1";
  const [open, setOpen] = useState(false);
  const meer = actieve.length > 1;
  const isOpen = open && meer;
  const nieuwste = actieve.at(-1)?.id;
  useEffect(() => {
    for (const t of actieve) {
      pauzeer(t.id, isOpen, "stapel");
      pauzeer(t.id, !isOpen && t.id !== nieuwste && Boolean(t.ongedaan), "achter");
    }
  }, [actieve, isOpen, nieuwste, pauzeer]);
  return (
    <div
      data-stapel={isOpen ? "open" : "dicht"}
      data-immersief={beweegt ? variant : undefined}
      data-im-rol={beweegt ? immersieRolVoor(variant) : undefined}
      className="flex flex-col items-stretch gap-2"
      onMouseEnter={() => meer && setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={(e) => meer && !(e.target as HTMLElement).hasAttribute("data-stapelknop") && setOpen(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      {meer ? (
        <button
          type="button"
          data-stapelknop=""
          aria-expanded={isOpen}
          onClick={() => setOpen((o) => !o)}
          className="pointer-events-auto mb-2 inline-flex min-h-11 items-center self-end rounded-md px-3 text-label-md text-primary hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-secondary"
        >
          {isOpen ? "Meldingen inklappen" : `Alle meldingen tonen (${actieve.length})`}
        </button>
      ) : null}
      <div className={isOpen ? "flex flex-col gap-2" : "relative"}>
        {actieve.map((item, idx) => {
          const diepte = actieve.length - 1 - idx;
          const achter = !isOpen && diepte > 0;
          return (
            <div
              key={item.id}
              data-diepte={diepte}
              inert={achter ? true : undefined}
              data-stapel-laag=""
              // `toast·1` (nieuw/toast.mjs r.82): 12 px hoger en 5 % kleiner per laag, vanaf het midden onder, in 300 ms.
              // Zonder variant de stapel zoals vóór IMMERSIEF-BATCH-4: 10 px, 4 %, vanaf boven, in 200 ms.
              style={achter ? { transform: `translateY(${(beweegt ? -12 : -10) * Math.min(diepte, 2)}px) scale(${1 - (beweegt ? 0.05 : 0.04) * Math.min(diepte, 2)})`, zIndex: 10 - diepte } : { zIndex: 10 }}
              className={`${
                beweegt
                  ? "origin-bottom duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
                  : "origin-top duration-200 ease-[cubic-bezier(0.2,0,0,1)]"
              } transition-transform motion-reduce:transition-none [.animaties-uit_&]:transition-none ${
                achter ? "absolute inset-0 overflow-hidden rounded-lg [&>*]:h-full [&_[data-toast-inhoud]]:opacity-0 [&_button]:opacity-0" : "relative"
              }`}
            >
              <Toastkaart item={item} onSluit={() => sluit(item.id)} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Toastkaart({ item, onSluit }: { item: ToastItem; onSluit: () => void }) {
  const { pauzeer, gepauzeerd } = useToast();
  const automatisch = toastDuur(item) > 0;
  const stil = gepauzeerd.has(item.id);
  const zet = (bron: string, aan: boolean) => {
    if (automatisch) pauzeer(item.id, aan, bron);
  };

  return (
    <div
      role={item.toon === "kritiek" ? "alert" : "status"}
      aria-atomic="true"
      onMouseEnter={() => zet("aanwijzen", true)}
      onMouseLeave={() => zet("aanwijzen", false)}
      onFocus={() => zet("focus", true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) zet("focus", false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          onSluit();
        }
      }}
      className={`anim-toast pointer-events-auto flex items-start gap-3 rounded-lg border p-3 shadow-lg ${stijl[item.toon]} ${stil ? "ring-2 ring-secondary/40" : ""}`}
    >
      <span aria-hidden="true" className="mt-0.5 inline-flex shrink-0">
        {toonIcoon(item.toon, 18)}
      </span>
      <div className="min-w-0 flex-1" data-toast-inhoud="">
        <p className="text-title-sm">
          {item.titel}
          {item.aantal > 1 ? <span className="ml-2 font-normal">× {item.aantal}</span> : null}
        </p>
        {item.tekst ? <p className="mt-0.5 text-body-sm [overflow-wrap:anywhere]">{item.tekst}</p> : null}
        {item.ongedaan ? (
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <Knop
              variant="tekst"
              icoon={<Undo2 size={16} />}
              onClick={() => {
                item.ongedaan?.();
                onSluit();
              }}
            >
              {item.ongedaanLabel ?? "Ongedaan maken"}
            </Knop>
            {automatisch ? <Aftelling id={item.id} /> : null}
            <span className="sr-only">
              {automatisch ? "Ongedaan maken kan maar even. " : ""}Druk op Ctrl+Z om ongedaan te maken. Later terugdraaien kan in Administratie, Logs.
            </span>
          </div>
        ) : null}
        {item.actie ? (
          <div className="mt-2">
            <Knop
              variant="tekst"
              onClick={() => {
                item.actie?.onKlik();
                onSluit();
              }}
            >
              {item.actie.label}
            </Knop>
          </div>
        ) : null}
      </div>
      <button
        type="button"
        onClick={onSluit}
        data-toast-sluit=""
        aria-label={`Melding sluiten: ${item.titel}`}
        className="inline-flex size-11 shrink-0 items-center justify-center rounded-md text-on-surface-variant hover:bg-surface-container-low"
      >
        <X size={16} aria-hidden="true" />
      </button>
    </div>
  );
}

const RING = 50.27;

/**
 * Resterende tijd van een ongedaan-toast: een ring die de werkelijke resterende tijd volgt (ook na pauze, hervatten of
 * opnieuw renderen), en bij minder beweging of *Animaties uit* een tekst *nog N s* in plaats van de ring. Beide
 * `aria-hidden`: de verborgen tekst in de toast zegt dat de actie tijdelijk is, zonder elke seconde iets voor te lezen.
 */
function Aftelling({ id }: { id: number }) {
  const { resterend, gepauzeerd, actieve } = useToast();
  const stil = gepauzeerd.has(id);
  const item = actieve.find((t) => t.id === id);
  const duur = item ? toastDuur(item) : 0;
  const [, tik] = useState(0);
  useEffect(() => {
    if (stil) return;
    const h = window.setInterval(() => tik((n) => n + 1), 1000);
    return () => window.clearInterval(h);
  }, [stil]);
  const rest = resterend(id) ?? 0;
  return (
    <>
      <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true" data-aftelring="" className="-rotate-90 motion-reduce:hidden [.animaties-uit_&]:hidden">
        <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeOpacity="0.2" strokeWidth="2" />
        {/* Een nieuw segment (na pauze of hervatten) begint op de stand van de resterende tijd. */}
        <AftelBoog key={stil ? "stil" : "loopt"} rest={rest} duur={duur} stil={stil} />
      </svg>
      <span aria-hidden="true" data-resttijd="" className="hidden text-body-sm tabular-nums motion-reduce:inline [.animaties-uit_&]:inline">
        nog {Math.ceil(rest / 1000)} s
      </span>
    </>
  );
}

function AftelBoog({ rest, duur, stil }: { rest: number; duur: number; stil: boolean }) {
  // Vastgezet bij het begin van het segment; latere renders veranderen de lopende animatie niet.
  const [segment] = useState(() => ({ rest, van: duur > 0 ? RING * (1 - rest / duur) : RING }));
  return (
    <circle
      cx="10"
      cy="10"
      r="8"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeDasharray={RING}
      strokeDashoffset={segment.van}
      data-rest={segment.rest}
      className={stil ? "" : "[animation:toast-aftel_linear_forwards]"}
      style={stil ? undefined : ({ animationDuration: `${segment.rest}ms`, "--aftel-van": `${segment.van}` } as CSSProperties)}
    />
  );
}

export type { ToastItem };
