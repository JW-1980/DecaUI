import { createContext, useContext, useLayoutEffect, useRef, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { Skelet } from "./Toestanden";
import { SorteerKop, type SorteerKopProps } from "./Tabelhulp";

const TabelVariantContext = createContext<"tabel" | "kaarten">("tabel");

const tabel = {
  tabel: "w-full border-collapse text-body-md",
  kop: "border-b border-outline-variant px-3 py-2 text-left text-label-md text-on-surface-variant",
  kopBedrag: "border-b border-outline-variant px-3 py-2 text-right text-label-md text-on-surface-variant",
  cel: "border-b border-outline-variant px-3 py-2 align-top text-on-surface",
  celBedrag: "border-b border-outline-variant px-3 py-2 text-right align-top",
  celMono: "border-b border-outline-variant px-3 py-2 align-top font-mono text-numeric-table text-on-surface",
  rijkop: "border-b border-outline-variant px-3 py-2 text-left align-top font-normal text-on-surface",
};

export interface TabelScrollerProps {
  /** Toegankelijke naam van het scrollgebied, meestal dezelfde als het bijschrift van de tabel. */
  label: string;
  className?: string;
  /** Bewaart de scrollpositie en de focus bij een update (standaard aan). */
  behoudScroll?: boolean;
  /**
   * Begrenst de hoogte (CSS-lengte, bijv. `"60vh"`); het gebied scrolt dan ook verticaal en de
   * kopregel (`thead th`) blijft bovenaan staan.
   */
  maxHoogte?: string;
  children: ReactNode;
}

/**
 * Scrollgebied om een brede tabel. Een tabel met bedragen kan niet afbreken (`Bedrag` is
 * `whitespace-nowrap`), dus op een smal venster moet het gebied horizontaal kunnen scrollen. Zonder
 * `role="region"`, `tabIndex` en een naam is dat gebied met een toetsenbord niet te bereiken
 * (WCAG 2.1.1). Na een update blijven de scrollpositie en de focus op dezelfde rij staan.
 */
export function TabelScroller({ label, className = "", behoudScroll = true, maxHoogte, children }: TabelScrollerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = useRef(0);
  const focusSleutel = useRef<string | null>(null);
  const hadFocus = useRef(false);

  useLayoutEffect(() => {
    const el = ref.current;
    return () => {
      if (!el || !behoudScroll) return;
      scroll.current = el.scrollLeft;
      const actief = document.activeElement;
      if (actief instanceof HTMLElement && el.contains(actief)) {
        hadFocus.current = true;
        const rij = actief.closest<HTMLElement>("[data-focus-behoud]");
        focusSleutel.current = rij?.getAttribute("data-focus-behoud") ?? null;
      } else {
        hadFocus.current = false;
        focusSleutel.current = null;
      }
    };
  });

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !behoudScroll) return;
    el.scrollLeft = scroll.current;
    if (!hadFocus.current || !focusSleutel.current) return;
    if (document.activeElement instanceof HTMLElement && el.contains(document.activeElement)) return;
    const doel = el.querySelector<HTMLElement>(`[data-focus-behoud="${focusSleutel.current.replaceAll("\\", "\\\\").replaceAll('"', '\\"')}"]`);
    if (doel) {
      doel.focus({ preventScroll: true });
      hadFocus.current = false;
    }
  });

  return (
    <div
      ref={ref}
      role="region"
      tabIndex={0}
      aria-label={label}
      onScroll={(e) => {
        scroll.current = e.currentTarget.scrollLeft;
      }}
      style={maxHoogte ? { maxHeight: maxHoogte } : undefined}
      data-max-hoogte={maxHoogte ? "" : undefined}
      className={`overflow-x-auto rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 ${maxHoogte ? "overflow-y-auto [&_thead_th]:sticky [&_thead_th]:top-0 [&_thead_th]:z-10 [&_thead_th]:bg-surface-container-lowest" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

export type TabelProps = {
  /** Verplicht, tenzij de tabel een `aria-label` of `aria-labelledby` heeft (dan mag hij weg). */
  caption?: ReactNode;
  visuallyHiddenCaption?: boolean;
  /** `kaarten` toont elke rij op een smal scherm als kaart met labels uit `TabelCel.label`. */
  variant?: "tabel" | "kaarten";
  /**
   * Sorteerbediening buiten de tabel, alleen op telefoonbreedte. Nodig zodra een kaarttabel
   * `TabelKop sorteer` gebruikt: de kopregel is op die breedte verborgen.
   */
  sorteerKeuze?: ReactNode;
  children: ReactNode;
  className?: string;
} & ComponentPropsWithoutRef<"table">;

/** Tabel met een verplicht bijschrift; de zebra komt uit `tokens.css`, niet uit dit component. */
export function Tabel({ caption, visuallyHiddenCaption = true, variant = "tabel", sorteerKeuze, children, className = "", ...props }: TabelProps) {
  const heeftCaption = caption !== undefined;
  if (!heeftCaption && !props["aria-label"]?.trim() && !props["aria-labelledby"]?.trim()) {
    throw new Error("Tabel vraagt een caption, aria-label of aria-labelledby.");
  }
  return (
    <TabelVariantContext.Provider value={variant}>
      {sorteerKeuze ? <div className="mb-2 min-[641px]:hidden print:hidden">{sorteerKeuze}</div> : null}
      <table role={variant === "kaarten" ? "table" : undefined} data-variant={variant} className={`${tabel.tabel} ${className}`.trim()} {...props}>
        {heeftCaption ? (
          <caption className={visuallyHiddenCaption ? "sr-only" : "mb-2 text-left text-title-md text-on-surface"}>
            {caption}
          </caption>
        ) : null}
        {children}
      </table>
    </TabelVariantContext.Provider>
  );
}

export function TabelKop({
  bedrag = false,
  className = "",
  children,
  sorteer,
  rijkop = false,
  ...props
}: {
  bedrag?: boolean;
  children?: ReactNode;
  className?: string;
  /** Maakt de kolom sorteerbaar: `sorteer={s.kop("kolom")}` met `useTabelSortering`. */
  sorteer?: SorteerKopProps;
  /** Rijkop (`scope="row"`) in de opmaak van een gewone cel in plaats van een kolomkop. */
  rijkop?: boolean;
} & ComponentPropsWithoutRef<"th">) {
  const variant = useContext(TabelVariantContext);
  if (sorteer) {
    return (
      <SorteerKop
        bedrag={bedrag}
        className={className}
        role={variant === "kaarten" ? "columnheader" : undefined}
        {...sorteer}
        {...props}
      >
        {children}
      </SorteerKop>
    );
  }
  const scope = props.scope ?? (rijkop ? "row" : "col");
  return (
    <th
      scope={scope}
      role={variant === "kaarten" ? (scope === "row" ? "rowheader" : scope === "col" ? "columnheader" : undefined) : undefined}
      className={`${rijkop ? tabel.rijkop : bedrag ? tabel.kopBedrag : tabel.kop} ${className}`.trim()}
      {...props}
    >
      {children}
    </th>
  );
}

export function TabelRij({
  className = "",
  gemarkeerd = false,
  focusSleutel,
  children,
  ...props
}: {
  children?: ReactNode;
  className?: string;
  /** Geselecteerd of gemarkeerd: een balk links in de hoofdkleur (`tokens.css`, THEMA-1h). */
  gemarkeerd?: boolean;
  /** Stabiele sleutel; na een update zet `TabelScroller` de focus terug op deze rij. */
  focusSleutel?: string;
} & ComponentPropsWithoutRef<"tr">) {
  const variant = useContext(TabelVariantContext);
  return (
    <tr
      role={variant === "kaarten" ? "row" : undefined}
      className={className}
      data-gemarkeerd={gemarkeerd ? "" : undefined}
      data-focus-behoud={focusSleutel}
      tabIndex={focusSleutel !== undefined ? -1 : undefined}
      {...props}
    >
      {children}
    </tr>
  );
}

export function TabelCel({
  variant = "standaard",
  label,
  className = "",
  children,
  ...props
}: {
  variant?: "standaard" | "bedrag" | "mono";
  /** Kolomnaam die op een smal scherm in de kaartvariant vóór de waarde staat. */
  label?: string;
  children?: ReactNode;
  className?: string;
} & ComponentPropsWithoutRef<"td">) {
  const tabelVariant = useContext(TabelVariantContext);
  const stijl = variant === "bedrag" ? tabel.celBedrag : variant === "mono" ? tabel.celMono : tabel.cel;
  return (
    <td role={tabelVariant === "kaarten" ? "cell" : undefined} className={`${stijl} ${className}`.trim()} data-label={label} {...props}>
      {label ? <span data-cel-label="" className="hidden">{label}</span> : null}
      {children}
    </td>
  );
}

/** Skeletregels in een tabel; altijd binnen een `<Tabel>` in de `<tbody>`. */
export function TabelSkelet({ regels = 6, kolommen = 4 }: { regels?: number; kolommen?: number }) {
  return (
    <tbody aria-hidden="true">
      {Array.from({ length: regels }, (_, i) => (
        <tr key={i}>
          {Array.from({ length: kolommen }, (_, j) => (
            <td key={j} className={tabel.cel}>
              <Skelet className="h-6 w-full" />
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  );
}
