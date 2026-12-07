// Contract tussen de cloud-API (crates/boekhoud-cloud-api) en de webclient.
//
// Let op het verschil met de rest van deze map: de Rust-commando's van de desktop serialiseren in
// camelCase, maar deze HTTP-API gebruikt **snake_case** op de lijn, net als de relayserver van
// fase 1 (`docs/CLOUDMODE-IMPLEMENTATIEPLAN.md`). De velden hieronder zijn dus letterlijk de namen
// die over de lijn gaan.
//
// Tijden zijn RFC 3339 in UTC met een `Z` (bijvoorbeeld `2026-10-24T09:15:00.000000Z`), nooit lokale
// tijd. De API geeft een sessietoken **één keer** terug; daarna bestaat alleen de SHA-256 nog.

import type { DagboekCode, Praktijkrol, Rechtsvorm, Rol, SoortAdministratie } from "./index";

/** De status van een cloudaccount (het accountregister plus de inloggegevens). */
export type CloudAccountstatus = "actief" | "geblokkeerd" | "ingetrokken";

/**
 * Een eenmalige aanmeldcode voor de desktop (`POST /v1/desktop/aanmeldcodes`, DESKTOP-LOGIN-2): 60
 * seconden geldig, gebonden aan het account, de S256-challenge en het loopbackadres van de desktop.
 */
export interface CloudDesktopAanmeldcode {
  /** `bhd1_` en 64 hextekens. */
  code: string;
  /** RFC 3339 (UTC). */
  verloopt_op: string;
}

/** De stand van een telefoonaanvraag voor de werkbonplanning (WERKBON-ROUTE-11/16). */
export type CloudApparaatAanvraagstatus = "open" | "goedgekeurd" | "geweigerd" | "verlopen";

/** Een telefoonaanvraag zoals een ingelogde gebruiker haar ziet; nooit de publieke sleutel. */
export interface CloudApparaatAanvraag {
  user_code: string;
  naam: string;
  /** De vingerafdruk van de sleutel van de telefoon (base64url van SHA-256), ter vergelijking (A12-MT-04). */
  vingerafdruk?: string;
  status: CloudApparaatAanvraagstatus;
  /** RFC 3339 (UTC). */
  verloopt_op: string;
  /** Alleen bij een goedkeuring: de administratie waarvoor de grant geldt. */
  administratie_id?: number | null;
}

/** De uitkomst van goedkeuren of weigeren. */
export interface CloudApparaatAanvraagBeslissing {
  status: CloudApparaatAanvraagstatus;
  naam: string;
  user_code: string;
  administratie_id: number | null;
}

/** Het account van de ingelogde gebruiker. */
export interface CloudAccount {
  /** Het account; hetzelfde id als in het accountregister. */
  id: string;
  /**
   * De gebruikersnaam: sinds ACCOUNT-RESET-1 de enige inlognaam en de enige identificatie die een
   * scherm toont. Wereldwijd uniek, kleine letters, 3-32 tekens. `null` alleen voor een account dat de
   * backfill nog niet heeft gehad; een scherm vraagt dan om een nieuwe naam en nooit om een adres.
   *
   * De PHP-cloud-API stuurt dit veld altijd. Optioneel in het type omdat de Rust-referentie en oudere
   * testfixtures het nog niet leveren (REPORTED in `VOORTGANG.md`); een scherm valt dan terug op `naam`.
   */
  gebruikersnaam?: string | null;
  /** De naam van het account. */
  naam: string;
  status: CloudAccountstatus;
  /** RFC 3339 (UTC). */
  aangemaakt_op: string;
  /** RFC 3339 (UTC), of `null` als het account nog bestaat. */
  ingetrokken_op: string | null;
  /**
   * Alleen in het antwoord van `GET /v1/account`: de factoren van de huidige sessie. Omdat alleen
   * een sessie met tweede factor een route opent, is `tweede_factor` daar altijd `true`
   * (TOEGANG-4, `docs/CLOUD-PASSKEY-ONTWERP.md` §3.5).
   */
  sessie?: CloudSessiefactor;
  /** Alleen in het antwoord van `GET /v1/account`: de stand van de beveiliging van het account. */
  beveiliging?: CloudBeveiliging;
}

/**
 * De stand van de gebruiksmelding van het account (CLOUDPOORT-3): per account op de server bewaard,
 * niet per browser. `GET` en `POST /v1/account/gebruiksmelding`.
 */
export interface CloudGebruiksmelding {
  /** De versie van de melding die de server kent (gelijk aan die van de desktop). */
  versie: number;
  /** Of het account deze versie (of een latere) heeft bevestigd. */
  bevestigd: boolean;
  /** RFC 3339 (UTC) van de eerste bevestiging, of `null`. */
  bevestigd_op: string | null;
}

/**
 * Het notificatieadres van een lid (NOTIFICATIE-ADRES-1): het enige serverleesbare adres en alleen
 * voor dossierherinneringen. `GET` en `PUT /v1/account/notificatie`; `email: null` betekent: geen
 * adres en dus geen herinneringen. Dit is niet de loginnaam en niet het hersteladres.
 */
export interface CloudNotificatieadres {
  /** Het genormaliseerde adres, of `null` als het lid er geen heeft. */
  email: string | null;
  /** RFC 3339 (UTC) van het laatst gezette adres, of `null`. */
  gezet_op: string | null;
}

/** Het verzoek om het notificatieadres te zetten of te wissen (`PUT /v1/account/notificatie`). */
export interface CloudNotificatieadresVerzoek {
  /** Het nieuwe adres, of `null` om het adres te wissen. */
  email: string | null;
  /** Verplicht `true` om een adres te zetten; het wissen vraagt geen bevestiging. */
  akkoord: boolean;
}

/** De eerste factor van een sessie: een passkey, of het wachtwoord als terugval. */
export type CloudEersteFactor = "passkey" | "wachtwoord";

/** De factoren van een sessie. */
export interface CloudSessiefactor {
  eerste_factor: CloudEersteFactor | null;
  tweede_factor: boolean;
}

/** De stand van de beveiliging van een cloudaccount. */
export interface CloudBeveiliging {
  totp_ingericht: boolean;
  passkeys: number;
  herstelcodes_over: number;
  /**
   * De laatste regel van het beveiligingslog in de afgelopen dertig dagen, of `null`. Soorten:
   * `tweede_factor_daggrens`, `passkey_toegevoegd`, `passkey_verwijderd`, `tweede_factor_hersteld`.
   */
  laatste_melding: { soort: string; tijd: string } | null;
}

/**
 * De toestand na een geslaagde eerste factor: nog geen sessie. `tweede_factor` vraagt de code uit
 * de authenticator-app (of een herstelcode); `inrichten` vraagt eerst de inrichtcode van de
 * beheerder om de tweede factor in te stellen. Het staptoken is vijf minuten geldig en opent geen
 * enkele andere route.
 */
export interface CloudInlogstap {
  stap: "tweede_factor" | "inrichten";
  stap_token: string;
  /** RFC 3339 (UTC). */
  verloopt_op: string;
}

/** Het geheim van een nieuwe tweede factor, één keer getoond. */
export interface CloudTotpGeheim {
  /** Het `otpauth://`-adres voor een authenticator-app. */
  otpauth: string;
  /** Het geheim als Base32, om met de hand over te typen. */
  geheim: string;
}

/** Een passkey van het account; nooit de sleutel zelf. */
export interface CloudPasskey {
  id: string;
  naam: string;
  /** RFC 3339 (UTC). */
  aangemaakt_op: string;
  /** RFC 3339 (UTC), of `null` als zij nog niet is gebruikt. */
  laatste_gebruik: string | null;
}

/** Een nieuwe sessie. Het token staat alleen in dit antwoord. */
export interface CloudSessie {
  /** Het sessietoken voor de `Authorization: Bearer`-header. */
  token: string;
  /** Wanneer het token verloopt (RFC 3339, UTC); twaalf uur na aanmaken. */
  verloopt_op: string;
  /** Het account van de sessie. */
  account: CloudAccount;
  /** De eerste factor van de sessie. */
  eerste_factor: CloudEersteFactor | null;
  /** Of de tweede factor klopte; voor een sessie van de server altijd `true`. */
  tweede_factor: boolean;
  /** Alleen na het instellen van de tweede factor: tien herstelcodes, één keer getoond. */
  herstelcodes?: string[];
  /**
   * Alleen na inloggen met een herstelcode (`POST /v1/sessies/tweede-factor`): de ene vervangende
   * code, één keer getoond (ontwerp 15b). Na een TOTP-code `null` of afwezig.
   */
  nieuwe_herstelcode?: string | null;
}

/** Een administratie als tenant van de cloudomgeving. */
export interface CloudAdministratie {
  /** De administratie: een positief geheel getal (`administratie.administratie_id`, MT-1). */
  id: number;
  naam: string;
  /** Onderneming met rechtsvorm, of particulier: dezelfde vorm als in de rest van het contract. */
  soort: SoortAdministratie;
  /** De rol van dit account in deze administratie (`docs/RECHTEN-MATRIX.md` §1). */
  rol: Rol;
  /** RFC 3339 (UTC). */
  aangemaakt_op: string;
  /** RFC 3339 (UTC), of `null` als de administratie niet gearchiveerd is. */
  gearchiveerd_op: string | null;
}

/** De aanvraag om een administratie aan te maken. */
export interface NieuweCloudAdministratie {
  naam: string;
  soort: SoortAdministratie;
  /** Weglaten betekent `eigenaar`: wie haar aanmaakt, is eigenaar. */
  rol?: Rol;
}

/** De aanvraag om een administratie te wijzigen; weglaten laat een veld ongemoeid. */
export interface CloudAdministratieWijziging {
  naam?: string;
  soort?: SoortAdministratie;
}

/** De foutvorm van de cloud-API: een Nederlandse melding en een stabiele code. */
export interface CloudFoutbody {
  /** De melding voor de gebruiker (Nederlands). */
  fout: string;
  /** De stabiele code, bijvoorbeeld `niet_geauthenticeerd` of `geen_toegang`. */
  code: string;
}

/** De paden van de cloud-API onder de basis-URL. */
export const CLOUD_PADEN = {
  /** `POST`: wachtwoord als eerste factor (terugval); geeft een inlogstap, geen sessie. */
  sessies: "/v1/sessies",
  /** `POST`: een WebAuthn-uitdaging voor de passkeys van een e-mailadres. */
  passkeyOpties: "/v1/sessies/passkey/opties",
  /** `POST`: de passkey-assertie als eerste factor; geeft een inlogstap. */
  passkeyLogin: "/v1/sessies/passkey",
  /** `POST`: de tweede factor (TOTP-code of herstelcode); geeft de sessie. */
  tweedeFactor: "/v1/sessies/tweede-factor",
  /** `POST {email}`: een wachtwoordherstel aanvragen; altijd `202`, ook voor een onbekend adres. */
  wachtwoordHerstel: "/v1/account/wachtwoord/herstel",
  /** `POST {token, nieuw_wachtwoord}`: het hersteltoken inwisselen; maakt geen sessie. */
  wachtwoordHerstelBevestigen: "/v1/account/wachtwoord/herstel/bevestigen",
  /** `GET` en `PUT`: het notificatieadres van dit lid (dossierherinneringen; NOTIFICATIE-ADRES-1). */
  notificatie: "/v1/account/notificatie",
  /** `POST`: de tweede factor instellen met de inrichtcode van de beheerder. */
  totpStart: "/v1/sessies/totp/start",
  /** `POST`: de eerste code van de nieuwe tweede factor; geeft de sessie en de herstelcodes. */
  totpBevestigen: "/v1/sessies/totp/bevestigen",
  /** `GET` en `POST`: de passkeys van het account. */
  passkeys: "/v1/account/passkeys",
  /** `POST`: een registratie-uitdaging voor een nieuwe passkey. */
  passkeyRegistratieOpties: "/v1/account/passkeys/opties",
  /** `DELETE`: uitloggen. */
  huidigeSessie: "/v1/sessies/huidige",
  /** `POST`: het sessietoken roteren. */
  roteerSessie: "/v1/sessies/huidige/rotatie",
  /** `POST`: een eenmalige aanmeldcode voor de desktop-app (DESKTOP-LOGIN-2; alleen een browsersessie). */
  desktopAanmeldcodes: "/v1/desktop/aanmeldcodes",
  /** `GET`: het account van de sessie. */
  account: "/v1/account",
  /** `GET` en `POST`: de gebruiksmelding van het account lezen en bevestigen (CLOUDPOORT-3). */
  gebruiksmelding: "/v1/account/gebruiksmelding",
  /** `GET` en `POST`: de administraties van het account. */
  administraties: "/v1/administraties",
  /** `GET`: de demo-accounts (DEMO-1); alleen in demomodus, anders `404`. */
  demo: "/v1/demo",
  /** `POST`: aanmelden als demo-account (DEMO-1); alleen in demomodus, anders `404`. */
  demoSessies: "/v1/demo/sessies",
  /** `POST`: een eenmalige uitdaging om een apparaatsleutel te registreren (WP4, besluit W4B-1). */
  apparaatUitdaging: "/v1/apparaatsleutels/uitdaging",
  /** `GET`, `POST` en `DELETE`: de apparaatsleutels van dit account. */
  apparaten: "/v1/apparaatsleutels",
  /**
   * `GET` en `POST`: de beveiligingsmeldingen van dit account lezen en als gelezen markeren (besluit operator
   * 18-11-2026 over bevinding S7). De `POST` vraagt een verse code ({@link CloudBeveiligingsmeldingenGelezen},
   * besluit SEC-CLOUD-12); zonder of met een onjuiste code `403 geen_toegang`, boven de grens `429`.
   */
  beveiligingsmeldingen: "/v1/account/beveiligingsmeldingen",
} as const;

/**
 * De drie demorollen (besluit DEMO-1): de geregistreerde gebruiker (eigenaar van de administratie), de
 * accountant en de externe boekhouder. Hun rechten komen uit de rechtenmatrix van hun rol.
 */
export type CloudDemorol = "gebruiker" | "accountant" | "boekhouder_extern";

/** Eén demo-account zoals `GET /v1/demo` het noemt. Er is geen wachtwoord: dat bestaat niet. */
export interface CloudDemoAccount {
  rol: CloudDemorol;
  naam: string;
  /**
   * De inlognaam van dit demo-account (`demo-gebruiker`, `demo-accountant`, `demo-extern`). Optioneel
   * in het type om oudere fixtures te laten compileren; de PHP-cloud-API stuurt hem altijd.
   */
  gebruikersnaam?: string;
  omschrijving: string;
}

/** Het pad van één administratie. */
export function cloudAdministratiePad(id: string): string {
  return `${CLOUD_PADEN.administraties}/${encodeURIComponent(id)}`;
}

/** Het pad om één administratie te archiveren. */
export function cloudArchiveerPad(id: string): string {
  return `${cloudAdministratiePad(id)}/archiveren`;
}

/** Een volledige export van één administratie, zoals `POST …/export` haar vastlegt. */
export interface CloudExport {
  export_id: number;
  bestandsnaam: string;
  sha256: string;
  grootte: number;
  tijdstip: string;
}

/** Het pad om een volledige export te maken. */
export function cloudExportPad(id: string): string {
  return `${cloudAdministratiePad(id)}/export`;
}

/** Het pad om een eerder gemaakte volledige export te downloaden. */
export function cloudExportBestandPad(id: string, exportId: number): string {
  return `${cloudExportPad(id)}/${encodeURIComponent(String(exportId))}`;
}

/**
 * Het pad naar de schermrechten van het account in één administratie
 * (`GET /v1/administraties/{id}/rechten`): dezelfde 99 vlaggen als `Rechten` in de desktop, uit de
 * rechtenmatrix en de rol van het account (`docs/CLOUDPOORT-ONTWERP.md` §4).
 */
export function cloudRechtenPad(id: string): string {
  return `${cloudAdministratiePad(id)}/rechten`;
}

