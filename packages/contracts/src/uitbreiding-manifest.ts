/**
 * Het manifest van een uitbreiding (`uitbreiding.toml`), als contract voor de winkel, het
 * uitgeversportaal en de SDK (FO §6.4, PLUGINPLATFORM-FO §7.4).
 *
 * De gezaghebbende controle staat in Rust: `crates/boekhoud-plugin/src/manifest.rs`. De JSON-Schema
 * 2020-12-vorm staat in `packages/contracts/uitbreiding-manifest.schema.json`; deze types zijn de
 * TypeScript-spiegel daarvan. Wijzigt een veld, wijzig dan alle drie en laat de test in
 * `uitbreiding-manifest.test.ts` meelopen.
 */

/** De `$id` van het schema; een consument pinnt hierop. */
export const UITBREIDING_MANIFEST_SCHEMA_ID =
  "https://boekhouder.example/schema/uitbreiding-manifest-1.0.json";

/** Het pad van het schema, vanaf de repositoryroot. */
export const UITBREIDING_MANIFEST_SCHEMA_PAD =
  "packages/contracts/uitbreiding-manifest.schema.json";

/** De soorten uitbreiding (PLG-B1, PLG-B2). */
export type UitbreidingSoort = "recept" | "component";

/** De rol onder de AVG (FO §6.4). */
export type Verwerkersrol =
  | "verwerkingsverantwoordelijke"
  | "verwerker"
  | "gezamenlijk";

/** De terugdraaiklasse van een schrijfhandeling (FO §8.4). */
export type Terugdraaiklasse =
  | "terugdraaibaar"
  | "compenseerbaar"
  | "onomkeerbaar";

/** De soorten verbinding met een externe dienst (FO §6.4). */
export type Verbindingssoort =
  | "oauth2"
  | "token"
  | "basis"
  | "sleutel"
  | "ondertekend";

/** De omgeving van een verbinding. */
export type Verbindingsomgeving = "test" | "productie";

/** Een HTTP-methode die het manifest mag noemen. */
export type Manifestmethode = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

/** De uitgever van een uitbreiding. */
export interface Uitgever {
  naam: string;
  kvk?: string;
  "beveiligingscontact": string;
}

/** Een recht met de Nederlandse reden voor het toestemmingsscherm. */
export interface Rechtdeclaratie {
  recht: string;
  reden: string;
}

/** Een queryparameter van een bestemming (TO §3.6). */
export interface Queryparameterdeclaratie {
  naam: string;
  waarden?: string[];
  patroon?: string;
  bron?: "antwoord";
  herhaalbaar?: boolean;
}

/** Een kop van een bestemming (TO §3.8). */
export interface Kopdeclaratie {
  naam: string;
  waarden?: string[];
  patroon?: string;
  bron?: "antwoord";
}

/** Een vastgezette GraphQL-operatie (TO §3.8 punt 7). */
export interface Operatiedeclaratie {
  naam: string;
  document: string;
  sha256: string;
  "variabelen-schema": string;
}

/** Een toegestane bestemming (TO §3.2). */
export interface Bestemmingdeclaratie {
  naam: string;
  host: string;
  poort?: number;
  padprefix: string;
  "pad-patroon"?: string;
  padsegmenten?: "antwoord";
  methoden: Manifestmethode[];
  queryparameters?: Queryparameterdeclaratie[];
  "max-queryparameters"?: number;
  koppen?: Kopdeclaratie[];
  "max-url-bytes"?: number;
  leesend?: boolean;
  verbinding?: string;
  "body-schema"?: string;
  "max-body-bytes"?: number;
  operaties?: Operatiedeclaratie[];
  reden?: string;
}

/** De rechtencontrole van een crypto-koppeling (FO §11.5). */
export interface Rechtencontrole {
  eindpunt: string;
  jsonpath: string;
}

/** Een verbinding met een externe dienst (FO §6.4). */
export interface Verbindingdeclaratie {
  naam: string;
  soort: Verbindingssoort;
  scopes?: string[];
  omgeving: Verbindingsomgeving;
  methoden?: Manifestmethode[];
  paden?: string[];
  rechtencontrole?: Rechtencontrole;
}

/** De gewenste planning (FO §6.4). */
export interface Planningdeclaratie {
  "interval-minuten": number;
}

/** Een schrijfhandeling met haar terugdraaiklasse (FO §8.4). */
export interface Handelingdeclaratie {
  naam: string;
  terugdraaiklasse: Terugdraaiklasse;
  methoden?: Manifestmethode[];
  paden?: string[];
  reden?: string;
}

/** Een subverwerker. */
export interface Subverwerkerdeclaratie {
  naam: string;
  land: string;
}

/** De rol onder de AVG en de verwerking (FO §6.4). */
export interface Verwerkerdeclaratie {
  rol: Verwerkersrol;
  subverwerkers?: Subverwerkerdeclaratie[];
  landen: string[];
  privacyverklaring: string;
  verwerkersovereenkomst?: string;
}

/** Winkelmetadata (PLUGINPLATFORM-FO §7.4). */
export interface Winkeldeclaratie {
  "korte-beschrijving": string;
  "lange-beschrijving": string;
  schermafbeeldingen?: string[];
  doelplatform?: string;
  documentatie?: string;
  ondersteuning?: string;
  prijsverwijzing?: string;
}

/** Het volledige manifest. */
export interface UitbreidingManifest {
  id: string;
  naam: string;
  versie: string;
  uitgever: Uitgever;
  soort: UitbreidingSoort;
  categorie: string;
  subcategorieen?: string[];
  branches?: string[];
  "host-api": string;
  rechten?: Rechtdeclaratie[];
  "optionele-rechten"?: Rechtdeclaratie[];
  bestemmingen?: Bestemmingdeclaratie[];
  verbindingen?: Verbindingdeclaratie[];
  gebeurtenissen?: string[];
  planning?: Planningdeclaratie;
  schermen?: string[];
  handelingen?: Handelingdeclaratie[];
  verwerker: Verwerkerdeclaratie;
  instellingen?: Record<string, unknown>;
  web?: boolean;
  talen: string[];
  sbom?: string;
  winkel?: Winkeldeclaratie;
}
