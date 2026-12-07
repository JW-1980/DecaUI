// Contract van het digitaal dossier (docs/DIGITAAL-DOSSIER-FO.md §12, besluiten DOSSIER-1 t/m DOSSIER-8).
// Draadformaat van de cloud-API (server/cloud): veldnamen in snake_case, tijdstippen RFC 3339 in UTC,
// groottes in bytes als `number` (geen geldbedragen; I1 geldt hier niet). Fouten hebben de vorm
// `{ code, fout }` zoals de rest van de cloud-API.

/** Een toegestane documentsoort. */
export interface DossierSoort {
  /** Extensie zonder punt, kleine letters (`pdf`, `docx`, ...). */
  extensie: string;
  /** Nederlandse omschrijving (`PDF`, `Word`, ...). */
  omschrijving: string;
}

/** `GET /v1/dossiers/limieten` — de effectieve grenzen van deze server. */
export interface DossierLimieten {
  /** Effectieve grens per bestand: min(10 MB, upload_max_filesize, post_max_size - 64 KB). */
  max_bestand_bytes: number;
  /** 150 MB = 157286400. */
  max_dossier_bytes: number;
  max_bestanden_per_zending: number;
  max_ontvangers: number;
  max_bericht_tekens: number;
  soorten: DossierSoort[];
  /**
   * Grens voor alle dossiers van de praktijk samen (`CLOUD_DOSSIER_PRAKTIJK_MAX_MB`, standaard 1 GB);
   * aangekondigde bestanden van concepten en aanleveringen van klanten tellen mee.
   */
  max_praktijk_bytes: number;
  /** Wat de praktijk nu in alle dossiers samen gebruikt (0 zonder praktijk). */
  praktijk_gebruikt_bytes: number;
}

/** Een regel in de lijst van dossiers (`GET /v1/dossiers`). Eén dossier per administratie van de praktijk. */
export interface DigitaalDossierSamenvatting {
  /** Dossier-UUID. */
  id: string;
  /** Het id van de administratie, zoals `GET /v1/administraties` het geeft. */
  administratie_id: number;
  /** De naam van de administratie (op de server gelezen, niet apart bewaard). */
  naam: string;
  /** `false`: uitgeschakeld; de klant kan het dossier niet openen tot het weer aan staat. */
  actief: boolean;
  /**
   * Of een ontvanger ooit in het portaal heeft ingelogd. Het enige wat de professional over de
   * activiteit van de klant ziet; geen tijdstip (DOSSIER-12).
   */
  ooit_ingelogd: boolean;
  ontvangers: string[];
  aantal_bestanden: number;
  gebruikt_bytes: number;
  laatste_verzending_op: string | null;
  /** Einde van de laatst verlopende actieve link, of `null` als er geen actieve link is. */
  link_actief_tot: string | null;
  /** Aantal aanleveringen van de klant die nog niemand heeft gezien (badge *Nieuw aangeleverd*, DOSSIER-18). */
  nieuw_aangeleverd: number;
}

/** Een document dat de klant zelf aanleverde (DOSSIER-13 t/m DOSSIER-17), zoals de professional het ziet. */
export interface DossierAanlevering {
  id: string;
  naam: string;
  soort: string;
  grootte: number;
  aangeleverd_op: string;
  /** Het e-mailadres van de ontvanger die het aanleverde. */
  ontvanger: string;
  /** `true` zolang niemand het heeft gedownload of als gezien gemarkeerd. */
  nieuw: boolean;
}

/** `GET`/`PUT /v1/dossiers/meldingen`: de meldingsinstelling van dit lid (DOSSIER-20); standaard aan. */
export interface DossierMeldingen {
  email_aangeleverd: boolean;
}

export interface DossierLijst {
  dossiers: DigitaalDossierSamenvatting[];
}

/** Een document in het dossier, gezien door de professional (zonder downloads van de klant). */
export interface DossierBestand {
  /** Bestands-UUID. */
  id: string;
  naam: string;
  /** Extensie zonder punt. */
  soort: string;
  grootte: number;
  /** Zending-UUID. */
  zending_id: string;
  aangemaakt_op: string;
}

/**
 * Resultaat van één e-mail. `in_behandeling` wordt vóór het versturen vastgelegd en blijft staan als het
 * verzoek daarna afbrak (de e-mail is dan misschien wel, misschien niet verstuurd: *Bezig of onbekend*).
 * Het antwoord op verzenden zelf bevat alleen `verzonden` of `mislukt`.
 */