/** Het pad naar de nummerautoriteit van één administratie (`POST …/nummer`; SYNC-ACCOUNT-3). */
export function cloudNummerPad(id: string): string {
  return `${cloudAdministratiePad(id)}/nummer`;
}

/**
 * De vercijferde AI-verzendgeschiedenis van één administratie (ASSIST-13). De browser maakt de
 * bytes en de hash; de server bewaart ze zonder de sleutel te kennen.
 */
export interface CloudAiGeschiedenis {
  /** De AES-256-GCM-verpakking (`iv` + ciphertext), base64. */
  ciphertext: string;
  /** SHA-256 (hex) van de klare geschiedenis. */
  hash: string;
  /** RFC 3339 (UTC) van de laatste wijziging. */
  gewijzigd_op: string;
}

/** Het pad naar de vercijferde AI-verzendgeschiedenis (`GET`/`PUT`). */
export function cloudAiGeschiedenisPad(id: string): string {
  return `${cloudAdministratiePad(id)}/ai-geschiedenis`;
}

/** De rechtsvormen zoals het keuzeveld ze toont (labels, geen codes). */
export const RECHTSVORM_LABELS: Readonly<Record<Rechtsvorm, string>> = {
  eenmanszaak: "Eenmanszaak",
  eenpersoons_bv: "Eenpersoons-bv",
  vof: "Vennootschap onder firma",
  bv: "Besloten vennootschap",
  nv: "Naamloze vennootschap",
  stichting: "Stichting",
  vereniging: "Vereniging",
};

/** De rollen zoals het scherm ze toont. */
export const ROL_LABELS: Readonly<Record<Rol, string>> = {
  eigenaar: "Eigenaar",
  boekhouder: "Boekhouder",
  verkoop: "Medewerker verkoop",
  uren: "Medewerker uren",
  accountant: "Accountant",
  lezer: "Lezer",
  auditor: "Auditor",
  boekhouder_extern: "Boekhouder (extern)",
  salarisadministratie: "Salarisadministratie",
};

/** Het label van een soort administratie, bijvoorbeeld "Vennootschap onder firma" of "Particulier". */
export function soortLabel(soort: SoortAdministratie): string {
  return soort.soort === "particulier" ? "Particulier" : RECHTSVORM_LABELS[soort.rechtsvorm];
}

/**
 * Of een waarde de foutvorm van de cloud-API heeft. De client gebruikt dit om een nette melding te
 * tonen in plaats van een technische fout.
 */
export function isCloudFoutbody(waarde: unknown): waarde is CloudFoutbody {
  if (typeof waarde !== "object" || waarde === null) return false;
  const body = waarde as Record<string, unknown>;
  return typeof body.fout === "string" && typeof body.code === "string";
}

// ───────────────────────────── fase 2b: de boekhouding ─────────────────────────────

// Bedragen gaan als **decimale tekst** over de lijn (`"121.00"`), nooit als JSON-getal: een getal
// wordt in een client of een tussenlaag een floating point, en met geld mag dat nooit gebeuren.
// Datums zijn `JJJJ-MM-DD`. De server bepaalt de cijfers (boekhoud-core); de client toont ze.

/**
 * Het antwoord van het openen van een administratie.
 *
 * De boekhouddatabase wordt niet door de API aangemaakt of gemigreerd: dat doet de beheerder met
 * `boekhoud-cloud-api administratie aanmaken` (F3240). Zonder die stap geeft `POST …/openen` een
 * `409` met de instructie.
 */
export interface CloudGeopendeAdministratie {
  administratie: CloudAdministratie;
}

/**
 * De administratie zoals de boekhouding zelf haar kent (`GET …/boekhouding`). Dit is de bron van
 * naam en soort in de boekhouddatabase; het accountregister uit fase 2a blijft de bron van de rol.
 */
export interface CloudBoekhoudadministratie {
  naam: string;
  soort: "onderneming" | "particulier";
  /** De rechtsvormcode bij een onderneming, anders `null`. */
  rechtsvorm: Rechtsvorm | null;
}

/** Een grootboekrekening. */
export interface CloudRekening {
  nummer: string;
  naam: string;
  soort: "actief" | "passief" | "kosten" | "opbrengst" | "memo";
  rgs_code: string;
  actief: boolean;
  /**
   * Waar de rekening vandaan komt, met dezelfde afleiding als de desktop (vergelijking met de
   * meegeleverde schema's): `zzp`, `mkb`, `vof`, `stichting_vereniging` (alleen bij een stichting of
   * vereniging) of `eigen`. Optioneel voor oudere servers.
   */
  herkomst?: "zzp" | "mkb" | "vof" | "stichting_vereniging" | "eigen";
  /** Een meegeleverde rekening waarvan naam of RGS-code daarna is gewijzigd. Optioneel voor oudere servers. */
  aangepast?: boolean;
}

/** Een nieuwe eigen rekening. */
export interface NieuweCloudRekening {
  nummer: string;
  naam: string;
  soort: CloudRekening["soort"];
  rgs_code: string;
  /** Weglaten betekent: actief. */
  actief?: boolean;
}

/**
 * Een periode met haar status. De lijst van de server loopt van de eerste boeking (of de eerste
 * afgesloten maand) tot en met de huidige maand, nieuwste eerst; een maand zonder afsluiting is
 * `open`.
 */
export interface CloudPeriode {
  jaar: number;
  maand: number;
  status: "open" | "gesloten";
  /**
   * Het aantal posten met een boekdatum in deze maand. De server stuurt het bij de lijst van
   * perioden mee; het antwoord op het afsluiten van een maand telt niets (`null`). Optioneel in het
   * type zodat bestaande fixtures en oudere servers blijven werken.
   */
  aantal_boekingen?: number | null;
}

/** De btw-status van een journaalregel. */
export interface CloudRegelBtw {
  rol: "geen" | "onbekend" | "grondslag" | "btw" | "buiten_de_btw";
  code: string | null;
  geldig_van: string | null;
  reden: string | null;
}

/** Eén regel van een geboekte post. */
export interface CloudJournaalregel {
  regelnummer: number;
  rekening: string;
  /**
   * De naam van de rekening uit het rekeningschema; `null` als de rekening er niet in staat
   * (zoals de desktop). Optioneel in het type (oudere servers); de huidige server stuurt het altijd mee.
   */
  rekening_naam?: string | null;
  kant: "debet" | "credit";
  /** Decimale tekst, bijvoorbeeld `"121.00"`. */
  bedrag: string;
  omschrijving: string;
  btw: CloudRegelBtw;
}

/** Een geboekte journaalpost. */
export interface CloudJournaalpost {
  id: number;
  datum: string;
  omschrijving: string;
  storneert: number | null;
  /** Het nummer van de tegenboeking die deze post corrigeert, als die er is. */
  gestorneerd_door?: number | null;
  /** De maand van de boekdatum is afgesloten (I4). */
  periode_gesloten?: boolean;
  /**
   * Als dit de afsluitboeking van een jaarafsluiting is: het afgesloten boekjaar, anders `null`.
   * Optioneel in het type zodat een oudere antwoordvorm leesbaar blijft, maar de poort **eist** het
   * veld: een antwoord zonder wordt geweigerd (`niet_in_cloud`), nooit stil als `null` ingevuld.
   */
  jaarafsluiting?: number | null;
  /**
   * Bij een afsluitboeking: de passiefrekening (eigen vermogen) waarop het resultaat is afgesloten,
   * anders `null`. Samen met `jaarafsluiting`, `id` en `jaarafsluiting_resultaat` vormt dit de
   * jaarafsluiting die de rekenkern in de browser nodig heeft (`met_jaarafsluitingen`, W4a-1b).
   * Optioneel in het type (oudere servers); bij een afsluitboeking weigert de poort als zij ontbreekt.
   */
  jaarafsluiting_rekening?: string | null;
  /** Bij een afsluitboeking: het afgesloten resultaat als decimale tekst, anders `null` (I1). */
  jaarafsluiting_resultaat?: string | null;
  /** BJ-06: de laatste dag van het afgesloten boekjaar (JJJJ-MM-DD); ontbreekt bij een oudere server. */
  jaarafsluiting_einde?: string | null;
  /** BJ-06: het begin van dat boekjaar uit de boekjaarindeling; `null` bij een kalenderjaar zonder vastgelegde rij. */
  jaarafsluiting_begin?: string | null;
  /**
   * Het dagboek waarin de post is geboekt (`VK`, `IK`, `BNK`, `KAS` of `MEM`). Ontbreekt bij een
   * oudere server; de poort vult dan niets in (DAGBOEK-3).
   */
  dagboek?: DagboekCode | null;
  /** Het totaal van elke zijde, als decimale tekst. */
  totaal: string;
  regels: CloudJournaalregel[];
}

/**
 * Het journaal van één maand (`GET .../journaal?jaar=&maand=`): de posten in boekvolgorde met de
 * totalen debet en credit zoals de rekenkern ze telt.
 */
export interface CloudJournaal {
  jaar: number;
  maand: number;
  /** De maand is afgesloten. */
  gesloten: boolean;
  posten: CloudJournaalpost[];
  /** Som debet, decimale tekst. */
  totaal_debet: string;
  /** Som credit, decimale tekst. */
  totaal_credit: string;
}

/**
 * De btw van één regel in een boekingsaanvraag: **alleen** de code en de rekening waarop de btw
 * hoort (F3241). De rol (grondslag of btw) bepaalt de client niet: de server leidt haar af uit de
 * btw-code en de codetabel (`boekhoud_core::memoriaal::stel_samen`). Een herzieningscode levert één
 * regel met de rol `btw`; een gewone code levert de grondslagregel plus de btw-regel.
 */
export interface NieuweCloudRegelBtw {
  /** De btw-code uit de codetabel, bijvoorbeeld `HOOG-21`. */
  code: string;
  /**
   * De rekening waarop de btw wordt geboekt. Verplicht bij een code met een tarief en niet
   * toegestaan bij een herzieningscode (daar is de regel zelf het btw-bedrag).
   *
   * **De PHP-cloud-API gebruikt dit veld niet**: daar stuurt de client de al samengestelde regels
   * (W4b, SA-REKEN-1) en is de `rekening` van de regel zelf de plek van de boeking.
   */
  rekening?: string;
  /**
   * De rol die de **rekenkern in de browser** aan deze regel gaf: `grondslag` of `btw`. De
   * Rust-referentie leidt haar zelf af (`stel_samen`); de PHP-cloud-API rekent niet en eist haar
   * daarom. Weglaten is bij de PHP-route een `400`, nooit een stilzwijgende aanname.
   */
  rol?: "grondslag" | "btw";
  /** Vanaf welke datum de code geldt: de codetabelversie die de kern gebruikte (`jjjj-mm-dd`). */
  geldig_van?: string;
}

/** Eén regel in een boekingsaanvraag. */
export interface NieuweCloudJournaalregel {
  rekening: string;
  kant: "debet" | "credit";
  /** Decimale tekst, hooguit twee decimalen. */
  bedrag: string;
  omschrijving: string;
  btw?: NieuweCloudRegelBtw;
  /** De reden waarom deze regel buiten de btw valt; niet samen met `btw`. */
  buiten_de_btw?: string;
}

/** De aanvraag om een geboekte post te corrigeren met een tegenboeking (F3237). */
export interface CloudStorno {
  /** De boekdatum van de tegenboeking; weglaten betekent: de datum van de oorspronkelijke post. */
  datum?: string;
  /** De reden; verplicht, want een correctie moet later te verklaren zijn. */
  reden: string;
}

/**
 * Een lid van een administratie (F3236). De **praktijkrol** bepaalt het beheer van de praktijk;
 * de matrixrol per administratie staat in `AdministratieOverzicht.rol` en `toewijzing`.
 */
export interface CloudLid {
  account: string;
  naam: string;
  /**
   * De inlognaam van dit lid. Sinds ACCOUNT-RESET-1 (fase 8) toont de ledenlijst **geen e-mailadres**
   * meer: de accountlaag bewaart dat niet als identificatie. `null` voor een lid van vóór de backfill.
   */
  gebruikersnaam?: string | null;
  /** De werkomgevingsrol: beheerder of lid (O8). */
  rol: Praktijkrol;
  /**
   * De matrixrol van dit lid op deze administratie, uit `toewijzing` (O8). `null` betekent: geen
   * geldige toewijzing; het lid ziet deze administratie dan niet.
   */
  matrixrol: Rol | null;
  /** De einddatum van een `auditor` (RECHTEN-MATRIX §4.2); `null` bij een rol met open einde. */
  geldig_tot: string | null;
  /** Alleen de eigenaar zet de salarisbevoegdheid aan (SB-4); een nieuwe toewijzing staat op `false`. */
  salaris_bevoegd: boolean;
  /** `geblokkeerd` leden blijven zichtbaar (bewaarplicht) maar kunnen geen sessie meer gebruiken. */
  status: "actief" | "geblokkeerd";
  /** RFC 3339 in UTC. */
  aangemaakt_op: string;
  /** RFC 3339 in UTC. */
  gewijzigd_op: string;
}

/**
 * Het verzoek om een lid uit te nodigen (besluiten AUDIT-BESL-3 en AUDIT-BESL-4). Een account wordt pas lid
 * als het de uitnodiging zelf accepteert; de oude route die een account direct lid maakte, bestaat niet meer.
 * `code` is een verse code uit de authenticator-app van de beheerder; zonder of met een onjuiste code
 * antwoordt de server `403 geen_toegang`.
 */
export interface NieuweCloudLidUitnodiging {
  email: string;
  /** De werkomgevingsrol (O8). */
  rol: Praktijkrol;
  /**
   * De matrixrol op de administratie waarin de uitnodiging wordt gemaakt (O8). Weglaten is alleen
   * voor oudere clients; de server maakt dan geen `toewijzing` aan bij het accepteren.
   */
  matrixrol?: Rol;
  /** Verplicht bij `auditor`: de einddatum, op of na vandaag en binnen 90 dagen. */
  geldig_tot?: string;
  /** Alleen de eigenaar zet de salarisbevoegdheid aan; zonder dit veld staat zij uit (SB-4). */
  salaris_bevoegd?: boolean;
  code: string;
}

/**
 * Een open uitnodiging voor een lid, zoals de beheerder haar ziet (zonder token). De uitnodiging
 * bewaart geen adres en geen maskeersel: de accountlaag bewaart geen adres meer
 * (NOTIFICATIE-ADRES-1). De beheerder heeft het adres zelf getypt en geeft het token door.
 */
export interface CloudLidUitnodiging {
  id: number;
  /** De werkomgevingsrol (O8). */
  rol: Praktijkrol;
  /** De matrixrol op deze administratie; `null` bij een oude uitnodiging zonder matrixrol. */
  matrixrol: Rol | null;
  /** De einddatum van een `auditor`; `null` bij een rol met open einde. */
  geldig_tot: string | null;
  /** De stand die de eigenaar bij het uitnodigen zette (SB-4); standaard `false`. */
  salaris_bevoegd: boolean;
  status: "open" | "geaccepteerd" | "geweigerd" | "ingetrokken";
  /** RFC 3339 in UTC. */
  aangemaakt_op: string;
  /** RFC 3339 in UTC; daarna kan de uitnodiging niet meer worden geaccepteerd. */
  verloopt_op: string;
}

/**
 * Het antwoord op een nieuwe uitnodiging. `token` staat er alleen hier, één keer: de server bewaart alleen
 * de SHA-256. De beheerder geeft het aan de genodigde door.
 */
export interface CloudLidUitnodigingAangemaakt {
  uitnodiging: CloudLidUitnodiging;
  token: string;
}

/** Het verzoek om een uitnodiging te accepteren of te weigeren, door het aangemelde, uitgenodigde account. */
export interface CloudUitnodigingAntwoord {
  token: string;
}

/** Het antwoord op het accepteren: de naam van de werkomgeving en de rol. */
export interface CloudUitnodigingGeaccepteerd {
  praktijk: string;
  /** De werkomgevingsrol (O8). */
  rol: Praktijkrol;
  /** De matrixrol die bij het accepteren is toegewezen; `null` bij een oude uitnodiging. */
  matrixrol: Rol | null;
}

