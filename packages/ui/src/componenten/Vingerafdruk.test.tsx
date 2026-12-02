import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { base64urlNaarHex, VingerafdrukBlok, vingerafdrukEenRegel, vingerafdrukGroepen, vingerafdrukRegels } from "../index";

const AFDRUK = "3f9a71c208deb4e59a10c7f3552be81da0c46e9f13b7d2a8f05e7c914b36e2d0";

describe("vingerafdruk opmaken", () => {
  it("maakt 16 groepen van vier en twee regels van acht", () => {
    expect(vingerafdrukGroepen(AFDRUK)).toHaveLength(16);
    const regels = vingerafdrukRegels(AFDRUK);
    expect(regels).toEqual(["3f9a 71c2 08de b4e5 9a10 c7f3 552b e81d", "a0c4 6e9f 13b7 d2a8 f05e 7c91 4b36 e2d0"]);
    expect(vingerafdrukEenRegel(AFDRUK).replace(/ /g, "")).toBe(AFDRUK);
  });

  it("negeert tekens die geen hex zijn en maakt kleine letters", () => {
    expect(vingerafdrukGroepen("AB-CD ef12")).toEqual(["abcd", "ef12"]);
  });

  it("zet base64url zonder opvulling om naar dezelfde bytes als hex", () => {
    // 32 bytes 0x00..0x1f; base64url zonder opvulling.
    const bytes = Array.from({ length: 32 }, (_, i) => i);
    const b64 = btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    expect(base64urlNaarHex(b64)).toBe(bytes.map((b) => b.toString(16).padStart(2, "0")).join(""));
    expect(base64urlNaarHex("-_8")).toBe("fbff");
  });

  it("weigert een waarde die geen base64url is", () => {
    expect(() => base64urlNaarHex("ab+c")).toThrow();
    expect(() => base64urlNaarHex("abcde")).toThrow();
  });
});

describe("VingerafdrukBlok", () => {
  it("toont twee regels van acht groepen als één tekst, smal begrensd op vier groepen", () => {
    render(<VingerafdrukBlok waarde={AFDRUK} label="Code van deze computer" />);
    const blok = screen.getByRole("group", { name: "Code van deze computer" });
    const regels = within(blok).getAllByText(/^[0-9a-f]{4}( [0-9a-f]{4}){7}$/);
    expect(regels.map((r) => r.textContent)).toEqual(["3f9a 71c2 08de b4e5 9a10 c7f3 552b e81d", "a0c4 6e9f 13b7 d2a8 f05e 7c91 4b36 e2d0"]);
    for (const r of regels) expect(r).toHaveClass("font-mono", "max-w-[19.5ch]", "sm:max-w-none", "select-all");
  });

  it("toont een ander apparaat niet als dezelfde code", () => {
    const ander = AFDRUK.slice(0, 63) + "1";
    render(<VingerafdrukBlok waarde={ander} label="Ander" />);
    expect(screen.getByRole("group", { name: "Ander" })).not.toHaveTextContent("e2d0");
  });
});