export type DossierVerzendresultaat = "in_behandeling" | "verzonden" | "mislukt";

export interface DossierOntvangerResultaat {
  email: string;
  resultaat: DossierVerzendresultaat;
}

export interface DossierZending {
  /** Zending-UUID. */
  id: string;
  status: "concept" | "verzonden";
  bericht: string | null;
  /** Naam van het account dat de zending maakte. */
  afzender: string;
  aangemaakt_op: string;
  verzonden_op: string | null;
  aantal_bestanden: number;
  resultaten: DossierOntvangerResultaat[];
}

export type DossierLinkstatus = "actief" | "verlopen" | "ingetrokken";

export interface DossierLink {
  /** Link-UUID. */
  id: string;
  /**
   * Het volledige adres naar het klantportaal (ontsleuteld voor de professional). Leeg als de server de
   * link niet meer kan ontsleutelen (bijvoorbeeld na een nieuwe sleutel); dan valt er niets te kopiëren.
   */
  url: string;
  status: DossierLinkstatus;
  aangemaakt_op: string;
  /** `null` bij een deellink voor één document die geldig blijft tot intrekken. */
  verloopt_op: string | null;
  ingetrokken_op: string | null;
  /** Zending-UUID, of `null` bij *Link opnieuw versturen*. */
  zending_id: string | null;
  /**
   * Het resultaat per ontvanger van de e-mails met deze link (ook bij *Link opnieuw versturen*). Optioneel
   * voor oudere servers.
   */
  resultaten?: DossierOntvangerResultaat[];
}

/** `GET /v1/dossiers/{id}` en het antwoord op aanmaken en wijzigen. */
export interface Dossier {
  id: string;
  /** Het id van de administratie, zoals `GET /v1/administraties` het geeft. */
  administratie_id: number;
  /** De naam van de administratie. */
  naam: string;
  actief: boolean;
  /** Wanneer het dossier is uitgezet, of `null` als het aan staat. */
  uitgeschakeld_op: string | null;
  /** Of een ontvanger ooit in het portaal heeft ingelogd; geen tijdstip (DOSSIER-12). */
  ooit_ingelogd: boolean;
  ontvangers: string[];
  gebruikt_bytes: number;
  aangemaakt_op: string;
  gewijzigd_op: string;
  bestanden: DossierBestand[];
  zendingen: DossierZending[];
  links: DossierLink[];
  aanleveringen: DossierAanlevering[];
}

/**
 * `POST /v1/dossiers`. Een administratie van een andere praktijk geeft `404`; een tweede dossier voor
 * dezelfde administratie `409 dossier_bestaat_al`. De server aanvaardt het id ook als tekst met cijfers.
 */
export interface DigitaalDossierInvoer {
  administratie_id: number;
  ontvangers: string[];
}

/**
 * `PATCH /v1/dossiers/{id}`. De naam is die van de administratie en is hier niet te wijzigen. `actief:
 * false` trekt direct alle portaalsessies en codes van het dossier in; weer aanzetten brengt die niet terug.
 */
export interface DossierWijziging {
  ontvangers?: string[];
  actief?: boolean;
}

/** `POST /v1/dossiers/{id}/zendingen`. */
export interface DossierZendingInvoer {
  bericht?: string | null;
  bestanden: { naam: string; grootte: number }[];
}

/** Antwoord op het aanmaken van een conceptzending. */
export interface DossierConceptzending {
  /** Zending-UUID. */
  id: string;
  /** Per aangekondigd bestand het id waaronder het moet worden geüpload, in dezelfde volgorde. */
  bestanden: { id: string; naam: string; grootte: number }[];
}

/** Antwoord op het uploaden van één bestand. */
export interface DossierGeupload {
  id: string;
  naam: string;
  soort: string;
  grootte: number;
}

/** Antwoord op verzenden en op *Link opnieuw versturen*. */
export interface DossierVerzonden {
  link: string;
  /** `null` bij een deellink voor één document die geldig blijft tot intrekken. */
  verloopt_op: string | null;
  resultaten: DossierOntvangerResultaat[];
}

