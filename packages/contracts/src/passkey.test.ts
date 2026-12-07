import { afterEach, describe, expect, it, vi } from "vitest";

import {
  ACCOUNT_VERWIJDER_BEVESTIGING,
  RELAY_TIJDSLIMIET_MS,
  RelayFout,
  beeindigSessie,
  exporteerAccount,
  koppelApparaat,
  decodeBase64Url,
  decodePasskeyOpties,
  encodeBase64Url,
  isInlogbewijs,
  loginMetPasskey,
  maakPraktijk,
  praktijkenVanAccount,
  registreerPasskey,
  trekInlogbewijzenIn,
  verwijderAccount,
  verwijderLid,
  voegAdministratieToe,
  voegLidToe,
} from "./passkey";
import inlogbewijsVectoren from "./fixtures/inlogbewijs.json";

describe("passkey-base64url", () => {
  it("codeert en decodeert zonder padding en met URL-veilige tekens", () => {
    const bytes = new Uint8Array([0, 1, 2, 250, 251, 252, 253, 254, 255]);
    const tekst = encodeBase64Url(bytes);
    expect(tekst).not.toContain("=");
    expect(tekst).not.toContain("+");
    expect(tekst).not.toContain("/");
    expect(Array.from(decodeBase64Url(tekst))).toEqual(Array.from(bytes));
  });

  it("accepteert een lege waarde", () => {
    expect(encodeBase64Url(new Uint8Array())).toBe("");
    expect(Array.from(decodeBase64Url(""))).toEqual([]);
  });

  it("laat rp.id als hostnaam staan en decodeert de uitdaging", () => {
    const opties = decodePasskeyOpties({
      publicKey: { rp: { id: "abcd", name: "Boekhouder" }, challenge: "AA" },
    }) as { publicKey: { rp: { id: string }; challenge: Uint8Array } };
    expect(opties.publicKey.rp.id).toBe("abcd");
    expect(Array.from(opties.publicKey.challenge)).toEqual([0]);
  });

  it("geeft een Nederlandse fout bij een corrupte uitdaging", () => {
    expect(() => decodePasskeyOpties({ publicKey: { challenge: "geen-base64!" } })).toThrow(
      "De clouddienst gaf een ongeldige WebAuthn-uitdaging.",
    );
  });

  it("geeft een Nederlandse fout als de relay niet bereikbaar is", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("Failed to fetch")));
    await expect(registreerPasskey("https://relay.test", "jansen", "Jansen B.V.")).rejects.toThrow(
      "De clouddienst is niet bereikbaar. Controleer de internetverbinding.",
    );
  });

  it("geeft een Nederlandse fout als een geslaagd antwoord geen JSON is", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => {
          throw new SyntaxError("Unexpected token <");
        },
      }),
    );
    await expect(registreerPasskey("https://relay.test", "jansen", "Jansen B.V.")).rejects.toThrow(
      "Het antwoord van de clouddienst is onleesbaar.",
    );
  });
});

const BASIS = "https://relay.example/";
const PRAKTIJK = "6f1c2a9e-4b7d-4c1e-9a3f-2d5e8b7c1a04";
const ADMINISTRATIE = "3d2c1b0a-9f8e-4d7c-8b6a-5f4e3d2c1b0a";
const ACCOUNT = "9a8b7c6d-5e4f-4a3b-9c2d-1e0f9a8b7c6d";
const APPARAAT = {
  device_id: "0b9e7d21-3c4a-4f5e-8d6c-1a2b3c4d5e6f",
  ondertekensleutel: "BOnder",
  versleutelsleutel: "BVersl",
  domeinen: ["ledger", "settings"] as ("ledger" | "settings")[],
};

/** Vervangt `fetch` en geeft de aanroepen terug. */
function stelFetchIn(...antwoorden: (Response | Error)[]) {
  const aanroepen: { url: string; init: RequestInit }[] = [];
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string, init: RequestInit) => {
      aanroepen.push({ url, init });
      const antwoord = antwoorden.shift();
      if (!antwoord) throw new TypeError("Failed to fetch");
      if (antwoord instanceof Error) throw antwoord;
      return antwoord;
    }),
  );
  return aanroepen;
}

