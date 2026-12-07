// Contract voor de overstapwizard (docs/IMPORT-EXPORT-MIGRATIE-FO.md §8, §9 en §10; WP-IMP-08 en
// WP-IMP-10). De namen volgen de serde-uitvoer (camelCase) van `boekhoud_app::migratie` en
// `boekhoud-desktop::migratie`. Bedragen zijn tekst met een punt als decimaalteken (I1: nooit een
// JavaScript-getal).

import type { AiNiveau, AiVerzendvoorbeeld } from "./ai-centrum";

/** `openingsbalans` (modus A, standaard) of `historie` (modus B), FO §11. */
export type MigratieModus = "openingsbalans" | "historie";

/** De stand van een migratieproject (FO §12.4). */
export interface MigratieprojectWeergave {
  projectId: number;
  /** `openingsbalans` of `historie` ({@link MigratieModus}); Rust stuurt tekst. */
  modus: string;
  /** De eerste dag die wordt geïmporteerd (jjjj-mm-dd). */
  startdatum: string;
  /** `concept`, `proef`, `bezig`, `onderbroken`, `geimporteerd`, `vrijgegeven` of `teruggedraaid`. */
  status: string;
  laatsteDeel: number;
  totaalDelen: number;
}

/** Eén bevinding (controles A1–A16, FO §10). */
export interface MigratiebevindingWeergave {
  /** `A1` … `A16`, of `-` voor een bevinding zonder controlenummer. */
  controle: string;
  /** `blokkerend`, `waarschuwing` of `informatie`. */
  ernst: string;
  plaats: string;
  /** Het verschil zoals de kern het berekende (tekst), of `null`. */
  verschil: string | null;
  melding: string;
}

/** Het gekozen bestand: alleen naam en grootte, nooit het pad. */
export interface GekozenMigratiebestand {
  naam: string;
  grootteBytes: number;
}

/** Wat in een toegevoegd bestand zit (stap 3–4). */
export interface MigratiebestandWeergave {
  bestandId: number;
  naam: string;
  soort: string;
  pakketnaam: string | null;
  boekjaar: string;
  rekeningen: number;
  relaties: number;
  boekingen: number;
  regels: number;
  bevindingen: MigratiebevindingWeergave[];
  geblokkeerd: boolean;
}

/** Eén koppelvoorstel voor een bronrekening (stap 6, FO §9.2). */
export interface Migratiekoppelvoorstel {
  /** `rekening` of `btw` (B50). */
  onderdeel: string;
  bronsleutel: string;
  omschrijving: string;
  /** Het voorgestelde of goedgekeurde doel, of `null` als niets eenduidig past. */
  doel: string | null;
  /** `regel` (een voorstel van de regels), `gebruiker` of `ai` (al goedgekeurd), of `ai` als voorstel. */
  herkomst: string;
  /** Bij een regelvoorstel: welke regel van §9.2. */
  /** `rgs`, `eerder` of `nummer`. */
  regel: string | null;
  /** `hoog`, `midden` of `laag`. */
  zekerheid: string | null;
  /** Bij een AI-voorstel: waarom (hooguit 20 woorden). */
  reden: string | null;
}

/** Een mogelijke dubbel van een bronrelatie (FO §12.3). */
export interface Relatiekandidaat {
  /** Het doel bij samenvoegen: `relatie|<nummer>` of `bron|<bronsleutel>`. */
  doel: string;
  naam: string;
  /** `btw-id`, `kvk`, `iban` of `naam en postcode`. */
  reden: string;
  /** Een andere bronrelatie in hetzelfde bestand (dubbel in de bron). */
  inBron: boolean;
}

/**
 * Een voorstel voor één bronrelatie (stap 6, FO §12.3). Er wordt nooit automatisch samengevoegd:
 * het doel wordt pas gebruikt als de gebruiker het goedkeurt. Een doel is `nieuw|<bedrijf|particulier>|
 * <klant|leverancier|beide>|<land>`, `relatie|<nummer>`, `bron|<bronsleutel>` of `overslaan`.
 */
export interface Migratierelatievoorstel {
  bronsleutel: string;
  naam: string;
  /** `klant`, `leverancier`, `beide` of `null` (de bron noemt het niet). */
  rol: string | null;
  kvk: string | null;
  btwId: string | null;
  iban: string | null;
  email: string | null;
  adres: string | null;
  postcode: string | null;
  plaats: string | null;
  land: string | null;
  /** Het aantal boekingsregels en openstaande posten met deze relatie. */
  mutaties: number;
  kandidaten: Relatiekandidaat[];
  /** Het voorgestelde doel, of `null` als de gebruiker soort, rol of land moet kiezen. */
  voorstel: string | null;
  /** Het goedgekeurde doel. */
  goedgekeurd: string | null;
  /** Waarom een nieuwe relatie met deze gegevens niet kan (controles van de kern). */
  fouten: string[];
}

