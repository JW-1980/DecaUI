// Lokale rotatiepasskey met de WebAuthn-PRF-extensie (SH-3).
//
// Deze passkey hoort bij dit apparaat en wordt alleen gebruikt om de ARK-rotatie te ontgrendelen.
// De PRF-uitvoer is een geheim: hij wordt nooit gelogd en gaat alleen naar de Tauri-command die de
// ARK-enveloppen maakt. De passkey-aanmelding voor de cloud staat hier los van.

import { encodeBase64Url, decodeBase64Url } from "./passkey";

/** Een fout in de lokale rotatiepasskey; de melding is Nederlands en geschikt voor de UI. */
export class RotatiePasskeyFout extends Error {
  constructor(melding: string) {
    super(melding);
    this.name = "RotatiePasskeyFout";
  }
}

/** Het resultaat van de registratie: de credential-ID en de eerste PRF-uitvoer. */
export interface RotatiepasskeyRegistratie {
  /** De credential-ID in base64url, nodig voor latere asserties. */
  credentialId: string;
  /** De PRF-uitvoer van deze registratie (32 bytes). */
  prfOutput: Uint8Array;
}

/** De WebAuthn-PRF-resultaten zoals WebView2 en Chromium die teruggeven. */
interface PrfResultaten {
  prf?: {
    enabled?: boolean;
    results?: { first?: ArrayBuffer };
  };
}

function vereisWebauthn(): CredentialsContainer {
  if (
    typeof navigator === "undefined" ||
    !navigator.credentials ||
    typeof navigator.credentials.create !== "function" ||
    typeof navigator.credentials.get !== "function"
  ) {
    throw new RotatiePasskeyFout(
      "Deze omgeving ondersteunt geen passkeys. Gebruik de desktop-app op een computer met Windows Hello of een FIDO2-sleutel.",
    );
  }
  return navigator.credentials;
}

function willekeurig(aantal: number): Uint8Array<ArrayBuffer> {
  const bytes = new Uint8Array(new ArrayBuffer(aantal));
  globalThis.crypto.getRandomValues(bytes);
  return bytes;
}

function alsBuffer(bytes: Uint8Array): Uint8Array<ArrayBuffer> {
  return new Uint8Array(bytes);
}

function prfUit(resultaat: PrfResultaten, wat: string): Uint8Array {
  const eerste = resultaat.prf?.results?.first;
  if (!(eerste instanceof ArrayBuffer) || eerste.byteLength !== 32) {
    throw new RotatiePasskeyFout(
      `De passkey gaf geen bruikbare PRF-uitvoer voor ${wat}. Gebruik een passkey die de PRF-extensie ondersteunt.`,
    );
  }
  return new Uint8Array(eerste);
}

/**
 * Registreert een nieuwe lokale rotatiepasskey en vraagt direct de PRF-uitvoer op.
 *
 * De passkey blijft op dit apparaat of in de wachtwoordmanager van de gebruiker. De `salt` bindt
 * de PRF-uitvoer aan deze rotatie; bewaar hem bij de ARK-envelope.
 */
export async function registreerRotatiepasskey(
  naam: string,
  gebruikersnaam: string,
  salt: Uint8Array,
): Promise<RotatiepasskeyRegistratie> {
  if (salt.length !== 32) {
    throw new RotatiePasskeyFout("De PRF-salt moet 32 bytes zijn.");
  }
  const credential = (await vereisWebauthn().create({
    publicKey: {
      challenge: willekeurig(32),
      rp: {
        name: "Boekhouder",
        id: globalThis.location?.hostname || "localhost",
      },
      user: {
        id: willekeurig(16),
        name: gebruikersnaam,
        displayName: naam,
      },
      pubKeyCredParams: [{ type: "public-key", alg: -7 }],
      authenticatorSelection: {
        residentKey: "required",
        userVerification: "required",
      },
      attestation: "none",
      timeout: 120_000,
      extensions: {
        prf: { eval: { first: alsBuffer(salt) } },
      } as unknown as AuthenticationExtensionsClientInputs,
    },
  })) as PublicKeyCredential | null;
  if (!credential) {
    throw new RotatiePasskeyFout("De registratie van de rotatiepasskey is afgebroken.");
  }
  const resultaten = credential.getClientExtensionResults() as PrfResultaten;
  return {
    credentialId: encodeBase64Url(credential.rawId),
    prfOutput: prfUit(resultaten, "de registratie"),
  };
}

/**
 * Vraagt een assertie op de bestaande rotatiepasskey en geeft de PRF-uitvoer terug.
 *
 * De gebruiker bevestigt met Windows Hello, een vingerafdruk, gezicht of pincode. Zonder
 * gebruikersverificatie of zonder PRF-uitvoer stopt de rotatie; er is geen terugval op een
 * wachtwoord of een stille sleutel.
 */
export async function assertRotatiepasskey(
  credentialId: string,
  salt: Uint8Array,
): Promise<Uint8Array> {
  if (credentialId.trim() === "") {
    throw new RotatiePasskeyFout("De rotatiepasskey is niet geregistreerd op dit apparaat.");
  }
  if (salt.length !== 32) {
    throw new RotatiePasskeyFout("De PRF-salt moet 32 bytes zijn.");
  }
  const credential = (await vereisWebauthn().get({
    publicKey: {
      challenge: willekeurig(32),
      timeout: 120_000,
      userVerification: "required",
      allowCredentials: [
        {
          type: "public-key",
          id: alsBuffer(decodeBase64Url(credentialId)),
        },
      ],
      extensions: {
        prf: { eval: { first: alsBuffer(salt) } },
      } as unknown as AuthenticationExtensionsClientInputs,
    },
  })) as PublicKeyCredential | null;
  if (!credential) {
    throw new RotatiePasskeyFout("De bevestiging met de rotatiepasskey is afgebroken.");
  }
  return prfUit(
    credential.getClientExtensionResults() as PrfResultaten,
    "de bevestiging",
  );
}