/**
 * Het verzoek om de rol van een lid te wijzigen. `code` is de verse code van AUDIT-BESL-4; de server eist
 * haar, het veld is in het type optioneel zodat een oudere client compileert en dan `403` krijgt.
 */
export interface CloudLidwijziging {
  rol: Praktijkrol;
  /**
   * De matrixrol, in dezelfde transactie als de werkomgevingsrol. Weglaten laat haar ongemoeid
   * (oudere client); de webclient stuurt haar altijd mee.
   */
  matrixrol?: Rol;
  /** Verplicht bij `auditor`: de einddatum, op of na vandaag en binnen 90 dagen. */
  geldig_tot?: string | null;
  /** Alleen de eigenaar zet de salarisbevoegdheid aan; weglaten laat de bestaande stand staan. */
  salaris_bevoegd?: boolean;
  code?: string;
}

/** Het lichaam van `DELETE …/leden/{account}` (lid blokkeren): de verse code van AUDIT-BESL-4. */
export interface CloudLidblokkade {
  code: string;
}

/** De aanvraag om een post te boeken; de post is daarna onveranderlijk. */
export interface NieuweCloudJournaalpost {
  datum: string;
  omschrijving: string;
  regels: NieuweCloudJournaalregel[];
  /** Optioneel: het scherm dat de boeking aanmaakt (voor het auditlog). */
  scherm?: string;
}

/** Eén saldo in de proefbalans. */
export interface CloudProefbalansregel {
  rekening: string;
  naam: string;
  soort: CloudRekening["soort"] | "onbekend";
  debet: string;
  credit: string;
  saldo: string;
}

/** De proefbalans tot en met een datum. */
export interface CloudProefbalans {
  tot_en_met: string;
  in_balans: boolean;
  totaal_debet: string;
  totaal_credit: string;
  regels: CloudProefbalansregel[];
}

/** Eén regel in een rapport. */
export interface CloudRapportregel {
  rekening: string;
  naam: string;
  rgs_code: string;
  bedrag: string;
  /** Hetzelfde bedrag in de vergelijkingskolom; `null` als er niet (of niet beschikbaar) wordt vergeleken. */
  vergelijk_bedrag?: string | null;
  /** `bedrag` min `vergelijk_bedrag`; `null` zonder vergelijking. */
  verschil?: string | null;
}

/** Een voorlopige groep rekeningen met dezelfde eerste vier tekens van de RGS-code. */
export interface CloudRgsgroep {
  /** Leeg voor rekeningen zonder RGS-code. */
  code: string;
  /** De rekeningnummers uit `regels` van de sectie, op nummer. */
  rekeningen: string[];
  totaal: string;
  vergelijk_totaal: string | null;
  verschil: string | null;
}

/** Een blok van een rapport met één soort rekening. */
export interface CloudRapportsectie {
  regels: CloudRapportregel[];
  /** De regels per RGS-groep (voorlopige indeling), berekend door de kern. */
  groepen?: CloudRgsgroep[];
  totaal: string;
  /** Som in de vergelijkingskolom; `null` zonder vergelijking. */
  vergelijk_totaal?: string | null;
  /** `totaal` min `vergelijk_totaal`; `null` zonder vergelijking. */
  verschil?: string | null;
}

/** Welke vergelijking de client vraagt (`vergelijking=` bij balans en winst-en-verlies). */
export type CloudVergelijkingskeuze = "geen" | "vorige-periode" | "vorig-jaar";

/**
 * De vergelijkingskolom van een rapport. Is zij niet beschikbaar, dan zijn alle
 * vergelijkingsbedragen `null` en zegt `reden` waarom; een lege periode is nooit nul.
 */
export interface CloudVergelijkingskolom {
  keuze: Exclude<CloudVergelijkingskeuze, "geen">;
  /** Balans: de vergelijkingsdatum. */
  per: string | null;
  /** Winst-en-verliesrekening: de eerste dag van de vergelijkingsperiode. */
  van: string | null;
  /** Winst-en-verliesrekening: de laatste dag van de vergelijkingsperiode. */
  tot_en_met: string | null;
  beschikbaar: boolean;
  reden: string | null;
}

/** De balans per een datum. */
export interface CloudBalans {
  per: string;
  boekjaar_begin: string;
  activa: CloudRapportsectie;
  passiva: CloudRapportsectie;
  resultaat_voorgaande_boekjaren: string;
  resultaat_lopend_boekjaar: string;
  resultaat_voorgaande_boekjaren_vergelijk?: string | null;
  resultaat_voorgaande_boekjaren_verschil?: string | null;
  resultaat_lopend_boekjaar_vergelijk?: string | null;
  resultaat_lopend_boekjaar_verschil?: string | null;
  totaal_activa: string;
  totaal_passiva: string;
  totaal_passiva_vergelijk?: string | null;
  totaal_passiva_verschil?: string | null;
  /** Het aantal posten met een boekdatum tot en met `per`. */
  aantal_boekingen?: number;
  /** `null` als er niet wordt vergeleken. */
  vergelijking?: CloudVergelijkingskolom | null;
}

/** De winst-en-verliesrekening over een periode. */
export interface CloudWinstEnVerlies {
  van: string;
  tot_en_met: string;
  opbrengsten: CloudRapportsectie;
  kosten: CloudRapportsectie;
  belastingen: CloudRapportsectie;
  resultaat_voor_belastingen: string;
  resultaat: string;
  resultaat_voor_belastingen_vergelijk?: string | null;
  resultaat_voor_belastingen_verschil?: string | null;
  resultaat_vergelijk?: string | null;
  resultaat_verschil?: string | null;
  aantal_boekingen: number;
  /** `null` als er niet wordt vergeleken. */
  vergelijking?: CloudVergelijkingskolom | null;
}

/** Eén regel van een rekeningkaart: wat één post op de rekening boekte. */
export interface CloudKaartregel {
  /** Het volgnummer van de post in het journaal. */
  boeking: number;
  datum: string;
  omschrijving: string;
  regel_omschrijving: string;
  debet: string;
  credit: string;
  /** Het lopende saldo na deze regel aan de eigen zijde van de rekening. */
  saldo_na: string;
  storneert: number | null;
  gestorneerd: boolean;
}

/** De onderbouwing van één rapportregel: alle regels op de rekening in het bereik. */
export interface CloudRekeningkaart {
  rekening: string;
  naam: string;
  soort: CloudRekening["soort"];
  /** `null` = vanaf het begin van het grootboek. */
  van: string | null;
  tot_en_met: string;
  regels: CloudKaartregel[];
  totaal_debet: string;
  totaal_credit: string;
  /** Gelijk aan het bedrag van de rapportregel. */
  saldo: string;
}

/** De totalen van de proefbalans op het dashboard. */
export interface CloudProefbalanstotalen {
  totaal_debet: string;
  totaal_credit: string;
  in_balans: boolean;
}

/**
 * De kerncijfers van het dashboard. Elk cijfer wordt alleen berekend met het leesrecht op de
 * module waar het vandaan komt en niet bij een rol die alleen eigen gegevens ziet. `null` betekent
 * bij alle vier: **niet berekend**; nooit nul en nooit "geen mutaties".
 */
export interface CloudDashboard {
  peildatum: string;
  /** `null` zonder leesrecht op Boekhouding - Rekeningschema. */
  aantal_rekeningen: number | null;
  /** `null` zonder leesrecht op Boekhouding - Boeken. */
  aantal_boekingen: number | null;
  /** `null` zonder leesrecht op Boekhouding - Boeken. */
  proefbalans: CloudProefbalanstotalen | null;
  /**
   * Het resultaat van de kalendermaand van de peildatum; `null` zonder leesrecht op Rapportage.
   * `bedrag` is `null` als er die maand niets op resultaatrekeningen staat.
   */
  resultaat_deze_maand: { bedrag: string | null } | null;
}

/** Eén btw-codeversie. */
export interface CloudBtwCode {
  code: string;
  geldig_van: string;
  geldig_tot: string | null;
  naam: string;
  tarief_soort: "procent" | "vrijgesteld" | "nvt" | "verlegd";
  tarief: string | null;
  categorie: "verkoop" | "inkoop" | "herziening";
  rubriek: string;
  voorbelasting_aftrekbaar: boolean;
  aangiftesoort: "betaald" | "aftrek" | "verlegd" | "marge" | "import" | "n.v.t.";
  grondslag: "factuur" | "douanewaarde";
  basisregel: string;
  peilregel: "verschuldigdheid" | "verrichting" | "verrichting_bij_vooruitontvangst";
  peil_reikwijdte: "alle_prestaties" | "alleen_diensten" | null;
  /**
   * Waarom de code niet voor een nieuwe boeking te kiezen is (margeregeling, invoer, vervallen
   * code); `null` als hij kiesbaar is. De kern bepaalt dit. Optioneel in het type (oudere servers).
   */
  niet_boekbaar?: string | null;
}

/** De afrondingsmethode van de **factuur** (besluit KV-B4), met haar vastgelegde versies. */
export interface CloudBtwFactuurafronding {
  /** De methode op de gevraagde peildatum; zonder instelling `per_regel` (de standaard van de kern). */
  methode: "per_regel" | "factuurtotaal_per_tarief";
  /** De ingangsdatum van die methode, of `null` als de standaard geldt. */
  geldig_van: string | null;
  /** Alle vastgelegde methoden, oudste eerst. */
  versies: { geldig_van: string; methode: "per_regel" | "factuurtotaal_per_tarief" }[];
}

/**
 * De opgeslagen bronnen van de **factuurbeoordeling** (tranche facturen,
 * `docs/FACTUUR-BROWSER-ONTWERP.md` §3). De server levert alleen opgeslagen waarden; de wasm in de
 * browser berekent de KOR-omzet en het oordeel (`SA-REKEN-1`, `SA-REKEN-2`).
 *
 * Let op: `btw_afronding` is de afronding van de **factuur** (`per_regel` of
 * `factuurtotaal_per_tarief`), niet die van de btw-aangifte (`rekenkundig` of `in_uw_voordeel`) uit
 * {@link CloudBtwBron}.
 */
export interface CloudFactuurbronnen {
  /** De peildatum waarop de afrondingsmethode is gekozen (`JJJJ-MM-DD`). */
  op: string;
  btw_afronding: CloudBtwFactuurafronding;
  /** De btw-kenmerken, of `null` als de administratie ze nog niet heeft vastgelegd. */
  vlaggen: { kor: boolean; oss: boolean; verleggingsregeling: boolean; kasstelsel: boolean } | null;
  /** De perioden waarin KOR of kasstelsel gold (oudste eerst). */
  vlagperioden: { soort: "kor" | "kasstelsel"; geldig_vanaf: string; geldig_tot: string | null }[];
  /** De journaalposten van de afstotingen van bedrijfsmiddelen (art. 25 lid 2 Wet OB 1968). */
  afstootposten: number[];
}

/** De vastgelegde gegevens van één auto voor rubriek 1d (SF-5). */
export interface CloudPrivegebruik {
  kenteken: string;
  catalogusprijs: string;
  ingebruikname: string;
  maanden: number;
  aandeel: string;
  methode: "forfait" | "werkelijk" | "geen";
  btw_aanschaf_afgetrokken: boolean;
  btw_werkelijk: string | null;
}

/**
 * De opgeslagen bronnen van de btw-aangifte en het btw-overzicht (W4a-6).
 *
 * De server levert alleen opgeslagen gegevens; de wasm in de browser rekent
 * (`SA-REKEN-1`, `SA-REKEN-2`). De vorm is per veld gelijk aan de kolommen die de desktop leest.
 * De aangifteroute voegt de facturen, de VIES-controles, het vervoersbewijs, de oninbare facturen,
 * de afronding per post, het aantal externe facturen en de vastgelegde aangiften toe; die velden
 * zijn daarom optioneel. De codetabel zit in **beide** routes, zodat ook een lezer of auditor (die
 * de route `btw-codes` niet mogen lezen) het overzicht kan openen.
 */
export interface CloudBtwBron {
  /** Alle btw-codeversies, zonder datumfilter (de desktop leest ze ook allemaal). */
  codes: CloudBtwCode[];
  /** De afronding van de btw-aangifte die vandaag geldt; `rekenkundig` als standaard. */
  afronding: "rekenkundig" | "in_uw_voordeel";
  correcties: {
    toewijzingen: {
      boeking: number;
      soort: "maand" | "kwartaal" | "jaar";
      jaar: number;
      nummer: number | null;
      verwerking: "eerstvolgende_aangifte" | "suppletie" | "brief";
      markering: "geen" | "icv_dubbel" | "oude_kor";
    }[];
    meetmethode: "alles_zonder_salderen" | "per_tijdvak" | "per_fout" | null;
    ingediend: number[];
  };
  /** Het privégebruik van het jaar van het tijdvak (rubriek 1d, SF-5). */
  privegebruik: CloudPrivegebruik[];
  /**
   * Het privégebruik van het jaar vóór het tijdvak, voor de aansluiting P15 over de jaargrens
   * (het eerste kwartaal of januari). Optioneel: een oudere server stuurt dit veld niet; de wasm
   * meldt P15 dan eerlijk als niet te controleren in plaats van een schijnverschil te tonen.
   */
  privegebruik_vorig_jaar?: CloudPrivegebruik[];
  vlaggen: { kor: boolean; oss: boolean; verleggingsregeling: boolean; kasstelsel: boolean } | null;
  vlagperioden: { soort: string; geldig_vanaf: string; geldig_tot: string | null }[];
  afstootposten: number[];
  // Alleen de aangifteroute.
  facturen?: {
    nummer: number;
    documentnummer: string | null;
    crediteert: number | null;
    boeking: number;
    leverdatum: string;
    /**
     * De factuurdatum (uitreikingsdatum). Verplicht voor P09: zonder dit veld kan de browser een
     * intracommunautaire goederenlevering niet op het juiste tijdvak controleren. Een oudere
     * server laat het weg; de wasm meldt P09 dan eerlijk als niet getoetst.
     */
    factuurdatum?: string;
    afnemer_land: string;
    afnemer_btw_id: string | null;
    afnemer_vies: "geldig" | "ongeldig" | "niet_gecontroleerd";
    regels: {
      aantal: string;
      prijs: string;
      netto: string;
      btw: string;
      btw_code: string;
      btw_geldig_van: string;
      icp: "levering" | "dienst" | null;
    }[];
    totaal_netto: string;
    totaal_btw: string;
    totaal: string;
    debiteurenrekening: string;
    btwrekening: string | null;
  }[];
  afronding_per_post?: { boeking: number; methode: "per_regel" | "factuurtotaal_per_tarief" }[];
  vies?: { volgnummer: number; btw_id: string; gecontroleerd_op: string; uitkomst: "geldig" | "ongeldig" }[];
  vervoer?: {
    factuur_nummer: number;
    vervoerswijze: "verkoper" | "afnemer";
    verklaring_ontvangen_op: string | null;
    /** Het land van bestemming (ISO-code), als het is vastgelegd (B-04a). */
    land_bestemming?: string | null;
    beoordeling: "voldoende" | "onvoldoende" | null;
    beoordeeld_door: string | null;
    beoordeeld_op: string | null;
    toelichting: string | null;
    bewijsstukken: {
      bewijs_id: number;
      soort: "vervoersdocument" | "ander_bewijsstuk" | "verklaring_afnemer" | "ander_bewijs";
      uitgever: string;
      uitgever_onafhankelijk: boolean;
      documentdatum: string;
      bestandsnaam: string;
      mediatype: string;
      grootte: number;
      sha256: string;
      toegevoegd: string;
    }[];
  }[];
  oninbaar?: { factuur: number; boeking: number; kostenrekening: string; herlevingen: number[] }[];
  aantal_externe_facturen?: number;
  /**
   * De ingevulde kantineontvangsten van het jaar (rubriek 1c, OPEN-17), alle rijen; de wasm neemt
   * per tijdvak de rij met het hoogste volgnummer. `ontvangsten: null` wist de invoer. Optioneel:
   * een oudere server stuurt dit veld niet, dan blijft 1c onberekend.
   */
  kantine?: {
    soort: "maand" | "kwartaal" | "jaar";
    jaar: number;
    nummer: number;
    volgnummer: number;
    ontvangsten: string | null;
  }[];
  /**
   * De opgeslagen bronnen van controlepunt P13 (personeelsvoorzieningen, OPEN-6) voor `jaar`: de
   * inkoopregels waarvan de laatste markering aan staat (netto als tekst, de soort van de factuur),
   * de inkomstenverhoudingen in de definitieve verloningen en alle ingevulde aantallen werknemers.
   * De server rekent niets; de wasm telt, kiest de laatste invoer en past P13 toe zoals de desktop,
   * maar alleen als `beschikbaar` waar is. `beschikbaar` is onwaar zolang de cloud geen schrijfroute
   * of sync voor de markering en het aantal werknemers heeft: de lijsten zijn dan leeg omdat ze niet
   * gevuld kunnen worden, en P13 blijft zoals de kern het samenstelt (Onbekend, de controle draait
   * in de desktop-app). Optioneel: een oudere server stuurt dit veld niet, met hetzelfde gevolg.
   */
  personeelsvoorziening?: {
    beschikbaar: boolean;
    jaar: number;
    regels: { boeking: number; netto: string; soort: "factuur" | "credit"; factuurdatum: string }[];
    verloning: number[];
    werknemers: { volgnummer: number; aantal: number }[];
  };
  momentopnamen?: {
    id: number;
    soort: "maand" | "kwartaal" | "jaar";
    jaar: number;
    nummer: number | null;
    ingediend_op: string;
    vastgelegd_op: string;
    gebruiker: string;
    rubrieken: string;
    totaal: string | null;
    totaal_status: "berekend" | "onbekend";
    afronding: "rekenkundig" | "in_uw_voordeel";
    bevestiging: string | null;
    /** F70: hoogste journaalpostnummer waarop de aangifte is berekend; `null` bij een aangifte van vóór migratie 731. */
    hoogste_boeking_id: number | null;
    nihil: boolean;
  }[];
}

