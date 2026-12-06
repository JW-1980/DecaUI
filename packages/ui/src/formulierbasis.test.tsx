import { act, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  Datumveld,
  Kalender,
  Schakelaar,
  Selectievakje,
  SelectievakjeGroep,
  Zoekveld,
  datumVoluit,
  isoWeeknummer,
  verschuifMaanden,
  weekdagVan,
} from "./index";
import { controleerToegankelijkheid } from "./test/axe";

describe("Selectievakje", () => {
  it("is een echt selectievakje met het label als naam en wisselt met klik en spatie", async () => {
    const gebruiker = userEvent.setup();
    const onChange = vi.fn();
    render(<Selectievakje label="Btw automatisch berekenen" onChange={onChange} />);
    const vakje = screen.getByRole("checkbox", { name: "Btw automatisch berekenen" });
    expect(vakje).not.toBeChecked();
    await gebruiker.click(screen.getByText("Btw automatisch berekenen"));
    expect(vakje).toBeChecked();
    await gebruiker.keyboard(" ");
    expect(vakje).not.toBeChecked();
    expect(onChange).toHaveBeenCalledTimes(2);
  });

  it("koppelt hulptekst en fout en zet aria-invalid alleen bij een fout", async () => {
    const { rerender, container } = render(<Selectievakje label="Akkoord" beschrijving="Zonder akkoord wordt niets geboekt." />);
    const vakje = screen.getByRole("checkbox", { name: "Akkoord" });
    expect(vakje).not.toHaveAttribute("aria-invalid");
    expect(vakje).toHaveAccessibleDescription("Zonder akkoord wordt niets geboekt.");
    rerender(<Selectievakje label="Akkoord" beschrijving="Zonder akkoord wordt niets geboekt." fout="Vink dit aan om door te gaan." />);
    expect(vakje).toHaveAttribute("aria-invalid", "true");
    expect(vakje).toHaveAccessibleDescription(/Vink dit aan om door te gaan\./);
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });

  it("zet de onbepaalde stand als DOM-eigenschap en haalt hem weer weg", () => {
    const { rerender } = render(<Selectievakje label="Alle facturen" onbepaald readOnly />);
    const vakje = screen.getByRole("checkbox", { name: "Alle facturen" }) as HTMLInputElement;
    expect(vakje.indeterminate).toBe(true);
    rerender(<Selectievakje label="Alle facturen" readOnly />);
    expect(vakje.indeterminate).toBe(false);
  });

  it("is uitgeschakeld niet te wijzigen", async () => {
    const onChange = vi.fn();
    render(<Selectievakje label="Cloudsync" disabled onChange={onChange} />);
    await userEvent.click(screen.getByText("Cloudsync"));
    expect(screen.getByRole("checkbox", { name: "Cloudsync" })).toBeDisabled();
    expect(onChange).not.toHaveBeenCalled();
  });
});

function GroepProef({ begin = ["a"] }: { begin?: string[] }) {
  const [waarden, setWaarden] = useState(begin);
  return (
    <SelectievakjeGroep
      legenda="Open facturen"
      alles
      opties={[
        { waarde: "a", label: "Factuur A" },
        { waarde: "b", label: "Factuur B" },
        { waarde: "c", label: "Factuur C", uitgeschakeld: true },
      ]}
      waarden={waarden}
      onWijzig={setWaarden}
    />
  );
}

describe("SelectievakjeGroep", () => {
  it("toont onbepaald bij een deelselectie, kiest alles bedienbare en telt mee", async () => {
    const gebruiker = userEvent.setup();
    render(<GroepProef />);
    const groep = screen.getByRole("group", { name: "Open facturen" });
    const alles = within(groep).getByRole("checkbox", { name: "Alles selecteren" }) as HTMLInputElement;
    expect(alles.indeterminate).toBe(true);
    expect(screen.getByText("1 van 3 geselecteerd")).toBeInTheDocument();
    await gebruiker.click(alles);
    expect(within(groep).getByRole("checkbox", { name: "Factuur B" })).toBeChecked();
    expect(within(groep).getByRole("checkbox", { name: "Factuur C" })).not.toBeChecked();
    expect(alles).toBeChecked();
    expect(alles.indeterminate).toBe(false);
    await gebruiker.click(alles);
    expect(within(groep).getByRole("checkbox", { name: "Factuur A" })).not.toBeChecked();
    expect(screen.getByText("0 van 3 geselecteerd")).toBeInTheDocument();
  });
});