/** Een btw-code waaruit de gebruiker kiest bij het koppelen van een bron-btw-soort. */
export interface Btwcodeoptie {
  code: string;
  naam: string;
  /** `verkoop`, `inkoop` of `herziening`. */
  categorie: string;
  /** `21%`, `vrijgesteld`, `verlegd` of `n.v.t.`. */
  tarief: string;
}

/**
 * Een voorstel voor één bron-btw-soort (stap 6, FO §9.2). Een doel is `geen` (alleen als elk
 * btw-bedrag nul is), één `<CODE>`, of `verkoop:<CODE>|inkoop:<CODE>` (of één van beide).
 */
export interface Migratiebtwvoorstel {
  /** De bronsleutel (`vatID`). */
  bronsleutel: string;
  /** De omschrijving uit de bron (leeg als de bron er geen geeft). */
  omschrijving: string;
  /** De percentages op de regels, als tekst (`21`, `9`). */
  percentages: string[];
  /** `verkoop`, `inkoop` en/of `onbekend`. */
  richtingen: string[];
  /** Het aantal regels met deze soort. */
  regels: number;
  /** Of elk btw-bedrag nul is (dan kan `geen`). */
  alleenNul: boolean;
  voorstel: string | null;
  /** `eerder` (koppeling uit een ander project) of `percentage` (één code past). */
  regel: string | null;
  goedgekeurd: string | null;
}

/** De btw-soorten van een bestand en de boekbare codes uit het boekjaar. */
export interface Migratiebtwkoppeling {
  soorten: Migratiebtwvoorstel[];
  codes: Btwcodeoptie[];
}

/** De uitkomst van de toverstafknop bij het koppelen (functie A11). */
export interface MigratieAiUitkomst {
  /** `voorstellen`, `uit`, `niets_te_doen`, `niet_bruikbaar`, `bevestiging_nodig` of `toestemming_nodig`. */
  status: string;
  /** De Nederlandse uitleg voor de wizard. */
  melding: string;
  /** Alleen bij `voorstellen`; niets is opgeslagen tot de gebruiker goedkeurt (I6). */
  voorstellen: Migratiekoppelvoorstel[];
  /** Open rekeningen die niet in deze taak pasten. */
  overig: number;
  /** Open rekeningen die niet naar AI gaan omdat het nummer niet op een code lijkt (optioneel). */
  uitgesloten?: number;
  /** Bij `bevestiging_nodig`: wat er via internet zou worden verstuurd (optioneel). */
  voorbeeld?: AiVerzendvoorbeeld | null;
  /** Bij `toestemming_nodig`: het niveau waarvoor de gebruiker toestemming moet geven. */
  toestemmingNiveau: AiNiveau | null;
  /** Bij `toestemming_nodig`: de aanbieder (bij Lokaal leeg). */
  toestemmingAanbieder: string | null;
}

export interface Migratieaansluiting {
  bevindingen: MigratiebevindingWeergave[];
  klaar: boolean;
  /**
   * Wat na de handeling niet lukte maar de uitkomst niet verandert (bijvoorbeeld een melding die
   * niet kon worden bijgewerkt). De handeling zelf is gelukt.
   */
  waarschuwingen: string[];
}

export interface MigratieregelWeergave {
  datum: string;
  omschrijving: string;
  /** Het totaal van de debetkant (tekst, punt als decimaalteken). */
  totaal: string;
}

export interface MigratiesaldoWeergave {
  rekening: string;
  /** Debet positief (tekst, punt als decimaalteken). */
  saldo: string;
}

export interface Migratieproefimport {
  voorbeeld: MigratieregelWeergave[];
  saldi: MigratiesaldoWeergave[];
  bevindingen: MigratiebevindingWeergave[];
  klaar: boolean;
  /**
   * Wat na de handeling niet lukte maar de uitkomst niet verandert (bijvoorbeeld een melding die
   * niet kon worden bijgewerkt). De handeling zelf is gelukt.
   */
  waarschuwingen: string[];
}

export interface Migratieimport {
  status: string;
  laatsteDeel: number;
  totaalDelen: number;
  boekingen: number;
  klaar: boolean;
  /**
   * Wat na de handeling niet lukte maar de uitkomst niet verandert (bijvoorbeeld een melding die
   * niet kon worden bijgewerkt). De handeling zelf is gelukt.
   */
  waarschuwingen: string[];
}

