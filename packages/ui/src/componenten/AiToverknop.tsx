import type { AiBestemmingLabel, AiFunctieCode, AiKnopToestand } from "../contracten";
import { AlertTriangle, ArrowRight, Check, Clock, CloudOff, Loader2, Lock, MapPin, MessageCircleQuestion, ShieldCheck, ShieldOff, Sparkles, UserLock, WandSparkles, X } from "lucide-react";
import { createContext, useContext, useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Voortgangsbalk } from "./Voortgangsbalk";

/**
 * De toverstafknop (`AiToverknop`, docs/AI-CENTRUM-FO.md §12): één component naast elk veld of blok
 * waar AI werk kan doen.
 *
 * De knop rekent niets uit. De router van de app bepaalt de toestand (`AiKnopToestand`) en de
 * uitleg; deze component toont ze en meldt alleen een klik. Zo kan geen enkel scherm zelf beslissen
 * dat AI mag, en blijft de regel "AI boekt nooit stilzwijgend" (I6) op één plek.
 *
 * Toegankelijkheid (§12.3): de uitgeschakelde knop blijft focusbaar (`aria-disabled`, geen
 * `disabled`), de uitleg is een toggletip met een link erin (geen ARIA-tooltip, want die mag geen
 * interactieve inhoud hebben), Escape sluit hem zonder de focus te verplaatsen en de muis kan over
 * de uitleg bewegen zonder dat hij dichtgaat (WCAG 2.1 SC 1.4.13).
 */

const TOESTANDEN: readonly AiKnopToestand[] = [
  "ingeschakeld",
  "niet_ingesteld",
  "niet_toegestaan",
  "uit_voor_administratie",
  "uit_voor_rol",
  "bezig",
  "voorstel_klaar",
  "hulp_nodig",
  "fout",
  "limiet_bereikt",
  "offline",
];

/**
 * Wat de knop toont. Naast de toestanden van de router (`AiKnopToestand`) kent de client er twee die
 * de router zelf niet kan melden: de gebruiker heeft geen recht om de router te raadplegen
 * (`geen_recht`), of er is geen router omdat de app in de browser draait (`alleen_desktop`). Die
 * twee zijn geen "AI is nog niet ingesteld": dat zou een onware uitleg zijn (gap N3).
 */
export type AiKnopweergave = AiKnopToestand | "geen_recht" | "alleen_desktop" | "laden";

/** De toestanden die alleen de client kent (zie `AiKnopweergave`). */
export const AI_CLIENTTOESTANDEN: readonly AiKnopweergave[] = ["geen_recht", "alleen_desktop", "laden"];

/** Het adres van het AI-centrum in de app (route `instellingen/ai`). */
export const AI_CENTRUM_HREF = "#/instellingen/ai";

/** Of de knop met deze toestand iets kan doen. */
export function isUitvoerbaar(toestand: AiKnopweergave): boolean {
  return toestand === "ingeschakeld" || toestand === "voorstel_klaar" || toestand === "hulp_nodig";
}

/**
 * De tekst van de link naar het AI-centrum in de toelichting, of `null` als een link niets oplost:
 * zonder recht kan de gebruiker het AI-centrum niet openen, in de browser bestaat het niet, en
 * tijdens een taak is er geen toelichting (FO §12.2).
 */
export function linkTekst(toestand: AiKnopweergave, magAiInstellen = true): string | null {
  switch (toestand) {
    case "niet_ingesteld":
    case "uit_voor_administratie":
      // Zonder recht op AI-beheer lost de instelpagina niets op: de uitleg zegt dan wie het kan.
      return magAiInstellen ? "AI instellen" : null;
    case "geen_recht":
    case "uit_voor_rol":
    case "alleen_desktop":
    case "laden":
    case "bezig":
      return null;
    default:
      return "AI-centrum";
  }
}

/** De bestemming als tekst, zodat de gebruiker weet waar de gegevens heen gaan (eis 7). */
export function bestemmingTekst(bestemming: AiBestemmingLabel | undefined): string {
  switch (bestemming) {
    case "lokaal":
      return "op deze computer";
    case "europa":
      return "via internet naar de Europese Unie";
    case "vs":
      return "via internet naar de Verenigde Staten";
    case "china":
      return "via internet naar China";
    case "eigen_server":
      return "naar uw eigen server";
    case "onbekend":
    case undefined:
      return "naar een AI-aanbieder";
  }
}

/** De stand van één stap in de voortgangslijst bij de knop. */
export type AiStapStatus = "wacht" | "bezig" | "klaar" | "fout";

/** Eén regel van de voortgangslijst; de app bepaalt de stappen en hun stand, de knop toont ze. */
export interface AiStapWeergave {
  sleutel: string;
  label: string;
  status: AiStapStatus;
  /** Bij `fout`: waarom de stap mislukte, onder de regel. */
  toelichting?: string;
}

/** Het wortelteken (U+221A) dat een afgeronde stap markeert. */
export const AI_STAP_KLAAR_TEKEN = "\u221A";