function json(status: number, lichaam: unknown): Response {
  return new Response(JSON.stringify(lichaam), { status, headers: { "content-type": "application/json" } });
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("werkomgevingen op de relay (besluit MT)", () => {
  it("maakt een werkomgeving aan met het sessietoken als bearer en alleen de velden van het contract", async () => {
    const antwoord = () => json(201, { praktijk_id: PRAKTIJK, administratie_id: ADMINISTRATIE, device_id: APPARAAT.device_id });
    const aanroepen = stelFetchIn(antwoord(), antwoord());
    const uit = await maakPraktijk(BASIS, "sessie-1", { naam: "  Van der Meer  ", administratie_id: ADMINISTRATIE, apparaat: APPARAAT });
    expect(uit.praktijk_id).toBe(PRAKTIJK);
    expect(aanroepen[0]?.url).toBe("https://relay.example/v1/praktijken");
    expect(aanroepen[0]?.init.method).toBe("POST");
    expect((aanroepen[0]?.init.headers as Record<string, string>).authorization).toBe("Bearer sessie-1");
    expect(aanroepen[0]?.init.signal).toBeInstanceOf(AbortSignal);
    expect(JSON.parse(String(aanroepen[0]?.init.body))).toEqual({ naam: "Van der Meer", administratie_id: ADMINISTRATIE, apparaat: APPARAAT });
    // Geen door de client gekozen cloudkenmerk en geen extra velden, ook niet in het apparaat.
    const metExtra = {
      naam: "X",
      administratie_id: ADMINISTRATIE,
      apparaat: { ...APPARAAT, rol: "eigenaar" },
      praktijk_id: PRAKTIJK,
    } as unknown as Parameters<typeof maakPraktijk>[2];
    await maakPraktijk(BASIS, "sessie-1", metExtra);
    const tweede = JSON.parse(String(aanroepen[1]?.init.body)) as Record<string, unknown>;
    expect(tweede).not.toHaveProperty("praktijk_id");
    expect(tweede.apparaat).toEqual(APPARAAT);
  });

  it("weigert ongeldige invoer zonder netwerkverkeer, met status 0", async () => {
    const aanroepen = stelFetchIn();
    await expect(maakPraktijk(BASIS, "sessie-1", { naam: "  ", administratie_id: ADMINISTRATIE, apparaat: APPARAAT })).rejects.toMatchObject({
      status: 0,
      melding: "Vul de naam van de werkomgeving in.",
    });
    await expect(praktijkenVanAccount(BASIS, " ")).rejects.toMatchObject({ status: 0, code: "sessie", melding: "Log eerst in met uw passkey." });
    await expect(maakPraktijk(BASIS, "s", { naam: "X", administratie_id: "a1", apparaat: APPARAAT })).rejects.toMatchObject({ code: "administratie" });
    await expect(
      maakPraktijk(BASIS, "s", { naam: "X", administratie_id: ADMINISTRATIE, apparaat: { ...APPARAAT, domeinen: [] } }),
    ).rejects.toMatchObject({ code: "domeinen" });
    await expect(
      voegLidToe(BASIS, "s", PRAKTIJK, { gebruikersnaam: "jan", rol: "baas" as unknown as "lid" }),
    ).rejects.toMatchObject({ code: "rol" });
    expect(aanroepen).toHaveLength(0);
  });

  it("weigert een pad dat buiten de werkomgeving zou wijzen", async () => {
    const aanroepen = stelFetchIn();
    for (const fout of ["..", ".", "../leden", `${PRAKTIJK}/../x`, "", "abc"]) {
      await expect(voegLidToe(BASIS, "s", fout, { gebruikersnaam: "jan", rol: "lid" })).rejects.toMatchObject({ status: 0, code: "praktijk" });
      await expect(voegAdministratieToe(BASIS, "s", fout, { administratie_id: ADMINISTRATIE, apparaat: APPARAAT })).rejects.toBeInstanceOf(RelayFout);
    }
    await expect(verwijderLid(BASIS, "s", PRAKTIJK, "..")).rejects.toMatchObject({ code: "account" });
    await expect(verwijderLid(BASIS, "s", PRAKTIJK, " ")).rejects.toMatchObject({ code: "account" });
    expect(aanroepen).toHaveLength(0);
  });

  it("stuurt het sessietoken alleen over https, behalve naar deze computer", async () => {
    const aanroepen = stelFetchIn(json(200, []));
    await expect(praktijkenVanAccount("http://relay.example", "s")).rejects.toMatchObject({ status: 0, code: "adres" });
    await expect(praktijkenVanAccount("geen adres", "s")).rejects.toMatchObject({ code: "adres" });
    expect(aanroepen).toHaveLength(0);
    await praktijkenVanAccount("http://localhost:8040", "s");
    expect(aanroepen[0]?.url).toBe("http://localhost:8040/v1/praktijken");
  });

  it("leest de werkomgevingen van de account met GET", async () => {
    const lijst = [{ praktijk_id: PRAKTIJK, naam: "Van der Meer", status: "actief", rol: "eigenaar", administraties: [ADMINISTRATIE] }];
    const aanroepen = stelFetchIn(json(200, lijst));
    expect(await praktijkenVanAccount(BASIS, "sessie-1")).toEqual(lijst);
    expect(aanroepen[0]?.init.method).toBe("GET");
    expect(aanroepen[0]?.init.body).toBeUndefined();
  });

  it("bouwt elk lichaam uit vaste velden en zet de kenmerken in het pad", async () => {
    const aanroepen = stelFetchIn(
      json(201, { administratie_id: ADMINISTRATIE, device_id: APPARAAT.device_id }),
      json(201, { praktijk_id: PRAKTIJK, account_id: ACCOUNT, rol: "lid" }),
      new Response(null, { status: 204 }),
      new Response(null, { status: 204 }),
    );
    await voegAdministratieToe(BASIS, "s", PRAKTIJK, { administratie_id: ADMINISTRATIE, apparaat: APPARAAT, extra: 1 } as unknown as Parameters<typeof voegAdministratieToe>[3]);
    expect(
      await voegLidToe(BASIS, "s", PRAKTIJK.toUpperCase(), { gebruikersnaam: " jan ", rol: "lid", extra: true } as unknown as Parameters<typeof voegLidToe>[3]),
    ).toEqual({ praktijk_id: PRAKTIJK, account_id: ACCOUNT, rol: "lid" });
    await expect(verwijderLid(BASIS, "s", PRAKTIJK, ACCOUNT)).resolves.toBeUndefined();
    await expect(beeindigSessie(BASIS, "s")).resolves.toBeUndefined();
    expect(aanroepen.map((a) => `${a.init.method} ${a.url}`)).toEqual([
      `POST https://relay.example/v1/praktijken/${PRAKTIJK}/administraties`,
      `POST https://relay.example/v1/praktijken/${PRAKTIJK}/leden`,
      `DELETE https://relay.example/v1/praktijken/${PRAKTIJK}/leden/${ACCOUNT}`,
      "DELETE https://relay.example/v1/auth/sessie",
    ]);
    expect(JSON.parse(String(aanroepen[0]?.init.body))).toEqual({ administratie_id: ADMINISTRATIE, apparaat: APPARAAT });
    expect(JSON.parse(String(aanroepen[1]?.init.body))).toEqual({ gebruikersnaam: "jan", rol: "lid" });
  });

  it("toont de uitleg van de relay alleen bij een bekende code, ingekort, en anders een eigen melding", async () => {
    stelFetchIn(
      json(403, { type: "about:blank", title: "Niet toegestaan", status: 403, detail: "U bent geen lid van deze werkomgeving.", code: "forbidden" }),
      json(400, { status: 400, detail: "<script>Klik hier</script>", code: "iets_anders" }),
      json(409, { status: 409, detail: "x".repeat(1000), code: "laatste_eigenaar" }),
      new Response("kapot", { status: 500 }),
    );
    await expect(praktijkenVanAccount(BASIS, "s")).rejects.toMatchObject({ status: 403, code: "forbidden", melding: "U bent geen lid van deze werkomgeving." });
    await expect(praktijkenVanAccount(BASIS, "s")).rejects.toMatchObject({
      status: 400,
      code: "iets_anders",
      melding: "Het verzoek aan de clouddienst is mislukt (status 400).",
    });
    const lang = await praktijkenVanAccount(BASIS, "s").catch((e: RelayFout) => e);
    expect((lang as RelayFout).melding).toHaveLength(301);
    await expect(praktijkenVanAccount(BASIS, "s")).rejects.toMatchObject({
      status: 500,
      code: null,
      melding: "Het verzoek aan de clouddienst is mislukt (status 500).",
    });
  });

  it("geeft de Nederlandse uitleg van de relay door bij de account- en sessiecodes", async () => {
    // De teksten zijn die van `ApiError` in relay_http.rs (en server/relay).
    const gevallen = [
      [409, "username_taken", "Deze gebruikersnaam is al in gebruik. Meld u aan of kies een andere naam."],
      [401, "invalid_login", "Onbekende gebruikersnaam of passkey."],
      [401, "invalid_session", "De sessie is verlopen, beëindigd of ongeldig."],
      [403, "opgeschort_door_operator", "De beheerder van de relay heeft deze werkomgeving opgeschort; alleen die heft dat op."],
    ] as const;
    stelFetchIn(...gevallen.map(([status, code, detail]) => json(status, { type: "about:blank", status, detail, code })));
    for (const [status, code, detail] of gevallen) {
      await expect(praktijkenVanAccount(BASIS, "s")).rejects.toMatchObject({ status, code, melding: detail });
    }
  });

  it("meldt een onbereikbare relay, een time-out en een onleesbaar antwoord in het Nederlands", async () => {
    stelFetchIn(new Response("geen json", { status: 200 }));
    await expect(praktijkenVanAccount(BASIS, "s")).rejects.toMatchObject({ code: "antwoord", melding: "Het antwoord van de clouddienst is onleesbaar." });
    await expect(praktijkenVanAccount(BASIS, "s")).rejects.toMatchObject({ status: 0, code: "netwerk" });

    vi.useFakeTimers();
    vi.stubGlobal(
      "fetch",
      vi.fn(
        (_url: string, init: RequestInit) =>
          new Promise<Response>((_, weiger) => {
            init.signal?.addEventListener("abort", () => weiger(new DOMException("afgebroken", "AbortError")));
          }),
      ),
    );
    const bezig = praktijkenVanAccount(BASIS, "s").catch((e: RelayFout) => e);
    await vi.advanceTimersByTimeAsync(RELAY_TIJDSLIMIET_MS + 1);
    expect(await bezig).toMatchObject({ status: 0, code: "tijd", melding: "De clouddienst antwoordt niet op tijd. Probeer het later opnieuw." });
  });

  it("de passkeyroutes gebruiken hetzelfde foutmodel", async () => {
    stelFetchIn(json(401, { status: 401, detail: "De sessie is verlopen of al gebruikt.", code: "invalid_dpop" }));
    await expect(koppelApparaat(BASIS, "s", {})).rejects.toMatchObject({ status: 401, code: "invalid_dpop", melding: "De sessie is verlopen of al gebruikt." });
    await expect(koppelApparaat("http://relay.example", "s", {})).rejects.toMatchObject({ code: "adres" });
  });

  it("exporteert het eigen account met GET en het sessietoken (SR-R22)", async () => {
    const exportGegevens = {
      soort: "boekhouder-accountexport",
      versie: 1,
      geexporteerd_op: "2026-11-23T10:00:00.000000Z",
      grondslag: "AVG art. 15",
      account: {
        account_id: ACCOUNT,
        gebruikersnaam: "jansen",
        weergavenaam: "Jansen B.V.",
        voltooid: true,
        aangemaakt_op: "2026-01-01T00:00:00.000000Z",
      },
      lidmaatschappen: [],
      passkeys: [],
      open_sessies: 1,
      gekoppelde_apparaten: 0,
      bewaartermijn: "zeven jaar",
    } as const;
    const aanroepen = stelFetchIn(json(200, exportGegevens));
    await expect(exporteerAccount(BASIS, "sessie-1")).resolves.toEqual(exportGegevens);
    expect(aanroepen[0]?.url).toBe("https://relay.example/v1/account/export");
    expect(aanroepen[0]?.init.method).toBe("GET");
    expect((aanroepen[0]?.init.headers as Record<string, string>).authorization).toBe("Bearer sessie-1");
  });

  it("weigert een onleesbare accountexport en een verkeerd bevestigingswoord (SR-R22)", async () => {
    stelFetchIn(json(200, { soort: "iets-anders" }), new Response(null, { status: 204 }));
    await expect(exporteerAccount(BASIS, "s")).rejects.toMatchObject({ code: "antwoord" });
    await expect(verwijderAccount(BASIS, "s", "verwijderen")).rejects.toMatchObject({
      status: 0,
      code: "bevestiging",
      melding: `Typ ${ACCOUNT_VERWIJDER_BEVESTIGING} om de verwijdering te bevestigen.`,
    });
  });

  it("verwijdert het eigen account met DELETE en geeft de weigering van een gekoppeld account door", async () => {
    const aanroepen = stelFetchIn(
      new Response(null, { status: 204 }),
      json(409, { status: 409, detail: "Dit account is nog lid van een werkomgeving.", code: "account_gekoppeld" }),
    );
    await expect(verwijderAccount(BASIS, "sessie-1", ACCOUNT_VERWIJDER_BEVESTIGING)).resolves.toBeUndefined();
    expect(aanroepen[0]?.init.method).toBe("DELETE");
    expect(JSON.parse(String(aanroepen[0]?.init.body))).toEqual({ bevestiging: ACCOUNT_VERWIJDER_BEVESTIGING });
    await expect(verwijderAccount(BASIS, "sessie-1", ACCOUNT_VERWIJDER_BEVESTIGING)).rejects.toMatchObject({
      status: 409,
      code: "account_gekoppeld",
      melding: "Dit account is nog lid van een werkomgeving.",
    });
  });
});

describe("passkey-opties naar de browser", () => {
  const BYTES = new Uint8Array([1, 2, 3, 250]);
  const B64 = encodeBase64Url(BYTES);

  function stelCredentialsIn() {
    const create = vi.fn(async (_opties: CredentialCreationOptions) => null);
    const get = vi.fn(async (_opties: CredentialRequestOptions) => null);
    vi.stubGlobal("navigator", { credentials: { create, get } });
    return { create, get };
  }

  it("laat rp.id als hostnaam staan en decodeert challenge, user.id en excludeCredentials[].id", async () => {
    const { create } = stelCredentialsIn();
    stelFetchIn(
      json(200, {
        account_id: ACCOUNT,
        challenge_id: "c1",
        options: {
          publicKey: {
            rp: { id: "relay.example", name: "Boekhouder" },
            user: { id: B64, name: "jan", displayName: "Jan" },
            challenge: B64,
            pubKeyCredParams: [{ type: "public-key", alg: -7 }],
            excludeCredentials: [{ type: "public-key", id: B64 }],
          },
        },
      }),
    );
    await expect(registreerPasskey(BASIS, "jan", "Jan")).rejects.toMatchObject({ code: "passkey" });
    const publicKey = create.mock.calls[0]?.[0].publicKey as unknown as Record<string, any>;
    expect(publicKey.rp.id).toBe("relay.example");
    expect(publicKey.rp.name).toBe("Boekhouder");
    expect(new Uint8Array(publicKey.user.id)).toEqual(BYTES);
    expect(publicKey.user.name).toBe("jan");
    expect(new Uint8Array(publicKey.challenge)).toEqual(BYTES);
    expect(new Uint8Array(publicKey.excludeCredentials[0].id)).toEqual(BYTES);
  });

  it("decodeert bij inloggen challenge en allowCredentials[].id, en laat rpId staan", async () => {
    const { get } = stelCredentialsIn();
    stelFetchIn(
      json(200, {
        account_id: ACCOUNT,
        challenge_id: "c2",
        options: {
          publicKey: {
            rpId: "relay.example",
            challenge: B64,
            allowCredentials: [{ type: "public-key", id: B64 }],
          },
        },
      }),
    );
    await expect(loginMetPasskey(BASIS, "jan")).rejects.toMatchObject({ code: "passkey" });
    const publicKey = get.mock.calls[0]?.[0].publicKey as unknown as Record<string, any>;
    expect(publicKey.rpId).toBe("relay.example");
    expect(new Uint8Array(publicKey.challenge)).toEqual(BYTES);
    expect(new Uint8Array(publicKey.allowCredentials[0].id)).toEqual(BYTES);
  });
});

describe("fouten van de passkey-API van de browser", () => {
  const opties = () => json(200, { account_id: ACCOUNT, challenge_id: "c7", options: { publicKey: { challenge: "AQID" } } });

  it("vertaalt een DOMException naar een Nederlandse RelayFout met code passkey", async () => {
    const gevallen: [string, string][] = [
      ["NotAllowedError", "Het passkey-venster is gesloten of de tijd verliep. Probeer het opnieuw."],
      ["InvalidStateError", "Deze passkey bestaat al op dit apparaat."],
      ["NotSupportedError", "Deze browser of dit apparaat ondersteunt geen passkeys."],
      ["UnknownError", "Het registreren met een passkey is mislukt. Probeer het opnieuw."],
    ];
    for (const [naam, melding] of gevallen) {
      vi.stubGlobal("navigator", { credentials: { create: vi.fn(async () => { throw new DOMException("x", naam); }) } });
      stelFetchIn(opties());
      await expect(registreerPasskey(BASIS, "jan", "Jan")).rejects.toMatchObject({ status: 0, code: "passkey", melding });
    }
    vi.stubGlobal("navigator", { credentials: { get: vi.fn(async () => { throw new TypeError("stuk"); }) } });
    stelFetchIn(opties());
    await expect(loginMetPasskey(BASIS, "jan")).rejects.toMatchObject({
      code: "passkey",
      melding: "Het aanmelden met een passkey is mislukt. Probeer het opnieuw.",
    });
  });
});

describe("inlogbewijs (besluit LOGIN-1)", () => {
  const BEWIJS = inlogbewijsVectoren.gevallen.find((geval) => geval.naam === "geldig")!.waarde;
  const NIEUW = inlogbewijsVectoren.gevallen.find((geval) => geval.naam === "geldig_alle_ff")!.waarde;

  function stelPasskeyIn() {
    const buffer = (...bytes: number[]) => new Uint8Array(bytes).buffer;
    const credential = {
      id: "cred",
      rawId: buffer(1, 2),
      type: "public-key",
      response: {
        clientDataJSON: buffer(3),
        authenticatorData: buffer(4),
        signature: buffer(5),
        userHandle: null,
      },
      getClientExtensionResults: () => ({}),
      authenticatorAttachment: "platform",
    };
    vi.stubGlobal("navigator", { credentials: { get: vi.fn(async () => credential) } });
  }

  const opties = json(200, { account_id: ACCOUNT, challenge_id: "c3", options: { publicKey: { challenge: "AQID" } } });

  it("volgt de vormregel van de gedeelde vectoren", () => {
    expect(inlogbewijsVectoren.gevallen.length).toBeGreaterThanOrEqual(10);
    for (const geval of inlogbewijsVectoren.gevallen) {
      expect(isInlogbewijs(geval.waarde), geval.naam).toBe(geval.juiste_vorm);
    }
    expect(isInlogbewijs(null)).toBe(false);
    expect(isInlogbewijs(5)).toBe(false);
  });

  it("stuurt het bewijs mee bij options en geeft het nieuwe terug", async () => {
    stelPasskeyIn();
    const aanroepen = stelFetchIn(opties, json(200, { sessie_token: "ab".repeat(32), account_id: ACCOUNT, inlogbewijs: NIEUW }));
    const resultaat = await loginMetPasskey(BASIS, "jan", BEWIJS);
    expect(resultaat).toEqual({ sessie_token: "ab".repeat(32), account_id: ACCOUNT, inlogbewijs: NIEUW });
    expect(aanroepen[0]?.url).toBe("https://relay.example/v1/auth/passkey/options");
    expect(JSON.parse(aanroepen[0]?.init.body as string)).toEqual({ gebruikersnaam: "jan", inlogbewijs: BEWIJS });
    // Het bewijs gaat niet mee naar verify.
    expect(JSON.parse(aanroepen[1]?.init.body as string)).not.toHaveProperty("inlogbewijs");
  });

  it("laat het veld weg zonder bewijs, met null of met een bewijs van de verkeerde vorm", async () => {
    for (const bewijs of [undefined, null, "", `${BEWIJS}=`, BEWIJS.slice(0, 42)]) {
      stelPasskeyIn();
      const aanroepen = stelFetchIn(
        json(200, { account_id: ACCOUNT, challenge_id: "c4", options: { publicKey: { challenge: "AQID" } } }),
        json(200, { sessie_token: "cd".repeat(32), account_id: ACCOUNT, inlogbewijs: NIEUW }),
      );
      await loginMetPasskey(BASIS, "jan", bewijs);
      expect(JSON.parse(aanroepen[0]?.init.body as string)).toEqual({ gebruikersnaam: "jan" });
    }
  });

  it("weigert een antwoord zonder geldig inlogbewijs", async () => {
    for (const inlogbewijs of [undefined, "kort", `${NIEUW}=`]) {
      stelPasskeyIn();
      stelFetchIn(
        json(200, { account_id: ACCOUNT, challenge_id: "c5", options: { publicKey: { challenge: "AQID" } } }),
        json(200, { sessie_token: "ef".repeat(32), account_id: ACCOUNT, inlogbewijs }),
      );
      await expect(loginMetPasskey(BASIS, "jan")).rejects.toMatchObject({ code: "antwoord" });
    }
    // Een ander account dan de uitdaging, of een leeg sessietoken: ook niet geloofd.
    for (const antwoord of [
      { sessie_token: "ef".repeat(32), account_id: PRAKTIJK, inlogbewijs: NIEUW },
      { sessie_token: "", account_id: ACCOUNT, inlogbewijs: NIEUW },
    ]) {
      stelPasskeyIn();
      stelFetchIn(
        json(200, { account_id: ACCOUNT, challenge_id: "c6", options: { publicKey: { challenge: "AQID" } } }),
        json(200, antwoord),
      );
      await expect(loginMetPasskey(BASIS, "jan")).rejects.toMatchObject({ code: "antwoord" });
    }
  });

  it("trekt alle inlogbewijzen in met de sessie", async () => {
    const aanroepen = stelFetchIn(new Response(null, { status: 204 }));
    await expect(trekInlogbewijzenIn(BASIS, "sessie")).resolves.toBeUndefined();
    expect(aanroepen[0]?.url).toBe("https://relay.example/v1/auth/inlogbewijzen");
    expect(aanroepen[0]?.init.method).toBe("DELETE");
    expect((aanroepen[0]?.init.headers as Record<string, string>).authorization).toBe("Bearer sessie");
    await expect(trekInlogbewijzenIn(BASIS, " ")).rejects.toMatchObject({ code: "sessie" });
  });

  it("behoudt het eigen bewijs bij intrekken en stuurt een ongeldig bewijs niet mee", async () => {
    const aanroepen = stelFetchIn(new Response(null, { status: 204 }), new Response(null, { status: 204 }));
    await trekInlogbewijzenIn(BASIS, "sessie", BEWIJS);
    expect(JSON.parse(aanroepen[0]?.init.body as string)).toEqual({ behouden: BEWIJS });
    expect((aanroepen[0]?.init.headers as Record<string, string>)["content-type"]).toBe("application/json");
    await trekInlogbewijzenIn(BASIS, "sessie", `${BEWIJS}=`);
    expect(aanroepen[1]?.init.body).toBeUndefined();
  });
});