/**
 * Een nieuwe btw-codeversie (F2993). De vorm is die van {@link CloudBtwCode}, zonder de velden die
 * de server zelf afleidt. De **kern** beoordeelt daarna de hele tabel met deze versie erbij
 * (`BtwCodeTabel::uit_codes`): overlap en een onmogelijke combinatie zijn een `400`, en een
 * bestaande versie wordt nooit herschreven (I3).
 */
export interface NieuweCloudBtwCode {
  code: string;
  /** Eerste dag van geldigheid (`JJJJ-MM-DD`). */
  geldig_van: string;
  /** Laatste dag van geldigheid; weglaten betekent: nog geldig. */
  geldig_tot?: string | null;
  naam: string;
  tarief_soort: CloudBtwCode["tarief_soort"];
  /** Het percentage als decimale tekst (`"21"`); verplicht bij `procent`, anders weglaten. */
  tarief?: string | null;
  categorie: CloudBtwCode["categorie"];
  rubriek: string;
  voorbelasting_aftrekbaar: boolean;
  aangiftesoort: CloudBtwCode["aangiftesoort"];
  grondslag: CloudBtwCode["grondslag"];
  basisregel: string;
  peilregel: CloudBtwCode["peilregel"];
  /** `alle_prestaties` of `alleen_diensten`; alleen bij een peilregel die dat kent. */
  peil_reikwijdte?: CloudBtwCode["peil_reikwijdte"];
}

/** De boekhoudpaden onder één administratie. */
export const BOEKHOUD_PADEN = {
  openen: "openen",
  boekhouding: "boekhouding",
  rekeningschema: "rekeningschema",
  rekeningen: "rekeningen",
  perioden: "perioden",
  boekjaren: "boekjaren",
  journaalposten: "journaalposten",
  proefbalans: "proefbalans",
  balans: "balans",
  winstEnVerlies: "winst-en-verlies",
  btwCodes: "btw-codes",
  btwOverzichtBronnen: "btw/overzicht-bronnen",
  btwAangifteBronnen: "btw/aangifte-bronnen",
  btwFactuurbronnen: "btw/factuur-bronnen",
  btwOmzetZonderCode: "btw/omzet-zonder-code",
  btwVastgelegdeTijdvakken: "btw/vastgelegde-tijdvakken",
  btwFactuursignalen: "btw/factuur-signalen",
  leden: "leden",
  journaal: "journaal",
  rekeningkaart: "rekeningkaart",
  dashboard: "dashboard",
  export: "export",
} as const;

/** Eén tijdvak met een vastgelegde btw-aangifte (S-EH-1): alleen de sleutel, geen bedragen. */
export interface CloudVastgelegdTijdvak {
  soort: string;
  jaar: number;
  nummer: number | null;
}

/**
 * De opgeslagen bronnen van de waarschuwingen bij een verkoopfactuur (AUD-P9-1): de afzender
 * (C-F03a, C-F03b) en de facturen aan particulieren voor de drempel van afstandsverkopen (B-10a).
 * De wasm rekent; de server levert alleen opgeslagen kolommen (SA-REKEN-1).
 */
export interface CloudFactuursignalen {
  op: string;
  afzender: { rechtsvorm: string | null; statutaire_naam: string | null; statutaire_zetel: string | null };
  afstandsverkopen: {
    nummer: number;
    crediteert: number | null;
    factuurdatum: string;
    verkoper_land: string;
    afnemer_land: string;
    afnemer_soort: string;
    regels: { soort: string; btw_code: string; netto: string }[];
  }[];
}

/** Het pad van één boekhoudroute van een administratie. */
export function cloudBoekhoudPad(administratie: string, pad: string): string {
  return `${cloudAdministratiePad(administratie)}/${pad}`;
}

/** De rapporten die als CSV te exporteren zijn (`GET .../export/{rapport}`, alleen lezen). */
export type CloudExportRapport = "journaal" | "proefbalans" | "balans" | "winst-en-verlies";

function exportPad(
  administratie: string,
  rapport: CloudExportRapport,
  waarden: Record<string, string | number | undefined>,
): string {
  const delen: string[] = [];
  for (const [naam, waarde] of Object.entries(waarden)) {
    if (waarde === undefined || waarde === "") continue;
    delen.push(`${encodeURIComponent(naam)}=${encodeURIComponent(String(waarde))}`);
  }
  const pad = `${cloudBoekhoudPad(administratie, BOEKHOUD_PADEN.export)}/${rapport}`;
  return delen.length === 0 ? pad : `${pad}?${delen.join("&")}`;
}

/** Het pad van de CSV van het journaal van één maand. */
export function cloudExportJournaalPad(administratie: string, jaar: number, maand: number): string {
  return exportPad(administratie, "journaal", { jaar, maand });
}

/** Het pad van de CSV van de proefbalans tot en met een datum. */
export function cloudExportProefbalansPad(administratie: string, tot: string): string {
  return exportPad(administratie, "proefbalans", { tot });
}

/** Het pad van de CSV van de balans per een datum, optioneel met een vergelijkingskolom. */
export function cloudExportBalansPad(
  administratie: string,
  per: string,
  vergelijking?: CloudVergelijkingskeuze,
): string {
  return exportPad(administratie, "balans", {
    per,
    vergelijking: vergelijking === "geen" ? undefined : vergelijking,
  });
}

/** Het pad van de CSV van de winst-en-verliesrekening, optioneel met een vergelijkingskolom. */
export function cloudExportWinstEnVerliesPad(
  administratie: string,
  van: string,
  tot: string,
  vergelijking?: CloudVergelijkingskeuze,
): string {
  return exportPad(administratie, "winst-en-verlies", {
    van,
    tot,
    vergelijking: vergelijking === "geen" ? undefined : vergelijking,
  });
}

/** Het pad van de ledenlijst van een administratie (`GET`). */
export function cloudLedenPad(administratie: string): string {
  return cloudBoekhoudPad(administratie, BOEKHOUD_PADEN.leden);
}

/** Het pad van de uitnodigingen van een administratie (`GET` en `POST`, AUDIT-BESL-3). */
export function cloudLidUitnodigingenPad(administratie: string): string {
  return `${cloudLedenPad(administratie)}/uitnodigingen`;
}

/** Het pad van één uitnodiging (`DELETE` = intrekken). */
export function cloudLidUitnodigingPad(administratie: string, uitnodiging: number): string {
  return `${cloudLidUitnodigingenPad(administratie)}/${encodeURIComponent(String(uitnodiging))}`;
}

/** De paden waarop het aangemelde account een uitnodiging accepteert of weigert (`POST`). */
export const CLOUD_UITNODIGING_ACCEPTEREN_PAD = "/v1/uitnodigingen/accepteren";
export const CLOUD_UITNODIGING_WEIGEREN_PAD = "/v1/uitnodigingen/weigeren";

/** Het pad van één lid (`PATCH` en `DELETE`). */
export function cloudLidPad(administratie: string, account: string): string {
  return `${cloudLedenPad(administratie)}/${encodeURIComponent(account)}`;
}

/** Het pad van de matrixrol van één lid op deze administratie (`PUT`, F10023 en O8). */
export function cloudLidRolPad(administratie: string, account: string): string {
  return `/v1/administraties/${encodeURIComponent(administratie)}/rollen/${encodeURIComponent(account)}`;
}

/** Het pad om een geboekte post te corrigeren met een tegenboeking. */
export function cloudStornoPad(administratie: string, boeking: number): string {
  return `${cloudBoekhoudPad(administratie, BOEKHOUD_PADEN.journaalposten)}/${boeking}/storno`;
}

/** Het pad van het journaal van één maand (`GET`). */
export function cloudJournaalPad(administratie: string, jaar: number, maand: number): string {
  return `${cloudBoekhoudPad(administratie, BOEKHOUD_PADEN.journaal)}?jaar=${encodeURIComponent(String(jaar))}&maand=${encodeURIComponent(String(maand))}`;
}

/** De vraag om een rekeningkaart: de rekening en het bereik. */
export interface CloudRekeningkaartVraag {
  rekening: string;
  /** De eerste dag (`JJJJ-MM-DD`); weglaten is vanaf het begin van het grootboek. */
  van?: string | null;
  /** De laatste dag (`JJJJ-MM-DD`); weglaten is vandaag. */
  tot?: string;
}

/** Het pad van de rekeningkaart (`GET`). */
export function cloudRekeningkaartPad(
  administratie: string,
  vraag: CloudRekeningkaartVraag,
): string {
  const delen = [`rekening=${encodeURIComponent(vraag.rekening)}`];
  if (vraag.van) delen.push(`van=${encodeURIComponent(vraag.van)}`);
  if (vraag.tot) delen.push(`tot=${encodeURIComponent(vraag.tot)}`);
  return `${cloudBoekhoudPad(administratie, BOEKHOUD_PADEN.rekeningkaart)}?${delen.join("&")}`;
}

/** Het pad van het dashboard (`GET`); weglaten van de peildatum betekent vandaag. */
export function cloudDashboardPad(administratie: string, peildatum?: string): string {
  const pad = cloudBoekhoudPad(administratie, BOEKHOUD_PADEN.dashboard);
  return peildatum ? `${pad}?peildatum=${encodeURIComponent(peildatum)}` : pad;
}

/** Het pad om één maand af te sluiten. */
export function cloudSluitPeriodePad(
  administratie: string,
  jaar: number,
  maand: number,
): string {
  return `${cloudBoekhoudPad(administratie, BOEKHOUD_PADEN.perioden)}/${jaar}/${maand}/sluiten`;
}

// ───────────────────────────── fase 2d: relaties, facturen en bank ─────────────────────────────
//
// Dezelfde afspraken als hierboven: snake_case op de lijn, bedragen als decimale tekst (I1), datums
// als `JJJJ-MM-DD` en tijdstippen als UTC-tekst. De server bepaalt de cijfers; deze typen
// beschrijven alleen wat er over de lijn gaat.

/** Een relatie. */
export interface CloudRelatie {
  id: number;
  soort: "bedrijf" | "particulier";
  naam: string;
  adres: string;
  postcode: string;
  plaats: string;
  land: string;
  kvk: string | null;
  btw_id: string | null;
  email: string | null;
  iban: string | null;
  betalingstermijn: number;
  klant: boolean;
  leverancier: boolean;
  /**
   * De **huidige** status uit de laatst vastgelegde controle van het huidige btw-id (M-3), of
   * `niet_gecontroleerd` zonder btw-id of zonder controle van dat nummer. De server leidt dit af uit
   * `vies_controle`; de opgeslagen kolom wordt bij een btw-id-wijziging teruggezet.
   */
  vies_status: "niet_gecontroleerd" | "geldig" | "ongeldig";
  /** De datum van die laatste controle (JJJJ-MM-DD), of null als die er niet is. */
  vies_gecontroleerd_op: string | null;
  /** Een IBAN is gewijzigd en nog niet bevestigd (AU7). Ontbreekt bij een oudere cloud-API. */
  iban_onbevestigd?: boolean;
  aantal_facturen: number;
  aantal_concepten: number;
}

/** Een relatie aanmaken of wijzigen. */
export interface NieuweCloudRelatie {
  soort?: "bedrijf" | "particulier";
  naam: string;
  adres?: string;
  postcode?: string;
  plaats?: string;
  land?: string;
  kvk?: string | null;
  btw_id?: string | null;
  email?: string | null;
  iban?: string | null;
  betalingstermijn?: number;
  klant?: boolean;
  leverancier?: boolean;
}

/** De bedrijfsgegevens van de eigen onderneming. */
export interface CloudBedrijfsgegevens {
  naam: string;
  adres: string;
  postcode: string;
  plaats: string;
  land: string;
  btw_id: string | null;
  kvk: string | null;
  iban: string | null;
  email: string | null;
}

/** Eén regel van een concept. */
export interface NieuweCloudConceptregel {
  omschrijving: string;
  aantal?: string;
  eenheid?: string | null;
  prijs?: string;
  btw_code?: string;
  omzetrekening?: string;
  soort?: "levering" | "dienst";
  /** `gewoon` of `verzendkosten` (besluit KV-B5); weglaten betekent een gewone regel. */
  regelsoort?: "gewoon" | "verzendkosten";
  /**
   * SV-8c (F10): de reden buiten de btw (1-200 tekens; tabel `factuurconceptregel_buiten_btw`).
   * De client stuurt dit veld alleen als de server de capaciteit `buiten_de_btw` meldt. `null` = een
   * gewone regel; bij het wijzigen stuurt een client die het veld kent het op elke regel mee (een
   * wijziging zonder het veld op een concept met regels buiten de btw weigert de server met 409).
   */
  buiten_btw_reden?: string | null;
}

/** Een concept bewaren. */
export interface NieuweCloudConcept {
  relatie?: number;
  factuurdatum?: string;
  leverdatum?: string;
  debiteurenrekening?: string;
  btwrekening?: string;
  kenmerk?: string;
  regels: NieuweCloudConceptregel[];
}

/** Eén opgeslagen conceptregel. */
export interface CloudConceptregel {
  omschrijving: string;
  aantal: string | null;
  eenheid: string | null;
  prijs: string | null;
  btw_code: string | null;
  omzetrekening: string | null;
  soort: "levering" | "dienst" | null;
  /** `gewoon` of `verzendkosten`. Een server die het veld weglaat, wordt door de poort geweigerd
   * (geen stille standaard, want dat kan het bedrag veranderen). */
  regelsoort?: "gewoon" | "verzendkosten";
  /** SV-8c: de reden buiten de btw; ontbreekt of `null` bij een gewone regel. */
  buiten_btw_reden?: string | null;
}