function SchakelaarProef({ disabled = false, onWijzig }: { disabled?: boolean; onWijzig?: (aan: boolean) => void }) {
  const [aan, setAan] = useState(false);
  return (
    <Schakelaar
      label="Automatisch indelen"
      uitleg="Nieuwe bonnen krijgen een voorstel."
      aan={aan}
      disabled={disabled}
      onWijzig={(v) => {
        setAan(v);
        onWijzig?.(v);
      }}
    />
  );
}

describe("Schakelaar", () => {
  it("heeft role switch met aria-checked, de labeltekst als naam en de uitleg als beschrijving", async () => {
    const { container } = render(<SchakelaarProef />);
    const schakelaar = screen.getByRole("switch", { name: "Automatisch indelen" });
    expect(schakelaar).toHaveAttribute("aria-checked", "false");
    expect(schakelaar).toHaveAccessibleDescription("Nieuwe bonnen krijgen een voorstel.");
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });

  it("wisselt met klik, spatie en Enter en toont de stand ook als tekst", async () => {
    const gebruiker = userEvent.setup();
    const onWijzig = vi.fn();
    render(<SchakelaarProef onWijzig={onWijzig} />);
    const schakelaar = screen.getByRole("switch", { name: "Automatisch indelen" });
    await gebruiker.click(schakelaar);
    expect(schakelaar).toHaveAttribute("aria-checked", "true");
    expect(schakelaar).toBeChecked();
    await gebruiker.keyboard(" ");
    expect(schakelaar).toHaveAttribute("aria-checked", "false");
    await gebruiker.keyboard("{Enter}");
    expect(schakelaar).toHaveAttribute("aria-checked", "true");
    expect(onWijzig.mock.calls.map((c) => c[0])).toEqual([true, false, true]);
    // De zichtbare stand: de tekst Aan is zichtbaar (opacity-100), Uit is weggeschoven.
    expect(screen.getByText("Aan").className).toContain("opacity-100");
    expect(screen.getByText("Uit").className).toContain("opacity-0");
  });

  it("is uitgeschakeld of bezig niet te bedienen", async () => {
    const onWijzig = vi.fn();
    render(<SchakelaarProef disabled onWijzig={onWijzig} />);
    await userEvent.click(screen.getByRole("switch", { name: "Automatisch indelen" }));
    expect(onWijzig).not.toHaveBeenCalled();
    render(<Schakelaar label="Bezig" aan onWijzig={onWijzig} bezig />);
    const bezig = screen.getByRole("switch", { name: "Bezig" });
    expect(bezig).toBeDisabled();
    expect(bezig).toHaveAttribute("aria-busy", "true");
  });
});

function ZoekProef({ onZoek, aantal = null as number | null, sneltoets }: { onZoek?: (q: string) => void; aantal?: number | null; sneltoets?: string }) {
  const [q, setQ] = useState("");
  return (
    <>
      <Zoekveld label="Zoek in facturen" waarde={q} onWijzig={setQ} onZoek={onZoek} aantalResultaten={aantal} sneltoets={sneltoets} vertraging={200} />
      <button type="button">Elders</button>
    </>
  );
}

