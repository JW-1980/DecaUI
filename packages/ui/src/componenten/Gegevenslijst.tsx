import type { ReactNode } from "react";
import { Knop } from "./Knop";
import { Statuslabel, type Toon } from "./Status";

/** Status bij een regel; altijd via `Statuslabel` (pictogram + tekst + kleur, nooit kleur alleen). */
export interface GegevenslijstStatus {
  toon: Toon;
  tekst: ReactNode;
  /** Ander pictogram dan het standaardpictogram van de toon. */
  icoon?: ReactNode;
}

/** Een eenvoudige tekstactie bij een regel; het component maakt er een `Knop` met de term in de naam van. */
export interface GegevenslijstTekstActie {
  label: string;
  onKlik: () => void;
}

export interface GegevenslijstItem {
  /**
   * Stabiele sleutel; komt ook in `data-veld` op de regel, zodat tests en schermen een regel kunnen vinden.
   * Zonder sleutel valt het component terug op de positie in de lijst.
   */
  sleutel?: string;
  /** De term (`<dt>`). */
  term: ReactNode;
  /**
   * De waarde (`<dd>`). `null`, `undefined` of een lege tekst toont een streepje met de spraaktekst
   * `legeTekst`; geef dan meestal een `status` mee die zegt waarom de waarde ontbreekt.
   */
  waarde?: ReactNode;
  /** De waarde ontbreekt: toon altijd een streepje met spraaktekst, ook als `waarde` iets bevat. */
  leeg?: boolean;
  /** Bedrag: rechts uitgelijnd in een monospace met tabular-nums. */
  bedrag?: boolean;
  /** Statuslabel naast de waarde (bijvoorbeeld *Letterlijk gevonden* of *Hulp nodig*). */
  status?: GegevenslijstStatus;
  /**
   * Eén bediening naast de waarde: een eigen element (bijvoorbeeld een `Knop variant="tekst"` met een naam die
   * de term noemt) of `{ label, onKlik }`, waarvan het component een tekstknop maakt met de term als toegankelijke naam.
   */
  actie?: ReactNode | GegevenslijstTekstActie;
  /** `data-testid` op de regel. */
  testId?: string;
  /** Extra klassen voor de regel. */
  className?: string;
  /** De waarde in een vaste breedte (`font-mono`, tabular-nums), bijv. een IBAN of kenmerk. */
  mono?: boolean;
  /** Extra klassen voor de waarde zelf (bijv. een kleur of `font-semibold`). */
  waardeKlasse?: string;
}

/** Oudere naam van {@link GegevenslijstItem}. */
export type Gegeven = GegevenslijstItem;

export interface GegevenslijstProps {
  items: readonly GegevenslijstItem[];
  /** `standaard` (10px per regel) of `dicht` (6px, voor zijpanelen en telefoon). */
  variant?: "standaard" | "dicht";
  /**
   * Term naast de waarde, waarde rechts (standaard); `onder`: term erboven; `kolommen`: twee vaste kolommen
   * (term links, waarde links uitgelijnd in de tweede kolom), op een smal scherm onder elkaar.
   */
  uitlijning?: "naast" | "onder" | "kolommen";
  /** Een 1px-lijn tussen de regels; standaard aan. */
  scheiding?: boolean;
  /** Aantal kolommen vanaf een brede container; standaard 1. */
  kolommen?: 1 | 2 | 3 | 4;
  /** Markeert de laatste regel als totaalregel met een lijn erboven. */
  totaal?: boolean;
  /** Toont een skelet in plaats van de regels. */
  laden?: boolean;
  /** Toegankelijke naam van de lijst (optioneel; meestal geeft de kaartkop al context). */
  label?: string;
  /** Spraaktekst bij een lege waarde. */
  legeTekst?: string;
  /** Zichtbaar teken bij een lege waarde; standaard een streepje. `false`: niets zichtbaar (de spraaktekst blijft). */
  leegTeken?: ReactNode | false;
  /** `id` op de `<dl>`. */
  id?: string;
  /** `data-testid` op de `<dl>`. */
  testId?: string;
  className?: string;
}

const kolomklasse: Record<1 | 2 | 3 | 4, string> = {
  1: "",
  2: "grid sm:grid-cols-2 gap-x-6",
  3: "grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6",
  4: "grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-x-6",
};

const isLeeg = (waarde: ReactNode) =>
  waarde === null || waarde === undefined || waarde === false || (typeof waarde === "string" && waarde.trim() === "");

