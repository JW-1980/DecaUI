import {
  closestCenter,
  pointerWithin,
  type CollisionDetection,
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useDroppable,
  useSensor,
  useSensors,
  type Announcements,
  type DragEndEvent,
  type DragStartEvent,
  type UniqueIdentifier,
} from "@dnd-kit/core";
import { rectSortingStrategy, SortableContext, sortableKeyboardCoordinates, useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";
import { useAnimatieVoorkeur } from "../animaties/voorkeur";
import { uitRijProps, useVerdwijnendeRijen } from "../animaties/hooks";
import { useId, useState, type CSSProperties, type ReactNode } from "react";

/**
 * Herbruikbare sleepzones (TILES-1, `docs/IKWIL-TILES-FO.md` §6): een gebied **boven** met een
 * beperkt aantal plekken (de geplaatste items, in volgorde) en een gebied **onder** met alles wat nog
 * beschikbaar is. Slepen tussen en binnen de gebieden, met muis, aanraking en toetsenbord
 * (dnd-kit; spatie pakt op, pijltjes verplaatsen, spatie zet neer, Esc annuleert). De knoppen die
 * `renderItem` krijgt (`haalWeg`, `zetBoven`) zijn het tweede, altijd beschikbare alternatief voor
 * wie niet kan slepen (WCAG 2.5.7 Sleepbewegingen).
 *
 * De component bewaart niets zelf: na elke handeling krijgt `onWijzig` de nieuwe volgorde van het
 * bovenste gebied, zodat de aanroeper meteen kan opslaan. Items mogen verschillend groot zijn
 * (`breedte`, in rasterkolommen); zo gebruikt het widgetraster dezelfde component.
 */

export interface SleepItem {
  id: string;
  /** Aantal rasterkolommen dat het item inneemt (standaard 1). */
  breedte?: number;
  /** Aantal rasterrijen dat het item inneemt (standaard 1; widgetraster). */
  hoogte?: number;
  /** Een vaste regel (bijv. een menu-caption): zichtbaar, maar niet te verslepen. */
  vast?: boolean;
}

export interface SleepItemBediening {
  zone: "boven" | "onder";
  /** Alleen boven: haalt het item terug naar het onderste gebied. */
  haalWeg?: () => void;
  /** Alleen onder: zet het item achteraan in het bovenste gebied; `undefined` als er geen plek is. */
  zetBoven?: () => void;
  uitgeschakeld: boolean;
}

export interface SleepZonesTeksten {
  boven: string;
  onder: string;
  /** Tekst in een lege plek boven. */
  legePlek: string;
  /** Tekst als het onderste gebied leeg is. */
  ondersteLeeg: string;
  /** Toegankelijke naam van de sleepgreep; `{naam}` wordt vervangen. */
  greep: string;
  /** Instructie voor schermlezers bij het oppakken. */
  instructie: string;
  opgepakt: string;
  verplaatst: string;
  neergezet: string;
  geannuleerd: string;
  vol: string;
  /** Tellertje onder het bovenste gebied; `{bezet}` en `{max}` worden vervangen. */
  plekken?: string;
  /** Label van de ongedaan-knop; standaard "Ongedaan maken". */
  ongedaan?: string;
}

export interface SleepZonesProps<T extends SleepItem> {
  boven: readonly T[];
  onder: readonly T[];
  /** Aantal plekken boven. Ontbreekt bij een verticale lijst. */
  plekken?: number;
  /** Aantal rasterkolommen (boven en onder). */
  kolommen?: number;
  /**
   * `raster` (standaard): tegels naast elkaar met een beperkt aantal plekken, zoals het
   * dashboard. `lijst`: één verticale kolom zonder plekken, zoals het menu (MENU-2).
   */
  richting?: "raster" | "lijst";
  onWijzig: (bovenIds: string[]) => void;
  renderItem: (item: T, bediening: SleepItemBediening) => ReactNode;
  /** De naam van een item voor aankondigingen en de greep. */
  naam: (item: T) => string;
  teksten: SleepZonesTeksten;
  /** Alles zichtbaar maar niet bedienbaar (bijv. "Automatisch ordenen" staat aan). */
  uitgeschakeld?: boolean;
  /** Extra inhoud rechts in de kop van het onderste gebied (bijv. de knop "Maak Tile"). */
  onderActie?: ReactNode;
  /**
   * Eigen plaatsingsregel (widgetraster met breedte én hoogte): `true` als deze volgorde boven past.
   * Zonder deze functie geldt het aantal `plekken` (som van de breedtes).
   */
  pastBoven?: (bovenIds: string[]) => boolean;
  /** `lijst` biedt een verticale lijst met dezelfde sortering (voor kleine schermen). */
  variant?: "slepen" | "lijst";
  /** Toont de teller "x van y plekken bezet" (standaard aan). */
  toonTeller?: boolean;
}

const BOVEN = "zone:boven";
/**
 * Het doel is wat onder de wijzer (muis of vinger) ligt; een item gaat voor de zone eromheen. Zonder
 * wijzer (toetsenbord) of buiten elk doel: het dichtstbijzijnde midden.
 */
const doelOnderWijzer: CollisionDetection = (args) => {
  const onder = pointerWithin(args);
  if (onder.length) {
    const items = onder.filter((c) => !String(c.id).startsWith("zone:"));
    return items.length ? items : onder;
  }
  return closestCenter(args);
};
/** Kolommen via CSS-variabelen, zodat het raster op telefoon en tablet smaller wordt. */
const RASTER = "grid gap-3 [--kolommen:1] sm:[--kolommen:min(2,var(--kolommen-max))] lg:[--kolommen:var(--kolommen-max)] [grid-template-columns:repeat(var(--kolommen),minmax(0,1fr))]";
const ONDER = "zone:onder";

/** Gebruikt het aantal kolommen dat een reeks items inneemt. */
export function bezettePlekken(items: readonly SleepItem[]): number {
  return items.reduce((som, i) => som + Math.max(1, i.breedte ?? 1), 0);
}

/**
 * De nieuwe volgorde boven na het neerzetten van `actief` op `doel` (een item-id of een zone).
 * Puur, zodat de regels los te testen zijn. `null` = niets veranderen (geen plek, of geen doel).
 */
export function naSlepen<T extends SleepItem>(boven: readonly T[], onder: readonly T[], plekken: number, actief: string, doel: string | null, pastBoven?: (ids: string[]) => boolean): string[] | null {
  const nieuw = naSlepenZonderControle(boven, onder, plekken, actief, doel, pastBoven !== undefined);
  if (nieuw && pastBoven && !pastBoven(nieuw)) return null;
  return nieuw;
}

function naSlepenZonderControle<T extends SleepItem>(boven: readonly T[], onder: readonly T[], plekken: number, actief: string, doel: string | null, eigenRegel: boolean): string[] | null {
  if (doel === null) return null;
  const ids = boven.map((i) => i.id);
  const vanBoven = ids.includes(actief);
  const item = boven.find((i) => i.id === actief) ?? onder.find((i) => i.id === actief);
  if (!item) return null;
  const doelBoven = doel === BOVEN || ids.includes(doel);
  if (!doelBoven) {
    // Naar onder: alleen zinvol als het van boven komt.
    return vanBoven ? ids.filter((i) => i !== actief) : null;
  }
  if (vanBoven) {
    if (doel === BOVEN || doel === actief) {
      return doel === BOVEN ? [...ids.filter((i) => i !== actief), actief] : null;
    }
    const van = ids.indexOf(actief);
    const naar = ids.indexOf(doel);
    const nieuw = [...ids];
    nieuw.splice(van, 1);
    nieuw.splice(naar, 0, actief);
    return nieuw;
  }
  // Van onder naar boven: alleen als er plek is.
  if (!eigenRegel && bezettePlekken(boven) + Math.max(1, item.breedte ?? 1) > plekken) return null;
  if (doel === BOVEN) return [...ids, actief];
  const nieuw = [...ids];
  nieuw.splice(ids.indexOf(doel), 0, actief);
  return nieuw;
}

function Zone({ id, kop, actie, voet, children, uitgeschakeld }: { id: string; kop: string; actie?: ReactNode; voet?: ReactNode; children: ReactNode; uitgeschakeld: boolean }) {
  const { setNodeRef, isOver } = useDroppable({ id, disabled: uitgeschakeld });
  const kopId = useId();
  return (
    <section aria-labelledby={kopId} className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 id={kopId} className="text-title-md text-on-surface">
          {kop}
        </h3>
        {actie}
      </div>
      <div
        ref={setNodeRef}
        data-testid={id === BOVEN ? "zone-boven-doel" : "zone-onder-doel"}
        className={`rounded-lg border border-dashed p-3 ${isOver ? "border-primary bg-surface-container-low" : "border-outline-variant"}`}
      >
        {children}
      </div>
      {voet}
    </section>
  );
}

function Sorteerbaar<T extends SleepItem>({ item, zone, props, bediening, minder }: { item: T; zone: "boven" | "onder"; props: SleepZonesProps<T>; bediening: SleepItemBediening; minder: boolean }) {
  const vast = item.vast === true;
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: item.id, disabled: bediening.uitgeschakeld || vast, data: { zone } });
  const lijst = props.richting === "lijst";
  const stijl: CSSProperties = {
    transform: CSS.Translate.toString(transform),
    transition: minder ? undefined : transition,
    // Een breed item (widget) neemt op een smal raster de hele rij (zie RASTER); vanaf `lg` zijn breedte.
    ["--breedte" as string]: Math.max(1, item.breedte ?? 1),
    gridRow: !lijst && item.hoogte && item.hoogte > 1 ? `span ${item.hoogte} / span ${item.hoogte}` : undefined,
    opacity: isDragging ? 0.4 : undefined,
  };
  return (
    <li ref={setNodeRef} style={stijl} data-zone={zone} data-id={item.id} className={`relative flex min-w-0 items-stretch ${lijst ? "w-full" : "[grid-column:1/-1] lg:[grid-column:span_var(--breedte)/span_var(--breedte)] sm:[grid-column:auto]"}`}>
      {vast ? (
        <span aria-hidden="true" className="w-11 shrink-0 rounded-l-lg border border-r-0 border-outline-variant bg-surface-container-low" />
      ) : (
        <button
          type="button"
          {...attributes}
          {...listeners}
          aria-disabled={bediening.uitgeschakeld || undefined}
          disabled={bediening.uitgeschakeld}
          aria-label={props.teksten.greep.replace("{naam}", props.naam(item))}
          className="flex w-11 shrink-0 cursor-grab touch-none items-center justify-center rounded-l-lg border border-r-0 border-outline-variant bg-surface-container-low text-on-surface-variant focus:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed"
        >
          <GripVertical size={16} aria-hidden="true" />
        </button>
      )}
      <div className="min-w-0 flex-1">{props.renderItem(item, bediening)}</div>
    </li>
  );
}

