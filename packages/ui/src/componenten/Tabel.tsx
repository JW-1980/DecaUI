import {
  Children,
  Fragment,
  createContext,
  isValidElement,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type ReactElement,
  type ReactNode,
} from "react";
import { useImmersieVariant, type ImmersiefOptie } from "../animaties/immersie";
import { Skelet } from "./Toestanden";
import { SorteerKop, type SorteerKopProps } from "./Tabelhulp";

const TabelVariantContext = createContext<TabelVariant>("tabel");
/** `kaarten` en `gestapeld` stapelen rijen op een smal scherm; zie `Tabel.variant`. */
export type TabelVariant = "tabel" | "kaarten" | "gestapeld";

function stapelt(v: TabelVariant): boolean {
  return v !== "tabel";
}

const TabelKolommenContext = createContext<readonly string[]>([]);
const TabelKolomIndexContext = createContext<number | null>(null);

const tabel = {
  tabel: "w-full border-collapse text-body-md",
  kop: "border-b border-outline-variant px-3 py-2 text-left text-label-md text-on-surface-variant",
  kopBedrag: "whitespace-nowrap border-b border-outline-variant px-3 py-2 text-right text-label-md text-on-surface-variant",
  cel: "border-b border-outline-variant px-3 py-2 align-top text-on-surface focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-secondary",
  celBedrag: "whitespace-nowrap border-b border-outline-variant px-3 py-2 text-right align-top focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-secondary",
  celMono: "border-b border-outline-variant px-3 py-2 align-top font-mono text-numeric-table text-on-surface",
  rijkop: "border-b border-outline-variant px-3 py-2 text-left align-top font-normal text-on-surface",
};

function vlakkeKinderen(node: ReactNode): ReactNode[] {
  const uit: ReactNode[] = [];
  for (const kind of Children.toArray(node)) {
    if (isValidElement<{ children?: ReactNode }>(kind) && kind.type === Fragment) {
      uit.push(...vlakkeKinderen(kind.props.children));
    } else {
      uit.push(kind);
    }
  }
  return uit;
}

