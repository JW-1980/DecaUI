/* eslint-disable @typescript-eslint/no-non-null-assertion -- vaste testgegevens */
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { deelDecimaal, naarGetal, somDecimaal, verschilDecimaal } from "./decimaal";
import { Grafiek, magBewegen } from "./Grafiek";
import { KleurKiezer } from "./KleurKiezer";
import type { GrafiekMotor } from "./laden";
import { bouwOptie, GRAFIEKSOORTEN_2D, GRAFIEKSOORTEN_3D, type GrafiekGegevens } from "./optie";
import { controleerToegankelijkheid } from "../test/axe";
import { contrast, genoegContrast, kleurVoor, STANDAARD_PALET } from "./palet";

const gegevens: GrafiekGegevens = {
  categorieen: ["jan", "feb", "mrt"],
  reeksen: [
    { sleutel: "omzet", naam: "Omzet", waarden: ["100.10", "200.20", "-50.05"] },
    { sleutel: "kosten", naam: "Kosten", waarden: ["40.00", "60.00", "10.00"] },
    { sleutel: "uren", naam: "Uren", waarden: ["1", "2", "3"] },
  ],
};

describe("decimaal (I1)", () => {
  it("telt exact op waar een float afwijkt", () => {
    expect(0.1 + 0.2).not.toBe(0.3);
    expect(somDecimaal(["0.1", "0.2"])).toBe("0.3000");
    expect(somDecimaal(["100.10", "200.20", "-50.05", null])).toBe("250.2500");
    expect(verschilDecimaal("10", "12.5")).toBe("-2.5000");
  });
  it("weigert een ongeldig bedrag in plaats van het te negeren", () => {
    expect(() => somDecimaal(["1.2.3"])).toThrow(/Ongeldig/);
  });
  it("deelt HALF_UP en geeft null bij noemer nul", () => {
    expect(deelDecimaal("1", "8", 2)).toBe("0.13"); // 0.125 → 0.13
    expect(deelDecimaal("-1", "8", 2)).toBe("-0.13");
    expect(deelDecimaal("1", "3", 2, 100n)).toBe("33.33");
    expect(deelDecimaal("1", "0")).toBeNull();
  });
  it("geeft een weergavegetal", () => {
    expect(naarGetal("-12.5")).toBe(-12.5);
    expect(naarGetal("x")).toBeNull();
  });
});

describe("palet", () => {
  it("heeft acht vaste tinten op vaste volgorde", () => {
    expect(STANDAARD_PALET).toHaveLength(8);
    expect(kleurVoor(0)).toBe("#2a78d6");
    expect(kleurVoor(8)).toBe(kleurVoor(0));
  });
  it("rekent contrast na", () => {
    expect(contrast("#000000", "#ffffff")).toBeCloseTo(21, 0);
    expect(genoegContrast("#2a78d6")).toBe(true);
    expect(genoegContrast("#eda100")).toBe(false);
  });
});