export function SleepZones<T extends SleepItem>(props: SleepZonesProps<T>) {
  const { boven, onder, kolommen = 3, onWijzig, teksten, uitgeschakeld = false, naam, toonTeller = true } = props;
  const richting = props.richting ?? (props.variant === "lijst" ? "lijst" : "raster");
  const lijst = richting === "lijst";
  const plekken = props.plekken ?? (lijst ? Number.MAX_SAFE_INTEGER : 0);
  // Gedeelde animatievoorkeur (ANIM-1 t/m ANIM-4): slepen beweegt als micro-interactie.
  const minder = !useAnimatieVoorkeur();
  const [actief, setActief] = useState<string | null>(null);
  const [geschiedenis, setGeschiedenis] = useState<string[][]>([]);
  const bovenRijen = useVerdwijnendeRijen(boven, (i) => i.id);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );
  const alle = [...boven, ...onder];
  const naamVan = (id: UniqueIdentifier) => {
    const item = alle.find((i) => i.id === String(id));
    return item ? naam(item) : String(id);
  };
  const pastBoven = props.pastBoven;
  const vrij = pastBoven || lijst ? 0 : plekken - bezettePlekken(boven);
  const pastErbij = (item: T) => (pastBoven ? pastBoven([...boven.map((i) => i.id), item.id]) : lijst ? true : Math.max(1, item.breedte ?? 1) <= vrij);
  const vol = lijst ? false : pastBoven ? onder.length > 0 && !onder.some(pastErbij) : vrij <= 0;
  const bezet = bezettePlekken(boven);
  const tellerTekst = (teksten.plekken ?? "{bezet} van {max} plekken bezet").replace("{bezet}", String(bezet)).replace("{max}", String(plekken));
  const wijzig = (nieuw: string[]) => {
    const huidig = boven.map((i) => i.id);
    if (nieuw.length === huidig.length && nieuw.every((id, i) => id === huidig[i])) return;
    setGeschiedenis((h) => [...h, huidig]);
    onWijzig(nieuw);
  };
  const ongedaan = () => {
    const vorige = geschiedenis[geschiedenis.length - 1];
    if (!vorige) return;
    onWijzig(vorige);
    setGeschiedenis((h) => h.slice(0, -1));
  };
  const announcements: Announcements = {
    onDragStart: ({ active }) => teksten.opgepakt.replace("{naam}", naamVan(active.id)),
    onDragOver: ({ active, over }) => (over ? teksten.verplaatst.replace("{naam}", naamVan(active.id)).replace("{doel}", over.id === BOVEN ? teksten.boven : over.id === ONDER ? teksten.onder : naamVan(over.id)) : undefined),
    onDragEnd: ({ active }) => teksten.neergezet.replace("{naam}", naamVan(active.id)),
    onDragCancel: ({ active }) => teksten.geannuleerd.replace("{naam}", naamVan(active.id)),
  };
  const opStart = (e: DragStartEvent) => setActief(String(e.active.id));
  const opEinde = (e: DragEndEvent) => {
    setActief(null);
    const nieuw = naSlepen(boven, onder, plekken, String(e.active.id), e.over ? String(e.over.id) : null, pastBoven);
    if (nieuw) wijzig(nieuw);
  };
  // Responsief: 1 kolom op een telefoon, hoogstens 2 vanaf 640 px, `kolommen` vanaf 1024 px.
  const raster = { "--kolommen-max": kolommen } as CSSProperties;
  const actiefItem = actief ? alle.find((i) => i.id === actief) : undefined;
  return (
    <DndContext
      sensors={sensors}
      collisionDetection={doelOnderWijzer}
      onDragStart={opStart}
      onDragEnd={opEinde}
      onDragCancel={() => setActief(null)}
      accessibility={{ announcements, screenReaderInstructions: { draggable: teksten.instructie } }}
    >
      <div className={`space-y-4 ${uitgeschakeld ? "opacity-50" : ""}`} aria-disabled={uitgeschakeld || undefined}>
        <Zone
          id={BOVEN}
          kop={teksten.boven}
          uitgeschakeld={uitgeschakeld}
          actie={
            geschiedenis.length > 0 && !uitgeschakeld ? (
              <button
                type="button"
                onClick={ongedaan}
                className="inline-flex min-h-11 items-center rounded-md px-2 text-body-md text-primary underline"
              >
                {teksten.ongedaan ?? "Ongedaan maken"}
              </button>
            ) : undefined
          }
          voet={toonTeller ? <p className="text-body-sm text-on-surface-variant">{tellerTekst}</p> : undefined}
        >
          <SortableContext items={boven.map((i) => i.id)} strategy={rectSortingStrategy}>
            <ul className={lijst ? "flex flex-col gap-2" : RASTER} style={!lijst && pastBoven ? { ...raster, gridAutoFlow: "row dense" } : lijst ? undefined : raster} data-testid="zone-boven">
              {bovenRijen.map(({ item, fase }) =>
                fase === "uit" ? (
                  // Net weggehaald: speelt kort uit (useVerdwijnendeRijen), niet sleepbaar en niet bedienbaar.
                  <li key={`uit-${item.id}`} {...uitRijProps("uit", lijst ? "relative flex w-full min-w-0 items-stretch" : "relative flex min-w-0 items-stretch [grid-column:1/-1] lg:[grid-column:span_var(--breedte)/span_var(--breedte)] sm:[grid-column:auto]")} style={{ ["--breedte" as string]: Math.max(1, item.breedte ?? 1) }}>
                    <div className="min-w-0 flex-1">{props.renderItem(item, { zone: "boven", uitgeschakeld: true })}</div>
                  </li>
                ) : (
                  <Sorteerbaar key={item.id} item={item} zone="boven" props={props} minder={minder} bediening={{ zone: "boven", uitgeschakeld, haalWeg: () => wijzig(boven.filter((i) => i.id !== item.id).map((i) => i.id)) }} />
                ),
              )}
              {Array.from({ length: Math.max(0, vrij) }, (_, i) => (
                <li key={`leeg-${i}`} aria-hidden="true" className="flex min-h-20 items-center justify-center rounded-lg border border-dashed border-outline-variant p-3 text-center text-body-sm text-on-surface-variant">
                  {teksten.legePlek}
                </li>
              ))}
            </ul>
          </SortableContext>
        </Zone>
        <Zone id={ONDER} kop={teksten.onder} actie={props.onderActie} uitgeschakeld={uitgeschakeld}>
          <SortableContext items={onder.map((i) => i.id)} strategy={rectSortingStrategy}>
            {onder.length ? (
              <ul className={lijst ? "flex flex-col gap-2" : RASTER} style={lijst ? undefined : raster} data-testid="zone-onder">
                {onder.map((item) => {
                  const past = pastErbij(item);
                  return <Sorteerbaar key={item.id} item={item} zone="onder" props={props} minder={minder} bediening={{ zone: "onder", uitgeschakeld, zetBoven: past ? () => wijzig([...boven.map((i) => i.id), item.id]) : undefined }} />;
                })}
              </ul>
            ) : (
              <p className="text-body-sm text-on-surface-variant">{teksten.ondersteLeeg}</p>
            )}
          </SortableContext>
        </Zone>
        {vol && !uitgeschakeld ? <p className="text-body-sm text-on-surface-variant">{teksten.vol}</p> : null}
      </div>
      <DragOverlay dropAnimation={minder ? null : undefined}>{actiefItem ? <div className="rounded-lg ring-2 ring-primary">{props.renderItem(actiefItem, { zone: "boven", uitgeschakeld: true })}</div> : null}</DragOverlay>
    </DndContext>
  );
}