/** Een kalendermaand van de administratie. */
export interface MigratieperiodeWeergave {
  jaar: number;
  /** 1–12. */
  maand: number;
}

export interface Migratienacontrole {
  bevindingen: MigratiebevindingWeergave[];
  klaar: boolean;
  boekingen: number;
  regels: number;
  /**
   * De volledig geïmporteerde historische perioden die bij het vrijgeven worden afgesloten als de
   * gebruiker dat aan laat staan (FO §11.3); oudste eerst. Leeg als de nacontrole niet klopt.
   */
  teSluitenPerioden: MigratieperiodeWeergave[];
  /**
   * Wat na de handeling niet lukte maar de uitkomst niet verandert (bijvoorbeeld een melding die
   * niet kon worden bijgewerkt). De handeling zelf is gelukt.
   */
  waarschuwingen: string[];
}

/** De uitkomst van het vrijgeven (stap 10, FO §8 en §11.3). */
export interface Migratievrijgave {
  /** De stand van het project na de handeling (altijd `vrijgegeven`). */
  status: string;
  /** De perioden die bij deze vrijgave zijn afgesloten. */
  geslotenPerioden: MigratieperiodeWeergave[];
  /** Het project was al vrijgegeven; er is niets gewijzigd. */
  alVrijgegeven: boolean;
  /**
   * Wat na de handeling niet lukte maar de uitkomst niet verandert (bijvoorbeeld een melding die
   * niet kon worden bijgewerkt). De handeling zelf is gelukt.
   */
  waarschuwingen: string[];
}

/**
 * De poortmethoden van de wizard. Optioneel in `DataPort`, zodat een oudere desktopbuild en de
 * browser zonder clouddienst eerlijk "niet beschikbaar" tonen.
 */
/** Eén kolom in het koppelscherm van de overstap (WP-IMP-09). */
export interface MigratiekolomKoppeling {
  kolom: string;
  /** Een doelveld van `ImportDoel` of `negeren`. */
  doel: string;
  herkomst: "gebruiker" | "ai" | "regel";
  zekerheid: "hoog" | "midden" | "laag" | null;
}

/** De goedgekeurde koppeling van een spreadsheet of geordend document. */
export interface MigratietabelInvoer {
  entiteit: "openingsbalans" | "relaties";
  koppeling: MigratiekolomKoppeling[];
  decimaalteken: "," | ".";
  /** `.`, `,`, ` ` of leeg (geen). */
  duizendtalteken: "" | "." | "," | " ";
  /** Verplicht als de tabel uit een afbeelding is geordend (IMP-TAB-5). */
  regelcontrole?: RegelcontroleInvoer | null;
}

/** Het kader van een regel in beeldpixels (IMP-TAB-5). */
export interface Regelkader {
  pagina: number;
  x: number;
  y: number;
  b: number;
  h: number;
}

/** Eén geordende rij met het kader van haar bronregels, of `null` (geen uitsnede). */
export interface Regelcontrolerij {
  index: number;
  velden: string[];
  kader: Regelkader | null;
}

/** Een regelgebaseerd herkend tussentotaal of saldo; het bedrag staat letterlijk in de OCR. */
export interface HerkendTussentotaal {
  pagina: number;
  regel: number;
  tekst: string;
  bedrag: string;
  kader: Regelkader;
}

/** Wat de controlestap per regel toont. `afbeelding` is een data-URL, of `null` bij een PDF. */
export interface RegelcontroleWeergave {
  kolommen: string[];
  rijen: Regelcontrolerij[];
  tussentotalen: HerkendTussentotaal[];
  afbeelding: string | null;
}

/** De besluiten van de gebruiker: één per rij en de tussentotalen per pagina. */
export interface RegelcontroleInvoer {
  regels: { index: number; velden: string[] }[];
  tussentotalen: { pagina: number; kolom: string; bedrag: string; geaccepteerdReden?: string | null }[];
}

/** Een voorstel zonder AI: een eerder goedgekeurde kolom (`eerder`) of een exacte naam (`naam`). */
export interface Migratiekolomvoorstel {
  kolom: string;
  doel: string | null;
  herkomst: "eerder" | "naam" | null;
}