describe("bouwOptie", () => {
  it("levert voor elke soort een optie of een eerlijke null", () => {
    for (const soort of [...GRAFIEKSOORTEN_2D, ...GRAFIEKSOORTEN_3D]) {
      const optie = bouwOptie({ soort, gegevens, bewegen: false });
      expect(optie, soort).not.toBeNull();
      expect(optie!.animation).toBe(false);
    }
  });
  it("geeft een gekozen kleur aan de reeks, ook als de volgorde verandert", () => {
    const optie = bouwOptie({ soort: "staaf", gegevens: { ...gegevens, reeksen: [gegevens.reeksen[1]!, gegevens.reeksen[0]!] }, kleuren: { omzet: "#123456" }, bewegen: false })!;
    const series = optie.series as { id: string; itemStyle: { color: string } }[];
    expect(series.find((s) => s.id === "omzet")!.itemStyle.color).toBe("#123456");
    expect(series.find((s) => s.id === "kosten")!.itemStyle.color).toBe(kleurVoor(0));
  });
  it("rekent de waterval exact cumulatief", () => {
    const optie = bouwOptie({ soort: "waterval", gegevens, bewegen: false })!;
    const [basis, op, af] = optie.series as { data: (number | null)[] }[];
    expect(basis!.data).toEqual([0, 100.1, 250.25]);
    expect(op!.data).toEqual([100.1, 200.2, null]);
    expect(af!.data).toEqual([null, null, 50.05]);
  });
  it("tekent elke tooltip als tekst, nooit als HTML (XSS)", () => {
    const kwaad = "<img src=x onerror=alert(1)>";
    const g: GrafiekGegevens = { categorieen: [kwaad, "b"], reeksen: [{ sleutel: kwaad, naam: kwaad, waarden: ["1", "2"] }, { sleutel: "y", naam: "y", waarden: ["3", "4"] }, { sleutel: "z", naam: "z", waarden: ["5", "6"] }] };
    for (const soort of [...GRAFIEKSOORTEN_2D, ...GRAFIEKSOORTEN_3D]) {
      const optie = bouwOptie({ soort, gegevens: g, bewegen: false });
      expect((optie?.tooltip as { renderMode?: string } | undefined)?.renderMode, soort).toBe("richText");
    }
  });
  it("tekent spreiding zonder en bubbel met grootte", () => {
    const sp = bouwOptie({ soort: "scatter", gegevens, bewegen: false })! as { series: { data: { symbolSize: number }[] }[] };
    const bu = bouwOptie({ soort: "bubbel", gegevens, bewegen: false })! as { series: { data: { symbolSize: number }[] }[] };
    expect(new Set(sp.series[0]!.data.map((d) => d.symbolSize)).size).toBe(1);
    expect(new Set(bu.series[0]!.data.map((d) => d.symbolSize)).size).toBeGreaterThan(1);
  });
  it("weigert spreiding met één meting en een lege set", () => {
    expect(bouwOptie({ soort: "scatter", gegevens: { ...gegevens, reeksen: [gegevens.reeksen[0]!] }, bewegen: false })).toBeNull();
    expect(bouwOptie({ soort: "lijn", gegevens: { categorieen: [], reeksen: [] }, bewegen: false })).toBeNull();
  });
  it("draait 3D alleen rond als beweging mag", () => {
    const aan = bouwOptie({ soort: "staaf3d", gegevens, bewegen: true })! as { grid3D: { viewControl: { autoRotate: boolean } } };
    const uit = bouwOptie({ soort: "staaf3d", gegevens, bewegen: false })! as { grid3D: { viewControl: { autoRotate: boolean } } };
    expect(aan.grid3D.viewControl.autoRotate).toBe(true);
    expect(uit.grid3D.viewControl.autoRotate).toBe(false);
  });
});

function nepMotor() {
  const setOption = vi.fn();
  const motor: GrafiekMotor = { init: () => ({ setOption, resize: vi.fn(), dispose: vi.fn(), on: vi.fn() }) };
  return { motor, setOption };
}

