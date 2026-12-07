// Browserflow voor passkey-registratie, login en apparaatkoppeling.
//
// De relay (boekhoud-infra::relay_http) levert WebAuthn-opties als JSON met base64url-strings.
// De browser verwacht ArrayBuffers; deze module vertaalt heen en weer. Er wordt niets opgeslagen:
// de aanroeper bewaart het sessietoken en het account-id in de bestaande beveiligde opslag. Het
// inlogbewijs (besluit LOGIN-1) hoort versleuteld bewaard te worden voor de volgende aanmelding;
// dat bewaren is nog `ONTWERP` (sleutelkluis van het besturingssysteem, samen met het inlogscherm).

export interface PasskeyStart {
  account_id: string;
  challenge_id: string;
  options: { publicKey: Record<string, unknown> };
}

export interface PasskeyLoginStart {
  account_id: string;
  challenge_id: string;
  options: { publicKey: Record<string, unknown> };
}

export interface PasskeyLoginResult {
  sessie_token: string;
  account_id: string;
  /**
   * Het inlogbewijs van deze aanmelding (besluit LOGIN-1): 43 tekens base64url. Een geheim; de
   * aanroeper hoort het versleuteld te bewaren en bij de volgende aanmelding mee te geven (dat
   * bewaren is nog `ONTWERP`).
   */
  inlogbewijs: string;
}

/**
 * De vorm van een inlogbewijs (besluit LOGIN-1): precies 43 tekens base64url zonder opvulling die
 * canoniek 32 bytes coderen. Het laatste teken draagt 4 bits en 2 nulbits, dus komt uit 16 tekens.
 * Dezelfde regel als de relays (`server/relay/tests/Fixtures/rust/inlogbewijs.json`).
 */
const INLOGBEWIJS = /^[A-Za-z0-9_-]{42}[AEIMQUYcgkosw048]$/;

/** Of `waarde` een inlogbewijs van de juiste vorm is. */
export function isInlogbewijs(waarde: unknown): waarde is string {
  return typeof waarde === "string" && INLOGBEWIJS.test(waarde);
}

const base64url = {
  decode(waarde: string): Uint8Array {
    const normaal = waarde.replace(/-/g, "+").replace(/_/g, "/");
    const aangevuld = normaal + "=".repeat((4 - (normaal.length % 4)) % 4);
    const binair = atob(aangevuld);
    return Uint8Array.from(binair, (teken) => teken.charCodeAt(0));
  },
  encode(bytes: ArrayBuffer | Uint8Array): string {
    const rij = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    let binair = "";
    for (const byte of rij) binair += String.fromCharCode(byte);
    return btoa(binair).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  },
};

export const encodeBase64Url = base64url.encode;
export const decodeBase64Url = base64url.decode;

// `rp.id` is een hostnaam (WebAuthn §5.4.2), geen base64url; alleen de andere `id`-velden
// (`user.id`, `allowCredentials[].id`, `excludeCredentials[].id`) en `challenge` en `userHandle`
// zijn binair. Een onleesbare binaire waarde geeft een Nederlandse fout (`antwoord`).
export function decodePasskeyOpties(waarde: unknown, sleutel?: string, ouder?: string): unknown {
  const binair =
    sleutel === "challenge" || sleutel === "userHandle" || (sleutel === "id" && ouder !== "rp");
  if (typeof waarde === "string" && binair) {
    try {
      return base64url.decode(waarde);
    } catch {
      throw new RelayFout(0, "antwoord", "De clouddienst gaf een ongeldige WebAuthn-uitdaging.");
    }
  }
  if (Array.isArray(waarde)) return waarde.map((item) => decodePasskeyOpties(item, sleutel, ouder));
  if (waarde && typeof waarde === "object") {
    return Object.fromEntries(
      Object.entries(waarde).map(([naam, inhoud]) => [
        naam,
        decodePasskeyOpties(inhoud, naam, sleutel),
      ]),
    );
  }
  return waarde;
}

/**
 * Een weigering of storing van de relay, of een weigering van deze client vóór er iets over het
 * netwerk ging. Eén conventie: `status` is de HTTP-status van de relay, of **0** als deze client
 * zelf weigerde (ongeldige invoer, geen sessie, geen https) of het netwerk faalde. `melding` is
 * altijd Nederlands: de uitleg van de relay voor een bekende foutcode, anders een eigen melding.
 */