export interface AiToverknopProps {
  /** Kop van de voortgangslijst; standaard "AI voert uit" (of "AI kon niet doorgaan" bij een fout). */
  stappenTitel?: string;
  /** De stappen van een lopende of mislukte taak; zonder stappen toont de popover de uitleg. */
  stappen?: readonly AiStapWeergave[];
  /** De functiecode uit `ai/functies.json`. */
  functie: AiFunctieCode;
  /** Het label, bijvoorbeeld "Met AI invullen". */
  label: string;
  /** Korte Nederlandse uitleg wat AI hier kan doen (uit de catalogus). */
  watAiDoet: string;
  /** De toestand, berekend door de router (§5), of een toestand van de client (`AiKnopweergave`). */
  toestand: AiKnopweergave;
  /** Waar de gegevens heen gaan, voor het label en de uitleg. */
  bestemming?: AiBestemmingLabel;
  /** De uitleg van de router; zonder uitleg gebruikt de knop `watAiDoet`. */
  uitleg?: string;
  /** Toont alleen het icoon (voor een tabelcel); de toegankelijke naam blijft het volledige label. */
  alleenIcoon?: boolean;
  /** Compacte variant voor in een tabelregel; hetzelfde als `alleenIcoon`, met een kleinere knop. */
  compact?: boolean;
  /** Toegankelijke naam van de voortgangsbalk; standaard "Voortgang van AI". */
  voortgangLabel?: string;
  /** Een voortgangsregel tijdens een lange taak. */
  voortgang?: { percentage: number | null; tekst?: string };
  /** Welke gegevens de AI-taak gebruikt; verschijnt in het waarom-venster. */
  gebruikteGegevens?: readonly string[];
  /** Klik op de knop terwijl die iets kan doen. */
  onStart: () => void;
  /** Stoppen tijdens een lopende taak. */
  onStop?: () => void;
  /**
   * Ga naar het AI-centrum (de link in de uitleg). Zonder deze functie is de link een gewone link
   * naar `aiCentrumHref`: elke knop heeft dus altijd een weg naar de AI-instelpagina (gap N1).
   */
  onNaarAiCentrum?: () => void;
  /** Het adres van de link; standaard het AI-centrum van de app (`#/instellingen/ai`). */
  aiCentrumHref?: string;
  /** Wat de gebruiker zonder AI doet (catalogus, kolom *Zonder AI*); komt in de lijst van de uitleg. */
  terugval?: string;
  /**
   * Of de gebruiker AI mag instellen (*AI — Modelbeheer* schrijven). Zonder dat recht toont de uitleg
   * bij "niet ingesteld" geen knop naar de instelpagina maar zegt zij wie het kan (AI-KNOP-4).
   */
  magAiInstellen?: boolean;
  /**
   * Of een klik op een nog niet ingestelde knop het instelvenster op aanvraag opent en daarna de taak
   * vervolgt (ONBOARD-SNEL-2). Alleen werkzaam als `magAiInstellen` ook geldt.
   */
  kanOpVraagInstellen?: boolean;
}

/** De kop, tekst en het icoon van het blok dat uitlegt waarom de knop niet werkt (AI-KNOP-4). */
function redenblok(toestand: AiKnopweergave, magAiInstellen: boolean): { titel: string; tekst: string; icoon: ReactNode } | null {
  switch (toestand) {
    case "niet_ingesteld":
      return {
        titel: "AI staat nog uit",
        tekst: magAiInstellen
          ? "Stel AI in om dit te gebruiken: lokaal op deze computer of via een aanbieder die u kiest."
          : "Vraag de eigenaar of beheerder om AI in te stellen: lokaal op deze computer of via een aanbieder.",
        icoon: <Sparkles size={18} />,
      };
    case "uit_voor_administratie":
      return {
        titel: "AI staat uit voor deze administratie",
        tekst: magAiInstellen
          ? "Zet AI voor deze administratie weer aan in het AI-centrum."
          : "Vraag de eigenaar of beheerder om AI voor deze administratie aan te zetten.",
        icoon: <Sparkles size={18} />,
      };
    case "geen_recht":
      return {
        titel: "Rolbeperking actief",
        tekst: "Uw rol mag AI niet gebruiken in deze administratie. Vraag de eigenaar of beheerder om het recht AI — Assistent.",
        icoon: <UserLock size={18} />,
      };
    case "uit_voor_rol":
      return {
        titel: "Functie uitgeschakeld voor uw rol",
        tekst: "AI voor deze functie staat uit voor uw rol. Vraag de eigenaar of beheerder om haar aan te zetten bij Beheer → Rollen en rechten.",
        icoon: <ShieldOff size={18} />,
      };
    default:
      return null;
  }
}

/** De eerste letter als hoofdletter, voor een zin uit de catalogus ("maakt van …" → "Maakt van …"). */
function zin(tekst: string): string {
  const t = tekst.trim().replace(/\.$/, "");
  return t.length > 0 ? `${t.charAt(0).toUpperCase()}${t.slice(1)}.` : "";
}

/**
 * Wat de app één keer voor alle toverstafknoppen weet (AI-KNOP-4): of de gebruiker AI mag instellen
 * en de terugval per functie uit de catalogus. Een prop op de knop gaat voor; zonder provider mag de
 * gebruiker instellen (de bestaande link naar het AI-centrum) en is er geen terugvalregel.
 */
export interface AiKnopOmgeving {
  magAiInstellen: boolean;
  terugval?: (functie: AiFunctieCode) => string | undefined;
  kanOpVraagInstellen?: boolean;
  onAiInstellen?: () => void;
  /**
   * AS-4 (docs/AI-STACK-SAMENHANG-FO.md): opent de assistent met deze functie als startvraag. De
   * assistent stelt de vraag niet zelf; de gebruiker leest haar en kiest *Vraag stellen* (I6, I7).
   * Zonder deze functie (geen assistent, geen recht) toont de uitleg het item niet.
   */
  onVraagAssistent?: (functie: AiFunctieCode, watAiDoet: string) => void;
  /** Het adres van de assistent; standaard `#/assistent`. */
  assistentHref?: string;
}

export const AiToverknopContext = createContext<AiKnopOmgeving>({ magAiInstellen: true });

