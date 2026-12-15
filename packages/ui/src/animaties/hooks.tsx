import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { animatieToegestaan, leesAnimatieVoorkeur, useAnimatieVoorkeur } from "./voorkeur";

/**
 * Telanimatie voor een kerncijfer (KPI). Alleen weergave: de waarde komt als decimale tekst uit de
 * rekenkern (I1/I5) en wordt met BigInt in hele kleinste eenheden geïnterpoleerd, nooit met float.
 * De laatste stap is altijd exact de doelwaarde. Zonder bewegingstoestemming (`html.animaties-uit` of
 * `prefers-reduced-motion: reduce`) staat op het eerste frame direct de doelwaarde zonder tussenstappen.
 */
export function interpoleerDecimaal(doel: string, fractie: number): string {
  const m = /^(-?)(\d+)(?:\.(\d+))?$/.exec(doel.trim());
  if (!m) return doel;
  if (fractie >= 1) return doel;
  const decimalen = m[3]?.length ?? 0;
  const eenheden = BigInt(m[2] + (m[3] ?? ""));
  // fractie in duizendsten, alleen voor de tussenstand.
  const promille = BigInt(Math.max(0, Math.min(1000, Math.round(fractie * 1000))));
  const tussen = (eenheden * promille) / 1000n;
  const tekst = tussen.toString().padStart(decimalen + 1, "0");
  const geheel = decimalen ? tekst.slice(0, -decimalen) : tekst;
  const frac = decimalen ? `.${tekst.slice(-decimalen)}` : "";
  return `${m[1] && tussen !== 0n ? "-" : ""}${geheel}${frac}`;
}

/**
 * Duur van het optellen van een kerncijfer (KEUZE-1-A7): alle kerncijfers van een scherm beginnen op
 * hetzelfde moment (geen staffeling, geen vertraging) en zijn na deze duur exact op de eindwaarde.
 */
export const KERNCIJFER_TELDUUR_MS = 600;

export function useTelAnimatie(doel: string, duurMs = KERNCIJFER_TELDUUR_MS): string {
  const mag = useAnimatieVoorkeur() && typeof requestAnimationFrame === "function";
  const [stand, setStand] = useState<{ doel: string; waarde: string } | null>(null);
  useEffect(() => {
    if (!mag) return;
    let frame = 0;
    const start = performance.now();
    const stap = (nu: number) => {
      const f = Math.min(1, (nu - start) / duurMs);
      const zacht = 1 - (1 - f) ** 3;
      setStand({ doel, waarde: interpoleerDecimaal(doel, f >= 1 ? 1 : zacht) });
      if (f < 1) frame = requestAnimationFrame(stap);
    };
    frame = requestAnimationFrame(stap);
    // Vangnet: levert de browser geen frames (een achtergrondtab, een zware machine of een
    // testomgeving zonder echte rAF), dan komt de eindwaarde er alsnog. De animatie is weergave;
    // een kerncijfer mag nooit op een tussenstand blijven staan.
    const klaar = setTimeout(() => setStand({ doel, waarde: doel }), duurMs + 100);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(klaar);
    };
  }, [doel, duurMs, mag]);
  if (!mag) return doel;
  // Tot het eerste frame de echte waarde (geen lege of nul-weergave zonder beweging).
  return stand?.doel === doel ? stand.waarde : doel;
}

/**
 * Houdt een element nog even in de DOM na `zichtbaar=false`, zodat de uit-animatie kan spelen.
 * Zonder animatie verdwijnt het direct. Geeft `fase` ("in" | "uit") voor `data-fase`.
 */
export function useInUit(zichtbaar: boolean, duurMs = 160): { aanwezig: boolean; fase: "in" | "uit" } {
  const mag = useAnimatieVoorkeur();
  const [vorige, setVorige] = useState(zichtbaar);
  const [weg, setWeg] = useState(!zichtbaar);
  if (vorige !== zichtbaar) {
    setVorige(zichtbaar);
    setWeg(!zichtbaar && !mag);
  }
  useEffect(() => {
    if (zichtbaar || !mag) return;
    const id = setTimeout(() => setWeg(true), duurMs);
    return () => clearTimeout(id);
  }, [zichtbaar, mag, duurMs]);
  return { aanwezig: zichtbaar || (mag && !weg), fase: zichtbaar ? "in" : "uit" };
}

/** Een rij uit `useVerdwijnendeRijen`: `fase: "uit"` is een verwijderde rij die nog even uitspeelt. */
export interface VerdwijnendeRij<T> {
  item: T;
  sleutel: string;
  fase: "in" | "uit";
}

