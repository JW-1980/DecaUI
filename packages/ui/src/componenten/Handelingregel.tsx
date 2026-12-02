import type { Revisie } from "@boekhouder/contracts";
import { Link2, Lock, Redo2, Undo2 } from "lucide-react";
import { useId, useState, type ReactNode } from "react";
import { formatDatumTijd } from "../format";
import { Herkomstlabel, type HandelingBron } from "./Herkomstlabel";
import { Knop } from "./Knop";
import { Revisiehistorie } from "./Revisiehistorie";
import { Statuslabel, type Toon } from "./Status";
import { UitklapPijl, UitklapVlak } from "./UitklapVlak";

/**
 * Terugdraaiklasse van een handeling, zoals het revisiejournaal (`uitbreiding_revisie.terugdraaiklasse`, migratie 227)
 * haar vastlegt: terug te draaien, alleen te compenseren met een nieuwe handeling, of onomkeerbaar.
 */
export type Terugdraaiklasse = "terugdraaibaar" | "compenseerbaar" | "onomkeerbaar";

export const TERUGDRAAIKLASSE_LABEL: Readonly<Record<Terugdraaiklasse, string>> = {
  terugdraaibaar: "Terug te draaien",
  compenseerbaar: "Compenseerbaar",
  onomkeerbaar: "Onomkeerbaar",
};

/** Grenzen waarop terugdraaien stopt; elke grens heeft een eigen route. */
export type GrensSoort =
  | "periode-afgesloten"
  | "boekjaar-afgesloten"
  | "btw-ingediend"
  | "factuur-verzonden"
  | "betaling-gekoppeld"
  | "gesynchroniseerd"
  | "hulp-nodig";

export interface HandelingGrens {
  soort: GrensSoort;
  /** Extra context, bijvoorbeeld "Tijdvak 3e kwartaal 2026". */
  toelichting?: string;
}

export interface GrensRoute {
  label: string;
  uitleg: string;
  /** Label van de knop naar de route; zonder actie is wachten de route. */
  actie?: string;
  toon: Toon;
}

/** De route per grens (I4: correctie als wijzigingsboeking; I7 en I8 via creditnota en suppletie). */
export const GRENS_ROUTES: Readonly<Record<GrensSoort, GrensRoute>> = {
  "periode-afgesloten": {
    label: "Periode afgesloten",
    uitleg: "De periode is afgesloten; deze boeking verandert niet meer. Corrigeer met een wijzigingsboeking in een open periode.",
    actie: "Wijzigingsboeking maken",
    toon: "aandacht",
  },
  "boekjaar-afgesloten": {
    label: "Boekjaar afgesloten",
    uitleg: "Het boekjaar is afgesloten. Corrigeer met een wijzigingsboeking in het open boekjaar.",
    actie: "Wijzigingsboeking maken",
    toon: "aandacht",
  },
  "btw-ingediend": {
    label: "Btw-aangifte ingediend",
    uitleg: "De btw-aangifte over dit tijdvak is ingediend. Corrigeer met een suppletie.",
    actie: "Suppletie voorbereiden",
    toon: "aandacht",
  },
  "factuur-verzonden": {
    label: "Factuur verzonden",
    uitleg: "De factuur is verzonden en kan niet worden teruggedraaid. Maak een creditnota.",
    actie: "Creditnota maken",
    toon: "aandacht",
  },
  "betaling-gekoppeld": {
    label: "Betaling gekoppeld",
    uitleg: "Er is een betaling aan gekoppeld. Ontkoppel eerst de betaling; daarna kunt u terugdraaien.",
    actie: "Betaling ontkoppelen",
    toon: "aandacht",
  },
  gesynchroniseerd: {
    label: "Wordt gesynchroniseerd",
    uitleg: "De handeling wordt nog gesynchroniseerd. Wacht tot de synchronisatie klaar is en probeer het daarna opnieuw.",
    toon: "info",
  },
  "hulp-nodig": {
    label: "Hulp nodig",
    uitleg: "Deze handeling staat bij Hulp nodig en vraagt eerst een beoordeling door een mens.",
    actie: "Naar Hulp nodig",
    toon: "kritiek",
  },
};

export type HandelingStatus = "uitgevoerd" | "ongedaan";

