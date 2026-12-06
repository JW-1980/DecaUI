import { Plug, Puzzle, Server, Sparkles, User } from "lucide-react";
import { useId, useState, type ReactNode } from "react";
import { UitklapPijl, UitklapVlak } from "./UitklapVlak";

/**
 * De vijf bronnen van een handeling: een mens, de AI in de app, een externe AI-client via de MCP-server van de app,
 * een uitbreiding (plugin) en een connector via de MCP-client van de app.
 */
export type HandelingBron =
  | { soort: "gebruiker"; naam: string; rol?: string }
  | { soort: "ai"; model: string; locatie?: string }
  | { soort: "mcp-server"; client: string }
  | { soort: "uitbreiding"; naam: string; uitgever?: string }
  | { soort: "mcp-client"; connector: string; tool?: string };

export type HandelingBronSoort = HandelingBron["soort"];

/** Korte kop per bron, zoals het label hem toont. */
export const BRON_KOP: Readonly<Record<HandelingBronSoort, string>> = {
  gebruiker: "Gebruiker",
  ai: "AI",
  "mcp-server": "MCP-server",
  uitbreiding: "Plugin",
  "mcp-client": "MCP-client",
};

/** Uitleg per bron in het uitgeklapte paneel. */
export const BRON_UITLEG: Readonly<Record<HandelingBronSoort, string>> = {
  gebruiker: "Gedaan door een gebruiker van deze administratie.",
  ai: "Voorgesteld door de AI in de app en door een mens goedgekeurd.",
  "mcp-server": "Aangeleverd door een externe AI-client via de MCP-server van de app.",
  uitbreiding: "Gedaan door een geïnstalleerde plugin (uitbreiding).",
  "mcp-client": "Gedaan via een connector van de MCP-client van de app, na bevestiging door een mens.",
};

/** De naam bij de bron: gebruiker, model, client, uitbreiding of connector. */
export function bronNaam(bron: HandelingBron): string {
  switch (bron.soort) {
    case "gebruiker":
      return bron.naam;
    case "ai":
      return bron.model;
    case "mcp-server":
      return bron.client;
    case "uitbreiding":
      return bron.naam;
    case "mcp-client":
      return bron.connector;
  }
}

/** De herkomst als platte tekst, bijvoorbeeld "MCP-server · Claude Desktop". */
export function herkomstTekst(bron: HandelingBron): string {
  return `${BRON_KOP[bron.soort]} · ${bronNaam(bron)}`;
}

/** Of de bron tot de familie *AI-voorstel* hoort (gestippelde paarse rand, vast pictogram). */
export function isAiBron(bron: HandelingBron): boolean {
  return bron.soort === "ai" || bron.soort === "mcp-server" || bron.soort === "mcp-client";
}

/** Het vaste pictogram per bron. */
export function bronIcoon(soort: HandelingBronSoort, grootte = 14): ReactNode {
  switch (soort) {
    case "gebruiker":
      return <User size={grootte} />;
    case "ai":
      return <Sparkles size={grootte} />;
    case "mcp-server":
      return <Server size={grootte} />;
    case "uitbreiding":
      return <Puzzle size={grootte} />;
    case "mcp-client":
      return <Plug size={grootte} />;
  }
}

function bronRegels(bron: HandelingBron): [string, string][] {
  switch (bron.soort) {
    case "gebruiker":
      return bron.rol ? [["Gebruiker", bron.naam], ["Rol", bron.rol]] : [["Gebruiker", bron.naam]];
    case "ai":
      return [["Model", bron.model], ["Waar het draait", bron.locatie ?? "Locatie onbekend"]];
    case "mcp-server":
      return [["AI-client", bron.client]];
    case "uitbreiding":
      return bron.uitgever ? [["Plugin", bron.naam], ["Uitgever", bron.uitgever]] : [["Plugin", bron.naam]];
    case "mcp-client":
      return bron.tool ? [["Connector", bron.connector], ["Tool", bron.tool]] : [["Connector", bron.connector]];
  }
}

export interface HerkomstlabelProps {
  bron: HandelingBron;
  /** Extra regels in het uitgeklapte paneel, bijvoorbeeld `["Sessie", "2 december 10:14"]`. */
  details?: readonly (readonly [string, ReactNode])[];
  /** Zonder uitklappen: alleen het label (bijvoorbeeld in een smalle tabelcel). Standaard uitklapbaar. */
  uitklapbaar?: boolean;
  /** Alleen de kop zonder naam ("AI"); de volledige herkomst blijft in de toegankelijke naam. */
  kort?: boolean;
  className?: string;
}

/**
 * Herkomstlabel (immersieve standaard *Herkomst die uitklapt*, familie AI-voorstel): een rustig label met het vaste
 * pictogram van de bron. Een AI-bron (AI, MCP-server, connector) heeft een gestippelde paarse rand, zonder beweging.
 * Het label is een knop met een pijltje; de herkomst schuift open met wie of wat het deed. Maakt niets definitief.
 */
export function Herkomstlabel({ bron, details = [], uitklapbaar = true, kort = false, className = "" }: HerkomstlabelProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const ai = isAiBron(bron);
  const rand = ai ? "border-dashed border-tertiary" : "border-transparent";
  const inhoud = (
    <>
      <span aria-hidden="true" className={`inline-flex shrink-0 ${ai ? "text-tertiary" : "text-on-surface-variant"}`}>
        {bronIcoon(bron.soort)}
      </span>
      <span className="min-w-0 [overflow-wrap:anywhere]">
        <b className="font-semibold">{BRON_KOP[bron.soort]}</b>
        <span className={kort ? "sr-only" : "text-on-surface-variant"}>{` · ${bronNaam(bron)}`}</span>
      </span>
    </>
  );
  const basis = `inline-flex max-w-full items-center gap-1 rounded-full border bg-on-surface/[0.06] px-2.5 py-0.5 text-label-md text-on-surface ${rand}`;
  if (!uitklapbaar) {
    return (
      <span className={`${basis} ${className}`} data-herkomst={bron.soort}>
        {inhoud}
      </span>
    );
  }
  return (
    <span className={`inline-flex max-w-full flex-col items-start ${className}`} data-herkomst={bron.soort}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`${id}-paneel`}
        aria-label={`Herkomst: ${herkomstTekst(bron)}`}
        onClick={() => setOpen((o) => !o)}
        className={`${basis} min-h-11 hover:bg-on-surface/[0.1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary`}
      >
        {inhoud}
        <UitklapPijl open={open} grootte={14} />
      </button>
      <UitklapVlak id={`${id}-paneel`} open={open} className={open ? "w-full min-w-56" : "w-full"}>
        <div
          role="group"
          aria-label="Herkomst"
          className={`mt-1 rounded-md border bg-surface-container-lowest p-2 text-body-sm ${ai ? "border-dashed border-tertiary" : "border-outline-variant"}`}
        >
          <p className="text-on-surface-variant">{BRON_UITLEG[bron.soort]}</p>
          <dl className="mt-1 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-0.5">
            {[...bronRegels(bron), ...details].map(([term, waarde]) => (
              <div key={term} className="contents">
                <dt className="font-semibold text-on-surface">{term}</dt>
                <dd className="text-on-surface [overflow-wrap:anywhere]">{waarde}</dd>
              </div>
            ))}
          </dl>
        </div>
      </UitklapVlak>
    </span>
  );
}
