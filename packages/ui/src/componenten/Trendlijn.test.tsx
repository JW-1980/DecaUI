import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Trendlijn } from "../index";
import { controleerToegankelijkheid } from "../test/axe";

const PUNTEN = [
  { label: "jan", waarde: "420.00", tekst: "€ 420,00" },
  { label: "feb", waarde: "610.50", tekst: "€ 610,50" },
  { label: "mrt", waarde: "380.00", tekst: "€ 380,00" },
  { label: "apr", waarde: "1180.00", tekst: "€ 1.180,00" },
];

describe("Trendlijn", () => {
  it("geeft elke waarde als tabel voor schermlezers; de tekening zelf is aria-hidden", () => {
    const { container } = render(<Trendlijn punten={PUNTEN} titel="Resultaat per maand" />);
    const tabel = screen.getByRole("table", { name: "Resultaat per maand" });
    expect(within(tabel).getByRole("row", { name: /apr.*€ 1\.180,00/ })).toBeInTheDocument();
    expect(container.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
  });

  it("zet een hoger punt hoger in de tekening dan een lager punt, ook als het verloop negatief is", () => {
    const { container } = render(<Trendlijn punten={[{ label: "a", waarde: "-50.00", tekst: "-50" }, { label: "b", waarde: "-10.00", tekst: "-10" }]} titel="t" />);
    const d = container.querySelectorAll("path")[1]?.getAttribute("d") ?? "";
    const eerste = Number(/^M[\d.]+ ([\d.]+)/.exec(d)?.[1]);
    const laatste = Number(/ ([\d.]+)$/.exec(d)?.[1]);
    expect(eerste).toBeGreaterThan(laatste); // y neemt naar beneden toe: de lagere waarde staat lager
  });

  it("tekent een vlakke reeks als rechte lijn zonder NaN", () => {
    const { container } = render(<Trendlijn punten={[{ label: "a", waarde: "5.00", tekst: "5" }, { label: "b", waarde: "5.00", tekst: "5" }, { label: "c", waarde: "5.00", tekst: "5" }]} titel="t" />);
    expect(container.innerHTML).not.toMatch(/NaN|Infinity/);
    // Een lijn zonder hoogte krijgt geen gradiënt of filter in objectBoundingBox-eenheden: die rendert dan niet.
    expect(container.querySelector("linearGradient")?.getAttribute("gradientUnits")).toBe("userSpaceOnUse");
    expect(container.querySelector("filter")?.getAttribute("filterUnits")).toBe("userSpaceOnUse");
  });

  it("toont niets bij minder dan twee punten of een ongeldige waarde, in plaats van een verzonnen lijn", () => {
    expect(render(<Trendlijn punten={[PUNTEN[0] as (typeof PUNTEN)[number]]} titel="t" />).container.firstChild).toBeNull();
    expect(render(<Trendlijn punten={[PUNTEN[0] as (typeof PUNTEN)[number], { label: "x", waarde: "n.v.t.", tekst: "?" }]} titel="t" />).container.firstChild).toBeNull();
  });

  it("is toegankelijk", async () => {
    const { container } = render(<Trendlijn punten={PUNTEN} titel="Resultaat per maand" />);
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });
});
