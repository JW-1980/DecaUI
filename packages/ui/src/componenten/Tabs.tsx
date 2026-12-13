import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { immersieRolVoor, useImmersieVariant, type ImmersiefOptie } from "../animaties/immersie";
import { magGlijden } from "../animaties/voorkeur";

export interface TabItem {
  id: string;
  label: ReactNode;
  /** Inhoud van het paneel; alleen het paneel van de actieve tab wordt getoond. Niet gebruikt met `alleenLijst`. */
  inhoud?: ReactNode;
  /** Met `alleenLijst`: id van het paneel buiten de tabs (`aria-controls`), bijvoorbeeld een `Tabpaneel`. */
  paneelId?: string;
  /** Vaste id van de tab, zodat een paneel buiten de tabs ernaar kan verwijzen (`aria-labelledby`). */
  tabId?: string;
  /** Pictogram vóór het label; decoratief. */
  icoon?: ReactNode;
  uitgeschakeld?: boolean;
  /** Bij `variant="kaarten"`: een korte status onder het label (bijv. "3 open"). Hoort bij de naam van de tab. */
  status?: ReactNode;
  /**
   * Een tab die een link is (navigatie): de tab wordt een `<a href>`. Pijltjestoetsen zetten alleen de focus op
   * zo'n tab en navigeren niet; Enter of een klik volgt de link (handmatige activering).
   */
  href?: string;
  /** Optioneel aantal validatiefouten op deze tab; toont alleen bij `> 0` een foutbadge en vult het toegankelijke label aan. */
  foutAantal?: number;
}

export type TabsVariant = "onderstreept" | "pil" | "kaarten";

export interface TabsProps {
  /** Toegankelijke naam van de tablijst. */
  label: string;
  tabs: TabItem[];
  actief: string;
  onWijzig: (id: string) => void;
  /** `onderstreept` (standaard), `pil` (segmentkeuze) of `kaarten` (grote tabs met pictogram en status). */
  variant?: TabsVariant;
  className?: string;
  /** Extra klassen voor het paneel. */
  paneelClassName?: string;
  /**
   * Alleen de tablijst; het paneel staat elders (bijvoorbeeld een route of een `Tabpaneel`). De actieve
   * tab wijst met `aria-controls` naar `paneelId` van het item.
   */
  alleenLijst?: boolean;
  /** Per-scherm of expliciete opt-in voor immersieve tabsvariant (`tabs·1`, `tabs·2`). */
  immersief?: ImmersiefOptie;
  /** Toon de tablijst ook op afdrukken (standaard `false`: de tablijst krijgt `print:hidden` en het paneel `print:mt-0`). */
  toonBijAfdruk?: boolean;
}

export interface TabpaneelProps {
  /** Id van dit paneel; dezelfde waarde als `paneelId` van de tab. */
  id: string;
  /** Id van de tab die dit paneel benoemt; dezelfde waarde als `tabId` van de tab. */
  tabId: string;
  children: ReactNode;
  className?: string;
}

/** Het paneel bij `Tabs alleenLijst`: `role="tabpanel"`, benoemd door de tab en focusbaar. */
export function Tabpaneel({ id, tabId, children, className = "" }: TabpaneelProps) {
  return (
    <div role="tabpanel" id={id} aria-labelledby={tabId} tabIndex={0} className={`rounded-md focus-visible:outline-2 focus-visible:outline-secondary ${className}`.trim()}>
      {children}
    </div>
  );
}

/**
 * TABS-SMAL-1 (ontwerpreview 12-12-2026): randvervaging aan de kant waar nog tabs staan, gestuurd door de scrollpositie
 * (`data-rand-links`, `data-rand-rechts`). Statisch, geen beweging; dus ook met animaties uit gelijk.
 */
const randVervaging = [
  "data-[rand-rechts]:[mask-image:linear-gradient(to_right,#000_calc(100%-2.5rem),transparent)]",
  "data-[rand-links]:[mask-image:linear-gradient(to_right,transparent,#000_2.5rem)]",
  "data-[rand-links]:data-[rand-rechts]:[mask-image:linear-gradient(to_right,transparent,#000_2.5rem,#000_calc(100%-2.5rem),transparent)]",
].join(" ");

/** Marge rond de actieve tab bij inscrollen: groter dan de vervaging, zodat de buurtab deels zichtbaar blijft. */
const SCROLLMARGE = 48;

