// Contracten voor de samenwerking met een accountant of externe boekhouder aan de kant van de klant
// (docs/ACCOUNTANT-BOEKHOUDER-FO.md §8, §10.3, §13, §15, §17). Aanvulling van 23-10-2026 (stroom
// ACCOUNTANT): pakketten maken en inlezen, hervatten, tijdlijn en vragen. De bestaande typen van de
// samenwerking staan in `index.ts`.

/** Wat er in een pakket zit (dossier, bijwerk of besluit). */
export interface Pakketsamenvatting {
  soort: "dossier" | "bijwerk" | "besluit" | string;
  volgnummer: number;
  bestandsnaam: string;
  /** De gedeelde onderdelen (C6, C7, …). */
  categorieen: string[];
  aantalBoekingen: number;
  aantalRekeningen: number;
  aantalBesluiten: number;
  aantalTerugdraaiingen: number;
  aantalAntwoorden: number;
}

/** Een opgeslagen pakket; `null` als de gebruiker het opslagvenster sloot (er is dan niets vastgelegd). */
export interface PakketOpgeslagen {
  bestand: { naam: string; grootteBytes: number; pad: string };
  samenvatting: Pakketsamenvatting;
}

/** De uitkomst van het inlezen van een voorstellenpakket (.bhvoorstel). */
export interface VoorstellenpakketUitkomst {
  koppelingId: string;
  kantoornaam: string;
  volgnummer: number;
  /** De ingelezen bundel; `null` als het pakket alleen vragen bevatte. */
  bundel: import("./index").ExterneBundel | null;
  /** Voorstellen die direct zijn verwerkt (onderdeel op *direct*, ACC-B2). */
  automatischVerwerkt: number;
  vragen: number;
}

/** Eén ontvangen, verzonden of geweigerd pakket (§10.7, §17). */
export interface Pakketregel {
  koppelingId: string | null;
  kantoornaam: string;
  richting: "ontvangen" | "verzonden" | string;
  soort: string;
  volgnummer: number | null;
  op: string;
  uitkomst: "ingelezen" | "verzonden" | "geweigerd" | string;
  reden: string | null;
}

/** Eén gebeurtenis in de tijdlijn van een koppeling (§8, §17). */
export interface TijdlijnRegel {
  /** Tijdstip (UTC, RFC 3339). */
  op: string;
  /** Wie: de klant, het systeem of het kantoor. */
  wie: string;
  /** De gebeurtenis in gewone taal. */
  gebeurtenis: string;
  detail: string | null;
  resultaat: "toegestaan" | "geweigerd" | string;
}

/** Een vraag van de professional aan de klant (§15). */
export interface ExterneVraag {
  vraagId: string;
  koppelingId: string;
  kantoornaam: string;
  onderwerpSoort: string;
  onderwerpTekst: string | null;
  tekst: string;
  keuzes: string[];
  /** `open`, `beantwoord`, `gesloten` of `te_laat` (afgeleid uit de termijn). */
  status: "open" | "beantwoord" | "gesloten" | "te_laat" | string;
  statusLabel: string;
  antwoord: string | null;
  antwoordVoor: string | null;
  gesteldOp: string;
  beantwoordOp: string | null;
  /** Of de klant nog kan antwoorden (koppeling actief, vraag niet gesloten). */
  kanAntwoorden: boolean;
}
