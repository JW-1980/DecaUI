import { useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { immersieRolVoor, useImmersieVariant, type ImmersiefOptie } from "../animaties/immersie";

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

const tabStijl: Record<TabsVariant, { lijst: string; tab: string; actief: string; rust: string }> = {
  onderstreept: {
    lijst: "anim-tabs relative flex flex-wrap gap-1 border-b border-outline-variant",
    tab: "-mb-px inline-flex min-h-11 items-center gap-2 border-b-2 px-2 text-title-md sm:px-3 focus-visible:outline-2 focus-visible:outline-secondary disabled:cursor-not-allowed disabled:text-on-disabled",
    actief: "border-primary text-primary",
    rust: "border-transparent text-on-surface-variant hover:bg-surface-container-low",
  },
  pil: {
    lijst: "inline-flex flex-wrap gap-1 rounded-md bg-surface-container p-1",
    tab: "inline-flex min-h-11 items-center gap-2 rounded px-3 text-label-md focus-visible:outline-2 focus-visible:outline-secondary disabled:cursor-not-allowed disabled:text-on-disabled",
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

/**
 * Tabs volgens het WAI-ARIA-patroon: `tablist`/`tab`/`tabpanel`, roving tabindex (één tab staat in de
 * tabvolgorde, ook wanneer pijltoetsen een link-tab zonder activering focussen) en automatische activering
 * met pijl links/rechts, Home en End op knop-tabs. Uitgeschakelde tabs worden overgeslagen.
 */
export function Tabs({ label, tabs, actief, onWijzig, variant = "onderstreept", className = "", paneelClassName = "", alleenLijst = false, immersief, toonBijAfdruk = false }: TabsProps) {
  const immersieVariant = useImmersieVariant("tabs", immersief);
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
  const tabId = (id: string) => tabs.find((t) => t.id === id)?.tabId ?? `${basis}-tab-${id}`;
  const paneelId = (id: string) => (alleenLijst ? tabs.find((t) => t.id === id)?.paneelId : undefined) ?? `${basis}-paneel-${id}`;

  function ga(id: string) {
    zetRovingFocus(actieveTab?.id ?? id, id);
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
      >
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
            className: `${stijl.tab} ${isActief ? stijl.actief : stijl.rust}`,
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
