import { CalendarClock } from "lucide-react";
import { useId, useState, type ReactNode } from "react";
import { formatDatumTijd } from "../format";
import { toonIcoon } from "./Status";
import { UitklapPijl, UitklapVlak } from "./UitklapVlak";

export type TijdlijnToon = "info" | "succes" | "aandacht" | "kritiek" | "neutraal" | "gepland";

export interface TijdlijnGebeurtenis {
  id: string;
  /** ISO-tijdstip of Date; wordt als `<time datetime>` getoond. */
  tijd: string | Date;
  titel: ReactNode;
  tekst?: ReactNode;
  wie?: ReactNode;
  toon?: TijdlijnToon;
  icoon?: ReactNode;
  /** Uitklapbare toelichting (immersieve standaard *Uitklapbare details*). */
  details?: ReactNode;
}

export interface TijdlijnProps {
  gebeurtenissen: readonly TijdlijnGebeurtenis[];
  /** Verplichte toegankelijke naam van de lijst. */
  label: string;
  volgorde?: "oud-eerst" | "nieuw-eerst";
  className?: string;
}

const icoonKleur: Record<TijdlijnToon, string> = {
  succes: "text-status-succes-tekst",
  aandacht: "text-status-aandacht-tekst",
  kritiek: "text-status-kritiek-tekst",
  info: "text-status-info-tekst",
  neutraal: "text-on-surface-variant",
  gepland: "text-on-surface-variant",
};

/**
 * Gebeurtenissen in volgorde van tijd als verticale lijst met lijn en punten (Podium: vlak, dunne lijn, de toon in het
 * pictogram). Toelichting per gebeurtenis klapt open zoals elke uitklapper. De tijdlijn vertelt wat er gebeurde; hoe
 * velden veranderden staat in `Revisiehistorie`.
 */
export function Tijdlijn({ gebeurtenissen, label, volgorde = "oud-eerst", className = "" }: TijdlijnProps) {
  const lijst = volgorde === "nieuw-eerst" ? [...gebeurtenissen].reverse() : gebeurtenissen;
  return (
    <ol aria-label={label} className={`m-0 list-none p-0 ${className}`}>
      {lijst.map((g, i) => (
        <TijdlijnItem key={g.id} g={g} laatste={i === lijst.length - 1} recentste={volgorde === "nieuw-eerst" ? i === 0 : i === lijst.length - 1} />
      ))}
    </ol>
  );
}

function TijdlijnItem({ g, laatste, recentste }: { g: TijdlijnGebeurtenis; laatste: boolean; recentste: boolean }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const toon = g.toon ?? "info";
  const iso = typeof g.tijd === "string" ? g.tijd : g.tijd.toISOString();
  return (
    <li className="relative pb-3 pl-8 last:pb-0" data-toon={toon}>
      {!laatste ? <span aria-hidden="true" className="absolute top-7 bottom-0 left-[11px] w-px bg-on-surface/[0.12]" /> : null}
      <span
        aria-hidden="true"
        className={`absolute top-1 left-0 inline-flex size-6 items-center justify-center rounded-full border bg-surface-container-lowest ${icoonKleur[toon]} ${
          toon === "gepland" ? "border-dashed border-outline" : "border-on-surface/[0.12]"
        }`}
      >
        {g.icoon ?? (toon === "gepland" ? <CalendarClock size={13} /> : toonIcoon(toon, 13))}
      </span>
      <div className="flex flex-wrap items-baseline gap-x-2">
        <span id={`${id}-titel`} className="text-title-sm text-on-surface">
          {g.titel}
        </span>
        {toon === "gepland" ? <span className="text-label-sm text-on-surface-variant">Gepland</span> : null}
        <time dateTime={iso} className="text-body-sm tabular-nums text-on-surface-variant">
          {formatDatumTijd(iso)}
        </time>
        {recentste ? <span className="sr-only">(laatste gebeurtenis)</span> : null}
      </div>
      {g.wie ? <p className="text-body-sm text-on-surface-variant">{g.wie}</p> : null}
      {g.tekst ? <p className="text-body-sm text-on-surface">{g.tekst}</p> : null}
      {g.details ? (
        <>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={`${id}-details`}
            aria-describedby={`${id}-titel`}
            onClick={() => setOpen((o) => !o)}
            className="mt-0.5 inline-flex min-h-11 items-center gap-1 rounded-md px-1 text-body-sm text-primary hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-secondary"
          >
            Details
            <UitklapPijl open={open} />
          </button>
          <UitklapVlak id={`${id}-details`} open={open}>
            <div className="rounded-md bg-on-surface/[0.04] p-2 text-body-sm text-on-surface">{g.details}</div>
          </UitklapVlak>
        </>
      ) : null}
    </li>
  );
}
