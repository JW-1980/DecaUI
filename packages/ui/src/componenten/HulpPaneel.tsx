import * as RadixDialog from "@radix-ui/react-dialog";
import { Deklaag } from "./Deklaag";
import { BookOpen, ChevronDown, ThumbsDown, ThumbsUp, X } from "lucide-react";
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { createPortal } from "react-dom";
import { Tip, focusZonderTip } from "../animaties/premium";
import { isModaleDialoogOpen, vindActieveModaleDialoog } from "./Dialoog";
import { Knop } from "./Knop";
import { SchermhulpUitleg, type SchermhulpLader, type Schermhulpinhoud } from "./Schermhulp";
import { Statuslabel, type Toon } from "./Status";
import { useSchaalMedia } from "../schaalMedia";

function isSchermhulpLader(waarde: Schermhulpinhoud | SchermhulpLader): waarde is SchermhulpLader {
  return "laad" in waarde && typeof waarde.laad === "function";
}

function isZichtbaarElement(el: HTMLElement | null | undefined): el is HTMLElement {
  if (!el || !el.isConnected) return false;
  let huidig: HTMLElement | null = el;
  while (huidig) {
    if (huidig.hidden) return false;
    if (typeof window !== "undefined" && typeof window.getComputedStyle === "function") {
      const stijl = window.getComputedStyle(huidig);
      if (stijl.display === "none" || stijl.visibility === "hidden") return false;
    }
    huidig = huidig.parentElement;
  }
  return true;
}

export type HulpWeergave = "zwevend" | "ingebed" | "modaal";

/** Een andere hulppagina onder "Gerelateerd" (FO hulpfunctie §4.2: hoogstens drie). */
export interface HulpGerelateerd {
  id: string;
  titel: string;
  onOpen: () => void;
}

/**
 * "Was deze uitleg nuttig?" (FO hulpfunctie §7). Het paneel toont de vraag, bij "Nee" de redenen en daarna
 * een bedankje; de aanroeper bewaart de keuze (lokaal, nooit naar een server zonder besluit).
 */
export interface HulpTerugkoppeling {
  vraag: string;
  jaLabel: string;
  neeLabel: string;
  /** Vraag na "Nee", met de keuzes; zonder redenen volgt direct het bedankje. */
  redenVraag: string;
  redenen: readonly { waarde: string; label: string }[];
  bedankt: string;
  /** Wordt één keer per antwoord aangeroepen: bij "Ja" zonder reden, bij "Nee" met de gekozen reden. */
  onGeef: (nuttig: boolean, reden?: string) => void;
}

/** Wat het paneel over de tekst zelf zegt: versie, datum en status (FO hulpfunctie §3.3, §10). */
export interface HulpMeta {
  /** Bijvoorbeeld "Versie 1 · bijgewerkt 30-11-2026". */
  tekst: string;
  /** Bijvoorbeeld "Nog niet gecontroleerd" met toon `aandacht`. */
  status?: { label: string; toon: Toon };
}