/** Eén handeling uit het register (revisiejournaal plus sessie en actor uit het auditlog). */
export interface Handeling {
  id: string;
  bron: HandelingBron;
  omschrijving: ReactNode;
  /** Platte tekst voor toegankelijke namen en de terugdraaidialoog; standaard `omschrijving` als die een tekst is. */
  omschrijvingTekst?: string;
  /** ISO-tijdstip (UTC). */
  tijdstip: string;
  status: HandelingStatus;
  terugdraaiklasse: Terugdraaiklasse;
  /** Id's van handelingen waarop deze handeling voortbouwt (`hangt_af_van`). */
  hangtAfVan?: readonly string[];
  /** Een grens waardoor terugdraaien nu niet kan. */
  grens?: HandelingGrens;
  /** Sessie uit het auditlog, als leesbare tekst. */
  sessie?: string;
}

export function handelingTekst(h: Handeling): string {
  return h.omschrijvingTekst ?? (typeof h.omschrijving === "string" ? h.omschrijving : h.id);
}

/** Waarom een handeling niet terug kan, of `null` als het kan. */
export function terugdraaiBlokkade(h: Handeling): { soort: "grens"; grens: HandelingGrens } | { soort: "onomkeerbaar" } | null {
  if (h.grens) return { soort: "grens", grens: h.grens };
  if (h.terugdraaiklasse === "onomkeerbaar") return { soort: "onomkeerbaar" };
  return null;
}

export interface HandelingregelProps {
  handeling: Handeling;
  /** Terugdraaien (of compenseren bij klasse `compenseerbaar`); krijgt de id van de handeling. *Ongedaan maken* is alleen de toast-actie direct na een handeling. */
  onOngedaanMaken?: (id: string) => void;
  /** Opnieuw doen na ongedaan maken; krijgt de id van de handeling. */
  onOpnieuwDoen?: (id: string) => void;
  /** De route bij een grens volgen (suppletie, creditnota, ...). */
  onRoute?: (id: string, grens: GrensSoort) => void;
  /** Leesbare namen van de handelingen in `hangtAfVan`; ontbreekt een naam, dan staat de id er. */
  afhankelijkheidNamen?: Readonly<Record<string, string>>;
  /** De revisie-diff (voor/na) in het uitklappaneel, getoond met `Revisiehistorie`. */
  revisies?: readonly Revisie[];
  veldLabels?: Record<string, string>;
  /** Eigen inhoud in het uitklappaneel, onder de revisies. */
  details?: ReactNode;
  /** De handeling loopt (knoppen uit). */
  bezig?: boolean;
  className?: string;
}

/**
 * Eén handeling uit het register: bron, wat, wanneer, status, terugdraaiklasse, afhankelijkheden en de acties
 * ongedaan maken en opnieuw doen. Een handeling op een grens of een onomkeerbare handeling heeft geen terugdraaiknop
 * en toont de route. De regel is presentatie: de app-laag controleert het recht en de grens opnieuw.
 */