/** De standaarduitleg per toestand (FO §12.2); de router mag hem overschrijven. */
export function standaardUitleg(toestand: AiKnopweergave, watAiDoet: string): string {
  switch (toestand) {
    case "niet_ingesteld":
      return `Wat AI hier kan doen: ${watAiDoet}. AI is nog niet ingesteld.`;
    case "laden":
      return `Wat AI hier kan doen: ${watAiDoet}. De AI-instelling wordt gelezen.`;
    case "geen_recht":
      // AI-RBAC-1: het rolbrede recht is *AI — Assistent*; *AI — Modelbeheer* is het beheer van het model.
      return `Wat AI hier kan doen: ${watAiDoet}. Uw rol heeft in deze administratie geen recht om AI te gebruiken. Vraag de eigenaar of beheerder om het recht AI — Assistent.`;
    case "uit_voor_rol":
      return `Wat AI hier kan doen: ${watAiDoet}. AI voor deze functie staat uit voor uw rol. Vraag de eigenaar of beheerder om haar aan te zetten bij Beheer → Rollen en rechten.`;
    case "alleen_desktop":
      return `Wat AI hier kan doen: ${watAiDoet}. Deze AI-taak werkt alleen in de Windows-app. U kunt wel een aanbieder instellen bij Instellingen → AI.`;
    case "niet_toegestaan":
      return `Wat AI hier kan doen: ${watAiDoet}. Voor deze functie mag de gekozen aanbieder niet worden gebruikt. Kies een andere aanbieder.`;
    case "uit_voor_administratie":
      return "AI staat uit voor deze administratie.";
    case "limiet_bereikt":
      return "U hebt vandaag de AI-taken gebruikt. Morgen om 00:00 weer. U kunt ook een andere aanbieder instellen.";
    case "offline":
      return "Geen internetverbinding. Lokale AI werkt wel als die is ingesteld.";
    case "fout":
      return `Wat AI hier kan doen: ${watAiDoet}. De laatste poging gaf een fout.`;
    default:
      return `Met AI: ${watAiDoet}.`;
  }
}

/** Hoe lang na de eerste glinster op een scherm andere knoppen van dezelfde opening nog mogen meeglinsteren. */
const AI_GLINSTER_VENSTER_MS = 600;
let aiGlinsterScherm: { sleutel: string; start: number } | null = null;
let aiGlinsterLuistert = false;

/** Het scherm: pad plus het routedeel van de hash, zonder zoek- of filterparameters. */
function aiGlinsterSchermSleutel(): string {
  if (typeof location === "undefined") return "";
  return `${location.pathname}${location.hash.split("?")[0] ?? ""}`;
}

/**
 * AI-GLINSTER-1 (ontwerpreview 12-12-2026): het glinsterpunt speelt eenmalig per schermopening. Knoppen die bij de
 * opening samen verschijnen glinsteren mee; een knop die later op hetzelfde scherm opnieuw wordt gemonteerd (filteren,
 * bladeren, een lijst die herlaadt) niet. Naar een ander scherm en terug is een nieuwe opening.
 */
export function magAiGlinsteren(): boolean {
  if (typeof window === "undefined") return true;
  if (!aiGlinsterLuistert) {
    aiGlinsterLuistert = true;
    const bijNavigatie = () => {
      if (aiGlinsterScherm && aiGlinsterScherm.sleutel !== aiGlinsterSchermSleutel()) aiGlinsterScherm = null;
    };
    window.addEventListener("hashchange", bijNavigatie);
    window.addEventListener("popstate", bijNavigatie);
  }
  const sleutel = aiGlinsterSchermSleutel();
  const nu = typeof performance !== "undefined" ? performance.now() : Date.now();
  if (!aiGlinsterScherm || aiGlinsterScherm.sleutel !== sleutel) {
    aiGlinsterScherm = { sleutel, start: nu };
    return true;
  }
  return nu - aiGlinsterScherm.start < AI_GLINSTER_VENSTER_MS;
}

/** Alleen voor tests: vergeet welk scherm al heeft geglinsterd. */
export function herstelAiGlinster(): void {
  aiGlinsterScherm = null;
}