export class RelayFout extends Error {
  constructor(
    readonly status: number,
    readonly code: string | null,
    readonly melding: string,
  ) {
    super(melding);
    this.name = "RelayFout";
  }
}

/** Hoe lang de client op de relay wacht. */
export const RELAY_TIJDSLIMIET_MS = 15_000;

/** De langste uitleg van de relay die de client doorgeeft. */
const MAX_UITLEG = 300;

/**
 * De foutcodes van `boekhoud-infra::relay_http` waarvan de uitleg (`detail`) een Nederlandse tekst
 * voor de gebruiker is. Bij een andere code toont de client zijn eigen melding: een onbekende tekst
 * van een server gaat niet ongefilterd naar het scherm.
 */
const BEKENDE_CODES = new Set([
  "account_gekoppeld",
  "challenge",
  "conflict",
  "forbidden",
  "invalid_dpop",
  "invalid_json",
  "invalid_login",
  "invalid_request",
  "invalid_session",
  "laatste_eigenaar",
  "not_found",
  "opgeschort_door_operator",
  "praktijk_niet_actief",
  "quota",
  "rate_limited",
  "relay_unavailable",
  "unknown_account",
  "unknown_administratie",
  "username_taken",
  "version_conflict",
  "webauthn",
  "wrong_account",
  "wrong_administratie",
  "wrong_device",
]);

/** Een kenmerk in de vorm `8-4-4-4-12` (hexadecimaal), zoals de relay ze uitgeeft. */
const KENMERK = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function weiger(code: string, melding: string): RelayFout {
  return new RelayFout(0, code, melding);
}

/**
 * Het basisadres van de relay: alleen `https://`, behalve voor ontwikkeling op deze computer
 * (`http://localhost`, `127.0.0.1` of `[::1]`). Zo gaat een sessietoken nooit onversleuteld over het
 * netwerk.
 */
function basisadres(basis: string): string {
  let url: URL;
  try {
    url = new URL(basis);
  } catch {
    throw weiger("adres", "Het adres van de clouddienst is ongeldig.");
  }
  const lokaal = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  if (url.protocol !== "https:" && !(url.protocol === "http:" && lokaal)) {
    throw weiger("adres", "De clouddienst moet via een beveiligde verbinding (https) bereikbaar zijn.");
  }
  if (url.search || url.hash) throw weiger("adres", "Het adres van de clouddienst is ongeldig.");
  return url.href.replace(/\/$/, "");
}

/** Controleert een kenmerk voor in een pad; `..`, `.` en andere tekens worden geweigerd. */
function kenmerk(waarde: string, code: string, melding: string): string {
  if (!KENMERK.test(waarde)) throw weiger(code, melding);
  return waarde.toLowerCase();
}

async function relayFout(response: Response): Promise<RelayFout> {
  let code: string | null = null;
  let uitleg: string | null = null;
  try {
    const probleem = (await response.json()) as { code?: unknown; detail?: unknown };
    if (typeof probleem.code === "string") code = probleem.code;
    if (code !== null && BEKENDE_CODES.has(code) && typeof probleem.detail === "string" && probleem.detail.trim() !== "") {
      const tekst = probleem.detail.trim();
      uitleg = tekst.length > MAX_UITLEG ? `${tekst.slice(0, MAX_UITLEG)}…` : tekst;
    }
  } catch {
    // Geen JSON: de eigen melding hieronder.
  }
  return new RelayFout(
    response.status,
    code,
    uitleg ?? `Het verzoek aan de clouddienst is mislukt (status ${response.status}).`,
  );
}

/**
 * Eén verzoek aan de relay, met tijdslimiet. Een leeg antwoord (204) geeft `undefined`.
 *
 * @throws {RelayFout} bij een weigering, een storing, een time-out of een onleesbaar antwoord.
 */