function tekstUitNode(node: ReactNode): string {
  if (node === null || node === undefined || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(tekstUitNode).join("");
  if (isValidElement<{ children?: ReactNode; "aria-hidden"?: boolean | "true" | "false" }>(node)) {
    if (node.props["aria-hidden"] === true || node.props["aria-hidden"] === "true") return "";
    return tekstUitNode(node.props.children);
  }
  return "";
}

function leesKolomLabels(children: ReactNode): { labels: string[]; kolomAantal: number } {
  const top = vlakkeKinderen(children);
  const thead = top.find((k): k is ReactElement<{ children?: ReactNode }> => isValidElement(k) && k.type === "thead");
  if (thead) {
    const rijen = vlakkeKinderen(thead.props.children).filter(isValidElement);
    const laatsteRij = rijen.at(-1) as ReactElement<{ children?: ReactNode }> | undefined;
    if (laatsteRij) {
      const labels: string[] = [];
      for (const cel of vlakkeKinderen(laatsteRij.props.children)) {
        if (!isValidElement<{ children?: ReactNode; colSpan?: number; "aria-label"?: string }>(cel)) continue;
        const tekst = tekstUitNode(cel.props.children).replace(/\s+/g, " ").trim() || (cel.props["aria-label"] ?? "").trim();
        const span = Math.max(1, Number(cel.props.colSpan) || 1);
        for (let i = 0; i < span; i++) labels.push(tekst);
      }
      return { labels, kolomAantal: labels.length };
    }
  }
  const tbody = top.find((k): k is ReactElement<{ children?: ReactNode }> => isValidElement(k) && k.type === "tbody");
  if (tbody) {
    const eersteRij = vlakkeKinderen(tbody.props.children).find(isValidElement) as ReactElement<{ children?: ReactNode }> | undefined;
    if (eersteRij) {
      let aantal = 0;
      for (const cel of vlakkeKinderen(eersteRij.props.children)) {
        if (isValidElement<{ colSpan?: number }>(cel)) aantal += Math.max(1, Number(cel.props.colSpan) || 1);
      }
      return { labels: [], kolomAantal: aantal };
    }
  }
  return { labels: [], kolomAantal: 0 };
}

function metKolomIndexen(children: ReactNode): ReactNode {
  const vlak = vlakkeKinderen(children);
  let kolom = 0;
  return vlak.map((kind, i) => {
    if (!isValidElement<{ colSpan?: number }>(kind)) return kind;
    const span = Math.max(1, Number(kind.props.colSpan) || 1);
    const huidigeIndex = span === 1 ? kolom : null;
    kolom += span;
    return (
      <TabelKolomIndexContext.Provider key={kind.key ?? i} value={huidigeIndex}>
        {kind}
      </TabelKolomIndexContext.Provider>
    );
  });
}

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
 * Scrollgebied om een tabel. Past de tabel in de breedte, dan blijft `overflow` zichtbaar zodat
 * `thead th` rechtstreeks aan `<main id="hoofdinhoud">` plakt. Is de tabel breder dan het gebied
 * (gemeten met `ResizeObserver`), dan wordt het gebied horizontaal én binnen een begrensde hoogte
 * verticaal scrollbaar met randschaduwen en vaste kopregel.
 */
/** Zet `data-kolom-hover` op cellen van de aangewezen kolom; slaat compacte tabellen en kaarttabellen over. */
export function werkKolomHoverBij(tabelEl: HTMLTableElement, doel: EventTarget | null, variant: "tabel" | "kaarten" = "tabel") {
  const wis = () => {
    if (!tabelEl.dataset.actieveKolom) return;
    delete tabelEl.dataset.actieveKolom;
    for (const el of tabelEl.querySelectorAll("[data-kolom-hover]")) {
      el.removeAttribute("data-kolom-hover");
    }
  };
  if (variant === "kaarten" || tabelEl.closest("[data-dichtheid='compact'], .tabel-dicht")) {
    wis();
    return;
  }
  const cel = (doel instanceof Element ? doel : null)?.closest?.("td, th") as HTMLTableCellElement | null;
  if (!cel || cel.closest("table") !== tabelEl || cel.colSpan > 1) {
    wis();
    return;
  }
  const index = cel.cellIndex;
  if (index < 0) {
    wis();
    return;
  }
  if (tabelEl.dataset.actieveKolom === String(index)) return;
  wis();
  tabelEl.dataset.actieveKolom = String(index);
  for (const rij of Array.from(tabelEl.rows)) {
    const kCel = rij.cells[index];
    if (kCel && kCel.colSpan === 1) {
      kCel.setAttribute("data-kolom-hover", "");
    }
  }
}

export function wisKolomHover(tabelEl: HTMLTableElement) {
  if (!tabelEl.dataset.actieveKolom) return;
  delete tabelEl.dataset.actieveKolom;
  for (const el of tabelEl.querySelectorAll("[data-kolom-hover]")) {
    el.removeAttribute("data-kolom-hover");
  }
}

const KLEEFKOP_KLASSEN =
  "[&_thead_th]:sticky [&_thead_th]:top-0 [&_thead_th]:z-10 [&_thead_th]:bg-[var(--immersie-glas)] [&_thead_th]:backdrop-blur-md print:[&_thead_th]:static print:[&_thead_th]:backdrop-blur-none";

const HOVER_TINT_KLASSEN =
  "[&_tbody>tr:hover]:bg-[var(--immersie-gloed)] print:[&_tbody>tr:hover]:bg-transparent [&_[data-kolom-hover]]:bg-[var(--immersie-gloed)] print:[&_[data-kolom-hover]]:bg-transparent";

export function TabelScroller({ label, className = "", behoudScroll = true, maxHoogte, children }: TabelScrollerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = useRef(0);
  const focusSleutel = useRef<string | null>(null);
  const hadFocus = useRef(false);
  const [horizontaleOverflow, setHorizontaleOverflow] = useState(false);
  const [schaduwLinks, setSchaduwLinks] = useState(false);
  const [schaduwRechts, setSchaduwRechts] = useState(false);
  const [schaduwBoven, setSchaduwBoven] = useState(false);
  const [schaduwOnder, setSchaduwOnder] = useState(false);

  const meetOverflow = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const tabelEl = el.querySelector("table");
    const inhoudBreedte = Math.max(el.scrollWidth, tabelEl ? tabelEl.scrollWidth : 0);
    const kaderBreedte = el.clientWidth;
    const heeftOverflow = kaderBreedte > 0 && inhoudBreedte > kaderBreedte + 1;
    setHorizontaleOverflow((v) => (v === heeftOverflow ? v : heeftOverflow));
    setSchaduwLinks(heeftOverflow && el.scrollLeft > 1);
    setSchaduwRechts(heeftOverflow && el.scrollLeft + kaderBreedte < inhoudBreedte - 1);
    // Scrollhint verticaal: alleen als de inhoud hoger is dan het kader.
    const verticaal = el.clientHeight > 0 && el.scrollHeight > el.clientHeight + 1;
    setSchaduwBoven(verticaal && el.scrollTop > 1);
    setSchaduwOnder(verticaal && el.scrollTop + el.clientHeight < el.scrollHeight - 1);
  }, []);

  useLayoutEffect(() => {
    meetOverflow();
  });

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const waarnemer = new ResizeObserver(() => {
      meetOverflow();
    });
    waarnemer.observe(el);
    const tabelEl = el.querySelector("table");
    if (tabelEl) waarnemer.observe(tabelEl);
    return () => waarnemer.disconnect();
  }, [meetOverflow, children]);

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
    if (horizontaleOverflow || maxHoogte) {
      el.scrollLeft = scroll.current;
    }
    if (!hadFocus.current || !focusSleutel.current) return;
    if (document.activeElement instanceof HTMLElement && el.contains(document.activeElement)) return;
    const doel = el.querySelector<HTMLElement>(`[data-focus-behoud="${focusSleutel.current.replaceAll("\\", "\\\\").replaceAll('"', '\\"')}"]`);
    if (doel) {
      doel.focus({ preventScroll: true });
      hadFocus.current = false;
    }
  });

  const begrensd = Boolean(maxHoogte) || horizontaleOverflow;
  const effectieveMaxHoogte = maxHoogte ?? (horizontaleOverflow ? "min(75dvh, calc(100dvh - 10rem))" : undefined);

  return (
    <div
      ref={ref}
      role="region"
      tabIndex={0}
      aria-label={label}
      data-immersief="aanwijzen"
      data-tabel-scroller=""
      data-overflow-x={horizontaleOverflow ? "" : undefined}
      data-schaduw-links={schaduwLinks ? "" : undefined}
      data-schaduw-rechts={schaduwRechts ? "" : undefined}
      data-schaduw-boven={schaduwBoven ? "" : undefined}
      data-schaduw-onder={schaduwOnder ? "" : undefined}
      data-max-hoogte={effectieveMaxHoogte ? "" : undefined}
      onScroll={(e) => {
        scroll.current = e.currentTarget.scrollLeft;
        meetOverflow();
      }}
      style={effectieveMaxHoogte ? { maxHeight: effectieveMaxHoogte } : undefined}
      className={`rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 ${
        begrensd ? `overflow-x-auto overflow-y-auto ${KLEEFKOP_KLASSEN}` : "overflow-visible"
      } ${className}`.trim()}
    >
      {children}
    </div>
  );
}