export function AiToverknop({
  functie,
  label,
  watAiDoet,
  toestand,
  bestemming,
  uitleg,
  stappen,
  stappenTitel,
  alleenIcoon = false,
  compact = false,
  voortgang,
  voortgangLabel = "Voortgang van AI",
  gebruikteGegevens,
  onStart,
  onStop,
  onNaarAiCentrum,
  aiCentrumHref = AI_CENTRUM_HREF,
  terugval: terugvalProp,
  magAiInstellen: magAiInstellenProp,
  kanOpVraagInstellen: kanOpVraagInstellenProp,
}: AiToverknopProps) {
  const omgeving = useContext(AiToverknopContext);
  const magAiInstellen = magAiInstellenProp ?? omgeving.magAiInstellen;
  const kanOpVraagInstellen = magAiInstellen && (kanOpVraagInstellenProp ?? omgeving.kanOpVraagInstellen ?? false);
  const terugval = terugvalProp ?? omgeving.terugval?.(functie);
  const id = useId();
  const iconOnly = alleenIcoon || compact;
  const [open, setOpen] = useState(false);
  const [glinstert] = useState(magAiGlinsteren);
  const hover = useRef<number | null>(null);
  const wrapper = useRef<HTMLSpanElement>(null);
  const uitlegVak = useRef<HTMLSpanElement>(null);

  const heeftStappen = (stappen?.length ?? 0) > 0;
  const mislukt = stappen?.some((st) => st.status === "fout") ?? false;
  // Zodra een taak stappen meldt (en opnieuw bij een mislukking) staat de popover zelf open: de
  // gebruiker klikte, en ziet wat er gebeurt. Escape sluit hem; een nieuwe fase opent hem niet weer.
  const [stappenGesloten, setStappenGesloten] = useState(false);
  const stapStand = heeftStappen ? (mislukt ? "fout" : "bezig") : "";
  const [vorigeStapStand, setVorigeStapStand] = useState("");
  if (stapStand !== vorigeStapStand) {
    setVorigeStapStand(stapStand);
    if (stapStand !== "") setStappenGesloten(false);
  }
  const toonStappen = heeftStappen && !stappenGesloten;

  // De uitleg is breder dan een smalle knopkolom. Zonder correctie schuift hij op een telefoon of in
  // de rechterkolom van een tabel buiten het venster; dezelfde meting en verschuiving als `Begrip`.
  useLayoutEffect(() => {
    const el = uitlegVak.current;
    if (!(open || toonStappen) || !el) return;
    el.style.left = "0px";
    el.style.top = "";
    el.style.bottom = "";
    el.style.maxHeight = "";
    el.style.overflowY = "";
    el.dataset.boven = "";
    el.dataset.blad = "";
    el.dataset.scrolt = "";
    el.dataset.naast = "";
    el.style.paddingBottom = "";
    el.style.position = "";
    el.style.right = "";
    el.style.width = "";
    const marge = 16;
    const r = el.getBoundingClientRect();
    // PODIUMNEXT-1: de grens is het eerste omhullende element dat afknipt (het podium scrolt zelf), anders het venster.
    let grens = { left: 0, top: 0, right: document.documentElement.clientWidth || window.innerWidth, bottom: document.documentElement.clientHeight || window.innerHeight };
    for (let ouder = el.parentElement; ouder; ouder = ouder.parentElement) {
      const stijl = getComputedStyle(ouder);
      if (/(auto|scroll|hidden|clip)/.test(`${stijl.overflowX}${stijl.overflowY}`)) {
        const o = ouder.getBoundingClientRect();
        grens = { left: Math.max(grens.left, o.left), top: Math.max(grens.top, o.top), right: Math.min(grens.right, o.right), bottom: Math.min(grens.bottom, o.bottom) };
        break;
      }
    }
    // Vaste balken van de schil (statusbalk onder, kopband boven) liggen niet om de knop heen maar bedekken
    // wel het venster: hun rand telt ook als grens (grafische review PODIUMNEXT-1, popover onder de statusbalk).
    const knop = el.parentElement?.getBoundingClientRect();
    if (knop) {
      // De plakkende paginakop telt mee: de uitleg bedekt de pagina-acties niet als er onder de knop ruimte is (F-J).
      for (const balk of Array.from(document.querySelectorAll<HTMLElement>('[data-weergave="statusbalk"], [data-weergave="balk"], [data-paginakop]'))) {
        const b = balk.getBoundingClientRect();
        if (b.height === 0 || b.width === 0) continue;
        if (b.top >= knop.bottom) grens.bottom = Math.min(grens.bottom, b.top);
        else if (b.bottom <= knop.top) grens.top = Math.max(grens.top, b.bottom);
      }
    }
    // F-J (PODIUMNEXT-1): op een telefoon wordt de uitleg een blad onderaan over de volle breedte, boven de
    // statusbalk; de hoofdactie (AI instellen) staat vast onderaan het blad en is zonder scrollen te zien.
    const telefoon = typeof window.matchMedia === "function" && window.matchMedia("(max-width: 639.98px)").matches;
    if (telefoon) {
      const venster = document.documentElement.clientHeight || window.innerHeight;
      let onder = 8;
      for (const balk of Array.from(document.querySelectorAll<HTMLElement>('[data-weergave="statusbalk"]'))) {
        const b = balk.getBoundingClientRect();
        if (b.height > 0 && b.top < venster) onder = Math.max(onder, venster - b.top + 8);
      }
      el.dataset.blad = "ja";
      el.dataset.scrolt = "ja";
      el.style.position = "fixed";
      el.style.left = "8px";
      el.style.right = "8px";
      el.style.width = "auto";
      el.style.top = "auto";
      el.style.bottom = `${onder}px`;
      el.style.maxHeight = `${Math.floor(Math.min(venster * 0.7, venster - onder - 16))}px`;
      el.style.overflowY = "auto";
      return;
    }
    // R4-1: de uitleg blijft binnen het inhoudspaneel (de rand van het podium ligt 24 px binnen het scrollgebied).
    const zijMarge = 24;
    let schuif = 0;
    if (r.right > grens.right - zijMarge) schuif = grens.right - zijMarge - r.right;
    if (r.left + schuif < grens.left + marge) schuif = grens.left + marge - r.left;
    el.style.left = `${schuif}px`;
    if (!knop) return;
    // Kies de kant met de meeste echte ruimte; past de uitleg daar niet, dan wordt zij zo hoog als die ruimte en scrolt zij.
    const ruimteOnder = grens.bottom - marge - knop.bottom - 8;
    const ruimteBoven = knop.top - 8 - grens.top - marge;
    // R4-1: past de uitleg boven noch onder de knop, maar wel naast de knop (links ervan) binnen de hoogte van het
    // venster, dan komt zij daar te staan: alles zichtbaar zonder scrollen en de pagina-acties blijven vrij.
    const ouderVak = el.offsetParent instanceof HTMLElement ? el.offsetParent.getBoundingClientRect() : knop;
    if (r.height > ruimteOnder && r.height > ruimteBoven && r.height <= grens.bottom - grens.top - 2 * marge && knop.left - 8 - r.width >= grens.left + marge) {
      const bovenkant = Math.min(Math.max(knop.top + knop.height / 2 - r.height / 2, grens.top + marge), grens.bottom - marge - r.height);
      el.style.left = `${knop.left - 8 - r.width - ouderVak.left}px`;
      el.style.top = `${bovenkant - ouderVak.top}px`;
      el.dataset.naast = "ja";
      return;
    }
    const boven = r.height > ruimteOnder && ruimteBoven > ruimteOnder;
    if (boven) {
      el.style.top = "auto";
      el.style.bottom = "100%";
      el.dataset.boven = "ja";
    }
    const ruimte = Math.max(boven ? ruimteBoven : ruimteOnder, 120);
    if (r.height > ruimte) {
      el.style.maxHeight = `${Math.floor(ruimte)}px`;
      el.style.overflowY = "auto";
      // N7 (herstelronde 4): ook op een breed scherm blijven de acties zichtbaar als de uitleg scrolt.
      el.dataset.scrolt = "ja";
      // Zonder onderste opvulling plakt het actieblok echt tegen de onderrand; er schuift geen tekst onder door.
      el.style.paddingBottom = "0px";
    }
  }, [open, toonStappen]);

  useEffect(() => {
    if (hover.current !== null) {
      window.clearTimeout(hover.current);
      hover.current = null;
    }
    // Bij een nieuwe toestand blijft een open toelichting staan en toont zij de nieuwe tekst; tijdens
    // een taak is er geen toelichting (`heeftUitleg`), en een klik op een werkende knop sluit haar al.
    return () => {
      if (hover.current !== null) window.clearTimeout(hover.current);
    };
  }, [toestand]);


  const kan = isUitvoerbaar(toestand) || (toestand === "niet_ingesteld" && kanOpVraagInstellen);
  // Tijdens een taak is er geen toelichting; in elke andere toestand wel, ook als de knop werkt:
  // dan noemt hij wat AI doet en waar de gegevens heen gaan (FO §4.2.3, §12.2 rij Ingeschakeld).
  const heeftUitleg = toestand !== "bezig";
  const uitlegTekst = uitleg ?? standaardUitleg(toestand, watAiDoet);
  const link = linkTekst(toestand, magAiInstellen);
  const reden = redenblok(toestand, magAiInstellen);

  function toonNaVertraging() {
    if (!heeftUitleg) return;
    if (hover.current !== null) window.clearTimeout(hover.current);
    hover.current = window.setTimeout(() => setOpen(true), 300);
  }

  function verbergNaVertraging() {
    if (hover.current !== null) {
      window.clearTimeout(hover.current);
      hover.current = null;
    }
    // De muis mag van de knop naar de uitleg bewegen; sluit daarom pas als hij beide verlaat.
    hover.current = window.setTimeout(() => {
      const binnen = wrapper.current?.matches(":hover") ?? false;
      if (!binnen) setOpen(false);
    }, 150);
  }

  const statusIcoon =
    toestand === "bezig" ? (
      <Loader2 size={18} className="motion-safe:animate-spin" />
    ) : toestand === "limiet_bereikt" ? (
      <Clock size={18} />
    ) : toestand === "offline" ? (
      <CloudOff size={18} />
    ) : toestand === "fout" || toestand === "hulp_nodig" ? (
      <AlertTriangle size={18} />
    ) : (
      <WandSparkles size={18} />
    );

  const tekst =
    toestand === "bezig"
      ? "AI werkt…"
      : toestand === "limiet_bereikt"
        ? "Limiet bereikt"
        : label;

  // Paars (besluit AI-KLEUR-1): gevuld zolang AI hier aan staat (ook tijdens een taak), licht
  // getint met een gestippelde rand als AI niet kan. De kleuren komen per thema uit `tokens.css`
  // (`--ai-*`), zodat donker, hoog contrast en Windows Hoog contrast blijven werken.
  // AI-KNOP-4: een werkende knop krijgt een diagonaal verloop, een zachte gloed en een glinsterpunt;
  // een uitgeschakelde knop blijft rustig (geen gloed, geen beweging), met slotje en uitleg.
  // Herstelronde 4 (R4-6): alleen gevuld als AI hier echt werkt. Staat AI nog niet ingesteld, dan blijft de knop
  // in de uit-stijl (gestippeld, slotje), ook al opent een klik het instelvenster.
  const aiAan = isUitvoerbaar(toestand) || toestand === "bezig";
  const knopklasse = aiAan
    ? "border-(--ai-vlak) bg-(--ai-vlak) bg-[linear-gradient(135deg,var(--ai-vlak),var(--ai-vlak-verloop))] text-(--ai-tekst) shadow-[0_0_0_1px_var(--ai-gloed),0_4px_14px_0_var(--ai-gloed)] hover:border-(--ai-vlak-hover) hover:bg-(--ai-vlak-hover) hover:bg-none"
    : "border-dashed border-(--ai-uit-rand) bg-(--ai-uit-vlak) text-(--ai-uit-tekst) hover:bg-(--ai-uit-vlak-hover)";

  const uitlegId = `${id}-uitleg`;

  return (
    <span
      ref={wrapper}
      className="relative inline-flex flex-wrap items-center gap-2 print:hidden"
      data-functie={functie}
      onPointerEnter={toonNaVertraging}
      onPointerLeave={verbergNaVertraging}
    >
      <button
        type="button"
        aria-disabled={!kan}
        data-ai-aan={aiAan ? "" : undefined}
        data-open={open ? "ja" : undefined}
        aria-expanded={!kan && heeftUitleg ? open : undefined}
        aria-describedby={open ? uitlegId : undefined}
        aria-label={iconOnly ? `${label} (${watAiDoet})` : undefined}
        className={`ai-toverknop relative inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-md border px-3 text-title-md transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--ai-focus) ${
          iconOnly ? "min-w-11 px-1.5" : ""
        } ${kan ? "" : "cursor-default"} ${knopklasse} data-[open=ja]:ring-2 data-[open=ja]:ring-(--ai-focus) data-[open=ja]:ring-offset-2 data-[open=ja]:ring-offset-surface-container-lowest`}
        onClick={() => {
          if (kan) {
            setOpen(false);
            onStart();
          } else if (heeftUitleg) {
            // De uitleg opent bij aanwijzen, bij focus en bij klik; sluiten doet Escape of
            // wegbewegen (WCAG 2.1 SC 1.4.13).
            setOpen(true);
          }
        }}
        onFocus={() => {
          if (heeftUitleg) setOpen(true);
        }}
        onBlur={(e) => {
          if (!wrapper.current?.contains(e.relatedTarget as Node | null)) setOpen(false);
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape" && (open || toonStappen)) {
            e.stopPropagation();
            setStappenGesloten(true);
            setOpen(false);
          }
        }}
      >
        <span aria-hidden="true" className="inline-flex shrink-0 items-center gap-1">
          {statusIcoon}
          {aiAan ? null : <Lock size={14} />}
        </span>
        {iconOnly ? null : <span>{tekst}</span>}
        {kan ? (
          // Het glinsterpunt rechtsboven, binnen de rand van de knop zodat een ouder met overflow het
          // niet afknipt (TK-1): alleen op een werkende knop (AI-KNOP-4).
          <span
            aria-hidden="true"
            data-ai-glinster={glinstert ? "speelt" : "stil"}
            data-im-rol="decoratief"
            className={`${glinstert ? "anim-ai-glinster " : ""}pointer-events-none absolute right-0.5 top-0.5 inline-flex h-2.5 w-2.5 items-center justify-center text-(--ai-vlak)`}
          >
            <svg viewBox="0 0 16 16" width="10" height="10" className="drop-shadow-[0_0_2px_var(--ai-gloed)]">
              <path fill="currentColor" stroke="var(--ai-glinster)" strokeWidth="1" d="M8 0.8 9.6 6.4 15.2 8 9.6 9.6 8 15.2 6.4 9.6 0.8 8 6.4 6.4Z" />
            </svg>
          </span>
        ) : null}
      </button>
      {toestand === "bezig" && onStop ? (
        <button
          type="button"
          className="inline-flex min-h-11 items-center rounded-md px-2 text-body-md text-on-surface-variant underline underline-offset-2 hover:text-on-surface"
          onClick={onStop}
        >
          Stoppen
        </button>
      ) : null}
      {toonStappen ? (
        <span
          id={uitlegId}
          ref={uitlegVak}
          role="status"
          aria-live="polite"
          data-ai-stappen=""
          // In de stroom van de pagina (geen zwevend vlak): de voortgang krijgt eigen ruimte in de kaart en
          // valt niet over de kop of knop van de volgende kaart (NEW-2).
          className="block w-80 max-w-full basis-full rounded-lg border border-status-aandacht-rand bg-status-aandacht-vlak p-3 text-body-md text-status-aandacht-tekst shadow-lg"
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              e.stopPropagation();
              setStappenGesloten(true);
              setOpen(false);
            }
          }}
        >
          <span className="block font-semibold">
            {stappenTitel ?? (mislukt ? "AI kon niet doorgaan" : "AI voert uit")}
          </span>
          <ul className="mt-2 space-y-1">
            {stappen?.map((st) => (
              <li key={st.sleutel} data-stap={st.sleutel} data-status={st.status}>
                <span
                  className={`flex items-center gap-2 ${
                    st.status === "fout"
                      ? "font-semibold text-status-kritiek-tekst"
                      : st.status === "bezig"
                        ? "font-semibold"
                        : st.status === "wacht"
                          ? "opacity-75"
                          : ""
                  }`}
                >
                  <span aria-hidden="true" className="inline-flex h-4 w-4 shrink-0 items-center justify-center font-semibold leading-none">
                    {st.status === "klaar" ? (
                      <span className="text-status-succes-tekst">{AI_STAP_KLAAR_TEKEN}</span>
                    ) : st.status === "fout" ? (
                      <X size={16} strokeWidth={3} />
                    ) : (
                      "-"
                    )}
                  </span>
                  <span className="min-w-0 flex-1">{st.label}</span>
                  {st.status === "bezig" ? (
                    <Loader2 size={14} aria-hidden="true" className="shrink-0 motion-safe:animate-spin" />
                  ) : null}
                  <span className="sr-only">
                    {st.status === "klaar" ? "klaar" : st.status === "bezig" ? "bezig" : st.status === "fout" ? "mislukt" : "nog niet begonnen"}
                  </span>
                </span>
                {st.status === "fout" && st.toelichting ? (
                  <span className="mt-0.5 block pl-6 text-body-sm text-status-kritiek-tekst">{st.toelichting}</span>
                ) : null}
              </li>
            ))}
          </ul>
          {!mislukt ? (
            <span
              role="progressbar"
              aria-label={voortgangLabel}
              aria-valuemin={0}
              aria-valuemax={stappen?.length ?? 0}
              aria-valuenow={stappen?.filter((st) => st.status === "klaar").length ?? 0}
              className="mt-3 block h-1.5 overflow-hidden rounded-full bg-status-aandacht-rand"
            >
              <span
                className="voortgang-vulling-aandacht block h-full w-full origin-left rounded-full transition-transform duration-300 motion-reduce:transition-none"
                style={{
                  transform: `scaleX(${(stappen?.filter((st) => st.status === "klaar").length ?? 0) / (stappen?.length || 1)})`,
                }}
              />
            </span>
          ) : null}
        </span>
      ) : heeftUitleg && open ? (
        <span
          id={uitlegId}
          ref={uitlegVak}
          role={kan ? undefined : "status"}
          aria-live={kan ? undefined : "polite"}
          data-ai-uitleg=""
          className="group absolute left-0 top-full z-20 mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-lg border data-[blad=ja]:z-50 data-[blad=ja]:mt-0 data-[blad=ja]:max-w-none data-[blad=ja]:pb-0 data-[blad=ja]:shadow-2xl border-t-[3px] border-outline-variant border-t-(--ai-vlak) bg-surface-container-lowest p-4 text-body-md text-on-surface shadow-lg data-[boven=ja]:mt-0 data-[naast=ja]:mt-0 data-[boven=ja]:mb-2"
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              e.stopPropagation();
              setOpen(false);
            }
          }}
        >
          {/* AI-KNOP-4 (Stitch `ai-knop-02-magie-en-popover-licht`): eerst wat AI hier kan, ook als
              de knop niet werkt, zodat de gebruiker leert wat hij mist; daarna waarom en wat te doen. */}
          <span className="flex items-center gap-2 text-title-md font-semibold">
            <span aria-hidden="true" className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-(--ai-uit-vlak) text-(--ai-uit-tekst)">
              <Sparkles size={16} />
            </span>
            Wat AI hier kan doen
          </span>
          <span className="mt-2 block">{zin(watAiDoet)}</span>
          <ul className="mt-2 space-y-1 text-body-sm">
            <li className="flex gap-2">
              <Check aria-hidden="true" size={16} className="mt-0.5 shrink-0 text-(--ai-uit-tekst)" />
              <span>U krijgt een voorstel: overnemen, aanpassen of afwijzen.</span>
            </li>
            {terugval ? (
              <li className="flex gap-2">
                <Check aria-hidden="true" size={16} className="mt-0.5 shrink-0 text-(--ai-uit-tekst)" />
                <span>{/^zonder ai\b/i.test(terugval) ? terugval : `Zonder AI: ${terugval}`}</span>
              </li>
            ) : null}
          </ul>
          <span className="mt-3 flex gap-2 rounded-md bg-status-info-vlak p-2 text-body-sm text-status-info-tekst">
            <ShieldCheck aria-hidden="true" size={16} className="mt-0.5 shrink-0" />
            <span>U beslist: niets wordt geboekt of verstuurd zonder uw akkoord.</span>
          </span>
          {kan ? (
            <>
              {uitleg !== undefined ? (
                <span className="mt-2 flex gap-2 text-body-sm text-on-surface-variant">
                  <MapPin aria-hidden="true" size={16} className="mt-0.5 shrink-0" />
                  <span>{uitleg}</span>
                </span>
              ) : bestemming ? (
                <span className="mt-2 flex gap-2 text-body-sm text-on-surface-variant">
                  <MapPin aria-hidden="true" size={16} className="mt-0.5 shrink-0" />
                  <span>{`Bestemming: ${bestemmingTekst(bestemming)}.`}</span>
                </span>
              ) : null}
            </>
          ) : (
            <span
              data-ai-reden={toestand}
              className="mt-3 flex gap-2 rounded-md border border-outline-variant bg-surface-container-low p-2 text-body-sm"
            >
              <span aria-hidden="true" className="mt-0.5 shrink-0 text-(--ai-uit-tekst)">
                {reden ? reden.icoon : <AlertTriangle size={18} />}
              </span>
              <span>
                {reden ? <span className="block font-semibold">{reden.titel}</span> : null}
                <span className="block">{reden ? reden.tekst : uitlegTekst}</span>
              </span>
            </span>
          )}
          {voortgang ? (
            <span className="mt-3 block">
              <Voortgangsbalk label={`Voortgang van ${label}`} percentage={voortgang.percentage} waardetekst={voortgang.tekst} />
              {voortgang.tekst ? <span className="mt-1 block text-body-sm text-on-surface-variant">{voortgang.tekst}</span> : null}
            </span>
          ) : null}
          {gebruikteGegevens && gebruikteGegevens.length > 0 ? (
            <span className="mt-3 block border-t border-outline-variant pt-2">
              <span className="block text-body-sm font-semibold">Gebruikte gegevens</span>
              <ul className="mt-1 list-disc pl-5 text-body-sm text-on-surface-variant">
                {gebruikteGegevens.map((gegeven) => (
                  <li key={gegeven}>{gegeven}</li>
                ))}
              </ul>
            </span>
          ) : null}
          {/* F-J/N7 (PODIUMNEXT-1): de acties (AI instellen, assistent) vormen één blok dat onderaan vast blijft
              staan zodra de uitleg scrolt, op de telefoon (blad) én op een breed scherm; dezelfde inhoud op elke breedte. */}
          <span
            data-ai-acties=""
            className="block group-data-[scrolt=ja]:sticky group-data-[scrolt=ja]:bottom-0 group-data-[scrolt=ja]:-mx-4 group-data-[scrolt=ja]:bg-surface-container-lowest group-data-[scrolt=ja]:px-4 group-data-[scrolt=ja]:pb-3 group-data-[scrolt=ja]:shadow-[0_-8px_12px_-6px_var(--color-surface-container-lowest)]"
          >
          {link ? (
            <a
              href={aiCentrumHref}
              className={
                !kan && reden
                  ? "mt-3 flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-(--ai-vlak) px-3 text-label-lg text-(--ai-tekst) hover:bg-(--ai-vlak-hover) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--ai-focus)"
                  : "mt-2 inline-flex min-h-11 items-center text-body-md text-primary underline underline-offset-2"
              }
              onClick={(e) => {
                setOpen(false);
                const actie = onNaarAiCentrum ?? (toestand === "niet_ingesteld" && magAiInstellen ? omgeving.onAiInstellen : undefined);
                if (actie) {
                  e.preventDefault();
                  actie();
                }
              }}
            >
              {link}
              {!kan && reden ? <ArrowRight aria-hidden="true" size={16} /> : null}
            </a>
          ) : null}
          {omgeving.onVraagAssistent ? (
            <a
              href={omgeving.assistentHref ?? "#/assistent"}
              data-ai-assistent=""
              className="mt-2 flex min-h-11 items-center gap-2 border-t border-outline-variant pt-2 text-body-md text-(--ai-uit-tekst) underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--ai-focus)"
              onClick={(e) => {
                e.preventDefault();
                setOpen(false);
                omgeving.onVraagAssistent?.(functie, watAiDoet);
              }}
            >
              <MessageCircleQuestion aria-hidden="true" size={16} className="shrink-0" />
              Vraag de assistent hierover
            </a>
          ) : null}
          </span>
        </span>
      ) : null}
      <span className="sr-only" aria-live="polite">
        {toestand === "voorstel_klaar" ? "Voorstel van AI klaar. Kies overnemen, aanpassen of afwijzen." : ""}
        {toestand === "hulp_nodig" ? "Dit voorstel heeft hulp nodig." : ""}
      </span>
    </span>
  );
}