async function relayVerzoek<T>(
  basis: string,
  methode: "GET" | "POST" | "DELETE",
  pad: string,
  opties: { sessieToken?: string; lichaam?: unknown } = {},
): Promise<T> {
  const adres = `${basisadres(basis)}${pad}`;
  const headers: Record<string, string> = {};
  if (opties.sessieToken !== undefined) headers.authorization = `Bearer ${opties.sessieToken}`;
  if (opties.lichaam !== undefined) headers["content-type"] = "application/json";
  const afbreken = new AbortController();
  const wekker = setTimeout(() => afbreken.abort(), RELAY_TIJDSLIMIET_MS);
  let response: Response;
  try {
    response = await fetch(adres, {
      method: methode,
      headers,
      body: opties.lichaam === undefined ? undefined : JSON.stringify(opties.lichaam),
      signal: afbreken.signal,
    });
  } catch {
    clearTimeout(wekker);
    if (afbreken.signal.aborted) {
      throw weiger("tijd", "De clouddienst antwoordt niet op tijd. Probeer het later opnieuw.");
    }
    throw weiger("netwerk", "De clouddienst is niet bereikbaar. Controleer de internetverbinding.");
  }
  try {
    if (!response.ok) throw await relayFout(response);
    if (response.status === 204) return undefined as T;
    let tekst: string;
    try {
      tekst = await response.text();
    } catch {
      throw new RelayFout(response.status, "antwoord", "Het antwoord van de clouddienst is onleesbaar.");
    }
    if (tekst.trim() === "") return undefined as T;
    try {
      return JSON.parse(tekst) as T;
    } catch {
      throw new RelayFout(response.status, "antwoord", "Het antwoord van de clouddienst is onleesbaar.");
    }
  } finally {
    clearTimeout(wekker);
  }
}

function post<T>(basis: string, pad: string, lichaam: unknown): Promise<T> {
  return relayVerzoek<T>(basis, "POST", pad, { lichaam });
}

/**
 * Vertaalt een fout van de passkey-API van de browser (`navigator.credentials`) naar een
 * Nederlandse {@link RelayFout} met status 0 en code `passkey`. Een `RelayFout` blijft zoals hij is.
 */
function alsPasskeyFout(fout: unknown, handeling: "registreren" | "aanmelden"): RelayFout {
  if (fout instanceof RelayFout) return fout;
  if (typeof DOMException !== "undefined" && fout instanceof DOMException) {
    switch (fout.name) {
      case "NotAllowedError":
        return weiger("passkey", "Het passkey-venster is gesloten of de tijd verliep. Probeer het opnieuw.");
      case "InvalidStateError":
        return weiger("passkey", "Deze passkey bestaat al op dit apparaat.");
      case "SecurityError":
        return weiger(
          "passkey",
          "De browser weigert de passkey voor dit adres. Controleer of de app en de clouddienst bij hetzelfde domein horen.",
        );
      case "NotSupportedError":
        return weiger("passkey", "Deze browser of dit apparaat ondersteunt geen passkeys.");
      default:
        break;
    }
  }
  return weiger("passkey", `Het ${handeling} met een passkey is mislukt. Probeer het opnieuw.`);
}

function registratieCredential(credential: PublicKeyCredential): unknown {
  const response = credential.response as AuthenticatorAttestationResponse;
  return {
    id: credential.id,
    rawId: base64url.encode(credential.rawId),
    type: credential.type,
    response: {
      clientDataJSON: base64url.encode(response.clientDataJSON),
      attestationObject: base64url.encode(response.attestationObject),
      transports: response.getTransports?.() ?? [],
    },
    clientExtensionResults: credential.getClientExtensionResults(),
    authenticatorAttachment: credential.authenticatorAttachment,
  };
}

function loginCredential(credential: PublicKeyCredential): unknown {
  const response = credential.response as AuthenticatorAssertionResponse;
  return {
    id: credential.id,
    rawId: base64url.encode(credential.rawId),
    type: credential.type,
    response: {
      clientDataJSON: base64url.encode(response.clientDataJSON),
      authenticatorData: base64url.encode(response.authenticatorData),
      signature: base64url.encode(response.signature),
      userHandle: response.userHandle ? base64url.encode(response.userHandle) : null,
    },
    clientExtensionResults: credential.getClientExtensionResults(),
    authenticatorAttachment: credential.authenticatorAttachment,
  };
}

/**
 * Vraagt de browser om een assertie op een WebAuthn-uitdaging (`options` zoals de server die geeft,
 * met `publicKey`) en geeft het credential in de JSON-vorm die `webauthn-rs` verwacht. Gedeeld door
 * de relay en de cloud-API (één WebAuthn-implementatie, `docs/CLOUD-PASSKEY-ONTWERP.md` §1).
 *
 * @throws {RelayFout} met code `passkey` en een Nederlandse melding als de browser weigert.
 */