const tabStijl: Record<TabsVariant, { lijst: string; tab: string; actief: string; rust: string }> = {
  onderstreept: {
    // TABS-SMAL-1: op smalle breedte scrollt de lijst zijwaarts in plaats van af te breken, zodat de markering
    // onder de juiste tab blijft (de indicator staat in de scrollende lijst en schuift mee).
    lijst: `anim-tabs relative flex flex-nowrap gap-1 overflow-x-auto overflow-y-hidden overscroll-x-contain scroll-px-12 border-b border-outline-variant [scrollbar-width:thin] ${randVervaging}`,
    // Focusring binnen de tab, getekend op ::before: de scrollende lijst knipt alles buiten haar rand af, en de
    // ring eindigt 2 px boven de markering van de actieve tab (onderste 2 px), zodat focus én markering
    // tegelijk zichtbaar zijn. De eigen outline van de tab staat bij focus uit.
    tab: "relative -mb-px inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap border-b-2 px-2 text-title-md sm:px-3 focus-visible:outline-none focus-visible:before:pointer-events-none focus-visible:before:absolute focus-visible:before:inset-x-0 focus-visible:before:top-0 focus-visible:before:bottom-1 focus-visible:before:rounded-sm focus-visible:before:outline-2 focus-visible:before:-outline-offset-2 focus-visible:before:outline-secondary focus-visible:before:content-[''] disabled:cursor-not-allowed disabled:text-on-disabled",
    actief: "border-primary text-primary",
    rust: "border-transparent text-on-surface-variant hover:bg-surface-container-low",
  },
  pil: {
    lijst: `relative inline-flex max-w-full flex-nowrap gap-1 overflow-x-auto scroll-px-12 rounded-md bg-surface-container p-1 [scrollbar-width:thin] ${randVervaging}`,
    tab: "inline-flex min-h-11 shrink-0 items-center whitespace-nowrap gap-2 rounded px-3 text-label-md focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-secondary disabled:cursor-not-allowed disabled:text-on-disabled",
    actief: "bg-surface-container-lowest font-semibold text-primary shadow-sm ring-1 ring-outline-variant",
    rust: "text-on-surface-variant hover:bg-surface-container-low",
  },
  kaarten: {
    lijst: "grid grid-cols-2 gap-2 sm:flex sm:flex-wrap",
    tab: "flex min-h-11 min-w-0 items-start gap-2 rounded-lg border-2 px-3 py-2 text-left no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary disabled:cursor-not-allowed disabled:text-on-disabled sm:min-w-[10rem]",
    actief: "border-primary bg-surface-container-low text-primary",
    rust: "border-outline-variant bg-surface-container-lowest text-on-surface hover:border-outline",
  },
};

/** De actieve tab boven de glijdende pil (`tabs·2`): geen eigen vlak, schaduw of ring (extra/tabs.mjs r.24). */
const pilActief = "font-semibold text-primary";

/**
 * Tabs volgens het WAI-ARIA-patroon: `tablist`/`tab`/`tabpanel`, roving tabindex (één tab staat in de
 * tabvolgorde, ook wanneer pijltoetsen een link-tab zonder activering focussen) en automatische activering
 * met pijl links/rechts, Home en End op knop-tabs. Uitgeschakelde tabs worden overgeslagen.
 */