/**
 * Uit-animatie bij het verwijderen van rijen uit een lijst (ANIMATIES-FO §6), op hetzelfde contract als
 * `useInUit`: een verwijderde rij blijft `duurMs` op haar oude plek staan met `fase: "uit"` (klasse
 * `anim-lijst-uit`, `aria-hidden`, `inert`), daarna verdwijnt zij. Met animaties uit (categorie
 * `micro`, `html.animaties-uit`) verdwijnt zij direct. Vergelijkt op sleutel, niet op identiteit,
 * zodat een lijst die elke render opnieuw wordt gefilterd geen lus geeft.
 */
export function useVerdwijnendeRijen<T>(items: readonly T[], sleutel: (x: T) => string | number, duurMs = 160): VerdwijnendeRij<T>[] {
  const mag = useAnimatieVoorkeur();
  const sleutels = items.map((x) => String(sleutel(x)));
  const handtekening = sleutels.join("\u0000");
  const [vorige, setVorige] = useState<{ handtekening: string; items: readonly T[]; sleutels: string[] }>({ handtekening, items, sleutels });
  const [weg, setWeg] = useState<{ item: T; index: number; sleutel: string }[]>([]);
  if (vorige.handtekening !== handtekening) {
    setVorige({ handtekening, items, sleutels });
    if (mag) {
      const nu = new Set(sleutels);
      const nieuw = vorige.items.flatMap((x, i) => (nu.has(vorige.sleutels[i] ?? "") ? [] : [{ item: x, index: i, sleutel: vorige.sleutels[i] ?? "" }]));
      setWeg((w) => [...w.filter((v) => !nu.has(v.sleutel) && !nieuw.some((n) => n.sleutel === v.sleutel)), ...nieuw]);
    } else if (weg.length > 0) {
      setWeg([]);
    }
  }
  useEffect(() => {
    if (weg.length === 0) return;
    const id = setTimeout(() => setWeg([]), duurMs);
    return () => clearTimeout(id);
  }, [weg, duurMs]);
  const uit: VerdwijnendeRij<T>[] = items.map((x, i) => ({ item: x, sleutel: sleutels[i] ?? "", fase: "in" }));
  if (!mag) return uit;
  const aanwezig = new Set(sleutels);
  for (const w of [...weg].sort((a, b) => a.index - b.index)) {
    if (aanwezig.has(w.sleutel)) continue;
    uit.splice(Math.min(w.index, uit.length), 0, { item: w.item, sleutel: w.sleutel, fase: "uit" });
  }
  return uit;
}

/** De props voor een rij uit `useVerdwijnendeRijen`: een uitspelende rij is niet bedienbaar en niet voorgelezen. */
export function uitRijProps(fase: "in" | "uit", klasse = ""): { className: string; "aria-hidden"?: true; inert?: boolean; "data-fase": "in" | "uit" } {
  return fase === "uit" ? { className: `${klasse} anim-lijst-uit`.trim(), "aria-hidden": true, inert: true, "data-fase": "uit" } : { className: klasse, "data-fase": "in" };
}

/** Succesvinkje dat zich tekent (CSS stroke-dashoffset); met tekst, dus nooit alleen kleur. `aankondigen` maakt het een live-status. */
export function SuccesVinkje({
  children,
  aankondigen = false,
  className = "text-status-succes-tekst",
}: {
  children?: ReactNode;
  aankondigen?: boolean;
  className?: string;
}) {
  return (
    <span role={aankondigen ? "status" : undefined} data-succes-vinkje="" className={`inline-flex items-center gap-2 ${className}`.trim()}>
      <svg aria-hidden="true" viewBox="0 0 24 24" className="anim-vinkje size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" className="anim-vinkje-cirkel" />
        <path d="M7 12.5l3.2 3.2L17 9" className="anim-vinkje-pad" />
      </svg>
      {children !== undefined && children !== null ? <span>{children}</span> : null}
    </span>
  );
}

/** Tekstuele telling van een KPI met telanimatie; `opmaak` maakt er een bedrag van (bijv. formatBedrag). */
export function TelCijfer({ waarde, opmaak }: { waarde: string; opmaak: (w: string) => string }) {
  const getoond = useTelAnimatie(waarde);
  // Schermlezers krijgen altijd direct de echte waarde.
  return (
    <>
      <span aria-hidden="true" className="font-mono">{opmaak(getoond)}</span>
      <span className="sr-only">{opmaak(waarde)}</span>
    </>
  );
}