export async function passkeyAssertie(options: { publicKey: unknown }): Promise<unknown> {
  const publicKey = decodePasskeyOpties(options.publicKey) as PublicKeyCredentialRequestOptions;
  let credential: PublicKeyCredential | null;
  try {
    credential = (await navigator.credentials.get({ publicKey })) as PublicKeyCredential | null;
  } catch (fout) {
    throw alsPasskeyFout(fout, "aanmelden");
  }
  if (!credential) throw weiger("passkey", "Er is geen passkey gevonden.");
  return loginCredential(credential);
}

/**
 * Laat de browser een nieuwe passkey maken op een registratie-uitdaging (`options` met
 * `publicKey`) en geeft het credential in de JSON-vorm die `webauthn-rs` verwacht.
 *
 * @throws {RelayFout} met code `passkey` en een Nederlandse melding als de browser weigert.
 */
export async function passkeyRegistratie(options: { publicKey: unknown }): Promise<unknown> {
  const publicKey = decodePasskeyOpties(options.publicKey) as PublicKeyCredentialCreationOptions;
  let credential: PublicKeyCredential | null;
  try {
    credential = (await navigator.credentials.create({ publicKey })) as PublicKeyCredential | null;
  } catch (fout) {
    throw alsPasskeyFout(fout, "registreren");
  }
  if (!credential) throw weiger("passkey", "Er is geen passkey aangemaakt.");
  return registratieCredential(credential);
}

/** Registreert een nieuwe passkey voor een nieuwe account. */
export async function registreerPasskey(
  basis: string,
  gebruikersnaam: string,
  weergavenaam: string,
): Promise<{ accountId: string; challengeId: string }> {
  const start = await post<PasskeyStart>(basis, "/v1/accounts/passkey/start", {
    gebruikersnaam,
    weergavenaam,
  });
  const publicKey = decodePasskeyOpties(start.options.publicKey) as PublicKeyCredentialCreationOptions;
  let credential: PublicKeyCredential | null;
  try {
    credential = (await navigator.credentials.create({ publicKey })) as PublicKeyCredential | null;
  } catch (fout) {
    throw alsPasskeyFout(fout, "registreren");
  }
  if (!credential) throw weiger("passkey", "Er is geen passkey aangemaakt.");
  await post(basis, "/v1/accounts/passkey/finish", {
    account_id: start.account_id,
    challenge_id: start.challenge_id,
    credential: registratieCredential(credential),
  });
  return { accountId: start.account_id, challengeId: start.challenge_id };
}

/**
 * Logt in met een bestaande passkey en geeft het sessietoken en een nieuw inlogbewijs terug.
 *
 * `inlogbewijs` is het bewijs van de vorige aanmelding op dit apparaat (besluit LOGIN-1). Met een
 * geldig bewijs telt de relay de aanvraag in een eigen emmer, zodat iemand die het gedeelde plafond
 * van het account vanaf veel adressen opmaakt, dit apparaat niet buitensluit. Het bewijs
 * authenticeert niets: de passkey blijft nodig. Een bewijs van een verkeerde vorm gaat niet mee
 * (de relay zou het toch als geen bewijs behandelen). De aanroeper hoort het teruggegeven bewijs te
 * bewaren (nog `ONTWERP`).
 *
 * @throws {RelayFout} bij een weigering of storing, of (`antwoord`) als het antwoord geen geldig
 * inlogbewijs of sessietoken bevat of een ander account noemt dan de uitdaging.
 */
export async function loginMetPasskey(
  basis: string,
  gebruikersnaam: string,
  inlogbewijs?: string | null,
): Promise<PasskeyLoginResult> {
  const start = await post<PasskeyLoginStart>(basis, "/v1/auth/passkey/options", {
    gebruikersnaam,
    ...(isInlogbewijs(inlogbewijs) ? { inlogbewijs } : {}),
  });
  const publicKey = decodePasskeyOpties(start.options.publicKey) as PublicKeyCredentialRequestOptions;
  let credential: PublicKeyCredential | null;
  try {
    credential = (await navigator.credentials.get({ publicKey })) as PublicKeyCredential | null;
  } catch (fout) {
    throw alsPasskeyFout(fout, "aanmelden");
  }
  if (!credential) throw weiger("passkey", "Er is geen passkey gevonden.");
  const resultaat = await post<PasskeyLoginResult>(basis, "/v1/auth/passkey/verify", {
    account_id: start.account_id,
    challenge_id: start.challenge_id,
    credential: loginCredential(credential),
  });
  if (
    !resultaat ||
    typeof resultaat.sessie_token !== "string" ||
    resultaat.sessie_token === "" ||
    resultaat.account_id !== start.account_id ||
    !isInlogbewijs(resultaat.inlogbewijs)
  ) {
    throw new RelayFout(200, "antwoord", "Het antwoord van de clouddienst is onleesbaar.");
  }
  return {
    sessie_token: resultaat.sessie_token,
    account_id: resultaat.account_id,
    inlogbewijs: resultaat.inlogbewijs,
  };
}