const isTekstActie = (actie: unknown): actie is GegevenslijstTekstActie =>
  typeof actie === "object" &&
  actie !== null &&
  !("$$typeof" in actie) &&
  typeof (actie as GegevenslijstTekstActie).label === "string" &&
  typeof (actie as GegevenslijstTekstActie).onKlik === "function";

/**
 * Gegevenslijst: een sleutel-waardelijst met echte `<dl>`, `<dt>` en `<dd>` (catalogus `gegevenslijst`,
 * docs/COMPONENTEN-STANDAARDISATIE.md §5.7). Toont alleen; rekent en bewaart niets.
 */
export function Gegevenslijst({
  items,
  variant = "standaard",
  uitlijning = "naast",
  scheiding = true,
  kolommen = 1,
  totaal = false,
  laden = false,
  label,
  legeTekst = "niet ingevuld",
  leegTeken = "—",
  id,
  testId,
  className = "",
}: GegevenslijstProps) {
  if (laden) {
    return (
      <div
        className={`grid gap-3 ${kolomklasse[kolommen]} ${className}`}
        role="status"
        aria-busy="true"
        aria-label="Gegevens worden geladen"
      >
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-5 animate-pulse motion-reduce:animate-none rounded-sm bg-surface-container" />
        ))}
      </div>
    );
  }
  const opvulling = variant === "dicht" ? "py-1.5" : "py-2.5";
  const rij =
    uitlijning === "onder"
      ? "flex flex-col items-start gap-1"
      : uitlijning === "kolommen"
        ? "grid grid-cols-1 items-baseline gap-x-4 gap-y-1 sm:grid-cols-[minmax(8rem,14rem)_minmax(0,1fr)]"
        : "flex flex-wrap items-center justify-between gap-x-4 gap-y-1";
  // Eén kolom: `divide-y` op de lijst; meer kolommen: een lijn per regel (divide-y werkt niet in een raster).
  const lijnen = scheiding && kolommen === 1 ? "divide-y divide-outline-variant" : "";
  return (
    <dl id={id} data-testid={testId} aria-label={label} className={`m-0 p-0 ${lijnen} ${kolomklasse[kolommen]} ${className}`}>
      {items.map((item, i) => {
        const laatste = i === items.length - 1;
        const lijn = scheiding && kolommen > 1 && !laatste ? "border-b border-outline-variant" : "";
        const totaalrij = totaal && laatste ? "border-t border-outline font-semibold" : "";
        const leeg = item.leeg === true || isLeeg(item.waarde);
        return (
          <div
            key={item.sleutel ?? i}
            data-veld={item.sleutel}
            data-testid={item.testId}
            className={`${rij} ${opvulling} ${item.className ?? ""} ${lijn} ${totaalrij}`}
          >
            <dt className="m-0 min-w-0 text-body-md text-on-surface-variant">{item.term}</dt>
            <dd className={`m-0 flex min-w-0 max-w-full flex-wrap items-center gap-2 ${uitlijning === "naast" ? "justify-end" : "justify-start"}`}>
              {leeg ? (
                item.status ? null : (
                  <span data-leeg="">
                    {leegTeken === false ? null : (
                      <span aria-hidden="true" className="text-on-surface-variant">
                        {leegTeken}
                      </span>
                    )}
                    <span className="sr-only">{legeTekst}</span>
                  </span>
                )
              ) : (
                <span
                  className={`min-w-0 max-w-full break-words [overflow-wrap:anywhere] text-title-sm text-on-surface ${item.bedrag ? `whitespace-nowrap font-mono tabular-nums ${uitlijning === "kolommen" ? "" : "text-right"}` : ""} ${
                    item.mono && !item.bedrag ? "font-mono tabular-nums" : ""
                  } ${item.waardeKlasse ?? ""}`}
                >
                  {item.waarde}
                </span>
              )}
              {item.status ? (
                <Statuslabel afbreken toon={item.status.toon} icoon={item.status.icoon}>
                  {item.status.tekst}
                </Statuslabel>
              ) : null}
              {isTekstActie(item.actie) ? (
                <Knop variant="tekst" onClick={item.actie.onKlik} className="shrink-0">
                  {item.actie.label}
                  <span className="sr-only">: {item.term}</span>
                </Knop>
              ) : (
                (item.actie as ReactNode) ?? null
              )}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