/** Een concept van een verkoopfactuur. */
export interface CloudConcept {
  id: number;
  relatie: number | null;
  relatie_naam: string | null;
  factuurdatum: string | null;
  leverdatum: string | null;
  debiteurenrekening: string;
  btwrekening: string;
  kenmerk: string;
  gewijzigd: string;
  regels: CloudConceptregel[];
}

// ── Een concept definitief maken (besluit DEF-1) ─────────────────────────────────────────────────
//
// De browser stelt met de wasm de factuur, de journaalpost en de momentopname samen (zie
// `crates/boekhoud-wasm/src/factuur.rs`); de server controleert en bewaart. Bedragen zijn decimale
// tekst (I1).

/** Eén factuurregel van de wasm-uitkomst. */
export interface CloudDefinitiefRegel {
  omschrijving: string;
  aantal: string;
  eenheid: string | null;
  prijs: string;
  netto: string;
  btwCode: string;
  btwGeldigVan: string;
  tariefSoort: "procent" | "vrijgesteld";
  tarief: string | null;
  btw: string;
  omzetrekening: string;
  soort: "levering" | "dienst";
  icp: "levering" | "dienst" | null;
}

/** De factuur van de wasm-uitkomst, in de vorm van de op te slaan rijen. */
export interface CloudDefinitiefFactuur {
  nummer: number;
  documentnummer: string;
  soort: "factuur";
  factuurdatum: string;
  leverdatum: string;
  vervaldatum: string;
  debiteurenrekening: string;
  btwrekening: string | null;
  betalingstermijn: number;
  btwAfronding: "per_regel" | "factuurtotaal_per_tarief";
  totaalNetto: string;
  totaalBtw: string;
  totaal: string;
  regels: CloudDefinitiefRegel[];
  /**
   * SV-8c (F10): de regels buiten de btw, genummerd na `regels` (tabel `factuurregel_buiten_btw`).
   * Alleen aanwezig als er zijn; de client stuurt ze alleen naar een server met de capaciteit
   * `buiten_de_btw`.
   */
  regelsBuitenBtw?: CloudDefinitiefRegelBuitenBtw[];
}

/** Eén regel buiten de btw van de wasm-uitkomst (SV-8c): geen btw-code, tarief of btw. */
export interface CloudDefinitiefRegelBuitenBtw {
  omschrijving: string;
  aantal: string;
  eenheid: string | null;
  prijs: string;
  netto: string;
  omzetrekening: string;
  reden: string;
}

/**
 * SV-8c (F10): een opgeslagen regel buiten de btw in de bronnen van een factuur (`regels_buiten_btw`
 * naast `regels`, alleen als er zijn). Een oudere WebAssembly-kern weigert het onbekende veld.
 */
export interface CloudVerkoopregelBuitenBtw {
  regelnummer: number;
  omschrijving: string;
  aantal: string;
  eenheid: string | null;
  prijs: string;
  netto: string;
  omzetrekening: string;
  reden: string;
  /** Alleen bij een creditnota: de regel van de gecrediteerde factuur. */
  origineel_regelnummer?: number | null;
}

/**
 * De btw-status van één journaalregel (de rol leidt de kern af, niet de server). Een regel buiten de
 * btw (SV-8c) draagt de reden in plaats van een code; de server bewaart haar in
 * `journaalregel.btw_buiten_reden`, zoals de desktop.
 */
export type CloudDefinitiefRegelBtw =
  | {
      rol: "grondslag" | "btw";
      code: string;
      geldigVan: string;
    }
  | {
      rol: "buiten_de_btw";
      reden: string;
    };

/** Eén regel van de journaalpost van de wasm-uitkomst. */
export interface CloudDefinitiefJournaalregel {
  rekening: string;
  kant: "debet" | "credit";
  bedrag: string;
  omschrijving: string;
  btw: CloudDefinitiefRegelBtw | null;
}

/** De journaalpost van de wasm-uitkomst. */
export interface CloudDefinitiefJournaalpost {
  datum: string;
  omschrijving: string;
  regels: CloudDefinitiefJournaalregel[];
}

/** De partij op de momentopname (de vaste gegevens van de afdruk). */
export interface CloudDefinitiefPartij {
  naam: string;
  adres: string;
  postcode: string;
  plaats: string;
  land: string;
  btwId: string | null;
  kvk: string | null;
}

/** De momentopname van de wasm-uitkomst. */
export interface CloudDefinitiefMomentopname {
  kenmerk: string;
  verkoper: CloudDefinitiefPartij;
  verkoperIban: string | null;
  afnemer: CloudDefinitiefPartij;
  afnemerSoort: "bedrijf" | "particulier";
  afnemerVies: "geldig" | "ongeldig" | "niet_gecontroleerd";
}

/** Het verzoek om een concept definitief te maken. */
export interface CloudDefinitiefVerzoek {
  /** De stempel die de client las (optimistisch). */
  gewijzigd: string;
  /** De documentsleutel van de nummeruitgifte (idempotent). */
  documentsleutel: string;
  factuur: CloudDefinitiefFactuur;
  journaalpost: CloudDefinitiefJournaalpost;
  momentopname: CloudDefinitiefMomentopname;
}

/** Het antwoord: het interne nummer, het zichtbare documentnummer en de boeking. */
export interface CloudDefinitiefUitslag {
  nummer: number;
  documentnummer: string;
  boeking: number;
}

// ── Een volledige creditfactuur (tranche factuur credit) ─────────────────────────────────────────
//
// De browser stelt met de wasm de creditfactuur, de tegenboeking van de opgeslagen post en de
// momentopname samen; de server controleert en bewaart. Bedragen zijn decimale tekst (I1). Een
// volledige creditfactuur heeft geen eigen regels: zij toont de regels van het origineel.

/** De creditfactuur van de wasm-uitkomst, in de vorm van de op te slaan rij. */
export interface CloudCreditFactuur {
  nummer: number;
  creditnotaNummer: string;
  soort: "credit";
  crediteert: number;
  reden: string;
  factuurdatum: string;
  leverdatum: string;
  vervaldatum: string;
  debiteurenrekening: string;
  btwrekening: string | null;
  betalingstermijn: number;
  btwAfronding: "per_regel" | "factuurtotaal_per_tarief";
  totaalNetto: string;
  totaalBtw: string;
  totaal: string;
  /** Altijd leeg: een volledige creditfactuur heeft geen eigen regels. */
  regels: [];
}

/** Het verzoek om een volledige creditfactuur te maken. */
export interface CloudCreditVerzoek {
  /** De documentsleutel van de interne factuurnummering (idempotent). */
  factuurDocumentsleutel: string;
  /** De documentsleutel van de creditnota-reeks (idempotent). */
  creditnotaDocumentsleutel: string;
  factuur: CloudCreditFactuur;
  journaalpost: CloudDefinitiefJournaalpost;
  momentopname: CloudDefinitiefMomentopname;
}

/** Het antwoord: het interne nummer, het zichtbare creditnotanummer en de tegenboeking. */
export interface CloudCreditUitslag {
  nummer: number;
  creditnota_nummer: string;
  boeking: number;
}

/** De uitkomst van de wasm: de creditfactuur, de tegenboeking en de momentopname. */
export interface CloudCreditUitkomst {
  factuur: CloudCreditFactuur;
  journaalpost: CloudDefinitiefJournaalpost;
  momentopname: CloudDefinitiefMomentopname;
}

/** Eén eigen regel van een gedeeltelijke creditnota (besluit KV-E4). */
export interface CloudCreditnotaRegel {
  /** De regel van de gecrediteerde factuur waarop deze creditregel betrekking heeft. */
  origineelRegelnummer: number;
  omschrijving: string;
  aantal: string;
  eenheid: string | null;
  prijs: string;
  netto: string;
  btwCode: string;
  btwGeldigVan: string;
  tariefSoort: "procent" | "vrijgesteld";
  tarief: string | null;
  btw: string;
  omzetrekening: string;
  soort: "levering" | "dienst";
  icp: "levering" | "dienst" | null;
}

/** De creditnota van de wasm-uitkomst, in de vorm van de op te slaan rij. */
export interface CloudCreditnotaFactuur {
  nummer: number;
  creditnotaNummer: string;
  soort: "creditnota";
  crediteert: number;
  terugbetaaldDoor: "ondernemer" | "derde";
  reden: string;
  factuurdatum: string;
  leverdatum: string;
  vervaldatum: string;
  debiteurenrekening: string;
  btwrekening: string | null;
  betalingstermijn: number;
  btwAfronding: "per_regel" | "factuurtotaal_per_tarief";
  totaalNetto: string;
  totaalBtw: string;
  totaal: string;
  /**
   * De eigen regels met btw van de creditnota. Leeg mag alleen als `regelsBuitenBtw` minstens één regel
   * heeft (samen 1 tot 200).
   */
  regels: CloudCreditnotaRegel[];
  /**
   * SV-8c (F5): de creditregels buiten de btw, genummerd na `regels` (tabel
   * `creditnotaregel_buiten_btw`). Elke regel verwijst met `origineelRegelnummer` naar een regel buiten de
   * btw van de gecrediteerde factuur en neemt haar omzetrekening, omschrijving, eenheid en reden exact
   * over; het netto blijft binnen de rest. Een server zonder deze route weigert een factuur met regels
   * buiten de btw met `409`; een lege lijst mag altijd.
   */
  regelsBuitenBtw?: CloudCreditnotaRegelBuitenBtw[];
}

/** Eén creditregel buiten de btw van een gedeeltelijke creditnota (SV-8c, F5): geen btw-code of btw. */
export interface CloudCreditnotaRegelBuitenBtw {
  /** Het regelnummer van de regel buiten de btw op de gecrediteerde factuur (na de btw-regels). */
  origineelRegelnummer: number;
  omschrijving: string;
  aantal: string;
  eenheid: string | null;
  prijs: string;
  netto: string;
  omzetrekening: string;
  reden: string;
}

/** Het verzoek om een gedeeltelijke creditnota te maken. */
export interface CloudCreditnotaVerzoek {
  /** De documentsleutel van de interne factuurnummering (idempotent). */
  factuurDocumentsleutel: string;
  /** De documentsleutel van de creditnota-reeks (idempotent). */
  creditnotaDocumentsleutel: string;
  factuur: CloudCreditnotaFactuur;
  journaalpost: CloudDefinitiefJournaalpost;
  momentopname: CloudDefinitiefMomentopname;
}

/** Het antwoord: het interne nummer, het zichtbare creditnotanummer en de nieuwe boeking. */
export interface CloudCreditnotaUitslag {
  nummer: number;
  creditnota_nummer: string;
  boeking: number;
}

/** De uitkomst van de wasm: de creditnota, haar nieuwe post en de momentopname. */
export interface CloudCreditnotaUitkomst {
  factuur: CloudCreditnotaFactuur;
  journaalpost: CloudDefinitiefJournaalpost;
  momentopname: CloudDefinitiefMomentopname;
}

/** Een tariefregel uit het oordeel van de kern. */
export interface CloudTariefregel {
  code: string;
  tarief: string;
  netto: string;
  btw: string;
}

/** Het oordeel van de kern over een verkoopconcept. */
export interface CloudFactuuroordeel {
  fouten: string[];
  waarschuwingen: string[];
  per_tarief: CloudTariefregel[];
  totaal_netto: string | null;
  totaal_btw: string | null;
  totaal: string | null;
  boekdatum: string | null;
  kan_definitief: boolean;
}

/** Eén opgeslagen regel van een definitieve factuur (de bron van de wasm, geen weergave). */
export interface CloudFactuurregel {
  regelnummer: number;
  omschrijving: string;
  aantal: string;
  eenheid: string | null;
  prijs: string;
  netto: string;
  btw_code: string;
  btw_geldig_van: string;
  /** `procent` of `vrijgesteld`. */
  tarief_soort: "procent" | "vrijgesteld";
  tarief: string | null;
  btw: string;
  omzetrekening: string;
  soort: "levering" | "dienst";
  icp: "levering" | "dienst" | null;
  /** Alleen bij een regel van een gedeeltelijke creditnota. */
  origineel_regelnummer?: number | null;
}

/** Een partij zoals zij bij het definitief maken op de factuur is vastgelegd (momentopname). */
export interface CloudFactuurpartij {
  naam: string;
  adres: string;
  postcode: string;
  plaats: string;
  land: string;
  btw_id: string | null;
  kvk: string | null;
}

/** De kop van een gedeeltelijke creditnota (besluit KV-E4). */
export interface CloudFactuurcreditnota {
  aantal_regels: number;
  terugbetaald_door: "ondernemer" | "derde";
}

/** De betaalstatus en het openstaande bedrag van de kern op de peildatum. */
export interface CloudFactuurpositie {
  betaalstatus: "open" | "vervallen" | "betaald" | "gecrediteerd" | "oninbaar";
  openstaand: string;
}

/** Een betaling van een verkoopfactuur door een bankmutatie, ook als zij ongedaan is gemaakt. */
export interface CloudFactuurbetaling {
  betaling_id: number;
  factuur: number;
  mutatie_id: number;
  boeking: number;
  bedrag: string;
  afgeboekt: string | null;
  afboekrekening: string | null;
  lopend: boolean;
  tegenboeking: number | null;
  reden_ongedaan: string | null;
}

/** De werkwijze bij een gedeeltelijke retour (besluit KV-E4); zonder keuze de standaard van de kern. */
export interface CloudVerkoopinstelling {
  werkwijze_gedeeltelijke_retour: "gedeeltelijke_creditnota" | "volledig_en_opnieuw";
}

/**
 * Een opgeslagen definitieve verkoopfactuur: de bron van de factuurweergave in de browser. De
 * server levert alleen kolommen; de wasm berekent de weergave met dezelfde kernfuncties als de
 * desktop (SA-REKEN-1). Er staat daarom geen betaalstatus, openstaand bedrag of berekend totaal in.
 */
export interface CloudVerkoopfactuur {
  nummer: number;
  documentnummer: string | null;
  creditnota_nummer: string | null;
  soort: "factuur" | "credit" | "creditnota";
  crediteert: number | null;
  reden: string | null;
  creditnota: CloudFactuurcreditnota | null;
  relatie: number;
  factuurdatum: string;
  leverdatum: string;
  vervaldatum: string;
  boeking: number;
  kenmerk: string;
  verkoper: CloudFactuurpartij;
  verkoper_iban: string | null;
  afnemer: CloudFactuurpartij;
  afnemer_soort: "bedrijf" | "particulier";
  afnemer_vies: "niet_gecontroleerd" | "geldig" | "ongeldig";
  /** De debiteurenrekening van de factuur (voor de creditfactuur). */
  debiteurenrekening: string;
  /** De btw-rekening; `null` zonder btw. */
  btwrekening: string | null;
  betalingstermijn: number;
  totaal_netto: string;
  totaal_btw: string;
  totaal: string;
  vastgelegd: string;
  btw_afronding: "per_regel" | "factuurtotaal_per_tarief";
  regels: CloudFactuurregel[];
}

/** De boekdatum van één journaalpost (voor de factuur en haar betalingen). */
export interface CloudBoekdatum {
  boeking: number;
  datum: string;
}

/** Een afgeboekte oninbare factuur met haar latere ontvangsten. */
export interface CloudOninbareFactuur {
  factuur: number;
  bedrag: string;
  herlevingen: string[];
}

/** Eén vereffening via een verkoopkanaal op een eigen factuur (migratie 091/092). */
export interface CloudVerkoopvereffening {
  post_soort: "eigen";
  post_id: number;
  soort: "betaling" | "terugbetaling" | "chargeback" | "teruggedraaide_chargeback" | "kostenfactuur";
  /** Het bedrag met teken: positief is een betaling, negatief een terugbetaling of chargeback. */
  bedrag: string;
  betaling_id: number | null;
  uitbetaling_id: number | null;
}

/** De terugdraaiing van een providerbetaling of uitbetaling (migratie 150). */
export interface CloudVerkoopTerugdraaiing {
  soort: "providerbetaling" | "uitbetaling";
  bron_id: number;
}

