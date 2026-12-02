import { ArrowDown, ArrowUp } from "lucide-react";
import { useId, type ReactNode } from "react";
import { Statuslabel, type Toon } from "./Status";
import { LegeToestand } from "./Toestanden";

export interface TaakStatus {
  toon: Toon;
  tekst: ReactNode;
}

export type TaakPrioriteit = "hoog" | "normaal" | "laag";

const PRIORITEIT_RANG: Record<TaakPrioriteit, number> = { hoog: 0, normaal: 1, laag: 2 };
const PRIORITEIT_TOON: Record<TaakPrioriteit, Toon> = { hoog: "aandacht", normaal: "neutraal", laag: "neutraal" };

export interface TaakItem {
  /** Stabiele sleutel; ook het id van het selectievakje. */
  id: string;
  titel: ReactNode;
  beschrijving?: ReactNode;
  /** Extra uitleg, bijvoorbeeld een AI-toelichting of een bronregel. */
  extra?: ReactNode;
  status?: TaakStatus;
  /** Kop boven een groep taken (vandaag, deze week, later). Opeenvolgende taken met dezelfde groep horen bij elkaar. */
  groep?: string;
  /** Prioriteit met een expliciete volgorde: hoog, normaal, laag. */
  prioriteit?: TaakPrioriteit;
  /** Aangevinkt; alleen zinvol samen met `onWissel`. */
  afgevinkt?: boolean;
  /** Zonder deze callback is de taak alleen-lezen en verschijnt er geen selectievakje. */
  onWissel?: () => void;
  /** Een knop of link naast de taak. */
  actie?: ReactNode;
}

export interface TakenlijstProps {
  taken: readonly TaakItem[];
  /** Toegankelijke naam van de lijst. */
  label: string;
  leegTekst?: ReactNode;
  /** Regel onder de lijst, bijvoorbeeld "vinkjes worden niet bewaard". */
  voet?: ReactNode;
  /** Sorteert op prioriteit (stabiel binnen dezelfde prioriteit); standaard aan als een taak een prioriteit heeft. */
  sorteerOpPrioriteit?: boolean;
  /** Toont knoppen om een taak te verplaatsen; de aanroeper bewaart de nieuwe volgorde. */
  verschuifbaar?: boolean;
  onVerplaats?: (id: string, richting: -1 | 1) => void;
  /** Leesbare labels per prioriteit. */
  prioriteitLabels?: Partial<Record<TaakPrioriteit, string>>;
  omhoogLabel?: string;
  omlaagLabel?: string;
  className?: string;
}

/**
 * Een to-do- of checklist: per taak een selectievakje, titel, status en uitleg. Zonder `onWissel`
 * is de lijst alleen-lezen. De lijst bewaart zelf niets; de aanroeper bepaalt de stand en wat een
 * vinkje betekent (in de afsluitlijst is het een geheugensteun, geen boeking).
 */
export function Takenlijst({
  taken,
  label,
  leegTekst = "Er staan geen taken open.",
  voet,
  sorteerOpPrioriteit,
  verschuifbaar = false,
  onVerplaats,
  prioriteitLabels = { hoog: "Hoog", normaal: "Normaal", laag: "Laag" },
  omhoogLabel = "Taak omhoog",
  omlaagLabel = "Taak omlaag",
  className = "",
}: TakenlijstProps) {
  const sorteer = sorteerOpPrioriteit ?? taken.some((t) => t.prioriteit !== undefined);
  const geordend = sorteer
    ? taken.map((taak, index) => ({ taak, index })).sort((a, b) => {
        const links = a.taak.prioriteit ? PRIORITEIT_RANG[a.taak.prioriteit] : 1;
        const rechts = b.taak.prioriteit ? PRIORITEIT_RANG[b.taak.prioriteit] : 1;
        return links - rechts || a.index - b.index;
      }).map(({ taak }) => taak)
    : [...taken];
  if (geordend.length === 0) {
    return (
      <div className={className}>
        <LegeToestand icoon={<span aria-hidden="true">✓</span>} titel="Alles is klaar">
          {leegTekst}
        </LegeToestand>
        {voet}
      </div>
    );
  }
  return (
    <div className={className}>
      <ul aria-label={label} className="mt-3 divide-y divide-outline-variant">
        {geordend.map((taak, index) => {
          const vorige = index > 0 ? geordend[index - 1]?.groep : undefined;
          const nieuweGroep = taak.groep !== undefined && taak.groep !== vorige;
          return (
            <li key={taak.id} className={nieuweGroep ? "list-none" : "list-none"}>
              {nieuweGroep ? (
                <h4 className="pt-3 text-title-sm font-semibold text-on-surface" data-taak-groep="">
                  {taak.groep}
                </h4>
              ) : null}
              <Taak
                taak={taak}
                verschuifbaar={verschuifbaar && onVerplaats !== undefined && !sorteer}
                eerste={index === 0}
                laatste={index === geordend.length - 1}
                onVerplaats={onVerplaats}
                prioriteitLabel={taak.prioriteit ? prioriteitLabels[taak.prioriteit] : undefined}
                omhoogLabel={omhoogLabel}
                omlaagLabel={omlaagLabel}
              />
            </li>
          );
        })}
      </ul>
      {voet}
    </div>
  );
}