describe("Grafiek", () => {
  afterEach(() => document.documentElement.classList.remove("animaties-uit"));

  it("tekent met de motor en toont de cijfers als tabel", async () => {
    const { motor, setOption } = nepMotor();
    render(<Grafiek soort="lijn" gegevens={gegevens} titel="Omzet per maand" motor={motor} beweging="bewegend" />);
    await waitFor(() => expect(setOption).toHaveBeenCalled());
    await userEvent.click(screen.getByRole("button", { name: "Cijfers als tabel" }));
    expect(screen.getByRole("table")).toHaveTextContent("100,10");
  });

  it("kiest de SVG-renderer voor 2D en canvas voor 3D", async () => {
    const instantie = () => ({ setOption: vi.fn(), resize: vi.fn(), dispose: vi.fn(), on: vi.fn() });
    const init2 = vi.fn((_el: HTMLElement, _thema?: string | null, _opties?: { renderer?: "canvas" | "svg" }) => {
      void _el;
      void _thema;
      void _opties;
      return instantie();
    });
    render(<Grafiek soort="lijn" gegevens={gegevens} titel="2D" motor={{ init: init2 }} />);
    await waitFor(() => expect(init2).toHaveBeenCalled());
    expect(init2.mock.calls[0]?.[2]).toEqual({ renderer: "svg" });
    cleanup();

    const init3 = vi.fn((_el: HTMLElement, _thema?: string | null, _opties?: { renderer?: "canvas" | "svg" }) => {
      void _el;
      void _thema;
      void _opties;
      return instantie();
    });
    render(<Grafiek soort="staaf3d" gegevens={gegevens} titel="3D" motor={{ init: init3 }} />);
    await waitFor(() => expect(init3).toHaveBeenCalled());
    expect(init3.mock.calls[0]?.[2]).toEqual({ renderer: "canvas" });
  });

  it("respecteert de klasse animaties-uit", async () => {
    document.documentElement.classList.add("animaties-uit");
    expect(magBewegen()).toBe(false);
    const { motor, setOption } = nepMotor();
    render(<Grafiek soort="staaf" gegevens={gegevens} titel="T" motor={motor} beweging="bewegend" />);
    await waitFor(() => expect(setOption).toHaveBeenCalled());
    expect((setOption.mock.calls[0]![0] as { animation: boolean }).animation).toBe(false);
  });

  it("meldt ongeschikte gegevens in het Nederlands", () => {
    render(<Grafiek soort="bubbel" gegevens={{ ...gegevens, reeksen: [gegevens.reeksen[0]!] }} titel="T" motor={nepMotor().motor} />);
    expect(screen.getByRole("status")).toHaveTextContent(/passen niet/);
  });
});

describe("Grafiek 3D", () => {
  it("toont bij 3D altijd een schakelaar naar 2D", async () => {
    const { motor, setOption } = nepMotor();
    render(<Grafiek soort="staaf3d" gegevens={gegevens} titel="T" motor={motor} />);
    await waitFor(() => expect(setOption).toHaveBeenCalled());
    expect((setOption.mock.lastCall![0] as { series: { type: string }[] }).series[0]!.type).toBe("bar3D");
    await userEvent.click(screen.getByRole("switch", { name: /In 2D tonen/ }));
    await waitFor(() => expect((setOption.mock.lastCall![0] as { series: { type: string }[] }).series[0]!.type).toBe("bar"));
  });
  it("volgt prefers-reduced-motion (RAP-3-R)", () => {
    const oud = window.matchMedia;
    window.matchMedia = ((q: string) => ({ matches: q.includes("reduce"), addEventListener() {}, removeEventListener() {} })) as unknown as typeof window.matchMedia;
    expect(magBewegen()).toBe(false);
    window.matchMedia = (() => ({ matches: false, addEventListener() {}, removeEventListener() {} })) as unknown as typeof window.matchMedia;
    expect(magBewegen()).toBe(true);
    window.matchMedia = oud;
  });
});

describe("KleurKiezer", () => {
  it("bewaart een gekozen kleur en zet hem terug naar standaard", async () => {
    const onWijzig = vi.fn();
    const { rerender } = render(<KleurKiezer items={[{ sleutel: "omzet", naam: "Omzet" }]} kleuren={{}} onWijzig={onWijzig} />);
    expect(screen.getByLabelText("Kleur van Omzet")).toHaveValue("#2a78d6");
    rerender(<KleurKiezer items={[{ sleutel: "omzet", naam: "Omzet" }]} kleuren={{ omzet: "#eeeeee" }} onWijzig={onWijzig} />);
    expect(screen.getByRole("note")).toHaveTextContent("Weinig contrast");
    await userEvent.click(screen.getByRole("button", { name: "Standaard" }));
    expect(onWijzig).toHaveBeenCalledWith({});
  });

  it("ververst de themaswatches bij een themawijziging", async () => {
    const root = document.documentElement;
    root.style.setProperty("--color-primary", "#112233");
    root.style.setProperty("--color-secondary", "#223344");
    root.style.setProperty("--color-tertiary", "#334455");
    const { unmount } = render(<KleurKiezer items={[{ sleutel: "omzet", naam: "Omzet" }]} kleuren={{}} onWijzig={() => {}} thema />);
    try {
      expect(screen.getByRole("button", { name: "Kies #112233 voor Omzet" })).toBeInTheDocument();
      root.style.setProperty("--color-primary", "#445566");
      root.dataset.theme = "test";
      await waitFor(() => expect(screen.getByRole("button", { name: "Kies #445566 voor Omzet" })).toBeInTheDocument());
    } finally {
      unmount();
      root.removeAttribute("data-theme");
      root.style.removeProperty("--color-primary");
      root.style.removeProperty("--color-secondary");
      root.style.removeProperty("--color-tertiary");
    }
  });
});