/**
 * Koppelt dit apparaat met een passkey-sessie en een door een bestaand apparaat ondertekende grant.
 * Sinds besluit MT controleert de relay ook dat de account lid is van de praktijk waartoe de
 * administratie van de grant behoort; anders weigert zij de koppeling.
 */
export async function koppelApparaat(
  basis: string,
  sessieToken: string,
  grant: Record<string, unknown>,
): Promise<{ account_id: string; device_id: string; administratie_id: string }> {
  return post(basis, "/v1/devices/link/complete", {
    sessie_token: sessieToken,
    grant,
  });
}

// --- Praktijken op de relay (besluit MT-1 t/m MT-6, 25-10-2026) --------------------------------
//
// De tenant van de clouddienst is de praktijk: elke administratie hoort bij precies één praktijk
// en een cloudaccount is lid van één of meer praktijken. Deze routes vragen het sessietoken van de
// account als `Authorization: Bearer <sessie_token>`; de veldnamen volgen de relay (snake_case),
// net als de passkeycontracten hierboven. De clouddienst draait nog niet in productie: deze
// functies zijn de clientkant van het contract en worden door nog geen app aangeroepen.

/** De rol van een account binnen een praktijk. */
export type PraktijkRol = "eigenaar" | "beheerder" | "lid";

/** De status van een praktijk op de relay. Een verwijderde praktijk komt nooit terug. */
export type RelayPraktijkStatus = "actief" | "opgeschort" | "verwijderd";

/** De stabiele naam van een syncdomein (`boekhoud-sync::SyncDomain`, snake_case). */
export type SyncDomeinNaam = "ledger" | "sales" | "purchase" | "bank" | "documents" | "time" | "payroll" | "settings";

/** Het apparaat dat een praktijk of administratie op de relay aanmaakt en er meteen bij hoort. */
export interface RelayApparaatInvoer {
  device_id: string;
  /** Publieke handtekensleutel van het apparaat (SEC1, P-256), base64url zonder opvulling. */
  ondertekensleutel: string;
  /** Publieke ECDH-sleutel van het apparaat (SEC1, P-256), base64url zonder opvulling. */
  versleutelsleutel: string;
  /** Minstens één domein; anders weigert de relay. */
  domeinen: SyncDomeinNaam[];
}

/**
 * `POST /v1/praktijken`: een nieuwe praktijk met haar eerste administratie en apparaat.
 *
 * De relay kiest het cloudkenmerk (`praktijk_id`) zelf; de client stuurt er geen mee. Het lokale
 * kenmerk (`PraktijkIdentiteit.uuid`, migratie 180) staat in de koppel-QR en is dus niet geheim: als
 * een client het als cloudkenmerk zou mogen opgeven, kon wie een QR zag de identiteit van die
 * praktijk in de cloud bezetten. Lokaal en cloudkenmerk verschillen daarom. Hoe ze aan elkaar
 * gebonden zijn, legt besluit MT-12 vast in het contract `Cloudbinding` (`index.ts`):
 * `cloudPraktijkId` is het kenmerk dat de relay koos, en het lokale kenmerk blijft lokaal (het gaat
 * niet naar de relay).
 */
export interface NieuwePraktijkInvoer {
  naam: string;
  administratie_id: string;
  apparaat: RelayApparaatInvoer;
}

export interface NieuwePraktijkAntwoord {
  praktijk_id: string;
  administratie_id: string;
  device_id: string;
}

/** Eén praktijk uit `GET /v1/praktijken`: alleen praktijken waarvan de account lid is. */
export interface RelayPraktijk {
  praktijk_id: string;
  naam: string;
  status: RelayPraktijkStatus;
  rol: PraktijkRol;
  /** De uuid's van de administraties van deze praktijk. */
  administraties: string[];
}

/** `POST /v1/praktijken/{praktijk}/administraties`. */
export interface NieuweAdministratieInvoer {
  administratie_id: string;
  apparaat: RelayApparaatInvoer;
}

