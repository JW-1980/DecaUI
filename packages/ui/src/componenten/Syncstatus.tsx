import type { SyncStatus } from "@boekhouder/contracts";
import { AlertTriangle, ArrowDownUp, CheckCircle2, CloudOff, RefreshCw } from "lucide-react";
import type { ReactNode } from "react";
import { Statusitem, type StatusitemToon } from "./Statusitem";

/** De getoonde stand, afgeleid uit `SyncStatus`; het zwaarste wint: conflict, geweigerd, wacht, verstuurd, uit. */
export type Syncstand = "uit" | "conflict" | "geweigerd" | "wacht" | "verstuurd";

/** Eén afleidingsregel op één plek: zonder relay of koppeling is de sync uit (standaard, §0.4 rij *Sync*). */
export function syncstand(status: Pick<SyncStatus, "ingesteld" | "gekoppeld" | "wachtend" | "geweigerd" | "conflicten">): Syncstand {
  if (!status.ingesteld || !status.gekoppeld) return "uit";
  if (status.conflicten > 0) return "conflict";
  if (status.geweigerd > 0) return "geweigerd";
  if (status.wachtend > 0) return "wacht";
  return "verstuurd";
}

/** Alle zichtbare tekst komt van de app (I10). `aantal` is het getal van de stand. */
export interface SyncstatusTeksten {
  uit: string;
  wacht: (aantal: number) => string;
  geweigerd: (aantal: number) => string;
  conflict: (aantal: number) => string;
  /** Met tijd *Alles verstuurd om 14:32*, zonder tijd *Alles verstuurd*. Nooit *gesynchroniseerd*. */
  verstuurd: (tijd: string | null) => string;
  /** Uitleg per stand voor de toegankelijke naam en de tooltip. */
  uitleg: Record<Syncstand, string>;
  /** Waar de koppeling heen gaat, bijvoorbeeld *Opent Synchronisatie.* */
  doel: (stand: Syncstand) => string;
}

export interface SyncstatusProps {
  status: Pick<SyncStatus, "ingesteld" | "gekoppeld" | "wachtend" | "geweigerd" | "conflicten">;
  /** De synchronisatiepagina. */
  href: string;
  /** Bij een open conflict: de conflictinbox (anders `href`). */
  conflictHref?: string;
  /** Tijdstip van de laatste geslaagde ronde, al opgemaakt (`14:32`); geen veld van `SyncStatus`. */
  laatstVerstuurd?: string | null;
  teksten: SyncstatusTeksten;
}

const STAND: Record<Syncstand, { toon: StatusitemToon; icoon: ReactNode }> = {
  uit: { toon: "neutraal", icoon: <CloudOff size={14} /> },
  wacht: { toon: "info", icoon: <RefreshCw size={14} /> },
  verstuurd: { toon: "succes", icoon: <CheckCircle2 size={14} /> },
  geweigerd: { toon: "aandacht", icoon: <AlertTriangle size={14} /> },
  conflict: { toon: "kritiek", icoon: <ArrowDownUp size={14} /> },
};

/**
 * Eén statusitem voor de stand van de sync, als koppeling naar de synchronisatiepagina of de conflictinbox. Alleen als
 * component: het staat niet in de statusbalk van het product (plaatsen vraagt eerst een besluit). Standaardvariant
 * *Stand vloeit over* (familie `toestand`, KEUZE-1); niets beweegt in rust. Het component verzint niets: het getal
 * komt uit `SyncStatus` en er wordt nooit iets als overschreven of gesynchroniseerd voorgesteld (CS-3).
 */
export function Syncstatus({ status, href, conflictHref, laatstVerstuurd = null, teksten }: SyncstatusProps) {
  const stand = syncstand(status);
  const tekst =
    stand === "uit"
      ? teksten.uit
      : stand === "verstuurd"
        ? teksten.verstuurd(laatstVerstuurd)
        : stand === "wacht"
          ? teksten.wacht(status.wachtend)
          : stand === "geweigerd"
            ? teksten.geweigerd(status.geweigerd)
            : teksten.conflict(status.conflicten);
  // Een tweede zware stand staat altijd in de toegankelijke naam (*1 conflict. Ook 2 geweigerd.*).
  const ook = stand === "conflict" && status.geweigerd > 0 ? ` ${teksten.geweigerd(status.geweigerd)}.` : "";
  const label = `${tekst}.${ook} ${teksten.uitleg[stand]} ${teksten.doel(stand)}`;
  const s = STAND[stand];
  return (
    <Statusitem
      icoon={s.icoon}
      toon={s.toon}
      stand={stand}
      href={stand === "conflict" && conflictHref ? conflictHref : href}
      label={label}
      titel={teksten.uitleg[stand]}
    >
      {tekst}
    </Statusitem>
  );
}