export function Tabs({ label, tabs, actief, onWijzig, variant = "onderstreept", className = "", paneelClassName = "", alleenLijst = false, immersief, toonBijAfdruk = false }: TabsProps) {
  const immersieVariant = useImmersieVariant("tabs", immersief);
  // `tabs·2` *Glijdende pil* (extra/tabs.mjs r.22–25; IMMERSIEF-BATCH-3) glijdt alleen op een pil-tablijst en alleen
  // waar een scherm of de prop `immersief` hem kiest; de standaard blijft wat keuze.json zegt (`tabs·1`).
  const pilGlijdt = variant === "pil" && immersieVariant === "tabs·2";
  const pilRef = useRef<HTMLSpanElement>(null);
  const vorigePil = useRef<{ x: number; b: number } | null>(null);
  // Het vlak glijdt alleen na een handeling op een tab (budgetregels 2 en 5, docs/IMMERSIEF-BEELDTAAL.md §4); een
  // actieve tab die van buiten verandert, staat direct op zijn plek.
  const doorGebruiker = useRef(false);
  const basis = useId();
  const lijstRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const knoppen = useRef(new Map<string, HTMLElement>());
  const stijl = tabStijl[variant];
  const bruikbaar = tabs.filter((t) => !t.uitgeschakeld);
  const actieveTab = tabs.find((t) => t.id === actief && !t.uitgeschakeld) ?? bruikbaar[0];
  const [rovingFocus, setRovingFocus] = useState<{ actief: string; focusId: string } | null>(null);

  const zetRovingFocus = (actiefId: string, focusId: string) => {
    setRovingFocus((huidig) => (huidig && huidig.actief === actiefId && huidig.focusId === focusId ? huidig : { actief: actiefId, focusId }));
  };

  const rovingId =
    rovingFocus && rovingFocus.actief === actieveTab?.id && bruikbaar.some((t) => t.id === rovingFocus.focusId)
      ? rovingFocus.focusId
      : actieveTab?.id;

  // TABS-SMAL-1: zet de randvervaging aan de kant(en) waar nog tabs buiten beeld staan.
  const werkRandBij = useCallback(() => {
    const lijst = lijstRef.current;
    if (!lijst || variant === "kaarten") return;
    const max = lijst.scrollWidth - lijst.clientWidth;
    const links = max > 1 && lijst.scrollLeft > 1;
    const rechts = max > 1 && lijst.scrollLeft < max - 1;
    if (links) lijst.dataset.randLinks = "";
    else delete lijst.dataset.randLinks;
    if (rechts) lijst.dataset.randRechts = "";
    else delete lijst.dataset.randRechts;
  }, [variant]);

  // TABS-SMAL-1: de actieve tab scrollt in beeld binnen de lijst (alleen zijwaarts, de pagina springt niet), met
  // een marge zodat de volgende of vorige tab deels zichtbaar blijft. Direct, zonder scrollbeweging.
  useLayoutEffect(() => {
    if (variant === "kaarten" || !actieveTab) return;
    const lijst = lijstRef.current;
    const knop = knoppen.current.get(actieveTab.id);
    if (lijst && knop && lijst.scrollWidth > lijst.clientWidth) {
      const max = lijst.scrollWidth - lijst.clientWidth;
      const links = knop.offsetLeft - SCROLLMARGE;
      const rechts = knop.offsetLeft + knop.offsetWidth + SCROLLMARGE - lijst.clientWidth;
      if (lijst.scrollLeft > links) lijst.scrollLeft = Math.max(0, links);
      else if (lijst.scrollLeft < rechts) lijst.scrollLeft = Math.min(max, rechts);
    }
    werkRandBij();
  }, [variant, actieveTab, werkRandBij]);

  useEffect(() => {
    const lijst = lijstRef.current;
    if (!lijst || variant === "kaarten" || typeof ResizeObserver !== "function") return;
    const obs = new ResizeObserver(werkRandBij);
    obs.observe(lijst);
    return () => obs.disconnect();
  }, [variant, werkRandBij]);

  useLayoutEffect(() => {
    if (variant !== "onderstreept" || !actieveTab) return;
    const meet = () => {
      const lijst = lijstRef.current;
      const ind = indicatorRef.current;
      const knop = knoppen.current.get(actieveTab.id);
      if (!lijst || !ind) return;
      if (!knop || lijst.clientWidth <= 0 || knop.offsetWidth <= 0) {
        delete lijst.dataset.indicatorGemeten;
        ind.style.opacity = "0";
        return;
      }
      lijst.dataset.indicatorGemeten = "";
      ind.style.setProperty("--anim-tab-x", `${knop.offsetLeft}px`);
      ind.style.setProperty("--anim-tab-b", String(knop.offsetWidth / lijst.clientWidth));
      ind.style.opacity = "1";
    };
    meet();
    if (typeof ResizeObserver === "function" && lijstRef.current) {
      const obs = new ResizeObserver(meet);
      obs.observe(lijstRef.current);
      return () => obs.disconnect();
    }
    return undefined;
  }, [variant, actieveTab, tabs]);
  // `tabs·2` Glijdende pil (extra/tabs.mjs r.22–25): een vlak onder de actieve tab dat in 240 ms naar de nieuwe tab
  // glijdt. De catalogus schaalt een vlak van 1 px breed (r.25); dat vervormt de hoeken, dus hier krijgt het vlak de
  // breedte van de tab en glijdt het met alleen `transform` (verschuiven en schalen vanaf de vorige tab, FLIP).
  useLayoutEffect(() => {
    if (!pilGlijdt || !actieveTab) return;
    const pil = pilRef.current;
    const lijst = lijstRef.current;
    if (!pil || !lijst) return;
    const zet = (glij: boolean) => {
      const knop = knoppen.current.get(actieveTab.id);
      if (!knop || knop.offsetWidth <= 0) {
        pil.style.opacity = "0";
        vorigePil.current = null;
        return;
      }
      const nieuw = { x: knop.offsetLeft, b: knop.offsetWidth };
      const oud = vorigePil.current;
      pil.style.opacity = "1";
      pil.style.left = `${nieuw.x}px`;
      pil.style.width = `${nieuw.b}px`;
      if (glij && magGlijden() && oud && (oud.x !== nieuw.x || oud.b !== nieuw.b)) {
        pil.style.transition = "none";
        pil.style.transform = `translateX(${oud.x - nieuw.x}px) scaleX(${oud.b / nieuw.b})`;
        void pil.offsetWidth;
        pil.style.transition = "";
        pil.style.transform = "";
      }
      vorigePil.current = nieuw;
    };
    zet(doorGebruiker.current);
    doorGebruiker.current = false;
    if (typeof ResizeObserver !== "function") return;
    const obs = new ResizeObserver(() => zet(false));
    obs.observe(lijst);
    // Ook de opties zelf: de gekozen optie wordt vet en dus iets breder, waardoor de opties erna verschuiven terwijl
    // de maat van de lijst gelijk blijft.
    for (const knop of knoppen.current.values()) obs.observe(knop);
    return () => obs.disconnect();
  }, [pilGlijdt, actieveTab, tabs]);
  const tabId = (id: string) => tabs.find((t) => t.id === id)?.tabId ?? `${basis}-tab-${id}`;
  const paneelId = (id: string) => (alleenLijst ? tabs.find((t) => t.id === id)?.paneelId : undefined) ?? `${basis}-paneel-${id}`;

  function ga(id: string) {
    zetRovingFocus(actieveTab?.id ?? id, id);
    // Alleen een andere tab telt als handeling die de pil laat glijden; de al actieve tab kiezen verandert niets.
    if (id !== actieveTab?.id) doorGebruiker.current = true;
    onWijzig(id);
    knoppen.current.get(id)?.focus();
  }

  function bijToets(event: KeyboardEvent<HTMLDivElement>) {
    if (!actieveTab || bruikbaar.length === 0) return;
    // Vertrekpunt is de tab met de focus (een link-tab kan focus hebben zonder actief te zijn), anders de roving/actieve.
    const gefocust = bruikbaar.find((t) => knoppen.current.get(t.id) === document.activeElement);
    const startId = gefocust?.id ?? rovingId ?? actieveTab.id;
    const huidige = bruikbaar.find((t) => t.id === startId) ?? actieveTab;
    if (event.key === " ") {
      event.preventDefault();
      if (huidige.href !== undefined) knoppen.current.get(huidige.id)?.click();
      else ga(huidige.id);
      return;
    }
    const i = Math.max(0, bruikbaar.findIndex((t) => t.id === huidige.id));
    let doel: TabItem | undefined;
    if (event.key === "ArrowRight") doel = bruikbaar[(i + 1) % bruikbaar.length];
    else if (event.key === "ArrowLeft") doel = bruikbaar[(i - 1 + bruikbaar.length) % bruikbaar.length];
    else if (event.key === "Home") doel = bruikbaar[0];
    else if (event.key === "End") doel = bruikbaar[bruikbaar.length - 1];
    if (!doel) return;
    event.preventDefault();
    if (doel.href !== undefined) {
      zetRovingFocus(actieveTab.id, doel.id);
      knoppen.current.get(doel.id)?.focus();
    } else {
      ga(doel.id);
    }
  }

  return (
    <div className={className}>
      <div
        ref={lijstRef}
        role="tablist"
        aria-label={label}
        aria-orientation="horizontal"
        data-immersief={immersief === false ? undefined : (immersieVariant ?? "actieve-plek")}
        data-im-rol={immersief === false ? undefined : immersieRolVoor(immersieVariant)}
        className={[
          stijl.lijst,
          !toonBijAfdruk && "print:hidden",
          variant === "onderstreept" && "data-[indicator-gemeten]:[&_[role=tab][aria-selected=true]::after]:hidden",
        ]
          .filter(Boolean)
          .join(" ")}
        onKeyDown={bijToets}
        onScroll={werkRandBij}
      >
        {pilGlijdt && actieveTab ? <span ref={pilRef} aria-hidden="true" data-tabs-pil="" /> : null}
        {tabs.map((t) => {
          const isActief = actieveTab?.id === t.id;
          const inTabvolgorde = !t.uitgeschakeld && rovingId === t.id;
          const kaart = variant === "kaarten";
          const foutAantal = t.foutAantal && t.foutAantal > 0 ? t.foutAantal : 0;
          const foutBadge =
            foutAantal > 0 ? (
              <>
                <span
                  aria-hidden="true"
                  data-tab-foutbadge=""
                  className="inline-flex min-w-5 shrink-0 items-center justify-center rounded-full bg-error px-1.5 py-0.5 text-label-sm font-semibold leading-none text-on-error tabular-nums print:border print:border-error print:bg-transparent print:text-error"
                >
                  {foutAantal}
                </span>
                <span className="sr-only">
                  {foutAantal === 1 ? ", 1 fout" : `, ${foutAantal} fouten`}
                </span>
              </>
            ) : null;
          const inhoud = (
            <>
              {t.icoon ? (
                <span aria-hidden="true" className={`inline-flex shrink-0 ${kaart ? "mt-0.5" : ""}`}>
                  {t.icoon}
                </span>
              ) : null}
              {kaart ? (
                <span className="grid min-w-0 flex-1 gap-0.5">
                  <span className="flex items-center gap-2 text-title-sm [overflow-wrap:anywhere]">
                    <span>{t.label}</span>
                    {foutBadge}
                  </span>
                  {t.status ? (
                    <span className="text-body-sm text-on-surface-variant">
                      <span className="sr-only">, </span>
                      {t.status}
                    </span>
                  ) : null}
                </span>
              ) : (
                <>
                  {t.label}
                  {foutBadge}
                </>
              )}
            </>
          );
          const zetRef = (el: HTMLElement | null) => {
            if (el) knoppen.current.set(t.id, el);
            else knoppen.current.delete(t.id);
          };
          const gemeen = {
            role: "tab",
            id: tabId(t.id),
            "aria-selected": isActief,
            "aria-controls": isActief && (!alleenLijst || t.paneelId) ? paneelId(t.id) : undefined,
            tabIndex: inTabvolgorde ? 0 : -1,
            onFocus: () => {
              if (!t.uitgeschakeld && actieveTab) zetRovingFocus(actieveTab.id, t.id);
            },
            className: `${stijl.tab} ${pilGlijdt ? `relative z-[1] ${isActief ? pilActief : stijl.rust}` : isActief ? stijl.actief : stijl.rust}`,
          } as const;
          if (t.href !== undefined && !t.uitgeschakeld) {
            return (
              <a
                key={t.id}
                ref={zetRef}
                {...gemeen}
                href={t.href}
                aria-current={isActief ? "page" : undefined}
                onClick={() => {
                  zetRovingFocus(actieveTab?.id ?? t.id, t.id);
                  if (t.id !== actieveTab?.id) doorGebruiker.current = true;
                  onWijzig(t.id);
                }}
              >
                {inhoud}
              </a>
            );
          }
          return (
            <button
              key={t.id}
              ref={zetRef}
              {...gemeen}
              type="button"
              disabled={t.uitgeschakeld}
              onClick={() => {
                zetRovingFocus(actieveTab?.id ?? t.id, t.id);
                if (t.id !== actieveTab?.id) doorGebruiker.current = true;
                onWijzig(t.id);
              }}
            >
              {inhoud}
            </button>
          );
        })}
        {variant === "onderstreept" && actieveTab ? (
          <span
            ref={indicatorRef}
            aria-hidden="true"
            data-tab-indicator=""
            className="anim-tab-indicator pointer-events-none absolute bottom-0 left-0 h-0.5 w-full bg-[var(--immersie-accent-2)] opacity-0"
          />
        ) : null}
      </div>
      {actieveTab && !alleenLijst ? (
        <div
          role="tabpanel"
          id={paneelId(actieveTab.id)}
          aria-labelledby={tabId(actieveTab.id)}
          tabIndex={0}
          className={["mt-4", !toonBijAfdruk && "print:mt-0", "rounded-md focus-visible:outline-2 focus-visible:outline-secondary", paneelClassName]
            .filter(Boolean)
            .join(" ")}
        >
          {actieveTab.inhoud}
        </div>
      ) : null}
    </div>
  );
}