export function Handelingregel({
  handeling: h,
  onOngedaanMaken,
  onOpnieuwDoen,
  onRoute,
  afhankelijkheidNamen = {},
  revisies,
  veldLabels = {},
  details,
  bezig = false,
  className = "",
}: HandelingregelProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const blokkade = terugdraaiBlokkade(h);
  const route = blokkade?.soort === "grens" ? GRENS_ROUTES[blokkade.grens.soort] : null;
  const heeftUitklap = (revisies && revisies.length > 0) || details;
  const compenseer = h.terugdraaiklasse === "compenseerbaar";
  const afh = h.hangtAfVan ?? [];

  const status =
    h.status === "ongedaan" ? (
      <Statuslabel toon="neutraal" icoon={<Undo2 size={14} />}>
        Teruggedraaid
      </Statuslabel>
    ) : route ? (
      <Statuslabel toon={route.toon} icoon={<Lock size={14} />}>
        {route.label}
      </Statuslabel>
    ) : (
      <Statuslabel toon="succes">Uitgevoerd</Statuslabel>
    );

  return (
    <div
      data-handeling={h.id}
      aria-labelledby={`${id}-wat`}
      role="group"
      className={`rounded-lg border border-on-surface/[0.09] bg-surface-container-lowest/90 p-3 ${className}`}
    >
      <div className="flex flex-wrap items-start gap-x-3 gap-y-2">
        <Herkomstlabel bron={h.bron} details={h.sessie ? [["Sessie", h.sessie]] : []} />
        <p id={`${id}-wat`} className={`min-w-0 flex-1 basis-48 text-title-sm text-on-surface [overflow-wrap:anywhere] ${h.status === "ongedaan" ? "line-through decoration-on-surface-variant" : ""}`}>
          {h.omschrijving}
        </p>
        <time dateTime={h.tijdstip} className="text-body-sm tabular-nums text-on-surface-variant">
          {formatDatumTijd(h.tijdstip)}
        </time>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        {status}
        <Statuslabel toon="neutraal" icoon={h.terugdraaiklasse === "onomkeerbaar" ? <Lock size={14} /> : undefined}>
          {TERUGDRAAIKLASSE_LABEL[h.terugdraaiklasse]}
        </Statuslabel>
        <span className="ml-auto flex flex-wrap gap-1">
          {h.status === "uitgevoerd" && !blokkade && onOngedaanMaken ? (
            <Knop variant="tekst" icoon={<Undo2 size={16} />} bezig={bezig} disabled={bezig} aria-describedby={`${id}-wat`} onClick={() => onOngedaanMaken(h.id)}>
              {compenseer ? "Compenseren" : "Terugdraaien"}
            </Knop>
          ) : null}
          {h.status === "ongedaan" && onOpnieuwDoen ? (
            <Knop variant="tekst" icoon={<Redo2 size={16} />} bezig={bezig} disabled={bezig} aria-describedby={`${id}-wat`} onClick={() => onOpnieuwDoen(h.id)}>
              Opnieuw doen
            </Knop>
          ) : null}
        </span>
      </div>
      {h.status === "uitgevoerd" && route ? (
        <div className="mt-2 flex flex-wrap items-center gap-2 text-body-sm text-on-surface">
          <p className="min-w-0 flex-1">
            {route.uitleg}
            {blokkade?.soort === "grens" && blokkade.grens.toelichting ? ` (${blokkade.grens.toelichting})` : ""}
          </p>
          {route.actie && onRoute && blokkade?.soort === "grens" ? (
            <Knop variant="secundair" aria-describedby={`${id}-wat`} onClick={() => onRoute(h.id, blokkade.grens.soort)}>
              {route.actie}
            </Knop>
          ) : null}
        </div>
      ) : null}
      {h.status === "uitgevoerd" && blokkade?.soort === "onomkeerbaar" ? (
        <p className="mt-2 text-body-sm text-on-surface">Deze handeling is onomkeerbaar en kan niet worden teruggedraaid of gecompenseerd.</p>
      ) : null}
      {compenseer && h.status === "uitgevoerd" && !blokkade ? (
        <p className="mt-1 text-body-sm text-on-surface-variant">Compenseren legt een nieuwe handeling vast die het effect opheft; er wordt niets verwijderd.</p>
      ) : null}
      {afh.length > 0 ? (
        <p className="mt-2 flex flex-wrap items-center gap-1 text-body-sm text-on-surface-variant">
          <Link2 size={14} aria-hidden="true" />
          <span>Hangt af van:</span>
          {afh.map((a, i) => (
            <span key={a} className="text-on-surface">
              {afhankelijkheidNamen[a] ?? "een eerdere handeling"}
              {i < afh.length - 1 ? "," : ""}
            </span>
          ))}
        </p>
      ) : null}
      {heeftUitklap ? (
        <div className="mt-2">
          <button
            type="button"
            aria-expanded={open}
            aria-controls={`${id}-detail`}
            aria-describedby={`${id}-wat`}
            onClick={() => setOpen((o) => !o)}
            className="inline-flex min-h-11 items-center gap-1 rounded-md px-1 text-body-sm text-primary hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-secondary"
          >
            Wijzigingen tonen
            <UitklapPijl open={open} />
          </button>
          <UitklapVlak id={`${id}-detail`} open={open}>
            <div className="space-y-2 pt-1">
              {revisies && revisies.length > 0 ? (
                <Revisiehistorie revisies={revisies} veldLabels={veldLabels} magHerstellen={false} onHerstel={() => null} titel="Wijzigingen" uitleg="Voor en na deze handeling." />
              ) : null}
              {details}
            </div>
          </UitklapVlak>
        </div>
      ) : null}
    </div>
  );
}