/** Zachte duur en curve van een wisselanimatie (zelfde tokens als `--anim-normaal`/`--anim-uit`). */
const WISSEL_OPTIES: KeyframeAnimationOptions = { duration: 180, easing: "cubic-bezier(0.2, 0, 0, 1)" };

/**
 * Speelt eenmalig een korte animatie met de Web Animations API, alleen als *Animaties* aan staat
 * (docs/ANIMATIES-FO.md §1). Alleen voor transform en opacity. Geeft `null` als er niets speelt
 * (schakelaar uit, geen element of een omgeving zonder `animate`).
 */
export function speelWisselAnimatie(el: Element | null | undefined, frames: Keyframe[], opties: KeyframeAnimationOptions = WISSEL_OPTIES): Animation | null {
  if (!el || typeof (el as HTMLElement).animate !== "function") return null;
  if (!animatieToegestaan(leesAnimatieVoorkeur())) return null;
  return (el as HTMLElement).animate(frames, opties);
}

/**
 * Animeert een element als `sleutel` verandert, nooit bij het eerste tonen en zonder het element
 * opnieuw te monteren (invoer en focus blijven staan). `frames` mag afhangen van de vorige en de
 * nieuwe sleutel, bijvoorbeeld voor de richting van een maandwissel. Volgt de schakelaar *Animaties*.
 */
export function useWisselAnimatie<T extends HTMLElement, S>(
  sleutel: S,
  frames: Keyframe[] | ((vorig: S, nu: S) => Keyframe[]),
  opties: KeyframeAnimationOptions = WISSEL_OPTIES,
  eigenRef?: RefObject<T | null>,
): RefObject<T | null> {
  const internRef = useRef<T | null>(null);
  const doelRef = eigenRef ?? internRef;
  const vorige = useRef(sleutel);
  const mag = useAnimatieVoorkeur();
  useEffect(() => {
    const vorig = vorige.current;
    if (Object.is(vorig, sleutel)) return;
    vorige.current = sleutel;
    if (!mag) return;
    speelWisselAnimatie(doelRef.current, typeof frames === "function" ? frames(vorig, sleutel) : frames, opties);
    // frames en opties zijn vaste waarden van de aanroeper; alleen de sleutel start de animatie.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sleutel, mag]);
  return doelRef;
}

/**
 * Korte markering als de tekst van een element verandert (ANIMATIES-FO §7.1 #54, totaal wijzigt), voor
 * inhoud die als ReactNode binnenkomt. Vergelijkt na elke render alleen `textContent`; geen observer of lus.
 */
export function useMarkeerBijTekstwijziging<T extends HTMLElement>(): RefObject<T | null> {
  const ref = useRef<T | null>(null);
  const vorige = useRef<string | null>(null);
  const mag = useAnimatieVoorkeur();
  useEffect(() => {
    const tekst = ref.current?.textContent ?? null;
    const vorig = vorige.current;
    vorige.current = tekst;
    if (!mag || vorig === null || tekst === null || vorig === tekst) return;
    speelWisselAnimatie(ref.current, WISSEL_FRAMES.markeren, { duration: 400, easing: "ease-out" });
  });
  return ref;
}

/**
 * Typindicator (ANIMATIES-FO §7.1 #18): drie puntjes die om beurten oplichten (alleen opacity, CSS).
 * Decoratief; de tekst ernaast ("... typt") draagt de betekenis. Met *Animaties* uit staan ze stil.
 */
export function Typpuntjes() {
  return (
    <span aria-hidden="true" className="anim-typpuntjes ml-1 inline-flex gap-0.5 align-middle">
      <span />
      <span />
      <span />
    </span>
  );
}

/** Vaste frames voor de wisselanimaties in de app (alleen transform en opacity). */
export const WISSEL_FRAMES = {
  /** Pagina of stap: vervagen en 6px rijzen. */
  rijzen: [{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }] as Keyframe[],
  /** Korte markering van een gewijzigde waarde (totaal, status). */
  markeren: [{ opacity: 0.35 }, { opacity: 1 }] as Keyframe[],
  /** Teller die wipt (badge). */
  wippen: [{ transform: "scale(1)" }, { transform: "scale(1.25)" }, { transform: "scale(1)" }] as Keyframe[],
  /** Zacht vervagen van het hele scherm (themawissel). */
  vervagen: [{ opacity: 0.7 }, { opacity: 1 }] as Keyframe[],
  /** Schuiven in een richting: positief = naar links binnenkomen (volgende). */
  schuiven: (richting: number): Keyframe[] => [
    { opacity: 0, transform: `translateX(${richting >= 0 ? 12 : -12}px)` },
    { opacity: 1, transform: "none" },
  ],
};