describe("Zoekveld", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("staat in een search-landmark, met label, en meldt het aantal in een statusregel", async () => {
    const { container, rerender } = render(<ZoekProef aantal={0} />);
    expect(screen.getByRole("search")).toBeInTheDocument();
    expect(screen.getByLabelText("Zoek in facturen")).toBe(screen.getByRole("searchbox"));
    const veld = screen.getByRole("searchbox", { name: "Zoek in facturen" });
    expect(screen.getByRole("status")).toHaveTextContent("Geen resultaten");
    expect(veld).toHaveAccessibleDescription("Geen resultaten");
    rerender(<ZoekProef aantal={1} />);
    expect(screen.getByRole("status")).toHaveTextContent("1 resultaat");
    rerender(<ZoekProef aantal={5} />);
    expect(screen.getByRole("status")).toHaveTextContent("5 resultaten");
    expect(container.querySelector("[data-pil]")).toHaveTextContent("5");
    expect(container.querySelector("[data-pil]")).toHaveAttribute("aria-hidden", "true");
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });

  it("zoekt pas na de wachttijd, direct bij Enter, en wist met Escape en de wisknop", () => {
    vi.useFakeTimers();
    const onZoek = vi.fn();
    render(<ZoekProef onZoek={onZoek} />);
    const veld = screen.getByRole("searchbox", { name: "Zoek in facturen" });
    fireEvent.change(veld, { target: { value: "tra" } });
    fireEvent.change(veld, { target: { value: "trans" } });
    expect(onZoek).not.toHaveBeenCalled();
    act(() => {
      vi.advanceTimersByTime(199);
    });
    expect(onZoek).not.toHaveBeenCalled();
    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(onZoek).toHaveBeenCalledTimes(1);
    expect(onZoek).toHaveBeenLastCalledWith("trans");
    fireEvent.keyDown(veld, { key: "Enter" });
    expect(onZoek).toHaveBeenCalledTimes(2);
    fireEvent.keyDown(veld, { key: "Escape" });
    expect(veld).toHaveValue("");
    expect(onZoek).toHaveBeenLastCalledWith("");
    fireEvent.change(veld, { target: { value: "x" } });
    fireEvent.click(screen.getByRole("button", { name: "Zoekopdracht wissen" }));
    expect(veld).toHaveValue("");
    expect(veld).toHaveFocus();
    act(() => {
      vi.advanceTimersByTime(500);
    });
    // De wachttijd van "x" is geannuleerd door het wissen.
    expect(onZoek).toHaveBeenLastCalledWith("");
  });

  it("de sneltoets zet de focus op het veld, maar niet vanuit een ander invoerveld", async () => {
    const gebruiker = userEvent.setup();
    render(
      <>
        <ZoekProef sneltoets="/" />
        <input aria-label="Ander veld" />
      </>,
    );
    const veld = screen.getByRole("searchbox", { name: "Zoek in facturen" });
    expect(veld).toHaveAttribute("aria-keyshortcuts", "/");
    screen.getByRole("button", { name: "Elders" }).focus();
    await gebruiker.keyboard("/");
    expect(veld).toHaveFocus();
    screen.getByRole("textbox", { name: "Ander veld" }).focus();
    await gebruiker.keyboard("/");
    expect(screen.getByRole("textbox", { name: "Ander veld" })).toHaveValue("/");
  });

  it("toont uitgeschakeld de reden en geen wisknop", () => {
    render(<Zoekveld label="Zoek" waarde="abc" onWijzig={() => {}} disabled reden="Eerst een administratie kiezen." />);
    expect(screen.getByRole("searchbox", { name: "Zoek" })).toBeDisabled();
    expect(screen.queryByRole("button", { name: "Zoekopdracht wissen" })).toBeNull();
    expect(screen.getByRole("status")).toHaveTextContent("Eerst een administratie kiezen.");
  });
});

describe("kalenderrekenen", () => {
  it("rekent weekdag, maandsprong en ISO-week zonder tijdzone", () => {
    expect(weekdagVan("2026-11-23")).toBe(0);
    expect(weekdagVan("2026-11-29")).toBe(6);
    expect(verschuifMaanden("2026-01-31", 1)).toBe("2026-02-28");
    expect(verschuifMaanden("2024-01-31", 1)).toBe("2024-02-29");
    expect(verschuifMaanden("2026-01-15", -1)).toBe("2025-12-15");
    expect(isoWeeknummer("2026-01-01")).toBe(1);
    expect(isoWeeknummer("2027-01-01")).toBe(53);
    expect(datumVoluit("2026-11-23")).toBe("maandag 23 november 2026");
    expect(() => weekdagVan("2026-02-31")).toThrow();
  });
});