export type TabelProps = {
  /** Verplicht, tenzij de tabel een `aria-label` of `aria-labelledby` heeft (dan mag hij weg). */
  caption?: ReactNode;
  visuallyHiddenCaption?: boolean;
  /**
   * `kaarten` (standaard bij meerkolomstabellen) toont elke rij op een smal scherm (`<= 767px`) als kaart
   * met kolomnamen uit `TabelCel.label` of automatisch uit `TabelKop`. Gebruik `variant="tabel"` voor
   * kruistabellen en jaarrekening-/btw-staten waar kolommen naast elkaar moeten blijven staan.
   * `gestapeld` (COMPONENT-TABEL-STAPEL-1) stapelt ook, maar houdt de kopregel visueel verborgen in de tabel: de
   * schermlezer leest de kolomkop en het zichtbare label per cel is `aria-hidden`, zodat niets dubbel wordt voorgelezen.
   * Niet te combineren met `TabelKop sorteer` (de sorteerknoppen blijven dan onzichtbaar focusbaar).
   */
  variant?: TabelVariant;
  /** Houdt de kopregel (`thead th`) met matglas bovenaan vast tijdens verticaal scrollen. */
  kleefkop?: boolean;
  /**
   * Sorteerbediening buiten de tabel, alleen op telefoon-/tabletbreedte (`< 768px`). Nodig zodra een kaarttabel
   * `TabelKop sorteer` gebruikt: de kopregel is op die breedte verborgen.
   */
  sorteerKeuze?: ReactNode;
  children: ReactNode;
  className?: string;
  /**
   * Immersieve variant (IMMERSIEF-STANDAARD-1): standaard `tabel·4` *Rij en kolom lichten op* (rij en kolom onder de
   * aanwijzer krijgen een zachte tint en de cel zelf een iets diepere; de rij ook bij focus). `false` laat alleen de
   * bestaande rustige tint.
   */
  immersief?: ImmersiefOptie;
} & ComponentPropsWithoutRef<"table">;