/** Een betaling in een vreemde valuta of haar tegenregel, in euro (migratie 300/399). */
export interface CloudValutaAflossing {
  soort: "verkoop";
  nummer: number;
  /** Positief bij de betaling, negatief bij de tegenregel van een ongedaan gemaakte betaling. */
  boek_euro: string;
  tegen: boolean;
}

/**
 * De opgeslagen journaalpost van één factuur met haar regels (tranche factuur credit). De wasm
 * gebruikt haar om de tegenboeking exact te maken; de weergave negeert haar.
 */
export interface CloudVerkoopboeking {
  boeking: number;
  datum: string;
  omschrijving: string;
  /** Alleen gevuld als de post zelf een tegenboeking is (dan kan zij niet gecrediteerd worden). */
  storneert: number | null;
  regels: CloudVerkoopboekingregel[];
}

/** Eén regel van de opgeslagen journaalpost. */
export interface CloudVerkoopboekingregel {
  regelnummer: number;
  rekening: string;
  kant: "debet" | "credit";
  bedrag: string;
  omschrijving: string;
  /** `null` bij een regel zonder btw-code. */
  btw: CloudVerkoopboekingregelBtw | null;
}

/** De btw-status van een opgeslagen journaalregel. */
export interface CloudVerkoopboekingregelBtw {
  rol: "grondslag" | "btw" | "geen" | "onbekend" | "buiten_de_btw";
  code: string | null;
  geldig_van: string | null;
  reden: string | null;
}

/**
 * De opgeslagen bronnen van de factuurweergave. Elke bron die de positie bepaalt is verplicht: de
 * wasm telt de vereffeningen, de terugdraaiingen en de valutabetalingen met dezelfde kernfunctie als
 * de desktop. Een oudere server die een bron niet levert, wordt geweigerd in plaats van een te hoog
 * openstaand bedrag te tonen.
 */
export interface CloudVerkoopbronnen {
  facturen: CloudVerkoopfactuur[];
  betalingen: CloudFactuurbetaling[];
  oninbaar: CloudOninbareFactuur[];
  boekdatums: CloudBoekdatum[];
  vereffeningen: CloudVerkoopvereffening[];
  vereffening_terugdraaiingen: CloudVerkoopTerugdraaiing[];
  valuta_aflossingen: CloudValutaAflossing[];
  /**
   * De opgeslagen journaalpost(en) van de factuur. De lijstroute stuurt een lege lijst; de
   * leesroute van één factuur de post van die factuur. Een oudere server laat het veld weg.
   */
  boekingen?: CloudVerkoopboeking[];
}

/** Het overzicht van concepten en de opgeslagen bronnen van de definitieve facturen. */
export interface CloudVerkoopoverzicht {
  concepten: CloudConcept[];
  /**
   * SV-8c (F10): wat de server kent. Met `buiten_de_btw` bewaart en levert hij regels buiten de btw
   * (concepten, definitieve facturen en bronnen). Een oudere server laat het veld weg: dan weigert de
   * client zo'n regel in plaats van haar stil te laten vallen.
   */
  capaciteiten?: string[];
  /** Ontbreekt als de server het zichtbare nummer niet eerlijk kan vaststellen (bijvoorbeeld een ingestelde reeks). */
  volgend_nummer?: number;
  bronnen: CloudVerkoopbronnen;
}

/** Het antwoord van `GET …/verkoopfacturen/{nummer}`: dezelfde opgeslagen bronnen. */
export interface CloudVerkoopfactuurbron {
  bronnen: CloudVerkoopbronnen;
}

/** Eén regel van een inkoopdocument. */
export interface NieuweCloudInkoopregel {
  omschrijving: string;
  kostenrekening: string;
  bedrag: string;
  btw_code: string;
  /** N03a: optioneel voorraadartikel. */
  artikel_id?: number | null;
  /** N03a: optioneel aantal; alleen samen met `eenheidsprijs`. */
  aantal?: string | null;
  /** N03a: optionele eenheid bij het aantal. */
  eenheid?: string | null;
  /** N03a: optionele eenheidsprijs; alleen samen met `aantal`. */
  eenheidsprijs?: string | null;
}

/** Een inkoopdocument boeken. */
export interface NieuweCloudInkoopfactuur {
  relatie: number;
  soort?: "factuur" | "bon";
  nummer: string;
  factuurdatum: string;
  leverdatum?: string;
  vervaldatum: string;
  crediteurenrekening?: string;
  voorbelastingrekening?: string;
  verlegdebtwrekening?: string;
  totaal_document?: string;
  regels: NieuweCloudInkoopregel[];
  /** Het origineel als base64 (optioneel). */
  bijlage?: { bestandsnaam: string; mediatype: string; inhoud_base64: string };
}

/** Eén geboekte inkoopregel. */
export interface CloudInkoopregel {
  omschrijving: string;
  kostenrekening: string;
  netto: string;
  btw_code: string;
  tarief: string;
  btw: string;
  aftrekbaar: boolean;
  /** N03a: het gekoppelde voorraadartikel, als er een is. */
  artikel_id?: number | null;
  /** N03a: aantal, als het is ingevuld. */
  aantal?: string | null;
  /** N03a: eenheid bij het aantal. */
  eenheid?: string | null;
  /** N03a: eenheidsprijs exclusief btw. */
  eenheidsprijs?: string | null;
}

/** Een betaling van een inkoopdocument door een bankmutatie, ook als zij ongedaan is gemaakt. */
export interface CloudInkoopbetaling {
  betaling_id: number;
  inkoopfactuur: number;
  mutatie_id: number;
  boeking: number;
  datum: string;
  bedrag: string;
  afgeboekt: string | null;
  afboekrekening: string | null;
  lopend: boolean;
  tegenboeking: number | null;
  reden_ongedaan: string | null;
}

/**
 * Wat het desktopscherm van een geboekt inkoopdocument toont naast kop en regels, berekend door de
 * kern. Alleen in de leesroutes en alleen als de server het eerlijk kan samenstellen.
 */
export interface CloudInkoopweergave {
  soort: "factuur" | "credit";
  crediteert: number | null;
  gecrediteerd_door: number | null;
  reden: string | null;
  leverancier_btw_id: string | null;
  /** `null` als er geen nummer is (een bon zonder nummer). */
  leveranciersnummer: string | null;
  /** Per regel, in de volgorde van `regels`; `null` als de regel niet verlegd is. */
  verlegd_per_regel: ({ btw: string; rubriek: string } | null)[];
  totaal_verlegd: string;
  aftrekbaar: string;
  bijlage: { bestandsnaam: string; mediatype: string; grootte: number; sha256: string } | null;
  /** `null` bij een creditnota. */
  positie: CloudFactuurpositie | null;
  betalingen: CloudInkoopbetaling[];
}

/** De lijst van inkoopdocumenten met het volgnummer van het volgende document. */
export interface CloudInkooplijst {
  items: CloudInkoopfactuur[];
  /** Ontbreekt als de server het niet eerlijk kan vaststellen. */
  volgend_nummer?: number;
}

/** Een geboekt inkoopdocument. */
export interface CloudInkoopfactuur extends Partial<CloudInkoopweergave> {
  id: number;
  documentsoort: "factuur" | "bon";
  relatie: number;
  leverancier: string;
  nummer: string;
  factuurdatum: string;
  leverdatum: string | null;
  vervaldatum: string;
  boeking: number;
  crediteurenrekening: string;
  voorbelastingrekening: string | null;
  totaal_netto: string;
  totaal_btw: string;
  totaal: string;
  betaald: string;
  openstaand: string;
  vastgelegd: string;
  heeft_bijlage: boolean;
  regels: CloudInkoopregel[];
}

/** Het oordeel van de kern over een inkoopdocument. */
export interface CloudInkoopoordeel {
  fouten: string[];
  waarschuwingen: string[];
  regels: CloudInkoopregel[];
  totaal_netto: string | null;
  totaal_btw: string | null;
  totaal: string | null;
  boekdatum: string | null;
  kan_boeken: boolean;
}

/** Een bankrekening. */
export interface CloudBankrekening {
  id: number;
  iban: string;
  valuta: string;
  naam: string | null;
  grootboekrekening: string | null;
  prive: boolean;
  /** De soort rekening (K1B-4); optioneel voor oudere servers. */
  soort?: "bank" | "creditcard" | "rekening_courant";
  /** De schemaversie van de overschrijvingsbestanden (BETAAL-V1, BETAAL-V5); optioneel voor oudere servers. */
  pain001_versie?: "03" | "09";
  /** De schemaversie van de incassobestanden (BETAAL-V1, BETAAL-V5); optioneel voor oudere servers. */
  pain008_versie?: "02" | "08";
  /**
   * Alleen in de lijst (optioneel voor oudere servers): het laatste banksaldo uit een afschrift en
   * de vergelijking met het grootboek door de kern; `null` als er niets bekend of te vergelijken is.
   */
  saldo?: { bedrag: string; datum: string } | null;
  grootboek_saldo?: { bedrag: string; datum: string } | null;
  verschil?: string | null;
  aansluiting?: "gelijk" | "verschil" | null;
  fout?: string | null;
  /**
   * `false` als de server de vergelijking met het grootboek niet berekent (de PHP-cloud-API rekent niet,
   * SA-REKEN-1): `grootboek_saldo`, `verschil` en `aansluiting` zijn dan `null`. Afwezig of `true` bij de
   * Rust-referentie.
   */
  aansluiting_beschikbaar?: boolean;
}

/** Een nieuwe bankrekening. */
export interface NieuweCloudBankrekening {
  iban: string;
  valuta?: string;
  naam?: string;
  grootboekrekening?: string;
  prive?: boolean;
}

/** Een bankmutatie. */
export interface CloudBankmutatie {
  id: number;
  bankrekening_id: number;
  boekdatum: string;
  valutadatum: string | null;
  richting: "credit" | "debet";
  bedrag: string;
  valuta: string;
  terugboeking: boolean;
  tegenpartij: string | null;
  omschrijving: string;
  status: "open" | "ter_controle" | "voorgesteld" | "afgeletterd" | "dubbel";
  boeking: number | null;
}

/** Een kenmerk uit de gestructureerde betalingsinformatie van een bankmutatie. */
export interface CloudBankkenmerk {
  soort: string | null;
  uitgever: string | null;
  referentie: string;
}

/** Eén transactie binnen een bankmutatie; een batch heeft er meer dan één. */
export interface CloudBankdetail {
  /** Positief; de richting staat apart. */
  bedrag: string | null;
  richting: "credit" | "debet" | null;
  debiteur_naam: string | null;
  debiteur_iban: string | null;
  crediteur_naam: string | null;
  crediteur_iban: string | null;
  end_to_end_id: string | null;
  bankreferentie: string | null;
  instructie_id: string | null;
  transactie_id: string | null;
  mandaat_id: string | null;
  omschrijving: string[];
  kenmerken: CloudBankkenmerk[];
  documentnummers: string[];
}

/**
 * Een bankmutatie zoals het scherm *Bankmutaties* haar toont (F3723). Tegenpartij, omschrijving,
 * teken, batch, status en koppeling komen van de server, met dezelfde functies als de desktop.
 */
export interface CloudBankmutatieWeergave {
  id: number;
  boekdatum: string;
  valutadatum: string | null;
  richting: "credit" | "debet";
  /** Met teken: bijschrijving positief, afschrijving negatief. */
  bedrag: string;
  valuta: string;
  tegenpartij: string | null;
  tegenpartij_iban: string | null;
  omschrijving: string | null;
  status: "open" | "ter_controle" | "voorgesteld" | "afgeletterd" | "dubbel";
  status_reden: string | null;
  koppeling: { boeking: number; wijze: "geboekt" | "gekoppeld" } | null;
  terugboeking: boolean;
  bankreferentie: string | null;
  transactiecode: string | null;
  aanvullende_info: string | null;
  batch_aantal: number | null;
  is_batch: boolean;
  afschrift_id: number;
  positie: number;
  import_id: number;
  details: CloudBankdetail[];
  /** Of de mutatie een actieve transactiecorrectie heeft (migratie 338). De cloud kent geen correcties (alleen SQLite): altijd `false`. Optioneel voor een oudere server. */
  heeft_correctie?: boolean;
  /** De meest recente correctie-overlay; zie `heeft_correctie`. */
  correctie?: CloudBankmutatieCorrectie | null;
}

/** Een transactiecorrectie zoals de cloud-API haar doorgeeft (`BankmutatieCorrectieDto`). */
export interface CloudBankmutatieCorrectie {
  correctie_id: number | null;
  mutatie_id: number;
  tegenpartij_iban: string | null;
  tegenpartij_naam: string | null;
  boekdatum: string | null;
  omschrijving: string | null;
  splitsing: { bedrag: string; tegenrekening: string | null; omschrijving: string | null; btw_code: string | null }[] | null;
  reden: string;
  gebruiker_id: number;
  tijdstip_utc: string;
}

/** Een afschrift dat niet aansluit op het voorgaande afschrift van dezelfde rekening. */
export interface CloudBankaansluiting {
  soort: "gat" | "overlap";
  rekening_id: number;
  afschrift: string;
  beginsaldo: { bedrag: string; datum: string };
  vorige_afschrift: string;
  vorig_eindsaldo: { bedrag: string; datum: string };
  /** Beginsaldo min vorig eindsaldo, met teken. */
  verschil: string;
}

/** De filter van de mutatielijst; een leeg veld telt als niet gezet. */
export interface CloudMutatiefilter {
  van?: string | null;
  tot?: string | null;
  richting?: "credit" | "debet" | null;
  status?: CloudBankmutatieWeergave["status"] | null;
  pagina?: number | null;
}

/** Eén pagina van het scherm *Bankmutaties*, berekend door de server. */
export interface CloudBankmutatielijst {
  rekening: CloudBankrekening;
  mutaties: CloudBankmutatieWeergave[];
  aantal_totaal: number;
  aantal_gefilterd: number;
  aantal_ter_controle: number;
  aansluiting: CloudBankaansluiting[];
  /**
   * `false` als de server de aansluiting van de afschriften (gat en overlap) niet berekent: de PHP-cloud-API
   * rekent niet (SA-REKEN-1) en levert dan `aansluiting: []`, en op `rekening` zijn `grootboek_saldo`,
   * `verschil` en `aansluiting` `null`. Afwezig of `true` bij de Rust-referentie, die ze wel berekent.
   */
  aansluiting_beschikbaar?: boolean;
  pagina: number;
  aantal_paginas: number;
  per_pagina: number;
}

/** Het verslag van een camt.053-import. */
export interface CloudImportuitslag {
  import_id: number;
  camt_versie: string;
  aantal_afschriften: number;
  aantal_gelezen: number;
  aantal_nieuw: number;
  aantal_bestaand: number;
  aantal_ter_controle: number;
  bestand_eerder_geimporteerd: boolean;
}

/** Een koppeling van een bankmutatie aan een factuur. */
export interface CloudKoppeluitslag {
  boeking: number;
  bedrag: string;
}

/** De handelspaden onder één administratie. */
export const HANDEL_PADEN = {
  relaties: "relaties",
  bedrijfsgegevens: "bedrijfsgegevens",
  verkoopfacturen: "verkoopfacturen",
  beoordeelConcept: "verkoopfacturen/beoordelen",
  concepten: "verkoopfacturen/concepten",
  inkoopfacturen: "inkoopfacturen",
  beoordeelInkoop: "inkoopfacturen/beoordelen",
  bankrekeningen: "bankrekeningen",
  bankimport: "bankimport",
  bankmutaties: "bankmutaties",
  verkoopinstelling: "verkoopinstelling",
  huisstijl: "huisstijl",
} as const;

/** Het pad van één relatie. */
export function cloudRelatiePad(administratie: string, relatie: number | string): string {
  return `${cloudBoekhoudPad(administratie, HANDEL_PADEN.relaties)}/${relatie}`;
}

/**
 * Het pad van de VIES-controles van één relatie (CLOUDPOORT-4): `GET` de vastgelegde controles,
 * `POST` het btw-id bij VIES laten controleren door de cloud-API.
 */