function KalenderProef({ begin = "2026-11-23", min, max, onKies }: { begin?: string | null; min?: string; max?: string; onKies?: (iso: string) => void }) {
  const [waarde, setWaarde] = useState<string | null>(begin);
  return (
    <Kalender
      waarde={waarde}
      vandaag="2026-11-25"
      min={min}
      max={max}
      termijnen={{ "2026-11-30": ["Btw-aangifte"] }}
      onKies={(iso) => {
        setWaarde(iso);
        onKies?.(iso);
      }}
    />
  );
}

describe("Kalender", () => {
  it("toont een raster met maandtitel, weekdagkoppen, vandaag en de gekozen dag", async () => {
    const { container } = render(<KalenderProef />);
    const raster = screen.getByRole("grid", { name: /Kalender november 2026/ });
    expect(within(raster).getAllByRole("columnheader").map((k) => k.textContent)).toEqual(["ma", "di", "wo", "do", "vr", "za", "zo"]);
    const gekozen = within(raster).getByRole("gridcell", { name: "maandag 23 november 2026" });
    expect(gekozen).toHaveAttribute("aria-selected", "true");
    expect(gekozen).toHaveAttribute("tabindex", "0");
    expect(within(raster).getByRole("gridcell", { name: "woensdag 25 november 2026, vandaag" })).toHaveAttribute("aria-current", "date");
    expect(within(raster).getByRole("gridcell", { name: "maandag 30 november 2026, 1 termijn: Btw-aangifte" })).toBeInTheDocument();
    expect(container.querySelectorAll('[role="gridcell"][tabindex="0"]')).toHaveLength(1);
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });

  it("navigeert met pijltjes, Home, End en Page Up/Down en kiest met Enter", async () => {
    const gebruiker = userEvent.setup();
    const onKies = vi.fn();
    render(<KalenderProef onKies={onKies} />);
    screen.getByRole("gridcell", { name: "maandag 23 november 2026" }).focus();
    await gebruiker.keyboard("{ArrowRight}");
    expect(document.activeElement).toHaveAttribute("data-datum", "2026-11-24");
    await gebruiker.keyboard("{ArrowDown}");
    expect(document.activeElement).toHaveAttribute("data-datum", "2026-12-01");
    expect(screen.getByRole("grid", { name: /december 2026/ })).toBeInTheDocument();
    await gebruiker.keyboard("{End}");
    expect(document.activeElement).toHaveAttribute("data-datum", "2026-12-06");
    await gebruiker.keyboard("{Home}");
    expect(document.activeElement).toHaveAttribute("data-datum", "2026-11-30");
    await gebruiker.keyboard("{PageUp}");
    expect(document.activeElement).toHaveAttribute("data-datum", "2026-10-30");
    await gebruiker.keyboard("{Shift>}{PageDown}{/Shift}");
    expect(document.activeElement).toHaveAttribute("data-datum", "2027-10-30");
    await gebruiker.keyboard("{ArrowUp}{Enter}");
    expect(onKies).toHaveBeenLastCalledWith("2027-10-23");
    expect(document.activeElement).toHaveAttribute("aria-selected", "true");
  });

  it("weigert een dag buiten min en max", async () => {
    const gebruiker = userEvent.setup();
    const onKies = vi.fn();
    render(<KalenderProef begin="2026-11-10" min="2026-11-05" max="2026-11-20" onKies={onKies} />);
    const buiten = screen.getByRole("gridcell", { name: "woensdag 4 november 2026" });
    expect(buiten).toHaveAttribute("aria-disabled", "true");
    await gebruiker.click(buiten);
    expect(onKies).not.toHaveBeenCalled();
    await gebruiker.keyboard(" ");
    expect(onKies).not.toHaveBeenCalled();
    await gebruiker.click(screen.getByRole("gridcell", { name: "donderdag 5 november 2026" }));
    expect(onKies).toHaveBeenCalledWith("2026-11-05");
  });

  it("bladert met de knoppen zonder de focus te verplaatsen", async () => {
    const gebruiker = userEvent.setup();
    render(<KalenderProef />);
    await gebruiker.click(screen.getByRole("button", { name: "Volgende maand, december 2026" }));
    expect(screen.getByRole("grid", { name: /december 2026/ })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Volgende maand, januari 2027" })).toHaveFocus();
  });
});

function DatumProef({ onGelezen, kalender }: { onGelezen?: (u: unknown) => void; kalender?: boolean }) {
  const [waarde, setWaarde] = useState("23-11-2026");
  return <Datumveld label="Factuurdatum" waarde={waarde} onWijzig={setWaarde} onGelezen={onGelezen} vandaag="2026-11-25" kalender={kalender} />;
}

describe("Datumveld met kalender (KEUZE-1-C8)", () => {
  it("opent een datumkiezer-dialoog met de focus op de gekozen dag en vult het veld na een keuze", async () => {
    const gebruiker = userEvent.setup();
    const onGelezen = vi.fn();
    render(<DatumProef onGelezen={onGelezen} />);
    const knop = screen.getByRole("button", { name: "Kies datum uit kalender, gekozen: maandag 23 november 2026" });
    expect(knop).toHaveAttribute("aria-haspopup", "dialog");
    expect(knop).toHaveAttribute("aria-expanded", "false");
    await gebruiker.click(knop);
    const dialoog = screen.getByRole("dialog", { name: "Kies een datum" });
    expect(knop).toHaveAttribute("aria-expanded", "true");
    expect(document.activeElement).toHaveAttribute("data-datum", "2026-11-23");
    expect(within(dialoog).getByRole("grid", { name: /Kalender voor Factuurdatum/ })).toBeInTheDocument();
    await gebruiker.keyboard("{ArrowRight}{ArrowRight}{Enter}");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(screen.getByRole("textbox", { name: "Factuurdatum" })).toHaveValue("25-11-2026");
    expect(onGelezen).toHaveBeenLastCalledWith({ ok: true, iso: "2026-11-25" });
    expect(screen.getByRole("button", { name: /gekozen: woensdag 25 november 2026/ })).toHaveFocus();
  });

  it("Escape en Annuleren sluiten zonder wijziging en geven de focus terug", async () => {
    const gebruiker = userEvent.setup();
    render(<DatumProef />);
    const knop = screen.getByRole("button", { name: /Kies datum uit kalender/ });
    await gebruiker.click(knop);
    await gebruiker.keyboard("{ArrowLeft}{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(knop).toHaveFocus();
    expect(screen.getByRole("textbox", { name: "Factuurdatum" })).toHaveValue("23-11-2026");
    await gebruiker.click(knop);
    await gebruiker.click(screen.getByRole("button", { name: "Annuleren" }));
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(knop).toHaveFocus();
  });

  it("houdt Tab binnen de dialoog", async () => {
    const gebruiker = userEvent.setup();
    render(<DatumProef />);
    await gebruiker.click(screen.getByRole("button", { name: /Kies datum uit kalender/ }));
    const dialoog = screen.getByRole("dialog");
    for (let i = 0; i < 6; i++) {
      await gebruiker.tab();
      expect(dialoog.contains(document.activeElement)).toBe(true);
    }
  });

  it("zonder kalender is er geen knop; typen blijft werken", () => {
    render(<DatumProef kalender={false} />);
    expect(screen.queryByRole("button", { name: /Kies datum/ })).toBeNull();
    expect(screen.getByRole("textbox", { name: "Factuurdatum" })).toHaveValue("23-11-2026");
  });
});

describe("Zoekveld zonder telling", () => {
  it("heeft geen lege statusregio en geen beschrijving", () => {
    render(<Zoekveld label="Zoek" waarde="" onWijzig={() => {}} />);
    expect(screen.queryByRole("status")).toBeNull();
    expect(screen.getByRole("searchbox", { name: "Zoek" })).not.toHaveAttribute("aria-describedby");
  });
});