export interface MigratiePoort {
  migratieStart?(modus: MigratieModus, startdatum: string): Promise<MigratieprojectWeergave>;
  /** Opent het systeemvenster; `null` als de gebruiker niets koos. */
  kiesMigratiebestand?(): Promise<GekozenMigratiebestand | null>;
  /** Heropent het eerder gekozen bronbestand uit een kladverwijzing (KLAD-ALLES-1). */
  heropenMigratiebestand?(referentie: string): Promise<GekozenMigratiebestand>;
  /** Voegt het gekozen bestand toe aan het project. */
  voegMigratiebestandToe?(project: number): Promise<MigratiebestandWeergave>;
  /** Voorstellen per kolom zonder AI (profiel per bron). */
  migratieKolomvoorstellen?(entiteit: "openingsbalans" | "relaties", kolommen: string[]): Promise<Migratiekolomvoorstel[]>;
  /** Leest het met `kiesImportbestand` gekozen bestand met de koppeling in het project in. */
  voegMigratietabelToe?(project: number, invoer: MigratietabelInvoer): Promise<MigratiebestandWeergave>;
  /** De controlestap per regel met afbeelding (IMP-TAB-5); alleen na een AI-ordening van een OCR-bron. */
  migratieRegelcontrole?(): Promise<RegelcontroleWeergave>;
  migratieKoppelvoorstellen?(project: number, bestand: number): Promise<Migratiekoppelvoorstel[]>;
  migratieKoppelingGoedkeuren?(project: number, bronsleutel: string, doel: string): Promise<void>;
  /** De voorstellen voor de relaties met mogelijke dubbelen (stap 6, FO §12.3). */
  migratieRelatievoorstellen?(project: number, bestand: number): Promise<Migratierelatievoorstel[]>;
  /** De btw-soorten van een bestand met een voorstel per soort (stap 6, tab Btw). */
  migratieBtwvoorstellen?(project: number, bestand: number): Promise<Migratiebtwkoppeling>;
  /** Keurt een koppeling van een relatie of btw-soort goed (I6: alleen na een klik). */
  migratieOnderdeelGoedkeuren?(project: number, onderdeel: "relatie" | "btw", bronsleutel: string, doel: string): Promise<void>;
  migratieAiKoppelingGoedkeuren?(
    project: number,
    bestand: number,
    bronsleutel: string,
    doel: string,
    zekerheid: "hoog" | "midden" | "laag",
  ): Promise<void>;
  migratieAiVoorstellen?(
    project: number,
    bestand: number,
    bevestiging?: string | null,
  ): Promise<MigratieAiUitkomst>;
  /** AI-voorstellen voor de btw-soorten zonder voorstel van de regels (B50, taak `btw` van prompt 90). */
  migratieAiBtwVoorstellen?(project: number, bestand: number, bevestiging?: string | null): Promise<MigratieAiUitkomst>;
  /** Keurt een AI-voorstel voor een btw-soort goed: herkomst `ai` met de zekerheid (I6). */
  migratieAiBtwkoppelingGoedkeuren?(
    project: number,
    bestand: number,
    bronsleutel: string,
    doel: string,
    zekerheid: "hoog" | "midden" | "laag",
  ): Promise<void>;
  migratieAansluiten?(project: number, bestand: number): Promise<Migratieaansluiting>;
  /**
   * A13: de gebruiker bevestigt dat het bestand bij deze administratie hoort, ook al noemt de bron
   * een ander KvK-nummer of btw-id. De app legt dat vast als geaccepteerde bevinding.
   */
  migratieBevestigBedrijf?(project: number, bestand: number): Promise<void>;
  migratieProefimport?(project: number, bestand: number): Promise<Migratieproefimport>;
  migratieImporteren?(project: number, bestand: number, wachtwoord: string): Promise<Migratieimport>;
  /** Stopt de lopende import na het deel dat nu wordt vastgelegd; daarna hervatten of terugdraaien. */
  migratieImportStoppen?(): Promise<void>;
  /** Luistert naar de voortgang van de import (deel van delen); geeft een functie om te stoppen met luisteren. */
  opMigratieImportVoortgang?(luisteraar: (g: MigratieImportVoortgang) => void): Promise<() => void>;
  migratieNacontrole?(project: number, bestand: number): Promise<Migratienacontrole>;
  /**
   * Geeft het project vrij; met `sluitPerioden` gaan de historische perioden onomkeerbaar dicht
   * (I4). De app herhaalt de nacontrole en weigert bij een blokkade.
   */
  migratieVrijgeven?(project: number, bestand: number, sluitPerioden: boolean): Promise<Migratievrijgave>;
  migratieTerugdraaien?(project: number): Promise<number>;
}

/** De voortgang van de import (stap 9): het laatst vastgelegde deel van het aantal delen. */
export interface MigratieImportVoortgang {
  deel: number;
  delen: number;
}