export function cloudViesPad(administratie: string, relatie: number | string): string {
  return `${cloudRelatiePad(administratie, relatie)}/vies`;
}

/** Een vastgelegde VIES-controle zoals de cloud-API haar geeft (append-only, V075). */
export interface CloudViesControle {
  volgnummer: number;
  btw_id: string;
  /** ISO-datum van de controle. */
  gecontroleerd_op: string;
  uitkomst: "geldig" | "ongeldig";
  raadplegingsnummer: string | null;
  gecontroleerd_door: string;
  /** Moment van vastleggen (UTC). */
  vastgelegd_op: string;
}

/** De vastgelegde VIES-controles van een relatie, laatst vastgelegde eerst. */
export interface CloudViesControles {
  vies_adres: string;
  controles: CloudViesControle[];
}

/** Het pad van één concept. */
export function cloudConceptPad(administratie: string, concept: number | string): string {
  return `${cloudBoekhoudPad(administratie, HANDEL_PADEN.concepten)}/${concept}`;
}

/** Het pad om een concept definitief te maken. */
export function cloudDefinitiefPad(administratie: string, concept: number | string): string {
  return `${cloudConceptPad(administratie, concept)}/definitief`;
}

/** Het pad van één verkoopfactuur. */
export function cloudVerkoopfactuurPad(
  administratie: string,
  nummer: number | string,
): string {
  return `${cloudBoekhoudPad(administratie, HANDEL_PADEN.verkoopfacturen)}/${nummer}`;
}

/** Het pad om een verkoopfactuur volledig te crediteren (tranche factuur credit). */
export function cloudCreditPad(administratie: string, nummer: number | string): string {
  return `${cloudVerkoopfactuurPad(administratie, nummer)}/credit`;
}

/** Het pad om een verkoopfactuur gedeeltelijk te crediteren (besluit KV-E4). */
export function cloudCreditnotaPad(administratie: string, nummer: number | string): string {
  return `${cloudVerkoopfactuurPad(administratie, nummer)}/creditnota`;
}

/** Het pad van één inkoopdocument. */
export function cloudInkoopfactuurPad(
  administratie: string,
  document: number | string,
): string {
  return `${cloudBoekhoudPad(administratie, HANDEL_PADEN.inkoopfacturen)}/${document}`;
}

/** Het pad van het origineel van een inkoopdocument. */
export function cloudInkoopbijlagePad(
  administratie: string,
  document: number | string,
): string {
  return `${cloudInkoopfactuurPad(administratie, document)}/bijlage`;
}

/** Het pad van de mutaties van één bankrekening. */
export function cloudBankmutatiesPad(
  administratie: string,
  rekening: number | string,
): string {
  return `${cloudBoekhoudPad(administratie, HANDEL_PADEN.bankrekeningen)}/${rekening}/mutaties`;
}

/** Het pad van de mutatielijst (scherm *Bankmutaties*) van één bankrekening. */
export function cloudBankmutatielijstPad(
  administratie: string,
  rekening: number | string,
): string {
  return `${cloudBoekhoudPad(administratie, HANDEL_PADEN.bankrekeningen)}/${rekening}/mutatielijst`;
}

/** Het pad om een bankmutatie aan een verkoopfactuur te koppelen. */
export function cloudKoppelPad(administratie: string, mutatie: number | string): string {
  return `${cloudBoekhoudPad(administratie, HANDEL_PADEN.bankmutaties)}/${mutatie}/koppel`;
}

/** Het pad om een bankmutatie aan een inkoopfactuur te koppelen. */
export function cloudKoppelInkoopPad(
  administratie: string,
  mutatie: number | string,
): string {
  return `${cloudBoekhoudPad(administratie, HANDEL_PADEN.bankmutaties)}/${mutatie}/koppel-inkoop`;
}

// ───────────────────────────── btw-aangifte en vaste activa (fase 2e) ─────────────────────────────

/** Het tijdvak van een btw-aangifte zoals de client het vraagt en de server het teruggeeft. */
export interface CloudTijdvak {
  soort: "maand" | "kwartaal" | "jaar";
  jaar: number;
  nummer: number | null;
  label: string;
  begin: string;
  eind: string;
  /** De uiterste dag van de aangifte (F3722); een oudere server stuurt het niet mee. */
  uiterste_aangifte?: string;
}

/** Een journaalpost met haar boekdatum (F3722). */
export interface CloudPostverwijzing {
  id: number;
  datum: string;
}

/** Eén rubriek van de btw-aangifte. Bedragen zijn decimale tekst, nooit een JSON-getal (I1). */
export interface CloudBtwRubriek {
  code: string;
  naam: string;
  omzet: string | null;
  omzet_aangifte: string | null;
  btw: string | null;
  btw_aangifte: string | null;
  opmerking: string | null;
  posten: number[];
  /** `berekend` of `niet_ondersteund`, met dezelfde regel als de desktop (F3722). */
  status?: "berekend" | "niet_ondersteund";
  /** Waarom de rubriek niet wordt berekend. */
  reden?: string | null;
  /** De posten met hun boekdatum. */
  postverwijzingen?: CloudPostverwijzing[];
}

/** Eén controlepunt van de 21-puntencontrole. */
export interface CloudBtwBevinding {
  id: string;
  naam: string;
  ernst: "blokkade" | "waarschuwing" | "informatie";
  uitkomst:
    | "geslaagd"
    | "afgekeurd"
    | "signaal"
    | "niet_uitvoerbaar"
    | "onbekend"
    | "niet_van_toepassing";
  melding: string;
  blokkeert: boolean;
  posten: number[];
  /** De status zoals de desktop haar toont (F3722). */
  status?: "geslaagd" | "waarschuwing" | "blokkerend" | "niet_uitvoerbaar" | "onbekend" | "niet_van_toepassing";
  /** De posten met hun boekdatum. */
  postverwijzingen?: CloudPostverwijzing[];
}

/** Een factuur in de opgaaf ICP van de aangifte, met de status van het vervoersbewijs (P21). */
export interface CloudBtwIcpFactuur {
  nummer: string;
  post: CloudPostverwijzing;
  bewijsstatus:
    | "vermoeden"
    | "beoordeeld_voldoende"
    | "te_beoordelen"
    | "ontbreekt"
    | "beoordeeld_onvoldoende"
    | "bestemming_ongeldig"
    | null;
}

/** De opgaaf ICP zoals de aangifte haar toont (F3722). */
export interface CloudBtwIcp {
  regels: {
    land: string;
    btw_id: string;
    leveringen: string;
    diensten: string;
    totaal: string;
    vies: "geldig" | "ongeldig" | "niet_gecontroleerd";
    facturen: CloudBtwIcpFactuur[];
  }[];
  totaal: string;
  goederen: string;
  maandplicht: boolean;
  onvolledig: CloudBtwIcpFactuur[];
}

/** Een post die een eerder tijdvak corrigeert (P17). */
export interface CloudBtwCorrectiepost {
  post: CloudPostverwijzing;
  tijdvak: CloudTijdvak;
  toegewezen: boolean;
  verwerking: "eerstvolgende_aangifte" | "suppletie" | "brief" | null;
  markering: "geen" | "icv_dubbel" | "oude_kor";
  effect: string;
  telt_in_deze_aangifte: boolean;
  suppletie_verplicht: boolean;
  grens_onbekend: boolean;
}

/** De meting van de correcties tegen de grens (S11). */
export interface CloudBtwCorrectiemeting {
  methode: "alles_zonder_salderen" | "per_tijdvak" | "per_fout";
  naam: string;
  standaard: boolean;
  groepen: {
    omschrijving: string;
    posten: number[];
    som_absoluut: string;
    grens: string | null;
    grensregel: "ten_hoogste" | "minder_dan" | null;
    grensstatus: string | null;
    uitkomst: "mag_in_aangifte" | "suppletie_verplicht" | "onbekend";
    reden: string;
  }[];
}

/** De laatste vastgelegde aangifte van het tijdvak (V090). */
export interface CloudBtwMomentopname {
  id: number;
  tijdvak: CloudTijdvak;
  ingediend_op: string;
  vastgelegd_op: string;
  gebruiker: string;
  rubrieken: { code: string; omzet: string | null; btw: string | null }[];
  totaal: string | null;
  totaal_status: "berekend" | "onbekend";
  /** Of deze aangifte als nihilaangifte is vastgelegd (BTW-NIH-1); ontbreekt bij een oudere server. */
  nihil?: boolean;
}

/** Het concept van de btw-aangifte met de volledige 21-puntencontrole. */
export interface CloudBtwAangifte {
  tijdvak: CloudTijdvak;
  afronding: "rekenkundig" | "in_uw_voordeel";
  rubrieken: CloudBtwRubriek[];
  totaal: string | null;
  totaal_reden: string | null;
  bevindingen: CloudBtwBevinding[];
  gereed_voor_verzending: boolean;
  aantal_blokkades: number;
  aantal_regels: number;
  beperkingen: string[];
  // De velden hieronder levert de server sinds F3722 (dezelfde invoer als de desktop); een oudere
  // server stuurt ze niet mee, en dan weigert de poort in plaats van ze in te vullen.
  totaal_richting?: "betalen" | "terugvragen" | "nul" | null;
  aantal_posten?: number;
  icp?: CloudBtwIcp;
  regelingen?: {
    verleggingscodes: string[];
    verleggingsposten: CloudPostverwijzing[];
    kor_btw_geboekt: string | null;
    kasstelsel_blokkeert: boolean;
  };
  laatste_momentopname?: CloudBtwMomentopname | null;
  correcties?: CloudBtwCorrectiepost[];
  correctiemeting?: CloudBtwCorrectiemeting | null;
}

/** De vraag om een btw-aangifte: het tijdvak en de afronding. */
export interface CloudBtwAangifteVraag {
  soort: "maand" | "kwartaal" | "jaar";
  jaar: number;
  nummer?: number;
  afronding: "rekenkundig" | "in_uw_voordeel";
}

/** Eén geboekte afschrijvingsmaand van een activum. */
export interface CloudAfschrijving {
  periode: string;
  boeking: number;
  bedrag: string;
  cumulatief: string;
  boekwaarde: string;
}

/** Een activum zoals het register het kent, met de berekende boekwaarde. */
export interface CloudActivum {
  id: number;
  beheernummer: string;
  omschrijving: string;
  groep: string;
  aanschafdatum: string;
  ingebruikname: string;
  aanschaf_excl_btw: string;
  btw_aanschaf: string;
  niet_aftrekbaar: string;
  restwaarde: string;
  methode: "lineair" | "degressief" | "eenmalig" | "productie" | "geen";
  looptijd_maanden: number | null;
  percentage: string | null;
  start: "volle_maand" | "naar_rato_per_dag" | "maand_na_aanschaf";
  afschrijving_vanaf: "aanschaf" | "ingebruikname";
  rekeningen: {
    activa: string;
    cumulatief: string;
    kosten: string;
    winst: string;
    verlies: string;
  };
  herziening: "roerend" | "onroerend" | "investeringsdienst" | "onbekend";
  afgestoten_op: string | null;
  afschrijvingen: CloudAfschrijving[];
  boekwaarde: string;
  cumulatief: string;
  /** De afschrijvingsgrondslag van de kern (optioneel voor oudere servers). */
  grondslag?: string;
  /** Het stempel van de laatste wijziging (optioneel voor oudere servers). */
  gewijzigd?: string;
  /** De fiscale signalen van de kern; leeg bij een afgestoten activum (optioneel voor oudere servers). */
  aandachtspunten?: string[];
}

/** De boekwaarde van één activagroep, opgeteld door de kern. */
export interface CloudActivagroepBoekwaarde {
  groep: string;
  boekwaarde: string;
}

/** Een activagroep uit de meegeleverde tabel. */
export interface CloudActivagroep {
  groep: string;
  naam: string;
  rek_activa: string;
  rek_cumulatief: string;
  rek_kosten: string;
  rek_winst: string;
  rek_verlies: string;
  herziening: CloudActivum["herziening"];
  niet_afschrijven: boolean;
  kia_uitgesloten: boolean;
}

/** De instellingen voor de btw-herziening; zonder vastgelegde instellingen de standaard. */
export interface CloudHerzieningInstelling {
  rubriek_afdracht: "volgens_tarief" | "1a" | "1b";
  rek_vordering: string;
  rek_afdracht: string;
}

/** Eén maand van het afschrijvingsschema van de kern. */
export interface CloudSchemaregel {
  periode: string;
  bedrag: string;
  cumulatief: string;
  boekwaarde: string;
}

/** Het afschrijvingsvoorstel zoals de desktop het toont, met de overgeslagen activa. */
export interface CloudVoorstelweergave {
  periode: string;
  regels: { activum: string; omschrijving: string; bedrag: string }[];
  totaal: string;
  meldingen: string[];
}

/** De invoer van een nieuw activum. */
export interface NieuwCloudActivum {
  beheernummer: string;
  omschrijving: string;
  groep: string;
  aanschafdatum: string;
  ingebruikname: string;
  aanschaf_excl_btw: string;
  btw_aanschaf: string;
  niet_aftrekbaar: string;
  restwaarde: string;
  methode: CloudActivum["methode"];
  looptijd_maanden?: number;
  percentage?: string;
  verwachte_productie?: string;
  start: CloudActivum["start"];
  afschrijving_vanaf: CloudActivum["afschrijving_vanaf"];
  rek_activa: string;
  rek_cumulatief: string;
  rek_kosten: string;
  rek_winst: string;
  rek_verlies: string;
  herziening?: CloudActivum["herziening"];
  kia_uitgesloten?: boolean;
}

/** Eén maand van een afschrijvingsvoorstel. */
export interface CloudVoorstelmaand {
  periode: string;
  bedrag: string;
  cumulatief: string;
  boekwaarde: string;
}

/** Het afschrijvingsvoorstel van de kern: wat er zou worden geboekt. */
export interface CloudAfschrijvingsvoorstel {
  periode: string;
  boekdatum: string;
  omschrijving: string;
  totaal: string;
  per_activum: {
    beheernummer: string;
    bedrag: string;
    maanden: CloudVoorstelmaand[];
  }[];
}

/** Het pad van de btw-aangifte van een administratie. */
export function cloudBtwAangiftePad(administratie: string, vraag: CloudBtwAangifteVraag): string {
  const delen = [`soort=${vraag.soort}`, `jaar=${vraag.jaar}`];
  if (vraag.nummer !== undefined) delen.push(`nummer=${vraag.nummer}`);
  delen.push(`afronding=${vraag.afronding}`);
  return `${cloudBoekhoudPad(administratie, "btw-aangifte")}?${delen.join("&")}`;
}

/** Het pad van de export van de btw-aangifte. */
export function cloudBtwAangifteExportPad(
  administratie: string,
  vraag: CloudBtwAangifteVraag,
): string {
  return `${cloudBtwAangiftePad(administratie, vraag)}`.replace(
    "/btw-aangifte?",
    "/btw-aangifte/export?",
  );
}

/** Eén factuur waaruit een regel van de opgaaf ICP is opgesteld. */export interface CloudIcpHerkomst {
  nummer: string;
  boeking: number;
  /** Een goederenlevering (true) of een dienst (false). */
  goederen: boolean;
}

/** Eén afnemer in de opgaaf ICP. Bedragen zijn decimale tekst, nooit een JSON-getal (I1). */
export interface CloudIcpRegel {
  land: string;
  btw_id: string;
  leveringen: string;
  diensten: string;
  totaal: string;
  vies: "geldig" | "ongeldig" | "niet_gecontroleerd";
  posten: CloudIcpHerkomst[];
}

/** Een factuur met een ICP-regel maar zonder btw-id van de afnemer: de opgaaf is onvolledig. */
export interface CloudIcpOnvolledig {
  nummer: string;
  boeking: number;
}

/**
 * De opgaaf ICP over één tijdvak, met de vergelijking tegen rubriek 3b van de btw-aangifte (I8).
 * `gelijk_aan_3b` is `false` bij elk verschil: dat blokkeert de aangifte en de opgaaf.
 */
