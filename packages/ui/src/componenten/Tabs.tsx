import { useId, useRef, type KeyboardEvent, type ReactNode } from "react";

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
    lijst: "flex flex-wrap gap-1 border-b border-outline-variant",
    tab: "-mb-px inline-flex min-h-11 items-center gap-2 border-b-2 px-3 text-title-md focus-visible:outline-2 focus-visible:outline-secondary disabled:cursor-not-allowed disabled:text-on-disabled",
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
 * Tabs volgens het WAI-ARIA-patroon: `tablist`/`tab`/`tabpanel`, roving tabindex (alleen de actieve
 * tab staat in de tabvolgorde) en automatische activering met pijl links/rechts, Home en End.
 * Uitgeschakelde tabs worden overgeslagen.
 */
export function Tabs({ label, tabs, actief, onWijzig, variant = "onderstreept", className = "", paneelClassName = "", alleenLijst = false }: TabsProps) {
  const basis = useId();
  const knoppen = useRef(new Map<string, HTMLElement>());
  const stijl = tabStijl[variant];
  const bruikbaar = tabs.filter((t) => !t.uitgeschakeld);
  const actieveTab = tabs.find((t) => t.id === actief && !t.uitgeschakeld) ?? bruikbaar[0];
  const tabId = (id: string) => tabs.find((t) => t.id === id)?.tabId ?? `${basis}-tab-${id}`;
  const paneelId = (id: string) => (alleenLijst ? tabs.find((t) => t.id === id)?.paneelId : undefined) ?? `${basis}-paneel-${id}`;

  function ga(id: string) {
    onWijzig(id);
    knoppen.current.get(id)?.focus();
  }

  function bijToets(event: KeyboardEvent<HTMLDivElement>) {
    if (!actieveTab || bruikbaar.length === 0) return;
    // Vertrekpunt is de tab met de focus (een link-tab kan focus hebben zonder actief te zijn), anders de actieve.
    const gefocust = bruikbaar.find((t) => knoppen.current.get(t.id) === document.activeElement);
    const i = bruikbaar.findIndex((t) => t.id === (gefocust ?? actieveTab).id);
    let doel: TabItem | undefined;
    if (event.key === "ArrowRight") doel = bruikbaar[(i + 1) % bruikbaar.length];
    else if (event.key === "ArrowLeft") doel = bruikbaar[(i - 1 + bruikbaar.length) % bruikbaar.length];
    else if (event.key === "Home") doel = bruikbaar[0];
    else if (event.key === "End") doel = bruikbaar[bruikbaar.length - 1];
    if (!doel) return;
    event.preventDefault();
    if (doel.href !== undefined) knoppen.current.get(doel.id)?.focus();
    else ga(doel.id);
  }

  return (
    <div className={className}>
      <div role="tablist" aria-label={label} aria-orientation="horizontal" className={stijl.lijst} onKeyDown={bijToets}>
        {tabs.map((t) => {
          const isActief = actieveTab?.id === t.id;
          const kaart = variant === "kaarten";
          const inhoud = (
            <>
              {t.icoon ? (
                <span aria-hidden="true" className={`inline-flex shrink-0 ${kaart ? "mt-0.5" : ""}`}>
                  {t.icoon}
                </span>
              ) : null}
              {kaart ? (
                <span className="grid min-w-0 gap-0.5">
                  <span className="text-title-sm [overflow-wrap:anywhere]">{t.label}</span>
                  {t.status ? (
                    <span className="text-body-sm text-on-surface-variant">
                      <span className="sr-only">, </span>
                      {t.status}
                    </span>
                  ) : null}
                </span>
              ) : (
                t.label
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
            tabIndex: isActief ? 0 : -1,
            className: `${stijl.tab} ${isActief ? stijl.actief : stijl.rust}`,
          } as const;
          if (t.href !== undefined && !t.uitgeschakeld) {
            return (
              <a key={t.id} ref={zetRef} {...gemeen} href={t.href} aria-current={isActief ? "page" : undefined} onClick={() => onWijzig(t.id)}>
                {inhoud}
              </a>
            );
          }
          return (
            <button key={t.id} ref={zetRef} {...gemeen} type="button" disabled={t.uitgeschakeld} onClick={() => onWijzig(t.id)}>
              {inhoud}
            </button>
          );
        })}
      </div>
      {actieveTab && !alleenLijst ? (
        <div role="tabpanel" id={paneelId(actieveTab.id)} aria-labelledby={tabId(actieveTab.id)} tabIndex={0} className={`mt-4 rounded-md focus-visible:outline-2 focus-visible:outline-secondary ${paneelClassName}`}>
          {actieveTab.inhoud}
        </div>
      ) : null}
    </div>
  );
}