function Taak({
  taak,
  verschuifbaar,
  eerste,
  laatste,
  onVerplaats,
  prioriteitLabel,
  omhoogLabel,
  omlaagLabel,
}: {
  taak: TaakItem;
  verschuifbaar: boolean;
  eerste: boolean;
  laatste: boolean;
  onVerplaats?: (id: string, richting: -1 | 1) => void;
  prioriteitLabel?: string;
  omhoogLabel: string;
  omlaagLabel: string;
}) {
  const id = useId();
  const beschrijvingId = `${id}-beschrijving`;
  const statusId = `${id}-status`;
  const beschrevenDoor = [taak.status ? statusId : null, taak.beschrijving ? beschrijvingId : null]
    .filter(Boolean)
    .join(" ");
  return (
    <div className="py-2" data-taak={taak.id}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        {taak.onWissel ? (
          <label
            htmlFor={id}
            className="flex min-h-11 cursor-pointer items-center gap-3 text-title-sm font-medium text-on-surface"
          >
            <input
              id={id}
              type="checkbox"
              className="h-5 w-5 shrink-0"
              checked={taak.afgevinkt ?? false}
              onChange={taak.onWissel}
              aria-describedby={beschrevenDoor || undefined}
            />
            <span>{taak.titel}</span>
          </label>
        ) : (
          <span className="flex min-h-11 items-center text-title-sm font-medium text-on-surface">{taak.titel}</span>
        )}
        <span className="flex flex-wrap items-center gap-2">
          {taak.prioriteit && prioriteitLabel ? (
            <Statuslabel toon={PRIORITEIT_TOON[taak.prioriteit]}>{prioriteitLabel}</Statuslabel>
          ) : null}
          {taak.status ? (
            <span id={statusId}>
              <Statuslabel toon={taak.status.toon}>{taak.status.tekst}</Statuslabel>
            </span>
          ) : null}
          {verschuifbaar ? (
            <span className="flex items-center gap-1 print:hidden">
              <button
                type="button"
                aria-label={`${omhoogLabel}: ${typeof taak.titel === "string" ? taak.titel : taak.id}`}
                disabled={eerste}
                onClick={() => onVerplaats?.(taak.id, -1)}
                className="inline-flex size-11 items-center justify-center rounded-md border border-outline-variant text-on-surface-variant hover:bg-surface-container-low disabled:opacity-40"
              >
                <ArrowUp size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label={`${omlaagLabel}: ${typeof taak.titel === "string" ? taak.titel : taak.id}`}
                disabled={laatste}
                onClick={() => onVerplaats?.(taak.id, 1)}
                className="inline-flex size-11 items-center justify-center rounded-md border border-outline-variant text-on-surface-variant hover:bg-surface-container-low disabled:opacity-40"
              >
                <ArrowDown size={16} aria-hidden="true" />
              </button>
            </span>
          ) : null}
        </span>
      </div>
      {taak.beschrijving ? (
        <p id={beschrijvingId} className="text-body-sm text-on-surface-variant">
          {taak.beschrijving}
        </p>
      ) : null}
      {taak.extra ? <div className="text-body-sm text-on-surface">{taak.extra}</div> : null}
      {taak.actie ? <div className="mt-2">{taak.actie}</div> : null}
    </div>
  );
}