export interface NieuweAdministratieAntwoord {
  administratie_id: string;
  device_id: string;
}

/** `POST /v1/praktijken/{praktijk}/leden` (alleen een eigenaar). */
export interface NieuwLidInvoer {
  gebruikersnaam: string;
  rol: PraktijkRol;
}

export interface NieuwLidAntwoord {
  praktijk_id: string;
  account_id: string;
  rol: PraktijkRol;
}

const DOMEINEN: readonly SyncDomeinNaam[] = ["ledger", "sales", "purchase", "bank", "documents", "time", "payroll", "settings"];
const ROLLEN: readonly PraktijkRol[] = ["eigenaar", "beheerder", "lid"];

/** Alleen de velden van het contract: een extra veld van de aanroeper gaat nooit mee. */
function apparaatLichaam(apparaat: RelayApparaatInvoer): RelayApparaatInvoer {
  if (!Array.isArray(apparaat.domeinen) || apparaat.domeinen.length === 0 || !apparaat.domeinen.every((d) => DOMEINEN.includes(d))) {
    throw weiger("domeinen", "Kies minstens één geldig domein voor dit apparaat.");
  }
  return {
    device_id: kenmerk(apparaat.device_id, "apparaat", "Het kenmerk van het apparaat is ongeldig."),
    ondertekensleutel: apparaat.ondertekensleutel,
    versleutelsleutel: apparaat.versleutelsleutel,
    domeinen: [...apparaat.domeinen],
  };
}

function praktijkPad(praktijkId: string, rest = ""): string {
  return `/v1/praktijken/${kenmerk(praktijkId, "praktijk", "Het kenmerk van de werkomgeving is ongeldig.")}${rest}`;
}

/** Een verzoek met het sessietoken van de account. */
async function metSessie<T>(
  basis: string,
  sessieToken: string,
  methode: "GET" | "POST" | "DELETE",
  pad: string,
  lichaam?: unknown,
): Promise<T> {
  if (sessieToken.trim() === "") throw weiger("sessie", "Log eerst in met uw passkey.");
  return relayVerzoek<T>(basis, methode, pad, { sessieToken, lichaam });
}

/** Maakt een praktijk aan met haar eerste administratie; de account wordt eigenaar. */
export async function maakPraktijk(basis: string, sessieToken: string, invoer: NieuwePraktijkInvoer): Promise<NieuwePraktijkAntwoord> {
  if (invoer.naam.trim() === "") throw weiger("naam", "Vul de naam van de werkomgeving in.");
  return metSessie(basis, sessieToken, "POST", "/v1/praktijken", {
    naam: invoer.naam.trim(),
    administratie_id: kenmerk(invoer.administratie_id, "administratie", "Het kenmerk van de administratie is ongeldig."),
    apparaat: apparaatLichaam(invoer.apparaat),
  });
}

/** De praktijken waarvan de account lid is, met rol en administraties. */
export async function praktijkenVanAccount(basis: string, sessieToken: string): Promise<RelayPraktijk[]> {
  return metSessie(basis, sessieToken, "GET", "/v1/praktijken");
}

/** Voegt een administratie (met het apparaat dat haar aanmaakt) toe aan een praktijk. */
export async function voegAdministratieToe(
  basis: string,
  sessieToken: string,
  praktijkId: string,
  invoer: NieuweAdministratieInvoer,
): Promise<NieuweAdministratieAntwoord> {
  return metSessie(basis, sessieToken, "POST", praktijkPad(praktijkId, "/administraties"), {
    administratie_id: kenmerk(invoer.administratie_id, "administratie", "Het kenmerk van de administratie is ongeldig."),
    apparaat: apparaatLichaam(invoer.apparaat),
  });
}

/** Maakt een bestaande account lid van een praktijk (alleen een eigenaar). */
export async function voegLidToe(basis: string, sessieToken: string, praktijkId: string, invoer: NieuwLidInvoer): Promise<NieuwLidAntwoord> {
  if (invoer.gebruikersnaam.trim() === "") throw weiger("gebruikersnaam", "Vul de gebruikersnaam in.");
  if (!ROLLEN.includes(invoer.rol)) throw weiger("rol", "Kies eigenaar, beheerder of lid.");
  return metSessie(basis, sessieToken, "POST", praktijkPad(praktijkId, "/leden"), {
    gebruikersnaam: invoer.gebruikersnaam.trim(),
    rol: invoer.rol,
  });
}