/** Tabel met een verplicht bijschrift; de zebra komt uit `tokens.css`, niet uit dit component. */
export function Tabel({ caption, visuallyHiddenCaption = true, variant, kleefkop = false, sorteerKeuze, children, className = "", onPointerOver, onPointerLeave, immersief, ...props }: TabelProps) {
  const immersieVariant = useImmersieVariant("tabel", immersief);
  const heeftCaption = caption !== undefined;
  if (!heeftCaption && !props["aria-label"]?.trim() && !props["aria-labelledby"]?.trim()) {
    throw new Error("Tabel vraagt een caption, aria-label of aria-labelledby.");
  }
  const { labels, kolomAantal } = useMemo(() => leesKolomLabels(children), [children]);
  const effectieveVariant: TabelVariant = variant ?? (kolomAantal >= 2 ? "kaarten" : "tabel");
  return (
    <TabelVariantContext.Provider value={effectieveVariant}>
      <TabelKolommenContext.Provider value={labels}>
        {sorteerKeuze ? <div className="mb-2 md:hidden print:hidden">{sorteerKeuze}</div> : null}
        <table
          role={stapelt(effectieveVariant) ? "table" : undefined}
          data-variant={effectieveVariant}
          data-immersief={immersief === false ? undefined : (immersieVariant ?? "aanwijzen")}
          data-im-rol={immersief === false ? undefined : "functioneel"}
          className={`${tabel.tabel} ${HOVER_TINT_KLASSEN} ${kleefkop ? KLEEFKOP_KLASSEN : ""} ${className}`.trim()}
          onPointerOver={(e) => {
            const inKaartModus =
              stapelt(effectieveVariant) &&
              typeof window !== "undefined" &&
              typeof window.matchMedia === "function" &&
              window.matchMedia("(max-width: 767px)").matches;
            werkKolomHoverBij(e.currentTarget, e.target, inKaartModus ? "kaarten" : "tabel");
            onPointerOver?.(e);
          }}
          onPointerLeave={(e) => {
            wisKolomHover(e.currentTarget);
            onPointerLeave?.(e);
          }}
          {...props}
        >
          {heeftCaption ? (
            <caption className={visuallyHiddenCaption ? "sr-only" : "mb-2 text-left text-title-md text-on-surface"}>
              {caption}
            </caption>
          ) : null}
          {children}
        </table>
      </TabelKolommenContext.Provider>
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
        role={stapelt(variant) ? "columnheader" : undefined}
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
      role={stapelt(variant) ? (scope === "row" ? "rowheader" : scope === "col" ? "columnheader" : undefined) : undefined}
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
      role={stapelt(variant) ? "row" : undefined}
      className={className}
      data-gemarkeerd={gemarkeerd ? "" : undefined}
      data-focus-behoud={focusSleutel}
      tabIndex={focusSleutel !== undefined ? -1 : undefined}
      {...props}
    >
      {metKolomIndexen(children)}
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
  const kolomLabels = useContext(TabelKolommenContext);
  const kolomIndex = useContext(TabelKolomIndexContext);
  const autoLabel = kolomIndex !== null ? kolomLabels[kolomIndex] || undefined : undefined;
  const effectiefLabel = label ?? autoLabel;
  const stijl = variant === "bedrag" ? tabel.celBedrag : variant === "mono" ? tabel.celMono : tabel.cel;
  return (
    <td role={stapelt(tabelVariant) ? "cell" : undefined} className={`${stijl} ${className}`.trim()} data-label={effectiefLabel} {...props}>
      {label ? (
        <span data-cel-label="" className="hidden" aria-hidden={tabelVariant === "gestapeld" ? "true" : undefined}>
          {label}
        </span>
      ) : null}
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