export interface HulpPaneelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  titel: string;
  /** De korte uitleg: wat doet dit scherm, wat moet de gebruiker doen. Weglaten als `inhoud` is gegeven. */
  kort?: string;
  /** De uitgebreide uitleg, alinea voor alinea; pas zichtbaar na "Meer uitleg". Weglaten als `inhoud` is gegeven. */
  uitgebreid?: readonly string[];
  /**
   * Dezelfde inhoud als `Schermhulp` (kort, velden, regels, let op): één tekstbron voor web, desktop en
   * mobiel (AUD-ONTWERP-2). Heeft voorrang op `kort` en `uitgebreid`; `zoekbaar` en `beginBijAlinea`
   * gelden dan niet; de bronnen van de inhoud komen niet in de DOM (HULP-5).
   */
  inhoud?: Schermhulpinhoud | SchermhulpLader;
  /** Kopniveau van de tussenkopjes bij `inhoud` (standaard 3: de titel van het paneel is de kop erboven). */
  kopVelden?: string;
  kopRegels?: string;
  kopLetOp?: string;
  sluitLabel?: string;
  meerLabel?: string;
  minderLabel?: string;
  /** Regel onder de titel, bijvoorbeeld "Uitleg over deze pagina". */
  ondertitel?: string;
  /** Element dat de focus terugkrijgt bij sluiten; meestal de knop die het paneel opende. */
  terugNaar?: RefObject<HTMLElement | null>;
  /** Toont een zoekveld dat de lange uitleg filtert. */
  zoekbaar?: boolean;
  zoekLabel?: string;
  geenResultaat?: string;
  /** Opent de lange uitleg meteen en scrolt naar deze alinea (1-gebaseerd). */
  beginBijAlinea?: number;
  /** Versie, datum en status van deze tekst, onder de korte uitleg. */
  meta?: HulpMeta;
  /** Hoogstens drie verwante hulppagina's; meer worden niet getoond. */
  gerelateerd?: readonly HulpGerelateerd[];
  gerelateerdLabel?: string;
  /** De vraag "Was deze uitleg nuttig?"; zonder deze prop geen vraag. */
  terugkoppeling?: HulpTerugkoppeling;
  /**
   * Hoe het paneel verschijnt:
   * - `zwevend` (standaard): vast rechts in een portal (vanaf 768 px niet-modaal, onder 768 px modaal).
   * - `ingebed`: vanaf 768 px als ingebedde zijkolom onder de bovenbalk (BOVENBALK-KNOPPEN-1); onder 768 px modaal.
   * - `modaal`: zwevend hulpblad op `z-[55]` boven een open `WizardVenster` of modale `Dialoog`, waarbij `Escape` eerst alleen de hulp sluit.
   */
  weergave?: HulpWeergave;
  /** Maakt het ingebedde paneel onbereikbaar wanneer een uitschuifmenu of lade ervoor ligt. */
  inert?: boolean;
}

/**
 * Contextueel hulppaneel. Vanaf 768 px in de schil een ingebedde zijkolom onder de bovenbalk (zodat alle
 * knoppen in de bovenbalk vrij blijven); onder 768 px modaal; binnen een open wizard of dialoog een `z-[55]`
 * hulpblad dat met `Escape` als eerste sluit.
 * De eerste laag is kort; "Meer uitleg" ontsluit de uitgebreide tekst (progressive disclosure).
 * Bronnen en citaten staan bewust niet in dit component of in de inhoud: het paneel heeft er geen prop
 * voor (HULP-5, C-P10). De bronnen staan intern in `docs/hulp-bronnen/` en komen niet in de DOM.
 */