/**
 * Het voorstelvlak dat naast de knop verschijnt (FO §12.2, rij *Voorstel klaar* en *Hulp nodig*).
 * De knoppen *Overnemen*, *Aanpassen* en *Afwijzen* staan er bewust in: een voorstel komt nooit
 * stilzwijgend in de boeking (I6).
 */
export interface AiVoorstelProps {
  toestand: "voorstel_klaar" | "hulp_nodig";
  children: ReactNode;
  reden?: string;
  onOvernemen?: () => void;
  onAanpassen?: () => void;
  onAfwijzen?: () => void;
  /** Bij *Hulp nodig*: het vlak sluiten (de uitkomst wordt dan als hulp nodig vastgelegd). */
  onSluiten?: () => void;
  /** Herkomst onder het voorstel, bijvoorbeeld "Lokaal model · gemma4:e4b". */
  herkomst?: string;
  /** De kop; standaard "Voorstel van AI" (een uitleg heet "Uitleg van AI"). */
  titel?: string;
  /** De tekst op de knop om over te nemen; standaard "Overnemen". */
  overnemenLabel?: string;
  /** De tekst op de knop om af te wijzen; standaard "Afwijzen". */
  afwijzenLabel?: string;
}

export function AiVoorstel({
  toestand,
  children,
  reden,
  onOvernemen,
  onAanpassen,
  onAfwijzen,
  onSluiten,
  herkomst,
  titel = "Voorstel van AI",
  overnemenLabel = "Overnemen",
  afwijzenLabel = "Afwijzen",
}: AiVoorstelProps) {
  const hulp = toestand === "hulp_nodig";
  return (
    <div
      className={`rounded-lg border p-3 text-body-md ${
        hulp
          ? "border-status-aandacht-rand bg-status-aandacht-vlak text-status-aandacht-tekst"
          : "border-status-info-rand bg-status-info-vlak text-status-info-tekst"
      }`}
    >
      <p className="flex items-center gap-2 font-semibold">
        <span aria-hidden="true" className="inline-flex">
          {hulp ? <AlertTriangle size={16} /> : <WandSparkles size={16} />}
        </span>
        {hulp ? "Hulp nodig" : titel}
      </p>
      {reden ? <p className="mt-1">{reden}</p> : null}
      <div className="mt-2 text-on-surface">{children}</div>
      {herkomst ? <p className="mt-2 text-body-sm text-on-surface-variant">{herkomst}</p> : null}
      {hulp && onSluiten ? (
        <div className="mt-3">
          <button
            type="button"
            className="inline-flex min-h-11 items-center rounded-md border border-outline bg-surface-container-lowest px-3 text-label-md text-primary"
            onClick={onSluiten}
          >
            Sluiten
          </button>
        </div>
      ) : null}
      {!hulp ? (
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            className="inline-flex min-h-11 items-center rounded-md bg-primary px-3 text-label-md text-on-primary"
            onClick={onOvernemen}
          >
            {overnemenLabel}
          </button>
          {onAanpassen ? (
            <button
              type="button"
              className="inline-flex min-h-11 items-center rounded-md border border-outline bg-surface-container-lowest px-3 text-label-md text-primary"
              onClick={onAanpassen}
            >
              Aanpassen
            </button>
          ) : null}
          <button
            type="button"
            className="inline-flex min-h-11 items-center rounded-md px-3 text-label-md text-primary underline underline-offset-2"
            onClick={onAfwijzen}
          >
            {afwijzenLabel}
          </button>
        </div>
      ) : null}
    </div>
  );
}

/** Alle toestanden, in de volgorde van het ontwerp; handig voor het componentblad en de tests. */
export const AI_KNOPTOESTANDEN = TOESTANDEN;
