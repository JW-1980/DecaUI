// IMAP-ontvangstaccounts en documenten uit e-mail (besluit operator 21-11-2026, IMAP-1 t/m IMAP-8;
// docs/IMAP-POSTVAK-FO.md). Alleen de desktop leest een mailbox; de browser verstuurt en ontvangt
// niets via deze route.

/** De versleuteling van de IMAP-verbinding. Onversleuteld bestaat niet. */
export type ImapBeveiliging = "impliciete_tls" | "starttls";

/** Welke documenten de AI uit een account mag klaarzetten. */
export type ImapDocumentscope = "inkoop" | "crediteuren" | "alles";

/** Wat de app zonder een klik van de gebruiker mag vastleggen. */
export type ImapSchrijfgrens = "scaninbox" | "koppelen" | "aanmaken";

/**
 * Eén IMAP-ontvangstaccount. Het wachtwoord staat nooit in dit contract: het staat in
 * Referentiebeheer van Windows en `wachtwoordAanwezig` zegt alleen of het er is.
 */
export interface ImapAccount {
  accountId: number;
  administratieId: number;
  naam: string;
  server: string;
  poort: number;
  /** De opgeslagen waarde; de desktop bewaakt de toegestane waarden. */
  beveiliging: string;
  gebruikersnaam: string;
  /** De gekozen mappen; standaard `["INBOX"]`. */
  mappen: string[];
  /** Hoeveel dagen terug de eerste ophaalactie kijkt; standaard 3. */
  lookbackDagen: number;
  /** Of de app de mailbox op een schema leest; standaard uit. */
  schemaAan: boolean;
  /** Het interval in minuten; 0 als het schema uit staat. */
  intervalMinuten: number;
  /** De opgeslagen waarde; de desktop bewaakt de toegestane waarden. */
  documentscope: string;
  /** De opgeslagen waarde; de desktop bewaakt de toegestane waarden. */
  schrijfgrens: string;
  laatsteOp: string | null;
  laatsteUitkomst: string | null;
  /** Het laatste verslag als JSON (aantallen en vaste meldingen, geen inhoud). */
  laatsteVerslag: string | null;
  wachtwoordAanwezig: boolean;
  /** Of dit account een Google-refresh-token in Referentiebeheer heeft. */
  googleGekoppeld: boolean;
}

/** De invoer van een nieuw of gewijzigd account. */
export interface ImapAccountInvoer {
  /** Leeg bij een nieuw account. */
  accountId?: number | null;
  administratieId: number;
  naam: string;
  server: string;
  poort: number;
  beveiliging: ImapBeveiliging;
  gebruikersnaam: string;
  mappen: string[];
  lookbackDagen: number;
  schemaAan: boolean;
  intervalMinuten: number;
  documentscope: ImapDocumentscope;
  schrijfgrens: ImapSchrijfgrens;
}

/** De uitkomst van een verbindingstest: de mappen die de server noemt. */
/** De bevestiging van een geslaagde Google-koppeling via de browser. */
export interface GoogleKoppelUitkomst {
  tekst: string;
}

export interface ImapTestuitkomst {
  geslaagd: boolean;
  tekst: string;
  mappen: string[];
}

/** Het verslag van één ophaalactie. Alleen aantallen en vaste meldingen. */
export interface ImapOphaalverslag {
  mappen: string[];
  berichten: number;
  bijlagenNieuw: number;
  bijlagenDubbel: number;
  bijlagenGenegeerd: number;
  meldingen: string[];
}