describe("band (LIQ90-BAND)", () => {
  const prognose: GrafiekGegevens = {
    categorieen: ["1", "2", "3"],
    reeksen: [
      { sleutel: "verwacht", naam: "Verwacht", waarden: ["100.00", "80.00", null] },
      { sleutel: "voorzichtig", naam: "Voorzichtig", waarden: ["100.00", "50.00", "20.00"] },
    ],
  };
  it("tekent een gevuld vlak tussen de twee reeksen, met de laagste als onderkant", () => {
    const optie = bouwOptie({ soort: "lijn", gegevens: prognose, bewegen: false, band: { van: "verwacht", tot: "voorzichtig", naam: "Bandbreedte" } })!;
    const series = optie.series as Record<string, unknown>[];
    expect(series).toHaveLength(4);
    const onder = series.find((s) => s.id === "__band-onder")!;
    const vlak = series.find((s) => s.id === "__band")!;
    expect(onder.data).toEqual([100, 50, null]);
    expect(vlak.data).toEqual([0, 30, null]);
    expect(vlak.areaStyle).toBeTruthy();
    expect(onder.areaStyle).toBeUndefined();
    expect(onder.stack).toBe(vlak.stack);
    // De grenzen blijven gewone lijnen.
    expect(series.filter((s) => s.id === "verwacht" || s.id === "voorzichtig")).toHaveLength(2);
    expect((optie.legend as { data: string[] }).data).toEqual(["Verwacht", "Voorzichtig", "Bandbreedte"]);
  });
  it("geen band bij een onbekende sleutel of een staafgrafiek", () => {
    const onbekend = bouwOptie({ soort: "lijn", gegevens: prognose, bewegen: false, band: { van: "x", tot: "voorzichtig", naam: "B" } })!;
    expect((onbekend.series as unknown[]).length).toBe(2);
    const staaf = bouwOptie({ soort: "staaf", gegevens: prognose, bewegen: false, band: { van: "verwacht", tot: "voorzichtig", naam: "B" } })!;
    expect((staaf.series as unknown[]).length).toBe(2);
  });
  it("de tabel toont alleen de echte reeksen, niet de hulpreeksen", async () => {
    const inst = { setOption: vi.fn(), on: vi.fn(), resize: vi.fn(), dispose: vi.fn() };
    const motor = { init: () => inst } as unknown as GrafiekMotor;
    render(<Grafiek soort="lijn" gegevens={prognose} titel="Prognose" band={{ van: "verwacht", tot: "voorzichtig", naam: "Bandbreedte" }} motor={motor} />);
    await waitFor(() => expect(inst.setOption).toHaveBeenCalled());
    const series = (inst.setOption.mock.calls[0]![0] as { series: { id: string }[] }).series.map((s) => s.id);
    expect(series).toContain("__band");
    await userEvent.click(screen.getByRole("button", { name: "Cijfers als tabel" }));
    const koppen = screen.getAllByRole("columnheader").map((h) => h.textContent);
    expect(koppen).toEqual(["", "Verwacht", "Voorzichtig"]);
  });
  it("is toegankelijk met de band en de open tabel (axe)", async () => {
    const inst = { setOption: vi.fn(), on: vi.fn(), resize: vi.fn(), dispose: vi.fn() };
    const { container } = render(<Grafiek soort="lijn" gegevens={prognose} titel="Prognose" band={{ van: "verwacht", tot: "voorzichtig", naam: "Bandbreedte" }} motor={{ init: () => inst } as unknown as GrafiekMotor} />);
    await waitFor(() => expect(inst.setOption).toHaveBeenCalled());
    await userEvent.click(screen.getByRole("button", { name: "Cijfers als tabel" }));
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });
});
