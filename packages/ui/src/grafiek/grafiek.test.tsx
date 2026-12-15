/* eslint-disable @typescript-eslint/no-non-null-assertion -- vaste testgegevens */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { act, cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { deelDecimaal, naarGetal, somDecimaal, verschilDecimaal } from "./decimaal";
import { Grafiek, magBewegen, TWEE_D_VOOR } from "./Grafiek";
import { KleurKiezer } from "./KleurKiezer";
import type { GrafiekMotor } from "./laden";
import { bouwOptie, GRAFIEKSOORTEN_2D, GRAFIEKSOORTEN_3D, type GrafiekGegevens, type GrafiekSoort3D } from "./optie";
import { controleerToegankelijkheid } from "../test/axe";
import {
  AFDRUK_GRAFIEK_THEMA,
  AFDRUK_PALET,
  AFDRUK_VULLINGEN,
  afdrukOmtrek,
  afdrukVulling,
  contrast,
  contrastAdvies,
  DONKER_PALET,
  genoegContrast,
  kleurVoor,
  leesGrafiekThema,
  STANDAARD_PALET,
} from "./palet";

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
  it("rekent contrast na en haalt minimaal 3:1 op lichte en donkere kaartvlakken", () => {
    expect(contrast("#000000", "#ffffff")).toBeCloseTo(21, 0);
    expect(genoegContrast("#2a78d6")).toBe(true);
    expect(genoegContrast("#eda100")).toBe(false);
    const lichteVlakken = ["#ffffff", "#fffefb", "#fbf9f4", "#f4efe6"];
    for (const vlak of lichteVlakken) {
      for (const tint of STANDAARD_PALET) {
        expect(contrast(tint, vlak), `${tint} op ${vlak}`).toBeGreaterThanOrEqual(3);
      }
    }
    const donkereVlakken = ["#000000", "#121738", "#111d38", "#121a30"];
    for (const vlak of donkereVlakken) {
      for (const tint of DONKER_PALET) {
        expect(contrast(tint, vlak), `${tint} op ${vlak}`).toBeGreaterThanOrEqual(3);
      }
    }
    // Licht maken op donkere vlakken en donker maken op lichte vlakken.
    expect(contrast(contrastAdvies("#000000", "#000000")!, "#000000")).toBeGreaterThanOrEqual(3);
    expect(contrast(contrastAdvies("#eeeeee", "#ffffff")!, "#ffffff")).toBeGreaterThanOrEqual(3);
  });

  it("definieert AFDRUK_GRAFIEK_THEMA licht en afdrukveilig met ≥ 3:1 contrast", () => {
    expect(AFDRUK_GRAFIEK_THEMA.donker).toBe(false);
    expect(AFDRUK_GRAFIEK_THEMA.afdruk).toBe(true);
    expect(AFDRUK_GRAFIEK_THEMA.vlak).toBe("#ffffff");
    expect(AFDRUK_GRAFIEK_THEMA.palet).toBe(AFDRUK_PALET);
    expect(contrast(AFDRUK_GRAFIEK_THEMA.tekst, AFDRUK_GRAFIEK_THEMA.vlak)).toBeGreaterThanOrEqual(15);
    expect(contrast(AFDRUK_GRAFIEK_THEMA.primair, AFDRUK_GRAFIEK_THEMA.vlak)).toBeGreaterThanOrEqual(3);
    for (const tint of AFDRUK_GRAFIEK_THEMA.palet) {
      expect(contrast(tint, AFDRUK_GRAFIEK_THEMA.vlak), `${tint} op ${AFDRUK_GRAFIEK_THEMA.vlak}`).toBeGreaterThanOrEqual(3);
    }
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
  it("formatteert de y-as met eenheid euro als Nederlandse valuta en begrenst staafbreedte", () => {
    const optie = bouwOptie({ soort: "staaf", gegevens, eenheid: "euro", bewegen: false })! as {
      yAxis: { axisLabel: { formatter?: (v: number) => string } };
      series: { barMaxWidth?: number }[];
    };
    const fmt = optie.yAxis.axisLabel.formatter!;
    expect(fmt(1800)).toBe("€\u00a01.800");
    expect(fmt(-500)).toBe("−\u00a0€\u00a0500");
    expect(fmt(0)).toBe("€\u00a00");
    expect(optie.series[0]!.barMaxWidth).toBe(36);
  });

  it("geeft opgeloste vlak-, tekst-, rand- en schaaltokens door aan alle 21 grafieksoorten", () => {
    const donkerThema = {
      vlak: "#121a30",
      tekst: "#eef0fb",
      tekstZwak: "#c5cae3",
      rand: "#8d93b0",
      rasterlijn: "#2b3256",
      primair: "#58a6ff",
      donker: true,
      palet: DONKER_PALET,
      reeksRamp: ["#294870", "#58a6ff", "#c7ddff"] as const,
      themaSwatches: DONKER_PALET,
    };
    const positief: GrafiekGegevens = {
      categorieen: ["Utrecht", "Zwolle", "Breda"],
      reeksen: [
        { sleutel: "omzet", naam: "Omzet", waarden: ["100.10", "200.20", "50.05"] },
        { sleutel: "kosten", naam: "Kosten", waarden: ["40.00", "60.00", "10.00"] },
        { sleutel: "uren", naam: "Uren", waarden: ["1", "2", "3"] },
      ],
    };
    for (const soort of [...GRAFIEKSOORTEN_2D, ...GRAFIEKSOORTEN_3D]) {
      const optie = bouwOptie({ soort, gegevens: positief, bewegen: false, zoom: true, thema: donkerThema })!;
      expect(optie, soort).not.toBeNull();
      expect((optie.textStyle as { color: string }).color, soort).toBe("#eef0fb");
      const tip = optie.tooltip as { backgroundColor: string; borderColor: string; textStyle: { color: string }; renderMode: string };
      expect(tip.backgroundColor, soort).toBe("#121a30");
      expect(tip.borderColor, soort).toBe("#8d93b0");
      expect(tip.textStyle.color, soort).toBe("#eef0fb");
      expect(tip.renderMode, soort).toBe("richText");
    }
    const heatmap = bouwOptie({ soort: "heatmap", gegevens: positief, bewegen: false, thema: donkerThema })!;
    expect((heatmap.visualMap as { inRange: { color: string[] } }).inRange.color).toEqual(["#294870", "#58a6ff", "#c7ddff"]);
    const cirkel = bouwOptie({ soort: "cirkel", gegevens: positief, bewegen: false, thema: donkerThema })!;
    expect(((cirkel.series as { itemStyle: { borderColor: string } }[])[0])!.itemStyle.borderColor).toBe("#121a30");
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
    const tabel = screen.getByRole("table", { name: "Omzet per maand" });
    expect(tabel.parentElement).toHaveClass("sr-only");
    await userEvent.click(screen.getByRole("button", { name: "Cijfers als tabel" }));
    expect(tabel.parentElement).toHaveClass("overflow-x-auto");
    expect(tabel).toHaveTextContent("100,10");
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

  it("tekent bij een onvolledig slottijdvak een gestippeld eindsegment en annoteert de slotrij in de tabel", async () => {
    const lopend: GrafiekGegevens = {
      categorieen: ["nov", "dec", "jan"],
      reeksen: [{ sleutel: "resultaat", naam: "Resultaat per maand", waarden: ["420.00", "610.50", "840.00"] }],
      onvolledigSlot: "t/m 16 jan (lopend)",
    };
    const optie = bouwOptie({ soort: "lijn", gegevens: lopend, eenheid: "euro", bewegen: false })! as {
      xAxis: { data: string[] };
      series: { id: string; lineStyle?: { type?: string }; symbol?: string }[];
    };
    expect(optie.xAxis.data).toEqual(["nov", "dec", "jan"]);
    const gestippeld = optie.series.find((s) => s.id === "resultaat__onvolledig");
    expect(gestippeld?.lineStyle?.type).toBe("dashed");
    expect(gestippeld?.symbol).toBe("emptyCircle");

    const { container } = render(<Grafiek soort="lijn" gegevens={lopend} titel="Resultaat per maand" motor={nepMotor().motor} />);
    expect(container.querySelector("[data-trendlijn-onvolledig]")).not.toBeNull();
    expect(container.querySelector("[data-trendlijn-lopend]")?.textContent).toBe("t/m 16 jan (lopend)");
    const tabel = screen.getByRole("table", { name: "Resultaat per maand" });
    expect(screen.getByRole("rowheader", { name: "jan (t/m 16 jan (lopend))" })).toBeInTheDocument();
    expect(tabel).toHaveTextContent("840,00");
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });

  it("tekent een markering (bijv. start boekjaar) als verticale lijn en noemt haar voor schermlezers", () => {
    const metStart: GrafiekGegevens = {
      categorieen: ["mei", "jun", "jul", "aug"],
      reeksen: [{ sleutel: "resultaat", naam: "Resultaat per maand", waarden: ["1.00", "2.00", "3.00", "4.00"] }],
      markering: { categorieIndex: 2, label: "Start boekjaar" },
    };
    const optie = bouwOptie({ soort: "lijn", gegevens: metStart, eenheid: "euro", bewegen: false })! as {
      series: { markLine?: { data: { xAxis: number }[]; label: { formatter: string } } }[];
    };
    expect(optie.series[0]?.markLine?.data).toEqual([{ xAxis: 2 }]);
    expect(optie.series[0]?.markLine?.label.formatter).toBe("Start boekjaar");
    const zonder = bouwOptie({ soort: "lijn", gegevens: { ...metStart, markering: { categorieIndex: 9, label: "X" } }, eenheid: "euro", bewegen: false })! as {
      series: { markLine?: unknown }[];
    };
    expect(zonder.series[0]?.markLine).toBeUndefined();
    const { container } = render(<Grafiek soort="lijn" gegevens={metStart} titel="Resultaat per maand" motor={nepMotor().motor} />);
    expect(container.querySelector("[data-grafiek-markering]")?.textContent).toBe("Start boekjaar: jul");
    expect(container.querySelector("tr[data-markering]")?.textContent).toContain("jul");
  });

  it("roept onKies aan met Tab en Enter via de 44px-actieknop in Cijfers als tabel", async () => {
    const onKies = vi.fn();
    const { container } = render(<Grafiek soort="staaf" gegevens={gegevens} titel="Omzet per maand" motor={nepMotor().motor} onKies={onKies} />);
    await userEvent.click(screen.getByRole("button", { name: "Cijfers als tabel" }));
    const knop = screen.getByRole("button", { name: "Bronregels jan" });
    expect(knop).toHaveClass("min-h-11", "min-w-11");
    knop.focus();
    await userEvent.keyboard("{Enter}");
    expect(onKies).toHaveBeenCalledWith("jan");
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });

  it("werkt thema en nadrukReeks bij via setOption zonder de ECharts-instantie te hermonteren", async () => {
    const setOption = vi.fn();
    const dispose = vi.fn();
    const init = vi.fn(() => ({ setOption, resize: vi.fn(), dispose, on: vi.fn() }));
    const root = document.documentElement;
    const { rerender, unmount } = render(
      <Grafiek soort="lijn" gegevens={gegevens} titel="Scenario" nadrukReeks="omzet" zoom motor={{ init }} />,
    );
    try {
      await waitFor(() => expect(init).toHaveBeenCalledTimes(1));
      expect(dispose).not.toHaveBeenCalled();
      rerender(<Grafiek soort="lijn" gegevens={gegevens} titel="Scenario" nadrukReeks="kosten" zoom motor={{ init }} />);
      await waitFor(() => expect(setOption).toHaveBeenCalledTimes(2));
      expect(init).toHaveBeenCalledTimes(1);
      expect(dispose).not.toHaveBeenCalled();

      root.style.setProperty("--color-surface-container-lowest", "#000000");
      root.style.setProperty("--color-on-surface", "#ffffff");
      root.dataset.theme = "high-contrast";
      await waitFor(() => expect(leesGrafiekThema().vlak).toBe("#000000"));
      await waitFor(() => expect(setOption.mock.calls.length).toBeGreaterThanOrEqual(3));
      expect(init).toHaveBeenCalledTimes(1);
      expect(dispose).not.toHaveBeenCalled();
    } finally {
      unmount();
      root.removeAttribute("data-theme");
      root.style.removeProperty("--color-surface-container-lowest");
      root.style.removeProperty("--color-on-surface");
    }
  });

  it("exporteert grafiekgegevens als CSV met Nederlandse decimaalkomma, puntkomma en UTF-8 BOM", async () => {
    const blobs: Blob[] = [];
    const maakUrl = vi.spyOn(URL, "createObjectURL").mockImplementation((b) => {
      blobs.push(b as Blob);
      return "blob:grafiek-csv";
    });
    const trekIn = vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => undefined);
    const klik = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => undefined);
    try {
      render(<Grafiek soort="staaf" gegevens={gegevens} titel="Omzet per maand" motor={nepMotor().motor} exporteren />);
      await userEvent.click(screen.getByRole("button", { name: "Bewaar cijfers als CSV" }));
      expect(maakUrl).toHaveBeenCalledTimes(1);
      expect(klik).toHaveBeenCalledTimes(1);
      const tekst = await blobs[0]!.text();
      // Blob.text() strips UTF-8 BOM in some runtimes; check raw bytes for BOM EF BB BF.
      const bytes = new Uint8Array(await blobs[0]!.arrayBuffer());
      expect(Array.from(bytes.slice(0, 3))).toEqual([0xef, 0xbb, 0xbf]);
      const regels = tekst.replace(/^\uFEFF/, "").split("\r\n");
      expect(regels[0]).toBe("Categorie;Omzet;Kosten;Uren");
      expect(regels[1]).toBe("jan;100,10;40,00;1");
      expect(regels[2]).toBe("feb;200,20;60,00;2");
      expect(regels[3]).toBe("mrt;-50,05;10,00;3");
    } finally {
      maakUrl.mockRestore();
      trekIn.mockRestore();
      klik.mockRestore();
    }
  });

  it("rasteriseert 2D SVG-export naar een 2x PNG met de actieve vlakkleur zonder blob-URL", async () => {
    const svgDataUrl = "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3C%2Fsvg%3E";
    const getDataURL = vi.fn(() => svgDataUrl);
    const init = vi.fn(() => ({ setOption: vi.fn(), resize: vi.fn(), dispose: vi.fn(), on: vi.fn(), getDataURL }));
    const motor: GrafiekMotor = { init };

    const maakUrl = vi.spyOn(URL, "createObjectURL");
    const gedownload: { href: string; download: string }[] = [];
    const klik = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (this: HTMLAnchorElement) {
      gedownload.push({ href: this.href, download: this.download });
    });

    const fillRect = vi.fn();
    const drawImage = vi.fn();
    const mockCtx = { fillStyle: "", fillRect, drawImage } as unknown as CanvasRenderingContext2D;
    const getContext = vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(mockCtx);
    const toDataURL = vi.spyOn(HTMLCanvasElement.prototype, "toDataURL").mockReturnValue("data:image/png;base64,2xpngdata");

    const geladenBronnen: string[] = [];
    const oudeImage = globalThis.Image;
    class NepImage {
      naturalWidth = 400;
      naturalHeight = 250;
      onload: (() => void) | null = null;
      onerror: (() => void) | null = null;
      set src(waarde: string) {
        geladenBronnen.push(waarde);
        this.onload?.();
      }
    }
    globalThis.Image = NepImage as unknown as typeof Image;

    try {
      render(<Grafiek soort="staaf" gegevens={gegevens} titel="Omzet per maand" motor={motor} exporteren />);
      const knop = screen.getByRole("button", { name: "Bewaar als PNG" });
      await waitFor(() => expect(knop).toBeEnabled());
      await userEvent.click(knop);

      expect(init).toHaveBeenCalledTimes(1);
      expect(getDataURL).toHaveBeenCalledWith({ type: "png", pixelRatio: 2, backgroundColor: "#ffffff" });
      expect(maakUrl).not.toHaveBeenCalled();
      expect(geladenBronnen).toEqual([svgDataUrl]);
      expect(getContext).toHaveBeenCalledWith("2d");
      expect(mockCtx.fillStyle).toBe("#ffffff");
      expect(fillRect).toHaveBeenCalledWith(0, 0, 800, 500);
      expect(drawImage).toHaveBeenCalledWith(expect.any(NepImage), 0, 0, 800, 500);
      expect(toDataURL).toHaveBeenCalledWith("image/png");
      expect(gedownload).toEqual([{ href: "data:image/png;base64,2xpngdata", download: "Omzet per maand.png" }]);
    } finally {
      globalThis.Image = oudeImage;
      maakUrl.mockRestore();
      klik.mockRestore();
      getContext.mockRestore();
      toDataURL.mockRestore();
    }
  });

  it("valt terug op de containerafmetingen als een SVG geen intrinsieke afmetingen heeft", async () => {
    const svgDataUrl = "data:image/svg+xml;charset=UTF-8,%3Csvg%3E%3C%2Fsvg%3E";
    const getDataURL = vi.fn(() => svgDataUrl);
    const motor: GrafiekMotor = {
      init: () => ({ setOption: vi.fn(), resize: vi.fn(), dispose: vi.fn(), on: vi.fn(), getDataURL }),
    };

    const fillRect = vi.fn();
    const drawImage = vi.fn();
    const mockCtx = { fillStyle: "", fillRect, drawImage } as unknown as CanvasRenderingContext2D;
    const getContext = vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(mockCtx);
    const toDataURL = vi.spyOn(HTMLCanvasElement.prototype, "toDataURL").mockReturnValue("data:image/png;base64,fallbackpng");
    const klik = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => undefined);

    const oudeImage = globalThis.Image;
    class LegeAfmetingImage {
      naturalWidth = 0;
      naturalHeight = 0;
      onload: (() => void) | null = null;
      onerror: (() => void) | null = null;
      set src(_waarde: string) {
        void _waarde;
        this.onload?.();
      }
    }
    globalThis.Image = LegeAfmetingImage as unknown as typeof Image;

    try {
      const { container } = render(<Grafiek soort="lijn" gegevens={gegevens} titel="Fallback" motor={motor} exporteren />);
      const vlakEl = container.querySelector("[data-vector-grafiek='echarts']") as HTMLElement;
      Object.defineProperty(vlakEl, "clientWidth", { value: 320, configurable: true });
      Object.defineProperty(vlakEl, "clientHeight", { value: 180, configurable: true });

      const knop = screen.getByRole("button", { name: "Bewaar als PNG" });
      await waitFor(() => expect(knop).toBeEnabled());
      await userEvent.click(knop);

      expect(fillRect).toHaveBeenCalledWith(0, 0, 640, 360);
      expect(drawImage).toHaveBeenCalledWith(expect.any(LegeAfmetingImage), 0, 0, 640, 360);
      expect(klik).toHaveBeenCalledTimes(1);
    } finally {
      globalThis.Image = oudeImage;
      getContext.mockRestore();
      toDataURL.mockRestore();
      klik.mockRestore();
    }
  });

  it("exporteert in donkere thema's offscreen in afdrukveilig licht thema zonder de zichtbare grafiek te wijzigen", async () => {
    const root = document.documentElement;
    root.style.setProperty("--color-surface-container-lowest", "#121a30");
    root.style.setProperty("--color-on-surface", "#eef0fb");
    root.dataset.theme = "dark";

    const liveSetOption = vi.fn();
    const liveGetDataURL = vi.fn(() => "data:image/png;base64,niet-gebruiken");
    const liveDispose = vi.fn();

    const offscreenSetOption = vi.fn();
    const offscreenSvg = "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3C%2Fsvg%3E";
    const offscreenGetDataURL = vi.fn(() => offscreenSvg);
    const offscreenDispose = vi.fn();

    const containers: HTMLElement[] = [];
    const init = vi.fn((el: HTMLElement, _thema?: string | null, _opties?: { renderer?: "canvas" | "svg" }) => {
      void _thema;
      void _opties;
      containers.push(el);
      if (containers.length === 1) {
        return { setOption: liveSetOption, resize: vi.fn(), dispose: liveDispose, on: vi.fn(), getDataURL: liveGetDataURL };
      }
      return { setOption: offscreenSetOption, resize: vi.fn(), dispose: offscreenDispose, on: vi.fn(), getDataURL: offscreenGetDataURL };
    });

    const gedownload: { href: string; download: string }[] = [];
    const klik = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (this: HTMLAnchorElement) {
      gedownload.push({ href: this.href, download: this.download });
    });
    const fillRect = vi.fn();
    const drawImage = vi.fn();
    const mockCtx = { fillStyle: "", fillRect, drawImage } as unknown as CanvasRenderingContext2D;
    const getContext = vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(mockCtx);
    const toDataURL = vi.spyOn(HTMLCanvasElement.prototype, "toDataURL").mockReturnValue("data:image/png;base64,lichtepng");

    const oudeImage = globalThis.Image;
    class NepImage {
      naturalWidth = 500;
      naturalHeight = 320;
      onload: (() => void) | null = null;
      onerror: (() => void) | null = null;
      set src(_waarde: string) {
        void _waarde;
        this.onload?.();
      }
    }
    globalThis.Image = NepImage as unknown as typeof Image;

    const { container, unmount } = render(
      <Grafiek soort="lijn" gegevens={gegevens} titel="Donkere lijn" motor={{ init }} zoom exporteren />,
    );
    try {
      await waitFor(() => expect(leesGrafiekThema().vlak).toBe("#121a30"));
      const vlakEl = container.querySelector("[data-vector-grafiek='echarts']") as HTMLElement;
      Object.defineProperty(vlakEl, "clientWidth", { value: 500, configurable: true });
      Object.defineProperty(vlakEl, "clientHeight", { value: 320, configurable: true });

      const knop = screen.getByRole("button", { name: "Bewaar als PNG" });
      await waitFor(() => expect(knop).toBeEnabled());
      const liveCallsVoorExport = liveSetOption.mock.calls.length;

      await userEvent.click(knop);

      expect(init).toHaveBeenCalledTimes(2);
      expect(init.mock.calls[1]?.[2]).toEqual({ renderer: "svg" });
      // Live instantie blijft volledig onaangeroerd (geen flits, behoud zoom).
      expect(liveSetOption).toHaveBeenCalledTimes(liveCallsVoorExport);
      expect(liveGetDataURL).not.toHaveBeenCalled();

      // Offscreen container kreeg exact de afmetingen van vlak.current en is opgeruimd uit de DOM.
      const offscreenEl = containers[1]!;
      expect(offscreenEl.style.width).toBe("500px");
      expect(offscreenEl.style.height).toBe("320px");
      expect(offscreenEl.isConnected).toBe(false);
      expect(offscreenDispose).toHaveBeenCalledTimes(1);

      // Offscreen optie gebruikt het afdrukveilige lichte thema zonder animatie en zonder zoom.
      const exportOptie = offscreenSetOption.mock.calls[0]?.[0] as {
        animation: boolean;
        dataZoom?: unknown;
        textStyle: { color: string };
        xAxis: { axisLabel: { color: string }; axisLine: { lineStyle: { color: string } } };
        yAxis: { axisLabel: { color: string }; splitLine: { lineStyle: { color: string } } };
        legend: { textStyle: { color: string } };
      };
      expect(exportOptie.animation).toBe(false);
      expect(exportOptie.dataZoom).toBeUndefined();
      expect(exportOptie.textStyle.color).toBe(AFDRUK_GRAFIEK_THEMA.tekst);
      expect(exportOptie.xAxis.axisLabel.color).toBe(AFDRUK_GRAFIEK_THEMA.tekst);
      expect(exportOptie.xAxis.axisLine.lineStyle.color).toBe(AFDRUK_GRAFIEK_THEMA.rand);
      expect(exportOptie.yAxis.axisLabel.color).toBe(AFDRUK_GRAFIEK_THEMA.tekst);
      expect(exportOptie.yAxis.splitLine.lineStyle.color).toBe(AFDRUK_GRAFIEK_THEMA.rasterlijn);
      expect(exportOptie.legend.textStyle.color).toBe(AFDRUK_GRAFIEK_THEMA.tekst);

      expect(offscreenGetDataURL).toHaveBeenCalledWith({
        type: "png",
        pixelRatio: 2,
        backgroundColor: AFDRUK_GRAFIEK_THEMA.vlak,
      });
      expect(mockCtx.fillStyle).toBe(AFDRUK_GRAFIEK_THEMA.vlak);
      expect(fillRect).toHaveBeenCalledWith(0, 0, 1000, 640);
      expect(gedownload).toEqual([{ href: "data:image/png;base64,lichtepng", download: "Donkere lijn.png" }]);
    } finally {
      unmount();
      globalThis.Image = oudeImage;
      klik.mockRestore();
      getContext.mockRestore();
      toDataURL.mockRestore();
      root.removeAttribute("data-theme");
      root.style.removeProperty("--color-surface-container-lowest");
      root.style.removeProperty("--color-on-surface");
    }
  });

  it("verdonkert felle maatwerkkleuren via contrastAdvies bij donkere PNG-export zonder het scherm te wijzigen", async () => {
    const root = document.documentElement;
    root.style.setProperty("--color-surface-container-lowest", "#000000");
    root.style.setProperty("--color-on-surface", "#ffffff");
    root.dataset.theme = "high-contrast";

    const liveSetOption = vi.fn();
    const offscreenSetOption = vi.fn();
    const offscreenDispose = vi.fn();
    let teller = 0;
    const init = vi.fn(() => {
      teller += 1;
      if (teller === 1) {
        return { setOption: liveSetOption, resize: vi.fn(), dispose: vi.fn(), on: vi.fn(), getDataURL: vi.fn() };
      }
      return {
        setOption: offscreenSetOption,
        resize: vi.fn(),
        dispose: offscreenDispose,
        on: vi.fn(),
        getDataURL: vi.fn(() => "data:image/png;base64,contrastpng"),
      };
    });

    const klik = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => undefined);
    const { unmount } = render(
      <Grafiek
        soort="staaf"
        gegevens={gegevens}
        titel="Hoog contrast"
        kleuren={{ omzet: "#ffff00", kosten: "#123456" }}
        motor={{ init }}
        exporteren
      />,
    );
    try {
      await waitFor(() => expect(leesGrafiekThema().vlak).toBe("#000000"));
      const knop = screen.getByRole("button", { name: "Bewaar als PNG" });
      await waitFor(() => expect(knop).toBeEnabled());

      // Op het donkere scherm blijft #ffff00 ongewijzigd.
      const schermSeries = (liveSetOption.mock.lastCall?.[0] as { series: { id: string; itemStyle: { color: string } }[] }).series;
      expect(schermSeries.find((s) => s.id === "omzet")?.itemStyle.color).toBe("#ffff00");

      await userEvent.click(knop);

      const exportSeries = (offscreenSetOption.mock.calls[0]?.[0] as { series: { id: string; itemStyle: { color: string } }[] }).series;
      const omzetExportKleur = exportSeries.find((s) => s.id === "omzet")!.itemStyle.color;
      const kostenExportKleur = exportSeries.find((s) => s.id === "kosten")!.itemStyle.color;
      expect(omzetExportKleur).not.toBe("#ffff00");
      expect(contrast(omzetExportKleur, AFDRUK_GRAFIEK_THEMA.vlak)).toBeGreaterThanOrEqual(3);
      expect(kostenExportKleur).toBe("#123456");
      expect(offscreenDispose).toHaveBeenCalledTimes(1);
    } finally {
      unmount();
      klik.mockRestore();
      root.removeAttribute("data-theme");
      root.style.removeProperty("--color-surface-container-lowest");
      root.style.removeProperty("--color-on-surface");
    }
  });

  it("zet 3D-grafieken bij donkere PNG-export om naar hun 2D-afdrukequivalent zonder extra WebGL-context", async () => {
    const root = document.documentElement;
    root.style.setProperty("--color-surface-container-lowest", "#121a30");
    root.style.setProperty("--color-on-surface", "#eef0fb");
    root.dataset.theme = "navy";

    const offscreenSetOption = vi.fn();
    const offscreenGetDataURL = vi.fn(() => "data:image/png;base64,tweedpng");
    const offscreenDispose = vi.fn();
    let teller = 0;
    const init = vi.fn((_el: HTMLElement, _thema?: string | null, _opties?: { renderer?: "canvas" | "svg" }) => {
      void _el;
      void _thema;
      void _opties;
      teller += 1;
      if (teller === 1) {
        return { setOption: vi.fn(), resize: vi.fn(), dispose: vi.fn(), on: vi.fn(), getDataURL: vi.fn() };
      }
      return { setOption: offscreenSetOption, resize: vi.fn(), dispose: offscreenDispose, on: vi.fn(), getDataURL: offscreenGetDataURL };
    });

    const gedownload: { href: string; download: string }[] = [];
    const klik = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (this: HTMLAnchorElement) {
      gedownload.push({ href: this.href, download: this.download });
    });

    const { unmount } = render(<Grafiek soort="staaf3d" gegevens={gegevens} titel="Donkere 3D" motor={{ init }} exporteren />);
    try {
      await waitFor(() => expect(leesGrafiekThema().vlak).toBe("#121a30"));
      const knop = screen.getByRole("button", { name: "Bewaar als PNG" });
      await waitFor(() => expect(knop).toBeEnabled());
      await userEvent.click(knop);

      expect(init).toHaveBeenCalledTimes(2);
      expect(init.mock.calls[0]?.[2]).toEqual({ renderer: "canvas" });
      expect(init.mock.calls[1]?.[2]).toEqual({ renderer: "svg" });
      const exportOptie = offscreenSetOption.mock.calls[0]?.[0] as { series: { type: string }[] };
      expect(exportOptie.series[0]?.type).toBe("bar");
      expect(offscreenGetDataURL).toHaveBeenCalledWith({
        type: "png",
        pixelRatio: 2,
        backgroundColor: AFDRUK_GRAFIEK_THEMA.vlak,
      });
      expect(offscreenDispose).toHaveBeenCalledTimes(1);
      expect(gedownload).toEqual([{ href: "data:image/png;base64,tweedpng", download: "Donkere 3D.png" }]);
    } finally {
      unmount();
      klik.mockRestore();
      root.removeAttribute("data-theme");
      root.style.removeProperty("--color-surface-container-lowest");
      root.style.removeProperty("--color-on-surface");
    }
  });

  it("ruimt de tijdelijke offscreen instantie en container op als getDataURL faalt", async () => {
    const root = document.documentElement;
    root.style.setProperty("--color-surface-container-lowest", "#121a30");
    root.style.setProperty("--color-on-surface", "#eef0fb");
    root.dataset.theme = "nocturne";

    const offscreenDispose = vi.fn();
    const containers: HTMLElement[] = [];
    const init = vi.fn((el: HTMLElement) => {
      containers.push(el);
      if (containers.length === 1) {
        return { setOption: vi.fn(), resize: vi.fn(), dispose: vi.fn(), on: vi.fn(), getDataURL: vi.fn() };
      }
      return {
        setOption: vi.fn(),
        resize: vi.fn(),
        dispose: offscreenDispose,
        on: vi.fn(),
        getDataURL: vi.fn(() => {
          throw new Error("export mislukt");
        }),
      };
    });

    const klik = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => undefined);
    const { unmount } = render(<Grafiek soort="lijn" gegevens={gegevens} titel="Fout opruiming" motor={{ init }} exporteren />);
    try {
      await waitFor(() => expect(leesGrafiekThema().vlak).toBe("#121a30"));
      const knop = screen.getByRole("button", { name: "Bewaar als PNG" });
      await waitFor(() => expect(knop).toBeEnabled());

      await userEvent.click(knop);

      expect(offscreenDispose).toHaveBeenCalledTimes(1);
      expect(containers[1]?.isConnected).toBe(false);
      expect(klik).not.toHaveBeenCalled();
    } finally {
      unmount();
      klik.mockRestore();
      root.removeAttribute("data-theme");
      root.style.removeProperty("--color-surface-container-lowest");
      root.style.removeProperty("--color-on-surface");
    }
  });

  it("breekt PNG-export veilig af zonder download als canvascontext ontbreekt of afbeelding faalt", async () => {
    const svgDataUrl = "data:image/svg+xml;charset=UTF-8,%3Csvg%3E%3C%2Fsvg%3E";
    const getDataURL = vi.fn(() => svgDataUrl);
    const motor: GrafiekMotor = {
      init: () => ({ setOption: vi.fn(), resize: vi.fn(), dispose: vi.fn(), on: vi.fn(), getDataURL }),
    };

    const klik = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => undefined);
    const getContext = vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
    const oudeImage = globalThis.Image;

    let gedrag: "onload" | "onerror" = "onload";
    class FoutbareImage {
      naturalWidth = 300;
      naturalHeight = 200;
      onload: (() => void) | null = null;
      onerror: (() => void) | null = null;
      set src(_waarde: string) {
        void _waarde;
        if (gedrag === "onload") this.onload?.();
        else this.onerror?.();
      }
    }
    globalThis.Image = FoutbareImage as unknown as typeof Image;

    try {
      render(<Grafiek soort="lijn" gegevens={gegevens} titel="Foutpad" motor={motor} exporteren />);
      const knop = screen.getByRole("button", { name: "Bewaar als PNG" });
      await waitFor(() => expect(knop).toBeEnabled());

      // 1. canvas.getContext("2d") geeft null terug
      gedrag = "onload";
      await userEvent.click(knop);
      expect(klik).not.toHaveBeenCalled();
      expect(await screen.findByText("De afbeelding kon niet worden gemaakt. Probeer het opnieuw of bewaar de cijfers als CSV.")).toBeInTheDocument();

      // 2. Image.onerror vuurt: de melding verschijnt opnieuw na een nieuwe poging
      gedrag = "onerror";
      await userEvent.click(knop);
      expect(klik).not.toHaveBeenCalled();
      expect(await screen.findByText("De afbeelding kon niet worden gemaakt. Probeer het opnieuw of bewaar de cijfers als CSV.")).toBeInTheDocument();
    } finally {
      globalThis.Image = oudeImage;
      getContext.mockRestore();
      klik.mockRestore();
    }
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
  it("volgt prefers-reduced-motion (RAP-3-R) en stopt live zonder herladen bij een wijziging", async () => {
    const oud = window.matchMedia;
    const luisteraars = new Set<() => void>();
    let reduce = false;
    window.matchMedia = ((q: string) => ({
      get matches() {
        return reduce && q.includes("reduce");
      },
      media: q,
      addEventListener: (_: string, fn: () => void) => luisteraars.add(fn),
      removeEventListener: (_: string, fn: () => void) => luisteraars.delete(fn),
    })) as unknown as typeof window.matchMedia;
    try {
      expect(magBewegen()).toBe(true);
      const { motor, setOption } = nepMotor();
      const { container } = render(<Grafiek soort="staaf3d" gegevens={gegevens} titel="Live 3D" motor={motor} beweging="bewegend" />);
      await waitFor(() => expect(setOption).toHaveBeenCalled());
      expect(container.querySelector("figure.grafiek")).toHaveAttribute("data-bewegend", "ja");
      expect((setOption.mock.lastCall![0] as { animation: boolean }).animation).toBe(true);

      reduce = true;
      luisteraars.forEach((fn) => fn());
      await waitFor(() => expect(container.querySelector("figure.grafiek")).toHaveAttribute("data-bewegend", "nee"));
      expect((setOption.mock.lastCall![0] as { animation: boolean; grid3D: { viewControl: { autoRotate: boolean } } }).animation).toBe(false);
      expect((setOption.mock.lastCall![0] as { grid3D: { viewControl: { autoRotate: boolean } } }).grid3D.viewControl.autoRotate).toBe(false);
    } finally {
      window.matchMedia = oud;
    }
  });

  it("wisselt bij beforeprint synchroon alle 3D-soorten naar 2D SVG met lichte printkleuren zonder animatie/zoom en herstelt bij afterprint", async () => {
    const positief: GrafiekGegevens = {
      categorieen: ["jan", "feb", "mrt"],
      reeksen: [
        { sleutel: "omzet", naam: "Omzet", waarden: ["100.10", "200.20", "50.05"] },
        { sleutel: "kosten", naam: "Kosten", waarden: ["40.00", "60.00", "10.00"] },
        { sleutel: "uren", naam: "Uren", waarden: ["1", "2", "3"] },
      ],
    };
    const verwachte2dReeksType: Record<GrafiekSoort3D, string> = {
      staaf3d: "bar",
      oppervlak: "heatmap",
      scatter3d: "scatter",
      cirkel3d: "pie",
    };
    const root = document.documentElement;
    root.style.setProperty("--color-surface-container-lowest", "#121a30");
    root.style.setProperty("--color-on-surface", "#eef0fb");
    root.dataset.theme = "dark";

    try {
      for (const soort3d of GRAFIEKSOORTEN_3D) {
        const instanties: { renderer: string | undefined; setOption: ReturnType<typeof vi.fn>; dispose: ReturnType<typeof vi.fn> }[] = [];
        const init = vi.fn((_el: HTMLElement | null, _thema?: string | null, opties?: { renderer?: "canvas" | "svg" }) => {
          void _el;
          void _thema;
          const setOption = vi.fn();
          const dispose = vi.fn();
          instanties.push({ renderer: opties?.renderer, setOption, dispose });
          return { setOption, resize: vi.fn(), dispose, on: vi.fn() };
        });

        const { container, unmount } = render(
          <Grafiek soort={soort3d} gegevens={positief} titel={`Print ${soort3d}`} motor={{ init }} beweging="bewegend" zoom />,
        );
        expect(instanties).toHaveLength(1);
        expect(instanties[0]!.renderer).toBe("canvas");
        expect(container.querySelector("figure.grafiek")).toHaveAttribute("data-soort", soort3d);

        // Synchrone wissel tijdens beforeprint (zonder waitFor/microtask).
        act(() => {
          window.dispatchEvent(new Event("beforeprint"));
        });
        expect(instanties[0]!.dispose).toHaveBeenCalledTimes(1);
        expect(instanties).toHaveLength(2);
        expect(instanties[1]!.renderer).toBe("svg");
        expect(container.querySelector("figure.grafiek")).toHaveAttribute("data-soort", TWEE_D_VOOR[soort3d]);
        const printOptie = instanties[1]!.setOption.mock.calls[0]![0] as {
          animation: boolean;
          dataZoom?: unknown;
          textStyle: { color: string };
          series: { type: string }[];
        };
        expect(printOptie.animation).toBe(false);
        expect(printOptie.dataZoom).toBeUndefined();
        expect(printOptie.textStyle.color).toBe("#14162b");
        expect(printOptie.series[0]!.type).toBe(verwachte2dReeksType[soort3d]);

        // Herstel naar 3D canvas na afterprint.
        act(() => {
          window.dispatchEvent(new Event("afterprint"));
        });
        await waitFor(() => expect(instanties).toHaveLength(3));
        expect(instanties[1]!.dispose).toHaveBeenCalledTimes(1);
        expect(instanties[2]!.renderer).toBe("canvas");
        expect(container.querySelector("figure.grafiek")).toHaveAttribute("data-soort", soort3d);
        unmount();
      }
    } finally {
      root.removeAttribute("data-theme");
      root.style.removeProperty("--color-surface-container-lowest");
      root.style.removeProperty("--color-on-surface");
    }
  });

  it("wisselt via window.matchMedia('print') naar 2D SVG en herstelt wanneer printmedia verdwijnt", async () => {
    const oud = window.matchMedia;
    const printLuisteraars = new Set<() => void>();
    let printActief = false;
    window.matchMedia = ((q: string) => ({
      get matches() {
        return q === "print" ? printActief : false;
      },
      media: q,
      addEventListener: (_: string, fn: () => void) => {
        if (q === "print") printLuisteraars.add(fn);
      },
      removeEventListener: (_: string, fn: () => void) => {
        if (q === "print") printLuisteraars.delete(fn);
      },
    })) as unknown as typeof window.matchMedia;

    const instanties: { renderer: string | undefined; dispose: ReturnType<typeof vi.fn> }[] = [];
    const init = vi.fn((_el: HTMLElement | null, _thema?: string | null, opties?: { renderer?: "canvas" | "svg" }) => {
      void _el;
      void _thema;
      const dispose = vi.fn();
      instanties.push({ renderer: opties?.renderer, dispose });
      return { setOption: vi.fn(), resize: vi.fn(), dispose, on: vi.fn() };
    });

    try {
      const { container, unmount } = render(<Grafiek soort="staaf3d" gegevens={gegevens} titel="Media Print" motor={{ init }} />);
      expect(instanties).toHaveLength(1);
      expect(instanties[0]!.renderer).toBe("canvas");

      printActief = true;
      act(() => {
        printLuisteraars.forEach((fn) => fn());
      });
      expect(instanties[0]!.dispose).toHaveBeenCalledTimes(1);
      expect(instanties).toHaveLength(2);
      expect(instanties[1]!.renderer).toBe("svg");
      expect(container.querySelector("figure.grafiek")).toHaveAttribute("data-soort", "staaf");

      printActief = false;
      act(() => {
        printLuisteraars.forEach((fn) => fn());
      });
      await waitFor(() => expect(instanties).toHaveLength(3));
      expect(instanties[1]!.dispose).toHaveBeenCalledTimes(1);
      expect(instanties[2]!.renderer).toBe("canvas");
      expect(container.querySelector("figure.grafiek")).toHaveAttribute("data-soort", "staaf3d");

      unmount();
      expect(printLuisteraars.size).toBe(0);
    } finally {
      window.matchMedia = oud;
    }
  });

  it("behoudt de keuze 'In 2D tonen' over beforeprint en afterprint heen", async () => {
    const instanties: { renderer: string | undefined; dispose: ReturnType<typeof vi.fn> }[] = [];
    const init = vi.fn((_el: HTMLElement | null, _thema?: string | null, opties?: { renderer?: "canvas" | "svg" }) => {
      void _el;
      void _thema;
      const dispose = vi.fn();
      instanties.push({ renderer: opties?.renderer, dispose });
      return { setOption: vi.fn(), resize: vi.fn(), dispose, on: vi.fn() };
    });

    const { container } = render(<Grafiek soort="staaf3d" gegevens={gegevens} titel="Behoud 2D" motor={{ init }} />);
    expect(instanties).toHaveLength(1);
    expect(instanties[0]!.renderer).toBe("canvas");

    const schakelaar = screen.getByRole("switch", { name: /In 2D tonen/ });
    await userEvent.click(schakelaar);
    expect(instanties).toHaveLength(2);
    expect(instanties[1]!.renderer).toBe("svg");
    expect(schakelaar).toHaveAttribute("aria-checked", "true");

    act(() => {
      window.dispatchEvent(new Event("beforeprint"));
    });
    expect(container.querySelector("figure.grafiek")).toHaveAttribute("data-soort", "staaf");

    act(() => {
      window.dispatchEvent(new Event("afterprint"));
    });
    // Moet op 2D SVG blijven en geen nieuwe 3D canvas-instantie aanmaken.
    expect(instanties).toHaveLength(2);
    expect(instanties[1]!.dispose).not.toHaveBeenCalled();
    expect(container.querySelector("figure.grafiek")).toHaveAttribute("data-soort", "staaf");
    expect(schakelaar).toHaveAttribute("aria-checked", "true");
  });

  it("ruimt beforeprint-, afterprint- en matchMedia-luisteraars op bij unmount", () => {
    const addSpy = vi.spyOn(window, "addEventListener");
    const removeSpy = vi.spyOn(window, "removeEventListener");
    try {
      const { unmount } = render(<Grafiek soort="staaf3d" gegevens={gegevens} titel="Opruimen" motor={nepMotor().motor} />);
      const beforeHandler = addSpy.mock.calls.find((c) => c[0] === "beforeprint")?.[1];
      const afterHandler = addSpy.mock.calls.find((c) => c[0] === "afterprint")?.[1];
      expect(beforeHandler).toBeDefined();
      expect(afterHandler).toBeDefined();
      unmount();
      expect(removeSpy).toHaveBeenCalledWith("beforeprint", beforeHandler);
      expect(removeSpy).toHaveBeenCalledWith("afterprint", afterHandler);
    } finally {
      addSpy.mockRestore();
      removeSpy.mockRestore();
    }
  });

  it("biedt (nog) geen SVG-export aan: alleen PNG en CSV", () => {
    render(<Grafiek soort="staaf3d" gegevens={gegevens} titel="Geen SVG" motor={nepMotor().motor} exporteren />);
    expect(screen.getByRole("button", { name: "Bewaar als PNG" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Bewaar als SVG" })).not.toBeInTheDocument();
  });

  it("meldt zichtbaar dat de PNG-export mislukt als de motor geen afbeelding geeft", async () => {
    const motor: GrafiekMotor = {
      init: () => ({ setOption: vi.fn(), resize: vi.fn(), dispose: vi.fn(), on: vi.fn(), getDataURL: vi.fn(() => "") }),
    };
    render(<Grafiek soort="lijn" gegevens={gegevens} titel="Leeg" motor={motor} exporteren />);
    const knop = screen.getByRole("button", { name: "Bewaar als PNG" });
    await waitFor(() => expect(knop).toBeEnabled());
    await userEvent.click(knop);
    expect(await screen.findByText("De afbeelding kon niet worden gemaakt. Probeer het opnieuw of bewaar de cijfers als CSV.")).toBeInTheDocument();
  });

  it("vervangt de 2D-optie volledig bij afdrukken zodat de zoombalk echt verdwijnt", () => {
    const setOption = vi.fn();
    const motor: GrafiekMotor = { init: () => ({ setOption, resize: vi.fn(), dispose: vi.fn(), on: vi.fn() }) };
    render(<Grafiek soort="staaf" gegevens={gegevens} titel="Zoom" motor={motor} zoom />);
    expect((setOption.mock.calls[0]![0] as { dataZoom?: unknown }).dataZoom).toBeDefined();
    act(() => {
      window.dispatchEvent(new Event("beforeprint"));
    });
    const [printOptie, nietSamenvoegen] = setOption.mock.calls.at(-1)! as [{ dataZoom?: unknown }, boolean];
    expect(printOptie.dataZoom).toBeUndefined();
    expect(nietSamenvoegen).toBe(true);
    act(() => {
      window.dispatchEvent(new Event("afterprint"));
    });
    const [naOptie, naNietSamenvoegen] = setOption.mock.calls.at(-1)! as [{ dataZoom?: unknown }, boolean];
    expect(naOptie.dataZoom).toBeDefined();
    expect(naNietSamenvoegen).toBe(true);
  });

  it("gebruikt bij afdrukken de printtokens zodra die gelden, niet een vast thema", () => {
    const root = document.documentElement;
    root.style.setProperty("--color-surface-container-lowest", "#fffefb");
    root.style.setProperty("--color-on-surface", "#000000");
    const setOption = vi.fn();
    const motor: GrafiekMotor = { init: () => ({ setOption, resize: vi.fn(), dispose: vi.fn(), on: vi.fn() }) };
    try {
      render(<Grafiek soort="staaf" gegevens={gegevens} titel="Printtokens" motor={motor} />);
      act(() => {
        window.dispatchEvent(new Event("beforeprint"));
      });
      const optie = setOption.mock.calls.at(-1)![0] as { textStyle: { color: string } };
      expect(optie.textStyle.color).toBe("#000000");
    } finally {
      act(() => {
        window.dispatchEvent(new Event("afterprint"));
      });
      root.style.removeProperty("--color-surface-container-lowest");
      root.style.removeProperty("--color-on-surface");
    }
  });

  it("leest de printstand opnieuw na het abonneren (geen gemiste printstart)", () => {
    const oud = window.matchMedia;
    let printActief = true;
    window.matchMedia = ((q: string) => ({
      get matches() {
        return q === "print" ? printActief : false;
      },
      media: q,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
    })) as unknown as typeof window.matchMedia;
    try {
      const { container } = render(<Grafiek soort="staaf3d" gegevens={gegevens} titel="Race" motor={nepMotor().motor} />);
      expect(container.querySelector("figure.grafiek")).toHaveAttribute("data-soort", "staaf");
      printActief = false;
    } finally {
      window.matchMedia = oud;
    }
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

  it("accepteert #ffff00 in high-contrast zonder waarschuwing en vlagt #000000 met een lichter advies", async () => {
    const root = document.documentElement;
    root.style.setProperty("--color-surface-container-lowest", "#000000");
    root.dataset.theme = "high-contrast";
    const onWijzig = vi.fn();
    const { rerender, unmount } = render(
      <KleurKiezer items={[{ sleutel: "omzet", naam: "Omzet" }]} kleuren={{ omzet: "#ffff00" }} onWijzig={onWijzig} />,
    );
    try {
      expect(screen.queryByRole("note")).not.toBeInTheDocument();
      rerender(<KleurKiezer items={[{ sleutel: "omzet", naam: "Omzet" }]} kleuren={{ omzet: "#000000" }} onWijzig={onWijzig} />);
      expect(screen.getByRole("note")).toHaveTextContent("Weinig contrast");
      const adviesKnop = screen.getByRole("button", { name: /^Gebruik #/ });
      await userEvent.click(adviesKnop);
      const gekozenAdvies = (onWijzig.mock.calls[0]?.[0] as { omzet: string }).omzet;
      expect(contrast(gekozenAdvies, "#000000")).toBeGreaterThanOrEqual(3);
    } finally {
      unmount();
      root.removeAttribute("data-theme");
      root.style.removeProperty("--color-surface-container-lowest");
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

describe("afdrukthema en reeksstijl voor ECharts", () => {
  it("heeft acht onderscheidende afdrukomtrekken (>= 4,5:1 op wit) met lichte tonerbesparende vultinten", () => {
    expect(AFDRUK_PALET).toHaveLength(8);
    expect(new Set(AFDRUK_PALET).size).toBe(8);
    expect(AFDRUK_VULLINGEN).toHaveLength(8);
    expect(new Set(AFDRUK_VULLINGEN).size).toBe(8);

    for (let i = 0; i < AFDRUK_PALET.length; i += 1) {
      const omtrek = AFDRUK_PALET[i]!;
      const vulling = AFDRUK_VULLINGEN[i]!;
      expect(contrast(omtrek, "#ffffff"), `${omtrek} op wit`).toBeGreaterThanOrEqual(4.5);
      expect(contrast(vulling, "#ffffff"), `${vulling} spaart toner`).toBeLessThan(1.25);
      expect(contrast(omtrek, vulling), `${omtrek} op ${vulling}`).toBeGreaterThanOrEqual(4.5);
      expect(contrast(AFDRUK_GRAFIEK_THEMA.tekst, vulling), `tekst op ${vulling}`).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("tokens.css overschrijft gevulde ECharts-vormen onder @media print niet meer met één vaste kleur, maar behoudt non-scaling-stroke en print-color-adjust", () => {
    const css = readFileSync(resolve(__dirname, "../tokens.css"), "utf8");
    expect(css).toMatch(/figure\.grafiek\s+svg\s*[,{][^}]*print-color-adjust:\s*exact;/s);
    expect(css).toMatch(/\[data-vector-grafiek="echarts"\]\s+svg\s+:is\(path,\s*rect,\s*circle,\s*polygon,\s*polyline\):where\(:not\(defs\s*\*,\s*clipPath\s*\*\)\)\s*\{[^}]*vector-effect:\s*non-scaling-stroke\s*!important;/s);
    expect(css).toMatch(/\[data-vector-grafiek="echarts"\]\s+svg\s+:is\(path\[fill="none"\],\s*polyline\[fill="none"\],\s*line\):where\(:not\(defs\s*\*,\s*clipPath\s*\*\)\)\s*\{[^}]*stroke-width:\s*var\(--print-vector-lijnbreedte\)\s*!important;/s);
    expect(css).not.toMatch(/\[data-vector-grafiek="echarts"\]\s+svg[^{]*\{[^}]*fill:\s*var\(--print-vector-primair-vulling\)/s);
  });

  it("geeft in afdrukmodus onderscheidende lichte vullingen, gekleurde 1px-randen en zichtbare aria.decal voor staaf, gestapeld, horizontaal, cirkel, donut, trechter en waterval", () => {
    const positief: GrafiekGegevens = {
      categorieen: ["Utrecht", "Zwolle", "Breda"],
      reeksen: [
        { sleutel: "omzet", naam: "Omzet", waarden: ["120.00", "240.00", "180.00"] },
        { sleutel: "kosten", naam: "Kosten", waarden: ["60.00", "90.00", "70.00"] },
        { sleutel: "marge", naam: "Marge", waarden: ["60.00", "150.00", "110.00"] },
      ],
    };

    for (const soort of ["staaf", "gestapeld", "horizontaal"] as const) {
      const optie = bouwOptie({ soort, gegevens: positief, bewegen: false, afdruk: true })!;
      const aria = optie.aria as { enabled: boolean; decal: { show: boolean; decals: { color: string }[] } };
      expect(aria.enabled, soort).toBe(true);
      expect(aria.decal.show, soort).toBe(true);
      expect(aria.decal.decals.length, soort).toBe(8);

      const series = optie.series as { itemStyle: { color: string; borderColor: string; borderWidth: number; decal?: { color: string } } }[];
      const vullingen = series.map((s) => s.itemStyle.color);
      const randen = series.map((s) => s.itemStyle.borderColor);
      expect(new Set(vullingen).size, `${soort} unieke vullingen`).toBe(3);
      expect(new Set(randen).size, `${soort} unieke randen`).toBe(3);
      for (const s of series) {
        expect(s.itemStyle.borderWidth, soort).toBe(1);
        expect(contrast(s.itemStyle.color, "#ffffff"), soort).toBeLessThan(1.25);
        expect(contrast(s.itemStyle.borderColor, "#ffffff"), soort).toBeGreaterThanOrEqual(4.5);
        expect(s.itemStyle.decal?.color, soort).toBe(s.itemStyle.borderColor);
      }
    }

    for (const soort of ["cirkel", "donut", "trechter"] as const) {
      const optie = bouwOptie({ soort, gegevens: positief, bewegen: false, afdruk: true })!;
      const series = optie.series as {
        itemStyle: { borderWidth: number };
        data: { itemStyle: { color: string; borderColor: string; borderWidth: number; decal?: { color: string } } }[];
      }[];
      expect(series[0]!.itemStyle.borderWidth, soort).toBe(1);
      const vullingen = series[0]!.data.map((d) => d.itemStyle.color);
      const randen = series[0]!.data.map((d) => d.itemStyle.borderColor);
      expect(new Set(vullingen).size, `${soort} unieke vullingen`).toBe(3);
      expect(new Set(randen).size, `${soort} unieke randen`).toBe(3);
      for (const d of series[0]!.data) {
        expect(d.itemStyle.borderWidth, soort).toBe(1);
        expect(contrast(d.itemStyle.color, "#ffffff"), soort).toBeLessThan(1.25);
        expect(contrast(d.itemStyle.borderColor, "#ffffff"), soort).toBeGreaterThanOrEqual(4.5);
        expect(d.itemStyle.decal?.color, soort).toBe(d.itemStyle.borderColor);
      }
    }

    const waterval = bouwOptie({ soort: "waterval", gegevens, bewegen: false, afdruk: true })!;
    const [onzichtbaar, toename, afname] = waterval.series as {
      itemStyle: { color: string; borderColor?: string; borderWidth?: number; opacity?: number; decal?: { color: string } };
    }[];
    expect(onzichtbaar!.itemStyle.opacity).toBe(0);
    expect(toename!.itemStyle.borderWidth).toBe(1);
    expect(afname!.itemStyle.borderWidth).toBe(1);
    expect(toename!.itemStyle.color).not.toBe(afname!.itemStyle.color);
    expect(toename!.itemStyle.borderColor).not.toBe(afname!.itemStyle.borderColor);
    expect(contrast(toename!.itemStyle.color, "#ffffff")).toBeLessThan(1.25);
    expect(contrast(afname!.itemStyle.color, "#ffffff")).toBeLessThan(1.25);
    expect(contrast(toename!.itemStyle.borderColor!, "#ffffff")).toBeGreaterThanOrEqual(4.5);
    expect(contrast(afname!.itemStyle.borderColor!, "#ffffff")).toBeGreaterThanOrEqual(4.5);
  });

  it("leidt voor aangepaste reekskleuren (kleuren-prop) een lichte afdrukvulling en contrastrijke omtrek af", () => {
    const optie = bouwOptie({
      soort: "staaf",
      gegevens,
      kleuren: { omzet: "#7bc4ff" },
      bewegen: false,
      afdruk: true,
    })!;
    const series = optie.series as { id: string; itemStyle: { color: string; borderColor: string; borderWidth: number } }[];
    const omzet = series.find((s) => s.id === "omzet")!;
    expect(omzet.itemStyle.borderColor).toBe(afdrukOmtrek("#7bc4ff"));
    expect(omzet.itemStyle.color).toBe(afdrukVulling("#7bc4ff"));
    expect(contrast(omzet.itemStyle.borderColor, "#ffffff")).toBeGreaterThanOrEqual(4.5);
    expect(contrast(omzet.itemStyle.color, "#ffffff")).toBeLessThan(1.25);
    expect(omzet.itemStyle.borderWidth).toBe(1);
  });

  it("geeft elk boomkaart-label (treemap) in afdrukmodus donkere tekst met >= 4,5:1 contrast op de gerenderde tegelvulling", () => {
    const boomGegevens: GrafiekGegevens = {
      categorieen: ["Huur", "Personeel", "Software", "Marketing", "Reizen", "Kantoorkosten", "Verzekering", "Overig"],
      reeksen: [{ sleutel: "kosten", naam: "Kosten", waarden: ["400", "900", "250", "180", "95", "110", "140", "75"] }],
    };
    const optie = bouwOptie({ soort: "treemap", gegevens: boomGegevens, bewegen: false, afdruk: true })!;
    const series = optie.series as {
      data: { name: string; itemStyle: { color: string; borderColor: string; borderWidth: number }; label: { color: string } }[];
    }[];
    for (const tegel of series[0]!.data) {
      expect(tegel.label.color).not.toBe("#ffffff");
      expect(contrast(tegel.label.color, tegel.itemStyle.color), `${tegel.name} label op ${tegel.itemStyle.color}`).toBeGreaterThanOrEqual(4.5);
      expect(tegel.itemStyle.borderWidth).toBe(1);
    }
  });

  it("gebruikt voor hittekaarten in afdrukmodus een papierveilige sequentiële ramp en zichtbare celranden", () => {
    const heatmap = bouwOptie({ soort: "heatmap", gegevens, bewegen: false, afdruk: true })!;
    const ramp = (heatmap.visualMap as { inRange: { color: string[] } }).inRange.color;
    expect(ramp).toEqual([...AFDRUK_GRAFIEK_THEMA.reeksRamp]);
    expect(new Set(ramp).size).toBe(3);
    expect(contrast(ramp[0]!, "#ffffff")).toBeLessThan(1.15);
    expect(contrast(ramp[2]!, "#ffffff")).toBeGreaterThanOrEqual(4.5);
    const serie = (heatmap.series as { itemStyle: { borderColor: string; borderWidth: number } }[])[0]!;
    expect(serie.itemStyle.borderColor).toBe(AFDRUK_GRAFIEK_THEMA.rand);
    expect(serie.itemStyle.borderWidth).toBe(1);
  });

  it("rendert Grafiek met afdruk={true} in het lichte afdrukthema ook wanneer het document een donker thema gebruikt", async () => {
    const root = document.documentElement;
    root.style.setProperty("--color-surface-container-lowest", "#121a30");
    root.style.setProperty("--color-on-surface", "#eef0fb");
    root.dataset.theme = "dark";
    const { motor, setOption } = nepMotor();
    const { unmount } = render(<Grafiek soort="staaf" gegevens={gegevens} titel="Afdruk vanuit donker" motor={motor} afdruk />);
    try {
      await waitFor(() => expect(setOption).toHaveBeenCalled());
      const optie = setOption.mock.lastCall![0] as {
        textStyle: { color: string };
        tooltip: { backgroundColor: string };
        series: { itemStyle: { color: string; borderColor: string; borderWidth: number } }[];
      };
      expect(optie.tooltip.backgroundColor).toBe("#ffffff");
      expect(optie.textStyle.color).toBe(AFDRUK_GRAFIEK_THEMA.tekst);
      expect(optie.series[0]!.itemStyle.borderWidth).toBe(1);
      expect(contrast(optie.series[0]!.itemStyle.color, "#ffffff")).toBeLessThan(1.25);
      expect(contrast(optie.series[0]!.itemStyle.borderColor, "#ffffff")).toBeGreaterThanOrEqual(4.5);
    } finally {
      unmount();
      root.removeAttribute("data-theme");
      root.style.removeProperty("--color-surface-container-lowest");
      root.style.removeProperty("--color-on-surface");
    }
  });

  it("schakelt bij beforeprint synchroon over naar het afdrukthema en keert bij afterprint terug naar het schermthema", async () => {
    const { motor, setOption } = nepMotor();
    const { unmount } = render(<Grafiek soort="staaf" gegevens={gegevens} titel="Live afdrukvoorbeeld" motor={motor} />);
    try {
      await waitFor(() => expect(setOption).toHaveBeenCalledTimes(1));
      const schermOptie = setOption.mock.lastCall![0] as { series: { itemStyle: { color: string; borderWidth?: number } }[] };
      expect(schermOptie.series[0]!.itemStyle.borderWidth).toBeUndefined();

      act(() => {
        window.dispatchEvent(new Event("beforeprint"));
      });
      expect(setOption).toHaveBeenCalledTimes(2);
      const afdrukOptie = setOption.mock.lastCall![0] as { series: { itemStyle: { color: string; borderColor: string; borderWidth: number } }[] };
      expect(afdrukOptie.series[0]!.itemStyle.borderWidth).toBe(1);
      expect(contrast(afdrukOptie.series[0]!.itemStyle.color, "#ffffff")).toBeLessThan(1.25);
      expect(contrast(afdrukOptie.series[0]!.itemStyle.borderColor, "#ffffff")).toBeGreaterThanOrEqual(4.5);

      act(() => {
        window.dispatchEvent(new Event("afterprint"));
      });
      expect(setOption).toHaveBeenCalledTimes(3);
      const hersteldOptie = setOption.mock.lastCall![0] as { series: { itemStyle: { borderWidth?: number } }[] };
      expect(hersteldOptie.series[0]!.itemStyle.borderWidth).toBeUndefined();
    } finally {
      window.dispatchEvent(new Event("afterprint"));
      unmount();
    }
  });
});
