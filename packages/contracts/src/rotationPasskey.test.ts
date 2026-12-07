import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  RotatiePasskeyFout,
  assertRotatiepasskey,
  registreerRotatiepasskey,
} from "./rotationPasskey";

function credential(prf?: ArrayBuffer): PublicKeyCredential {
  return {
    rawId: new Uint8Array(16).buffer,
    getClientExtensionResults: () => ({
      prf: prf === undefined ? { enabled: false } : { results: { first: prf } },
    }),
  } as unknown as PublicKeyCredential;
}

describe("lokale rotatiepasskey", () => {
  beforeEach(() => {
    vi.stubGlobal("location", { hostname: "tauri.localhost" });
  });
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("registreert met PRF en geeft de credential-ID en uitvoer terug", async () => {
    const uitvoer = new Uint8Array(32).fill(7).buffer;
    const create = vi.fn(async (_options: unknown) => credential(uitvoer));
    vi.stubGlobal("navigator", { credentials: { create, get: vi.fn() } });
    const salt = new Uint8Array(32).fill(3);
    const resultaat = await registreerRotatiepasskey("Anna", "anna@voorbeeld.example", salt);
    expect(resultaat.credentialId).toMatch(/^[A-Za-z0-9_-]+$/);
    expect(Array.from(resultaat.prfOutput)).toEqual(Array.from(new Uint8Array(uitvoer)));
    const argument = create.mock.calls[0]?.[0] as unknown as {
      publicKey: {
        rp: { id: string };
        authenticatorSelection: { userVerification: string };
        extensions: { prf: unknown };
      };
    };
    expect(argument.publicKey.rp.id).toBe("tauri.localhost");
    expect(argument.publicKey.authenticatorSelection.userVerification).toBe("required");
    expect(argument.publicKey.extensions.prf).toEqual({ eval: { first: salt } });
  });

  it("weigert een registratie zonder PRF-uitvoer", async () => {
    vi.stubGlobal("navigator", {
      credentials: { create: vi.fn(async () => credential()), get: vi.fn() },
    });
    await expect(
      registreerRotatiepasskey("Anna", "anna@voorbeeld.example", new Uint8Array(32)),
    ).rejects.toBeInstanceOf(RotatiePasskeyFout);
  });

  it("vraagt een assertie met gebruikersverificatie en PRF", async () => {
    const uitvoer = new Uint8Array(32).fill(9).buffer;
    const get = vi.fn(async (_options: unknown) => credential(uitvoer));
    vi.stubGlobal("navigator", { credentials: { create: vi.fn(), get } });
    const salt = new Uint8Array(32).fill(4);
    const resultaat = await assertRotatiepasskey("AAAA", salt);
    expect(Array.from(resultaat)).toEqual(Array.from(new Uint8Array(uitvoer)));
    const argument = get.mock.calls[0]?.[0] as unknown as {
      publicKey: {
        userVerification: string;
        allowCredentials: Array<{ id: Uint8Array }>;
        extensions: { prf: unknown };
      };
    };
    expect(argument.publicKey.userVerification).toBe("required");
    expect(argument.publicKey.allowCredentials[0]?.id).toBeInstanceOf(Uint8Array);
    expect(argument.publicKey.extensions.prf).toEqual({ eval: { first: salt } });
  });

  it("stopt zonder passkey of zonder bekende credential", async () => {
    await expect(
      assertRotatiepasskey("", new Uint8Array(32)),
    ).rejects.toBeInstanceOf(RotatiePasskeyFout);
    vi.stubGlobal("navigator", {});
    await expect(
      registreerRotatiepasskey("Anna", "anna@voorbeeld.example", new Uint8Array(32)),
    ).rejects.toBeInstanceOf(RotatiePasskeyFout);
  });
});