export interface CloudIcpOpgaaf {
  tijdvak: CloudTijdvak;
  regels: CloudIcpRegel[];
  onvolledig: CloudIcpOnvolledig[];
  totaal: string;
  rubriek_3b: string;
  gelijk_aan_3b: boolean;
  verschil: string;
  volledig: boolean;
  meldingen: string[];
}

/** De vraag om een opgaaf ICP: hetzelfde tijdvak als de btw-aangifte, zonder afronding. */
export interface CloudIcpVraag {
  soort: "maand" | "kwartaal" | "jaar";
  jaar: number;
  nummer?: number;
}

/** Het pad van de opgaaf ICP van een administratie. */
export function cloudIcpPad(administratie: string, vraag: CloudIcpVraag): string {
  const delen = [`soort=${vraag.soort}`, `jaar=${vraag.jaar}`];
  if (vraag.nummer !== undefined) delen.push(`nummer=${vraag.nummer}`);
  return `${cloudBoekhoudPad(administratie, "icp-opgaaf")}?${delen.join("&")}`;
}

/** Het pad van de export van de opgaaf ICP. */
export function cloudIcpExportPad(administratie: string, vraag: CloudIcpVraag): string {
  return `${cloudIcpPad(administratie, vraag)}`.replace(
    "/icp-opgaaf?",
    "/icp-opgaaf/export?",
  );
}

/** Wat er bij het afstoten van een activum is geboekt. */
export interface CloudAfstootgegevens {
  datum: string;
  opbrengst: string;
  btw: string;
  resultaat: string;
  boeking: number;
  soort: "verkoop" | "prive";
  met_aftrekrecht: boolean;
}

/**
 * Het voorstel voor de btw-herziening van een afgestoten activum, met de stand van de boeking.
 * `bedrag` is positief bij extra aftrek (rubriek 5b) en negatief bij terug te betalen btw (1a/1b).
 */
export interface CloudHerzieningstand {
  bedrag: string;
  aandachtspunten: string[];
  geboekt: boolean;
  boeking: number | null;
}

/** De stand van de afstoting en de btw-herziening van één activum. */
export interface CloudAfstotingsoverzicht {
  activum: string;
  boekwaarde: string;
  afgestoten: boolean;
  afstoting: CloudAfstootgegevens | null;
  herziening: CloudHerzieningstand;
}

/** De invoer van een afstoting. Zonder `bevestigd` boekt de server niets (I7). */
export interface NieuweCloudAfstoting {
  datum: string;
  opbrengst_excl_btw: string;
  btw_code?: string;
  tegenrekening: string;
  btw_rekening: string;
  soort?: "verkoop" | "prive";
  vrijgesteld_met_aftrekrecht?: boolean;
  bevestigd: boolean;
}

/** De invoer van de handmatige btw-herziening bij een afstoting. */
export interface NieuweCloudHerziening {
  btw_rekening: string;
  tegenrekening: string;
  aandachtspunten_gezien?: boolean;
  bevestigd: boolean;
}

/** Het pad van de afstoting van één activum. */
export function cloudAfstotingPad(administratie: string, activum: number | string): string {
  return `${cloudVasteActivaPad(administratie)}/${activum}/afstoting`;
}

/** Het pad van het afstoten van één activum. */
export function cloudAfstotenPad(administratie: string, activum: number | string): string {
  return `${cloudVasteActivaPad(administratie)}/${activum}/afstoten`;
}

/** Het pad van de handmatige btw-herziening van één activum. */
export function cloudHerzieningPad(administratie: string, activum: number | string): string {
  return `${cloudVasteActivaPad(administratie)}/${activum}/herziening`;
}

/** Het pad van het register van vaste activa. */
export function cloudVasteActivaPad(administratie: string): string {
  return cloudBoekhoudPad(administratie, "vaste-activa");
}

/** De leespaden van het register voor het desktopscherm in de browser. */
export function cloudActivaLeesPad(
  administratie: string,
  soort: "groepen" | "activagroepen" | "herziening-instelling",
): string {
  return `${cloudVasteActivaPad(administratie)}/${soort}`;
}

/** Het pad van het afschrijvingsschema van één activum tot en met een maand. */
export function cloudAfschrijvingsschemaPad(administratie: string, activum: number | string, tot: string): string {
  return `${cloudVasteActivaPad(administratie)}/${activum}/schema?tot=${encodeURIComponent(tot)}`;
}

/** Het pad van het afschrijvingsvoorstel zoals de desktop het toont. */
export function cloudVoorstelweergavePad(administratie: string, periode: string): string {
  return `${cloudVasteActivaPad(administratie)}/voorstel?periode=${encodeURIComponent(periode)}`;
}

/** Het pad van het afschrijvingsvoorstel van een maand. */
export function cloudAfschrijvingPad(administratie: string, periode?: string): string {
  const basis = `${cloudVasteActivaPad(administratie)}/afschrijving`;
  return periode === undefined ? basis : `${basis}?periode=${encodeURIComponent(periode)}`;
}

// ─────────────────────────── fase 3: browsermeldingen ───────────────────────────
//
// De server bewaart het pushadres en de sleutels van een browser **versleuteld** en geeft ze nooit
// terug. Wat hier over de lijn gaat, is de stand van de inschrijving en de keuze per categorie.
// De browser zelf houdt het apparaatnummer bij (in `localStorage`), zodat hij zijn eigen
// inschrijving kan intrekken.

/** Het pad van de pushstatus en de inschrijvingen. */
export const PUSH_PADEN = {
  /** `GET`: de stand van de browsermeldingen van dit account. */
  status: "/v1/push/status",
  /** `POST`: een browser inschrijven. */
  inschrijvingen: "/v1/push/inschrijvingen",
  /** `PUT`: één voorkeur per categorie zetten. */
  voorkeuren: "/v1/push/voorkeuren",
} as const;

/** Het pad om één browser in te trekken. */
export function cloudPushintrekPad(apparaat: string): string {
  return `${PUSH_PADEN.inschrijvingen}/${encodeURIComponent(apparaat)}`;
}

/** Het pad van een proefmelding binnen één administratie. */
export function cloudProefmeldingPad(administratie: string): string {
  return `${cloudAdministratiePad(administratie)}/push/proefmelding`;
}

/** Eén ingeschreven browser. Het pushadres en de sleutels staan hier bewust niet in. */
export interface CloudBrowserinschrijving {
  apparaat: string;
  naam: string;
  /** RFC 3339 in UTC. */
  aangemaakt_op: string;
  /** RFC 3339 in UTC, of `null` als er nog nooit iets naartoe ging. */
  laatste_verzonden_op: string | null;
  /** `tijdelijk` of `geweigerd`, of `null`; nooit een pushadres. */
  laatste_fout: string | null;
}

/** Eén meldingssoort in het instellingenscherm. */
export interface CloudMeldingsoort {
  id: string;
  ernst: "info" | "aandacht" | "actie" | "blokkerend";
  titel: string;
}

/** Eén categorie met de stand van de voorkeur. */
export interface CloudMeldingcategorie {
  categorie: string;
  naam: string;
  aan: boolean;
  soorten: CloudMeldingsoort[];
}

/**
 * De stand van de browsermeldingen van dit account. `beschikbaar` is `false` als de server geen
 * VAPID-sleutels heeft; dan zegt `reden` waarom en is `publieke_sleutel` leeg. Dat is geen fout:
 * het scherm toont het eerlijk en biedt geen schakelaar die niets doet.
 */
export interface CloudPushstatus {
  beschikbaar: boolean;
  reden: string | null;
  publieke_sleutel: string | null;
  apparaten: CloudBrowserinschrijving[];
  voorkeuren: CloudMeldingcategorie[];
}

/** Het verzoek om een browser in te schrijven. */
export interface NieuweCloudPushinschrijving {
  /** Het apparaatnummer dat de browser zelf koos (een UUID). */
  apparaat: string;
  naam: string;
  endpoint: string;
  p256dh: string;
  auth: string;
}

/** Wat een proefmelding opleverde. */
export interface CloudProefmelding {
  verzonden: number;
  mislukt: number;
  ingetrokken: number;
}

// ── De apparaatsleutel (WP4, besluit W4B-1 in `docs/BESLUITEN.md` §114) ─────────────────────────

/** Een geregistreerd apparaat van dit account. De publieke sleutel komt nooit terug. */
export interface CloudApparaat {
  id: string;
  naam: string;
  /** base64url van de SHA-256 over de publieke sleutel; om twee apparaten te onderscheiden. */
  vingerafdruk: string;
  aangemaakt_op: string;
  laatst_gebruikt_op: string | null;
}

// --- de sleuteldrager (fase E-D van `docs/OPSLAG-E2E-ONTWERP.md`; VINGERAFDRUK-1) --------------------------
// Alleen wat de kaart *Apparaten en versleuteling* gebruikt. Alle waarden zijn base64 (standaard, met
// opvulling), de vorm die `Sleuteldrager::status` geeft en `sleuteldrager.ts` van de webclient toetst.

/** Een verpakte sleutel (grant, DEK of herstelsleutel) zonder ontvanger. */
export interface CloudSleutelVerpakking {
  epk: string;
  nonce: string;
  ciphertext: string;
  handtekening: string;
}

/** Een verpakte sleutel zoals hij naar de server gaat: met de ontvanger (apparaat-uuid of `herstel:<versie>`). */
export interface CloudSleutelVerpakkingInvoer extends CloudSleutelVerpakking {
  ontvanger: string;
}

/** Eén versie van de sleutel van de werkomgeving (ARK_p): alleen het publieke deel en de handtekeningen. */
export interface CloudArkVersie {
  versie: number;
  public_key: string;
  handtekening_zelf: string;
  handtekening_vorige: string | null;
  met_herstelsleutel: boolean;
}

/** De grant van dit apparaat: de ARK_p-privésleutel, verpakt voor de versleutelsleutel van dit apparaat. */
export interface CloudSleutelGrant extends CloudSleutelVerpakking {
  ark_versie: number;
  verleend_door: string;
}

/** De herstelsleutel van de werkomgeving (het publieke deel en de met R_p verpakte privésleutel). */
export interface CloudHerstelsleutelRecord {
  versie: number;
  ark_versie: number;
  public_key: string;
  vingerafdruk: string;
  nonce: string;
  ciphertext: string;
  handtekening: string;
}

/** Een apparaat in het overzicht van een beheerder. */
export interface CloudSleutelApparaat {
  apparaat_id: string;
  /** `browser`, `desktop` of `telefoon`. */
  soort: string;
  /** De publieke apparaatsleutel (SPKI), waarmee de versleutelsleutel is ondertekend. */
  apparaatsleutel: string;
  /** De publieke versleutelsleutel (SPKI); `null` zolang het apparaat er geen heeft geregistreerd. */
  public_key: string | null;
  vingerafdruk: string | null;
  handtekening: string | null;
  grant: boolean;
  toegang_administratie: boolean;
  sleutel: boolean;
  status: "compleet" | "aanvulling_nodig";
}

/** Wat dit apparaat van de sleutels van de werkomgeving mag ophalen (`GET …/sleutels`). */
export interface CloudSleutelStand {
  praktijk_uuid: string;
  administratie_uuid: string | null;
  /** De huidige ARK-versie; 0 zolang de werkomgeving nog geen sleutel heeft. */
  ark_versie: number;
  arken: CloudArkVersie[];
  /** De grant van dit apparaat op de huidige versie, of `null`. */
  grant: CloudSleutelGrant | null;
  herstelsleutel: CloudHerstelsleutelRecord | null;
  rotatie_vereist: { werkomgeving: boolean; administratie: boolean };
  /** Alleen voor een beheerder van de werkomgeving. */
  apparaten?: CloudSleutelApparaat[];
}

/** De registratie van de versleutelsleutel van een apparaat (`PUT …/versleutelsleutel`). */
export interface CloudVersleutelsleutelInvoer {
  public_key: string;
  handtekening: string;
}

/** Grants voor apparaten die er nog geen hebben (`POST …/sleutels/grants`); de verse code is verplicht. */
export interface CloudGrantsInvoer {
  grants: CloudSleutelVerpakkingInvoer[];
  code?: string;
}

/**
 * Een nieuwe versie van de sleutel van de werkomgeving (`POST …/sleutels/werkomgeving`, `Sleuteldrager::nieuweArk`):
 * de eerste (met de herstelsleutel, zonder vorige handtekening) of een rotatie (met de handtekening van de vorige
 * versie, zonder herstelsleutel). De verse code is verplicht.
 */
export interface CloudWerkomgevingsleutelInvoer {
  versie: number;
  public_key: string;
  handtekening_zelf: string;
  handtekening_vorige: string | null;
  grants: CloudSleutelVerpakkingInvoer[];
  herstelsleutel: { public_key: string; nonce: string; ciphertext: string; handtekening: string } | null;
  code?: string;
}

/** Het pad van de sleutels van de werkomgeving, gezien vanuit één administratie. */
export function cloudSleutelsPad(administratieId: string): string {
  return `${cloudAdministratiePad(administratieId)}/sleutels`;
}

/** Het pad voor een nieuwe versie van de sleutel van de werkomgeving. */
export function cloudWerkomgevingsleutelPad(administratieId: string): string {
  return `${cloudSleutelsPad(administratieId)}/werkomgeving`;
}

/** Het pad om grants toe te voegen. */
export function cloudGrantsPad(administratieId: string): string {
  return `${cloudSleutelsPad(administratieId)}/grants`;
}

/** Het pad om de versleutelsleutel van een apparaat te registreren. */
export function cloudVersleutelsleutelPad(apparaatId: string): string {
  return `${CLOUD_PADEN.apparaten}/${encodeURIComponent(apparaatId)}/versleutelsleutel`;
}

/**
 * Een beveiligingsmelding van dit account (S7). Nu één soort: er is een apparaatsleutel geregistreerd. Het
 * account ziet zo ook een registratie die het zelf niet deed. Geen geheim: naam, vingerafdruk en tijdstip.
 */
export interface CloudBeveiligingsmelding {
  id: string;
  soort: "apparaat_geregistreerd";
  apparaat_id: string | null;
  apparaat_naam: string | null;
  vingerafdruk: string | null;
  /** Wanneer het gebeurde (ISO 8601, UTC). */
  op: string;
  /** Wanneer de melding als gelezen is gemarkeerd; `null` zolang zij ongelezen is. */
  gelezen_op: string | null;
}

/**
 * Het lichaam van `POST /v1/account/beveiligingsmeldingen` (besluit SEC-CLOUD-12, bevinding R1): een verse code uit
 * de authenticator-app, zodat wie alleen een sessietoken heeft de melding niet kan wegklikken. Alleen een
 * demo-account in demomodus (DEMO-3) laat de code weg.
 */
export interface CloudBeveiligingsmeldingenGelezen {
  code?: string;
}

/** De documentsoorten waarvoor de nummerautoriteit een nummer uitgeeft (NUMMER-1). */
export type CloudDocumentsoort = "factuur" | "creditnota" | "offerte" | "inkoop" | "herinnering";

/**
 * Eén uitgegeven nummer (SYNC-ACCOUNT-3). `nummer` is het volgnummer, `documentnummer` de tekst zoals
 * de gebruiker haar ziet (voorvoegsel en volgnummer). Dezelfde `documentsleutel` geeft hetzelfde nummer.
 */
export interface CloudNummeruitgifte {
  documentsoort: CloudDocumentsoort;
  jaar: number;
  nummer: number;
  documentnummer: string;
  uitgegeven_op: string;
}

/** Het verzoek om één nummer; de documentsleutel is de idempotentiesleutel van de client. */
export interface CloudNummervraag {
  documentsoort: CloudDocumentsoort;
  jaar: number;
  documentsleutel: string;
}

/** BJ-06: één opgeslagen boekjaar uit de boekjaarindeling van de cloud (JJJJ-MM-DD). */
export interface CloudBoekjaar {
  begin: string;
  einde: string;
}