export function HulpPaneel({
  open,
  onOpenChange,
  titel,
  kort: kortProp,
  uitgebreid = [],
  inhoud: ruweInhoud,
  kopVelden = "Wat vult u hier in?",
  kopRegels = "Welke regels gelden?",
  kopLetOp = "Let op",
  sluitLabel = "Uitleg sluiten",
  meerLabel = "Meer uitleg",
  minderLabel = "Minder uitleg",
  ondertitel,
  terugNaar,
  zoekbaar = false,
  zoekLabel = "Zoeken in de uitleg",
  geenResultaat = "Geen uitleg gevonden.",
  beginBijAlinea,
  meta,
  gerelateerd = [],
  gerelateerdLabel = "Gerelateerd",
  terugkoppeling,
  weergave = "zwevend",
  inert = false,
}: HulpPaneelProps) {
  const vanaf80Rem = useSchaalMedia(80);
  // PODIUMNEXT-ONDERBALK-1 (review ON-N8): bewust 48rem; dit gaat over de hulp als modaal blad op een telefoon,
  // niet over de navigatie, en staat los van het onderbalk-breekpunt (64rem).
  const vanaf48Rem = useSchaalMedia(48);
  const directeInhoud = ruweInhoud ? (isSchermhulpLader(ruweInhoud) ? ruweInhoud.nu?.() : ruweInhoud) : undefined;
  const [geladenInhoud, setGeladenInhoud] = useState<{ bron: SchermhulpLader; waarde: Schermhulpinhoud } | null>(null);
  const inhoud = directeInhoud ?? (geladenInhoud && geladenInhoud.bron === ruweInhoud ? geladenInhoud.waarde : undefined);
  useEffect(() => {
    if (!open || !ruweInhoud || !isSchermhulpLader(ruweInhoud) || ruweInhoud.nu?.()) return;
    let actief = true;
    void ruweInhoud.laad().then((res) => {
      if (actief && res) setGeladenInhoud({ bron: ruweInhoud, waarde: res });
    });
    return () => {
      actief = false;
    };
  }, [open, ruweInhoud]);
  const kort = inhoud?.kort ?? kortProp ?? "";
  const heeftUitleg = inhoud
    ? (inhoud.velden?.length ?? 0) > 0 || (inhoud.regels?.length ?? 0) > 0 || (inhoud.letOp?.length ?? 0) > 0
    : true;
  // De handmatige keuze (Meer/Minder) geldt voor het anker waarbij zij is gemaakt; een nieuw anker
  // (bijvoorbeeld "Meer uitleg" bij een ander veld) opent de lange uitleg dus opnieuw.
  const [handmatig, setHandmatig] = useState<{ meer: boolean; anker: number | undefined } | null>(null);
  const meerHandmatig = handmatig && handmatig.anker === beginBijAlinea ? handmatig.meer : null;
  const setMeerHandmatig = useCallback(
    (waarde: boolean | null) =>
      setHandmatig(waarde === null ? null : { meer: waarde, anker: beginBijAlinea }),
    [beginBijAlinea],
  );
  const [zoek, setZoek] = useState("");
  const titelId = useId();
  const beschrijvingId = useId();
  const zoekId = useId();
  const alineas = useRef<(HTMLParagraphElement | null)[]>([]);
  const beginTimer = useRef<number | null>(null);
  const paneelRef = useRef<HTMLElement | null>(null);
  const sluitKnopRef = useRef<HTMLButtonElement | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const vorigOpen = useRef(false);
  const meer = meerHandmatig ?? (open && beginBijAlinea !== undefined && beginBijAlinea > 0);

  useLayoutEffect(() => {
    if (open && !vorigOpen.current && typeof document !== "undefined") {
      openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    }
    vorigOpen.current = open;
  }, [open]);

  const herstelFocus = useCallback(() => {
    if (weergave === "modaal") {
      const actiefModaal = vindActieveModaleDialoog(paneelRef.current);
      if (actiefModaal) {
        if (isZichtbaarElement(openerRef.current) && actiefModaal.contains(openerRef.current)) {
          focusZonderTip(openerRef.current);
          return;
        }
        const eersteKnop = actiefModaal.querySelector<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        focusZonderTip(eersteKnop ?? actiefModaal);
        return;
      }
    }
    if (weergave !== "modaal" && isZichtbaarElement(terugNaar?.current)) {
      focusZonderTip(terugNaar.current);
      return;
    }
    if (isZichtbaarElement(openerRef.current)) {
      focusZonderTip(openerRef.current);
      return;
    }
    if (isZichtbaarElement(terugNaar?.current)) {
      focusZonderTip(terugNaar.current);
      return;
    }
    const hoofd = typeof document !== "undefined" ? document.getElementById("hoofdinhoud") : null;
    hoofd?.focus();
  }, [terugNaar, weergave]);

  const wijzigOpen = useCallback(
    (nieuw: boolean) => {
      if (!nieuw) setMeerHandmatig(null);
      onOpenChange(nieuw);
    },
    [onOpenChange, setMeerHandmatig],
  );

  const sluitMetFocus = useCallback(() => {
    wijzigOpen(false);
    requestAnimationFrame(() => herstelFocus());
  }, [herstelFocus, wijzigOpen]);

  useEffect(() => {
    if (open && beginBijAlinea !== undefined && beginBijAlinea > 0) {
      if (beginTimer.current !== null) window.clearTimeout(beginTimer.current);
      beginTimer.current = window.setTimeout(() => {
        const doel = alineas.current[beginBijAlinea - 1];
        doel?.scrollIntoView?.({ block: "start" });
        doel?.focus?.({ preventScroll: true });
      }, 0);
    }
    return () => {
      if (beginTimer.current !== null) window.clearTimeout(beginTimer.current);
    };
  }, [open, beginBijAlinea]);

  const isIngebed = weergave === "ingebed" && vanaf80Rem;
  const isModaalBlad = weergave === "modaal";
  const gebruiktEigenDialoog = isIngebed || isModaalBlad;
  const mobielModaal = !gebruiktEigenDialoog && !vanaf48Rem;

  // Onder 768 px verbergt Radix `hideOthers` `#hoofdinhoud`, maar slaat `header[data-weergave="balk"]`
  // zelf over wanneer daarin een lege `aria-live`-statusstaat hangt. Zet `aria-hidden="true"` en `inert`
  // op de bovenbalk zodra het mobiele modale hulppaneel focus heeft genomen.
  useEffect(() => {
    if (!open || !mobielModaal || typeof document === "undefined") return;
    const balk = document.querySelector<HTMLElement>('header[data-weergave="balk"]');
    if (!balk) return;
    const hadAriaHidden = balk.getAttribute("aria-hidden");
    const hadInert = balk.inert;
    const frame = requestAnimationFrame(() => {
      if (balk.contains(document.activeElement)) {
        (document.activeElement as HTMLElement | null)?.blur?.();
      }
      balk.setAttribute("aria-hidden", "true");
      balk.inert = true;
    });
    return () => {
      cancelAnimationFrame(frame);
      if (hadAriaHidden === null) balk.removeAttribute("aria-hidden");
      else balk.setAttribute("aria-hidden", hadAriaHidden);
      balk.inert = hadInert;
    };
  }, [open, mobielModaal]);

  // Focus bij openen naar de sluitknop van het ingebedde paneel of het modale hulpblad.
  useEffect(() => {
    if (!open || !gebruiktEigenDialoog) return;
    if (beginBijAlinea !== undefined && beginBijAlinea > 0) return;
    const frame = requestAnimationFrame(() => {
      focusZonderTip(sluitKnopRef.current, { preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [open, gebruiktEigenDialoog, beginBijAlinea]);

  // Escape-afhandeling:
  // - bij `modaal` (`z-[55]` boven een wizard/dialoog): in de capture-fase op `document`, zodat Escape
  //   vóór `WizardVenster` en `Dialoog` stopt en alleen de hulp sluit;
  // - bij `ingebed` (`>= 768px` in de schil): in de bubble-fase wanneer geen modale dialoog of menu open staat.
  useEffect(() => {
    if (!open || !gebruiktEigenDialoog) return;
    if (isModaalBlad) {
      const bijCaptureEscape = (e: globalThis.KeyboardEvent) => {
        if (e.key !== "Escape" || e.defaultPrevented) return;
        if (document.querySelector('[role="tooltip"]')) return;
        e.preventDefault();
        e.stopPropagation();
        sluitMetFocus();
      };
      window.addEventListener("keydown", bijCaptureEscape, true);
      return () => window.removeEventListener("keydown", bijCaptureEscape, true);
    }
    const bijBubbleEscape = (e: globalThis.KeyboardEvent) => {
      if (e.key !== "Escape" || e.defaultPrevented) return;
      if (isModaleDialoogOpen(paneelRef.current) || document.querySelector('[role="menu"]')) return;
      e.preventDefault();
      sluitMetFocus();
    };
    document.addEventListener("keydown", bijBubbleEscape);
    return () => document.removeEventListener("keydown", bijBubbleEscape);
  }, [open, gebruiktEigenDialoog, isModaalBlad, sluitMetFocus]);

  // Meet voor het `z-[55]` hulpblad de kop en voet van het actieve modale venster (`WizardVenster` / `Dialoog`),
  // zodat `Annuleren`, `Vorige`, `Volgende` en de sluitknop van het venster altijd vrij en bereikbaar blijven.
  const [modaalStatus, setModaalStatus] = useState<{
    doel: HTMLElement | null;
    top: number;
    maxHeight: number;
  }>({
    doel: null,
    top: 68,
    maxHeight: 420,
  });

  useLayoutEffect(() => {
    if (!open || !isModaalBlad || typeof document === "undefined") {
      return;
    }
    const meet = () => {
      const host = vindActieveModaleDialoog(paneelRef.current);
      if (!host) {
        const h = typeof window !== "undefined" ? window.innerHeight : 768;
        setModaalStatus({ doel: document.body, top: 64, maxHeight: Math.max(200, h - 152) });
        return;
      }
      const hostRect = host.getBoundingClientRect();
      if (hostRect.height <= 0) {
        setModaalStatus({ doel: host, top: 68, maxHeight: 420 });
        return;
      }
      const inhoudEl = host.querySelector<HTMLElement>("[data-wizard-inhoud]");
      const voetEl = host.querySelector<HTMLElement>("[data-wizard-voet], [data-dialoog-voet]");
      const eersteKind = host.firstElementChild instanceof HTMLElement ? host.firstElementChild : null;
      const boven = inhoudEl
        ? Math.max(8, inhoudEl.getBoundingClientRect().top - hostRect.top + 8)
        : eersteKind && eersteKind !== paneelRef.current
          ? Math.max(8, eersteKind.getBoundingClientRect().bottom - hostRect.top + 8)
          : 64;
      const onderGrens = voetEl
        ? voetEl.getBoundingClientRect().top - hostRect.top - 8
        : hostRect.height - 16;
      setModaalStatus({
        doel: host,
        top: boven,
        maxHeight: Math.max(160, onderGrens - boven),
      });
    };
    meet();
    const waarnemer = new MutationObserver(() => meet());
    waarnemer.observe(document.body, { childList: true });
    window.addEventListener("focusScope.autoFocusOnMount", meet, true);
    window.addEventListener("resize", meet);
    return () => {
      waarnemer.disconnect();
      window.removeEventListener("focusScope.autoFocusOnMount", meet, true);
      window.removeEventListener("resize", meet);
    };
  }, [open, isModaalBlad, titel]);

  const zichtbaar = uitgebreid
    .map((alinea, index) => ({ alinea, index }))
    .filter(({ alinea }) => zoek.trim() === "" || alinea.toLocaleLowerCase("nl").includes(zoek.trim().toLocaleLowerCase("nl")));

  const kernInhoud = (gebruikRadix: boolean) => (
    <>
      <div className="flex shrink-0 items-start justify-between gap-4 border-b border-outline-variant px-5 py-4">
        <div className="flex min-w-0 items-start gap-3">
          <span
            aria-hidden="true"
            className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary-tint text-on-primary-tint"
          >
            <BookOpen size={18} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            {gebruikRadix ? (
              <RadixDialog.Title className="text-title-lg text-on-surface">{titel}</RadixDialog.Title>
            ) : (
              <h2 id={titelId} className="text-title-lg text-on-surface">
                {titel}
              </h2>
            )}
            {ondertitel ? <p className="mt-0.5 text-body-sm text-on-surface-variant">{ondertitel}</p> : null}
          </div>
        </div>
        <Tip tekst={sluitLabel} className="inline-flex shrink-0" uitlijning="einde" laatEscapeBijFocusDoor>
          {gebruikRadix ? (
            <RadixDialog.Close asChild>
              <Knop
                variant="tekst"
                alleenIcoon
                icoon={<X size={20} aria-hidden="true" />}
                aria-label={sluitLabel}
                className="shrink-0 rounded-md text-on-surface-variant"
              />
            </RadixDialog.Close>
          ) : (
            <Knop
              ref={sluitKnopRef}
              variant="tekst"
              alleenIcoon
              icoon={<X size={20} aria-hidden="true" />}
              aria-label={sluitLabel}
              onClick={sluitMetFocus}
              className="shrink-0 rounded-md text-on-surface-variant"
            />
          )}
        </Tip>
      </div>

      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-5 py-5">
        <p id={beschrijvingId} className="text-body-md text-on-surface">
          {kort}
        </p>
        {meta ? (
          <p className="flex flex-wrap items-center gap-2 text-body-sm text-on-surface-variant" data-hulp-meta="">
            <span>{meta.tekst}</span>
            {meta.status ? <Statuslabel toon={meta.status.toon}>{meta.status.label}</Statuslabel> : null}
          </p>
        ) : null}
        {meer && inhoud ? (
          <div className="anim-uitklap" aria-live="polite">
            <div className="min-h-0 space-y-5 overflow-hidden border-t border-outline-variant pt-4">
              <SchermhulpUitleg inhoud={inhoud} Kop="h3" kopVelden={kopVelden} kopRegels={kopRegels} kopLetOp={kopLetOp} />
            </div>
          </div>
        ) : null}
        {meer && !inhoud ? (
          <div className="anim-uitklap" aria-live="polite">
            <div className="min-h-0 space-y-3 overflow-hidden">
              {zoekbaar ? (
                <div className="flex flex-col gap-1">
                  <label htmlFor={zoekId} className="text-label-md font-semibold text-on-surface">
                    {zoekLabel}
                  </label>
                  <input
                    id={zoekId}
                    type="search"
                    value={zoek}
                    onChange={(e) => setZoek(e.target.value)}
                    className="min-h-11 rounded-md border border-outline bg-surface-container-low px-3 text-body-md text-on-surface"
                  />
                </div>
              ) : null}
              {zichtbaar.length === 0 ? <p className="text-body-md text-on-surface-variant">{geenResultaat}</p> : null}
              {zichtbaar.map(({ alinea, index }) => (
                <p
                  key={index}
                  ref={(el) => {
                    alineas.current[index] = el;
                  }}
                  tabIndex={-1}
                  className="text-body-md text-on-surface-variant focus:outline-none"
                >
                  {alinea}
                </p>
              ))}
            </div>
          </div>
        ) : null}
        {heeftUitleg ? (
          <Knop
            variant="secundair"
            onClick={() => setMeerHandmatig(!meer)}
            aria-expanded={meer}
            className="rounded-md text-primary"
          >
            {meer ? minderLabel : meerLabel}
            <ChevronDown
              aria-hidden="true"
              size={16}
              data-uitklap-chevron=""
              className={`transition-transform duration-150 motion-reduce:transition-none [.animaties-uit_&]:transition-none ${meer ? "rotate-180" : ""}`}
            />
          </Knop>
        ) : null}
        {gerelateerd.length > 0 ? (
          <nav aria-label={gerelateerdLabel} className="border-t border-outline-variant pt-4">
            <h3 className="mb-1 text-label-md text-on-surface">{gerelateerdLabel}</h3>
            <ul className="space-y-1">
              {gerelateerd.slice(0, 3).map((g) => (
                <li key={g.id}>
                  <Knop variant="link" onClick={g.onOpen}>
                    {g.titel}
                  </Knop>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </div>

      <div className="shrink-0 border-t border-outline-variant px-5 py-4">
        {terugkoppeling ? <Terugkoppeling key={titel} {...terugkoppeling} /> : null}
        {gebruikRadix ? (
          <RadixDialog.Close asChild>
            <Knop variant="primair" className="w-full justify-center rounded-xl">
              {sluitLabel}
            </Knop>
          </RadixDialog.Close>
        ) : (
          <Knop variant="primair" className="w-full justify-center rounded-xl" onClick={sluitMetFocus}>
            {sluitLabel}
          </Knop>
        )}
      </div>
    </>
  );

  if (isModaalBlad) {
    if (!open || typeof document === "undefined" || !modaalStatus.doel) return null;
    const doelContainer = modaalStatus.doel.isConnected ? modaalStatus.doel : document.body;
    const vastOpScherm = doelContainer === document.body;
    return createPortal(
      <aside
        ref={paneelRef}
        role="dialog"
        aria-modal="false"
        aria-labelledby={titelId}
        aria-describedby={beschrijvingId}
        data-hulp-paneel="modaal"
        data-sluit-escape-zelf=""
        style={{
          position: vastOpScherm ? "fixed" : "absolute",
          right: "0.75rem",
          top: `${modaalStatus.top}px`,
          maxHeight: `${modaalStatus.maxHeight}px`,
        }}
        className="anim-dialoog z-[55] flex w-[min(24rem,calc(100%-1.5rem))] flex-col overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest shadow-2xl print:hidden"
      >
        {kernInhoud(false)}
      </aside>,
      doelContainer,
    );
  }

  if (isIngebed) {
    if (!open) return null;
    return (
      <aside
        ref={paneelRef}
        role="dialog"
        aria-modal="false"
        aria-labelledby={titelId}
        aria-describedby={beschrijvingId}
        data-hulp-paneel="ingebed"
        data-sluit-escape-zelf=""
        inert={inert ? true : undefined}
        className="anim-paneel-rechts mr-2 mb-2 flex min-h-0 w-[min(20rem,36vw)] shrink-0 flex-col overflow-hidden rounded-2xl border border-outline-variant bg-surface-container-lowest shadow-sm lg:mr-3 lg:w-80 lg:rounded-[1.375rem] xl:w-[22rem] print:hidden"
      >
        {kernInhoud(false)}
      </aside>
    );
  }

  return (
    <RadixDialog.Root open={open} onOpenChange={wijzigOpen} modal={mobielModaal}>
      <RadixDialog.Portal>
        {mobielModaal ? (
          <Deklaag data-hulp-deklaag="" sterkte="blad" className="print:hidden" />
        ) : null}
        <RadixDialog.Content
          aria-modal={mobielModaal ? "true" : undefined}
          data-hulp-paneel={mobielModaal ? "mobiel" : "zwevend"}
          className={`${mobielModaal ? "glas-paneel focus:outline-none " : ""}anim-paneel-rechts fixed inset-y-0 right-0 z-50 flex w-[min(24rem,100vw)] flex-col border-l border-outline-variant bg-surface-container-lowest shadow-2xl print:hidden`}
          aria-describedby={beschrijvingId}
          onFocusOutside={(e) => {
            if (!mobielModaal) e.preventDefault();
          }}
          onInteractOutside={(e) => {
            if (mobielModaal) return;
            // De hulpknop zelf sluit het paneel (hij is dan een sluitkruis); Radix mag dat niet eerst doen.
            const doel = e.target;
            if (doel instanceof Node && terugNaar?.current?.contains(doel)) e.preventDefault();
          }}
          onCloseAutoFocus={(e) => {
            if (isZichtbaarElement(terugNaar?.current)) {
              e.preventDefault();
              focusZonderTip(terugNaar.current);
            } else if (isZichtbaarElement(openerRef.current)) {
              e.preventDefault();
              focusZonderTip(openerRef.current);
            }
          }}
        >
          {kernInhoud(true)}
        </RadixDialog.Content>
      </RadixDialog.Portal>
    </RadixDialog.Root>
  );
}

/** De vraag "Was deze uitleg nuttig?" met Ja/Nee, bij "Nee" een reden, en daarna een bedankje. */
function Terugkoppeling({ vraag, jaLabel, neeLabel, redenVraag, redenen, bedankt, onGeef }: HulpTerugkoppeling) {
  const [stand, setStand] = useState<"vraag" | "reden" | "klaar">("vraag");
  const vraagId = useId();
  if (stand === "klaar") {
    return (
      <p role="status" className="mb-3 text-body-sm text-on-surface-variant">
        {bedankt}
      </p>
    );
  }
  if (stand === "reden") {
    return (
      <div role="group" aria-labelledby={vraagId} className="mb-3">
        <p id={vraagId} className="mb-2 text-body-sm text-on-surface">
          {redenVraag}
        </p>
        <div className="flex flex-wrap gap-2">
          {redenen.map((r) => (
            <Knop
              key={r.waarde}
              variant="secundair"
              onClick={() => {
                onGeef(false, r.waarde);
                setStand("klaar");
              }}
            >
              {r.label}
            </Knop>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div role="group" aria-labelledby={vraagId} className="mb-3 flex flex-wrap items-center justify-between gap-2">
      <p id={vraagId} className="text-body-sm text-on-surface">
        {vraag}
      </p>
      <div className="flex shrink-0 items-center gap-1.5">
        <Knop
          variant="secundair"
          icoon={<ThumbsUp size={16} />}
          onClick={() => {
            onGeef(true);
            setStand("klaar");
          }}
        >
          {jaLabel}
        </Knop>
        <Knop
          variant="secundair"
          icoon={<ThumbsDown size={16} />}
          onClick={() => {
            if (redenen.length === 0) {
              onGeef(false);
              setStand("klaar");
            } else setStand("reden");
          }}
        >
          {neeLabel}
        </Knop>
      </div>
    </div>
  );
}
