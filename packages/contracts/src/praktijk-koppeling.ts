// Contracten voor de kant van de accountant of externe boekhouder: een klant koppelen en het
// gedeelde dossier inlezen (docs/ACCOUNTANT-BOEKHOUDER-FO.md §10.3 en §13; F2881/F2882;
// besluit ACC-KOPPEL-1 in docs/BESLUITEN.md §91b).

import type { Koppelverzoek } from "./index";

/** De invoer van een koppelverzoek van de professional. */
export interface KoppelverzoekInvoer {
  code: string;
  kantoornaam: string;
  contactpersoon: string;
  email: string;
  kvkNummer: string | null;
  beroepsorganisatie: string;
  lidnummer: string | null;
}

/** Een bevestigde koppeling met een klant. */
export interface PraktijkKoppeling {
  koppelingId: string;
  klantnaam: string;
  /** `accountant` of `boekhouder_extern`. */
  rol: string;
  administratieNaam: string;
  administratieSoort: string;
  /**
   * De zes cijfers die beide partijen hebben vergeleken. Leeg zolang de koppeling op de vergelijking
   * wacht (ACC-KOPPEL-2): de professional tikt dan de cijfers in die de klant voorleest.
   */
  verificatiecode: string;
  /** `wacht_op_vergelijking`, `actief`, `gepauzeerd` of `ingetrokken`. */
  status: string;
  /** De laatste dag van de koppeling (`JJJJ-MM-DD`), of `null` zonder einddatum (B5). */
  geldigTot: string | null;
  /** Of de einddatum voorbij is; dan leest de app geen pakket meer in (B5). */
  verlopen: boolean;
  /** Hoeveel foute invoeren van de zes cijfers nog mogen voordat de koppeling vervalt. */
  resterendePogingen: number;
  /** Wanneer de cijfers telefonisch zijn vergeleken (UTC), of `null`. */
  vergelekenOp: string | null;
  laatsteVolgnummer: number;
  /** Het laatst verzonden volgnummer in de richting professional → klant. */
  laatsteVolgnummerProfessional: number;
  laatstePakketOp: string | null;
  dossierId: string | null;
  heeftDossier: boolean;
  aantalBoekingen: number;
  boekjaar: number | null;
}

/** De uitkomst van het inlezen van een dossier- of bijwerkpakket. */
export interface Dossierinname {
  koppeling: PraktijkKoppeling;
  volgnummer: number;
  /** `dossier` of `bijwerk`. */
  soort: string;
  aantalBoekingen: number;
  aantalRekeningen: number;
  staatHash: string;
}

/** Eén regel van een journaalpost in de klantadministratie. */
export interface Klantregel {
  rekening: string;
  rekeningNaam: string;
  /** `debet` of `credit`. */
  kant: string;
  bedrag: string;
  omschrijving: string;
  btwCode: string | null;
}

/** Eén journaalpost in de klantadministratie. */
export interface Klantboeking {
  id: number;
  datum: string;
  omschrijving: string;
  regels: Klantregel[];
  debet: string;
  credit: string;
}

/** Een rekening met haar saldo in de gedeelde stand. */
export interface Klantrekening {
  nummer: string;
  naam: string;
  soort: string;
  debet: string;
  credit: string;
  saldo: string;
}

/** De totalen van de gedeelde stand. */
export interface Klanttotalen {
  debet: string;
  credit: string;
  opbrengsten: string;
  kosten: string;
  resultaat: string;
}

/** De lokaal ingelezen klantadministratie. */
export interface Klantadministratie {
  koppeling: PraktijkKoppeling;
  categorieen: string[];
  rekeningen: Klantrekening[];
  boekingen: Klantboeking[];
  /** Het totale aantal journaalposten (ook boven de 500 die worden getoond). */
  totaalBoekingen: number;
  /** De gedeelde relaties. */
  relaties: unknown[];
  /** De gedeelde verkoopfacturen. */
  verkoopfacturen: unknown[];
  /** De gedeelde inkoopfacturen. */
  inkoopfacturen: unknown[];
  /** De gedeelde bankmutaties. */
  bankmutaties: unknown[];
  /** De gedeelde scans, zonder beeld. */
  scans: unknown[];
  totalen: Klanttotalen;
  staatHash: string;
  bijgewerktOp: string;
  boekjaar: number | null;
}