/** De opties van een verzending; zonder opties is dit een gewone dossierlink van 90 dagen. */
export interface DossierVerzendOpties {
  /** `zending`: de link toont alleen het ene bestand van deze zending. */
  scope?: "dossier" | "zending";
  /** Alleen bij `scope: "zending"`: de link blijft geldig tot de professional hem intrekt. */
  geenVerloop?: boolean;
  /**
   * Alleen bij `scope: "zending"` (AUDIT-BESL-1): de adressen die deze deellink krijgen. Zij worden een
   * eigen soort ontvanger die alleen dit ene document ziet, nooit een gewone dossierontvanger. Zonder
   * lijst gaat de deellink naar de gewone ontvangers van het dossier.
   */
  ontvangers?: string[];
}

/** `POST /v1/dossiers/{id}/uitnodigen`. */
export interface DossierUitnodiging {
  ontvangers: string[];
  bericht?: string | null;
}

/** Welke klantmail het voorbeeld toont: na een verzending, of bij *Link opnieuw versturen*. */
export type DossierMailsoort = "nieuwe_documenten" | "uitnodiging";

/** `POST /v1/dossiers/{id}/voorbeeld`: verstuurt en bewaart niets. */
export interface DossierVoorbeeldInvoer {
  soort: DossierMailsoort;
  bericht?: string | null;
  /** Alleen bij `nieuwe_documenten`: 1..100, standaard 1. */
  aantal_bestanden?: number | null;
}

/**
 * Het voorbeeld van de klantmail, gemaakt met dezelfde functie als de echte e-mail. De link is een nep-adres
 * dat eindigt op `#/dossier/VOORBEELD`.
 */
export interface DossierVoorbeeld {
  onderwerp: string;
  /** Het tekstdeel van de e-mail. */
  tekst: string;
  /** Het HTML-deel; alleen tonen in een iframe met `sandbox=""` (of niet). */
  html: string;
  /** Bijvoorbeeld `Anna Aalders via Boekhouder <dossier@voorbeeld.example>`. */
  afzender: string;
  /** Het adres van de professional voor *Beantwoorden*, of `null`. */
  reply_to: string | null;
}

// --- Klantportaal --------------------------------------------------------------------------------

/** `POST /v1/dossierportaal/link`. */
export interface PortaalLink {
  /** Naam van de praktijk. */
  praktijk: string;
}

/** `POST /v1/dossierportaal/sessies`. */
export interface PortaalSessie {
  /** `bhp1_` + 64 hextekens. */
  token: string;
  verloopt_op: string;
}

export interface PortaalBestand {
  id: string;
  naam: string;
  soort: string;
  grootte: number;
  /** Eerste download door **deze** ontvanger, of `null`. */
  gedownload_op: string | null;
}

export interface PortaalZending {
  id: string;
  /** Tijdstip van verzenden. */
  datum: string;
  /** Naam van de professional. */
  afzender: string;
  bericht: string | null;
  bestanden: PortaalBestand[];
}

/** `GET /v1/dossierportaal/dossier`. */
export interface PortaalDossier {
  dossier: { naam: string };
  praktijk: string;
  /** Het e-mailadres van de ingelogde ontvanger. */
  email: string;
  verloopt_op: string;
  zendingen: PortaalZending[];
  /** Alleen wat deze ontvanger zelf aanleverde; niet te downloaden of te verwijderen (DOSSIER-17). */
  aanleveringen: PortaalAanlevering[];
  aanlevering: { max_bestand_bytes: number; soorten: DossierSoort[] };
}

/** `POST /v1/dossierportaal/aanleveringen` (ruwe inhoud, naam percent-encoded in `X-Bestandsnaam`). */
export interface PortaalAanlevering {
  id: string;
  naam: string;
  soort: string;
  grootte: number;
  aangeleverd_op: string;
}

/**
 * Foutcodes van het digitaal dossier (naast de algemene codes van de cloud-API zoals
 * `niet_geauthenticeerd`, `niet_gevonden` en `ongeldige_invoer`).
 */
export type DossierFoutcode =
  | "dossier_niet_beschikbaar"
  | "dossier_vol"
  | "praktijk_vol"
  | "bestand_te_groot"
  | "soort_niet_toegestaan"
  | "bestand_ongeldig"
  | "geen_bestanden"
  | "al_verzonden"
  | "dossier_bestaat_al"
  | "dossier_uitgeschakeld"
  | "link_ongeldig"
  | "code_onjuist"
  | "code_verlopen"
  | "te_veel_pogingen"
  | "bestand_beschadigd";
