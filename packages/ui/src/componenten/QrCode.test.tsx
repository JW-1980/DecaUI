import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { QrCode, maakQrModules, qrPad } from "./QrCode";
import { controleerToegankelijkheid } from "../test/axe";

/** Een waarde die er moet zijn; anders faalt de test met een duidelijke melding. */
function moet<T>(waarde: T | null | undefined): T {
  if (waarde === null || waarde === undefined) throw new Error("Verwacht een waarde");
  return waarde;
}

describe("maakQrModules en qrPad", () => {
  it("maakt een vierkant raster met de zoekvierkanten in de hoeken", () => {
    const modules = moet(maakQrModules("VOORBEELD"));
    const n = modules.length;
    expect(modules.every((rij) => rij.length === n)).toBe(true);
    expect(moet(modules[0])[0]).toBe(true);
    expect(moet(modules[0])[n - 1]).toBe(true);
    expect(moet(modules[n - 1])[0]).toBe(true);
  });

  it("geeft verschillende rasters voor verschillende teksten", () => {
    expect(JSON.stringify(maakQrModules("aaaa"))).not.toBe(JSON.stringify(maakQrModules("bbbb")));
  });

  it("geeft null als de tekst niet in een QR-code past", () => {
    expect(maakQrModules("x".repeat(2332))).toBeNull();
    expect(maakQrModules("x".repeat(2331))).not.toBeNull();
  });

  it("zet aaneengesloten donkere modules om in één rechthoek per reeks", () => {
    expect(qrPad([[true, true, false, true], [false, false, false, false]])).toBe("M0 0h2v1h-2zM3 0h1v1h-1z");
    expect(qrPad([[false, false]])).toBe("");
  });
});

describe("QrCode", () => {
  it("heeft de beschrijvende naam en niet de waarde als naam", () => {
    render(<QrCode waarde="geheime-koppelcode-123" label="QR-code om het andere apparaat te koppelen" />);
    const afbeelding = screen.getByRole("img", { name: "QR-code om het andere apparaat te koppelen" });
    expect(afbeelding.getAttribute("aria-label")).not.toContain("geheime");
    expect(afbeelding.outerHTML).not.toContain("geheime-koppelcode");
  });

  it("zet er een witte stille zone van vier modules omheen en tekent zwart op wit", () => {
    const modules = moet(maakQrModules("VOORBEELD"));
    const { container } = render(<QrCode waarde="VOORBEELD" label="Code" />);
    const svg = moet(container.querySelector("svg"));
    const zijde = modules.length + 8;
    expect(svg.getAttribute("viewBox")).toBe(`-4 -4 ${zijde} ${zijde}`);
    const vlak = moet(svg.querySelector("rect"));
    expect(vlak.getAttribute("fill")).toBe("#ffffff");
    expect(vlak.getAttribute("x")).toBe("-4");
    expect(vlak.getAttribute("width")).toBe(String(zijde));
    expect(moet(svg.querySelector("path")).getAttribute("fill")).toBe("#000000");
    // Wit ook in het donkere thema: een vaste kleur, geen token dat meekleurt.
    expect(svg.getAttribute("class")).toMatch(/bg-white/);
  });

  it("volgt de grootte-prop en krimpt mee met de ruimte", () => {
    const { container, rerender } = render(<QrCode waarde="A" label="Code" />);
    expect(moet(container.querySelector("svg")).style.width).toBe("min(100%, 176px)");
    rerender(<QrCode waarde="A" label="Code" grootte={240} />);
    expect(moet(container.querySelector("svg")).style.width).toBe("min(100%, 240px)");
  });

  it("toont een melding in plaats van niets bij een te lange waarde", () => {
    const { container } = render(<QrCode waarde={"x".repeat(2332)} label="Code" />);
    expect(container.querySelector("svg")).toBeNull();
    expect(screen.getByRole("alert")).toHaveTextContent("te lang voor een QR-code");
  });

  it("is toegankelijk", async () => {
    const { container } = render(<QrCode waarde="VOORBEELD" label="QR-code om het andere apparaat te koppelen" />);
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });
});