/** Een opgeslagen koppelverzoek; `null` als de gebruiker het opslagvenster sloot. */
export interface KoppelverzoekOpgeslagen {
  bestand: { naam: string; grootteBytes: number; pad: string };
}

/** Eén voorstel in de invoer van de professional: een boeking of een notitie. */
export interface VoorstelItemAanmaak {
  /** `boeking` of `notitie`. */
  soort: string;
  /** Een `ConceptBoeking` of de tekst van een notitie. */
  inhoud: unknown;
  toelichting: string;
  groep: string | null;
}

/** De invoer om een bundel voorstellen aan de klant te maken. */
export interface VoorstelAanmaak {
  titel: string;
  toelichting: string;
  voorstellen: VoorstelItemAanmaak[];
}

/** Eén voorstel in de weergave van de professional. */
export interface PraktijkVoorstel {
  volgorde: number;
  /** `boeking` of `notitie`. */
  soort: string;
  groep: string | null;
  inhoud: unknown;
  toelichting: string;
  status: string;
  reden: string | null;
  boekingId: number | null;
  fout: string | null;
  /** Of de klant dit voorstel later heeft teruggedraaid. */
  teruggedraaid: boolean;
  /** Het nummer van de tegenboeking na terugdraaien. */
  tegenboekingId: number | null;
  /** Wanneer teruggedraaid (UTC, RFC 3339). */
  teruggedraaidOp: string | null;
  /** De reden van de terugdraaiing. */
  terugdraaiReden: string | null;
}

/** Een voorstellenbundel in de weergave van de professional. */
export interface PraktijkVoorstelBundel {
  bundelId: string;
  koppelingId: string;
  volgnummer: number;
  titel: string;
  toelichting: string;
  status: string;
  ingediendOp: string | null;
  beantwoordOp: string | null;
  voorstellen: PraktijkVoorstel[];
}

/** Een opgeslagen voorstellenpakket; `null` als de gebruiker het opslagvenster sloot. */
export interface VoorstelOpgeslagen {
  bestand: { naam: string; grootteBytes: number; pad: string };
  bundel: PraktijkVoorstelBundel;
}

/** De uitkomst van het inlezen van een besluitenpakket. */
export interface Besluiteninname {
  koppeling: PraktijkKoppeling;
  volgnummer: number;
  aantalBesluiten: number;
  aantalBoekingen: number;
  aantalTerugdraaiingen: number;
}


/** De rol waarmee de professional zich bij de koppeldienst meldt (K11-KORT-1). */
export type Professionalrol = "accountant" | "boekhouder";

/** De rol van een deelnemer bij de koppeldienst. */
export type Dienstrol = "host" | "accountant" | "boekhouder" | "partner";

/**
 * Een lopende korte praktijkkoppeling via de koppeldienst (`server/koppel`; besluit K11-KORT-1,
 * `docs/KOPPELDIENST-PRAKTIJK-FO.md`). De klant maakt de code (`host`), de professional voert haar
 * in (`deelnemer`).
 */
export interface PraktijkKortStand {
  /** De korte code van 8 tekens. */
  code: string;
  kant: "host" | "deelnemer";
  /** Stand bij de koppeldienst. */
  status: "wacht" | "gejoind" | "goedgekeurd" | "geweigerd";
  /** De naam die de wederpartij opgaf (niet geverifieerd; de zes cijfers zijn de controle). */
  wederpartijNaam: string | null;
  /** De rol die de wederpartij opgaf. */
  wederpartijRol: Dienstrol | null;
  /** Unix-tijd in seconden waarop de code verloopt. */
  verlooptOp: number;
  /** Hoeveel berichten nog op verzending wachten. */
  wachtend: number;
  /** Klant: het ingelezen koppelverzoek met de zes cijfers. */
  koppelverzoek: Koppelverzoek | null;
  /** Klant: de bevestiging is klaargezet of verstuurd. */
  bevestigingVerstuurd: boolean;
  /** Klant: zoveel dossierpakketten zijn klaargezet of verstuurd. */
  dossiersVerstuurd: number;
  /** Professional: de bevestigde koppeling. */
  koppeling: PraktijkKoppeling | null;
  /** Professional: de ingelezen dossierpakketten van deze sessie. */
  dossiers: Dossierinname[];
  /** Professional: er wacht een dossier tot de zes cijfers met de klant zijn vergeleken. */
  dossierWachtOpVergelijking: boolean;
}