/** Haalt een account uit een praktijk (alleen een eigenaar; de laatste eigenaar blijft, 409). */
export async function verwijderLid(basis: string, sessieToken: string, praktijkId: string, accountId: string): Promise<void> {
  const pad = praktijkPad(praktijkId, `/leden/${kenmerk(accountId, "account", "Kies het lid dat u wilt verwijderen.")}`);
  return metSessie(basis, sessieToken, "DELETE", pad);
}

/**
 * Trekt de inlogbewijzen van het account in (besluit LOGIN-1), bijvoorbeeld na verlies van een
 * apparaat. Geef in `behouden` het eigen inlogbewijs van dit apparaat mee: dat blijft geldig, zodat
 * de eigenaar de andere apparaten afsluit zonder zichzelf buiten te sluiten. Een bewijs dat de relay
 * niet (meer) kent, behoudt niets; de uitkomst is dezelfde (204). Zonder `behouden` gaan ze allemaal.
 * De sessie blijft geldig; een apparaat zonder bewijs logt weer in via de gedeelde grenzen.
 */
export async function trekInlogbewijzenIn(
  basis: string,
  sessieToken: string,
  behouden?: string | null,
): Promise<void> {
  const lichaam = isInlogbewijs(behouden) ? { behouden } : undefined;
  return metSessie(basis, sessieToken, "DELETE", "/v1/auth/inlogbewijzen", lichaam);
}

/** Beëindigt de accountsessie (uitloggen); het token werkt daarna niet meer. */
export async function beeindigSessie(basis: string, sessieToken: string): Promise<void> {
  return metSessie(basis, sessieToken, "DELETE", "/v1/auth/sessie");
}

/** Eén lidmaatschap in de eigen accountexport (naam van de werkomgeving, geen boekhoudinhoud). */
export interface AccountExportLidmaatschap {
  praktijk_id: string;
  naam: string;
  rol: "eigenaar" | "beheerder" | "lid";
  toegevoegd_op: string;
  ingetrokken_op: string | null;
}

/** De eigen gegevens die de relay over dit account bewaart (SR-R22, AVG art. 15). */
export interface AccountExport {
  soort: "boekhouder-accountexport";
  versie: number;
  geexporteerd_op: string;
  grondslag: string;
  account: {
    account_id: string;
    gebruikersnaam: string;
    weergavenaam: string;
    voltooid: boolean;
    aangemaakt_op: string;
  };
  lidmaatschappen: AccountExportLidmaatschap[];
  passkeys: Array<{ lengte_credential: number; aangemaakt_op: string; laatste_gebruik: string | null }>;
  open_sessies: number;
  gekoppelde_apparaten: number;
  bewaartermijn: string;
}

/** Het bevestigingswoord dat de relay voor wissing eist; de client stuurt niets anders. */
export const ACCOUNT_VERWIJDER_BEVESTIGING = "VERWIJDEREN";

/** Haalt de eigen accountgegevens op (AVG art. 15). */
export async function exporteerAccount(basis: string, sessieToken: string): Promise<AccountExport> {
  const gegevens = await metSessie<AccountExport>(basis, sessieToken, "GET", "/v1/account/export");
  if (
    !gegevens ||
    gegevens.soort !== "boekhouder-accountexport" ||
    typeof gegevens.account?.account_id !== "string" ||
    !Array.isArray(gegevens.lidmaatschappen) ||
    !Array.isArray(gegevens.passkeys)
  ) {
    throw new RelayFout(200, "antwoord", "Het antwoord van de clouddienst is onleesbaar.");
  }
  return gegevens;
}

/**
 * Verwijdert het eigen account (AVG art. 17). De relay weigert zolang het account nog lid is van een
 * werkomgeving (409 `account_gekoppeld`): gedeelde gegevens verdwijnen nooit stil. De bevestiging
 * wordt hier én op de server gecontroleerd.
 */
export async function verwijderAccount(basis: string, sessieToken: string, bevestiging: string): Promise<void> {
  if (bevestiging !== ACCOUNT_VERWIJDER_BEVESTIGING) {
    throw weiger("bevestiging", `Typ ${ACCOUNT_VERWIJDER_BEVESTIGING} om de verwijdering te bevestigen.`);
  }
  return metSessie(basis, sessieToken, "DELETE", "/v1/account", { bevestiging });
}
