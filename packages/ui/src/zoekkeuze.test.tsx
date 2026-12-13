import axe from "axe-core";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { Invoerveld, MeervoudigeKeuzelijst } from "./componenten/Invoer";
import { Zoekkeuze } from "./componenten/Zoekkeuze";
import { controleerToegankelijkheid } from "./test/axe";

const opties = [
  { waarde: "1100", label: "1100 Bank - betaalrekening", zoektekst: "BLimKasBan" },
  { waarde: "6300", label: "6300 Software en abonnementen" },
];

function Proef() {
  const [waarde, setWaarde] = useState("");
  return (
    <>
      <Zoekkeuze label="Rekening" opties={opties} waarde={waarde} onChange={setWaarde} geenResultaat="Geen rekening gevonden." />
      <output data-testid="waarde">{waarde}</output>
    </>
  );
}

describe("Zoekkeuze", () => {
  it("filtert op label en verborgen zoektekst en kiest met het toetsenbord", async () => {
    const { container } = render(<Proef />);
    const veld = screen.getByRole("combobox", { name: "Rekening" });
    await userEvent.type(veld, "kasban");
    expect(screen.getAllByRole("option").map((o) => o.textContent)).toEqual(["1100 Bank - betaalrekening"]);
    expect(await controleerToegankelijkheid(container)).toEqual([]);
    await userEvent.keyboard("{Enter}");
    expect(screen.getByTestId("waarde")).toHaveTextContent("1100");
    expect(veld).toHaveValue("1100 Bank - betaalrekening");
    expect(veld).toHaveAttribute("aria-expanded", "false");
  });

  it("zonder overeenkomst: melding, en half getypte tekst telt niet als keuze", async () => {
    render(<Proef />);
    const veld = screen.getByRole("combobox", { name: "Rekening" });
    await userEvent.type(veld, "xyz");
    expect(screen.getByText("Geen rekening gevonden.")).toBeInTheDocument();
    await userEvent.keyboard("{Escape}");
    expect(veld).toHaveValue("");
    expect(screen.getByTestId("waarde")).toHaveTextContent("");
  });

  it("heeft aria-haspopup='listbox' en aria-controls alleen bij geopende lijst", async () => {
    render(<Proef />);
    const veld = screen.getByRole("combobox", { name: "Rekening" });

    expect(veld).toHaveAttribute("aria-haspopup", "listbox");
    expect(veld).not.toHaveAttribute("aria-controls");

    await userEvent.click(veld);

    expect(veld).toHaveAttribute("aria-controls");
    const controlsId = veld.getAttribute("aria-controls");
    expect(screen.getByRole("listbox").id).toBe(controlsId);

    await userEvent.keyboard("{Escape}");

    expect(veld).not.toHaveAttribute("aria-controls");
  });

  it("scrolt de actieve optie in beeld bij toetsenbordnavigatie", async () => {
    const scrollMock = vi.fn();
    window.HTMLElement.prototype.scrollIntoView = scrollMock;

    render(<Proef />);
    const veld = screen.getByRole("combobox", { name: "Rekening" });

    await userEvent.type(veld, "0");
    expect(scrollMock).toHaveBeenCalledWith({ block: "nearest" });

    scrollMock.mockClear();
    await userEvent.keyboard("{ArrowDown}");
    expect(scrollMock).toHaveBeenCalledWith({ block: "nearest" });
  });
});

// F34: Enter in het zoekveld mag het omringende formulier nooit verzenden zolang er gezocht wordt of
// niets is gemarkeerd, en mag nooit een optie kiezen die de gebruiker niet heeft aangewezen.
function Formulier({ begin = "", onVerzend }: { begin?: string; onVerzend: (waarde: string) => void }) {
  const [waarde, setWaarde] = useState(begin);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onVerzend(waarde);
      }}
    >
      <Zoekkeuze label="Rekening" opties={opties} waarde={waarde} onChange={setWaarde} geenResultaat="Geen rekening gevonden." />
      <output data-testid="waarde">{waarde}</output>
      <button type="submit">Opslaan</button>
    </form>
  );
}

describe("Zoekkeuze: Enter en het formulier (F34)", () => {
  it("zonder treffer doet Enter niets: het formulier wordt niet verzonden en er wordt niets gekozen", async () => {
    const verzend = vi.fn();
    render(<Formulier onVerzend={verzend} />);
    await userEvent.type(screen.getByRole("combobox", { name: "Rekening" }), "xyz{Enter}");
    expect(screen.getByText("Geen rekening gevonden.")).toBeInTheDocument();
    expect(verzend).not.toHaveBeenCalled();
    expect(screen.getByTestId("waarde")).toHaveTextContent("");
  });

  it("met de lijst open maar niets gemarkeerd (focus zonder keuze) doet Enter niets", async () => {
    const verzend = vi.fn();
    render(<Formulier onVerzend={verzend} />);
    const veld = screen.getByRole("combobox", { name: "Rekening" });
    await userEvent.click(veld);
    expect(veld).toHaveAttribute("aria-expanded", "true");
    expect(veld).not.toHaveAttribute("aria-activedescendant");
    await userEvent.keyboard("{Enter}");
    expect(verzend).not.toHaveBeenCalled();
    expect(screen.getByTestId("waarde")).toHaveTextContent("");
    expect(veld).toHaveAttribute("aria-expanded", "true");
  });

  it("Enter kiest de gemarkeerde treffer zonder te verzenden; pas een volgende Enter verzendt", async () => {
    const verzend = vi.fn();
    render(<Formulier onVerzend={verzend} />);
    const veld = screen.getByRole("combobox", { name: "Rekening" });
    await userEvent.type(veld, "kasban");
    expect(veld).toHaveAttribute("aria-activedescendant", screen.getByRole("option", { name: "1100 Bank - betaalrekening" }).id);
    await userEvent.keyboard("{Enter}");
    expect(verzend).not.toHaveBeenCalled();
    expect(screen.getByTestId("waarde")).toHaveTextContent("1100");
    expect(veld).toHaveAttribute("aria-expanded", "false");
    await userEvent.keyboard("{Enter}");
    expect(verzend).toHaveBeenCalledTimes(1);
    expect(verzend).toHaveBeenCalledWith("1100");
  });

  it("pijl omlaag markeert een andere optie en Enter kiest precies die", async () => {
    const verzend = vi.fn();
    render(<Formulier onVerzend={verzend} />);
    const veld = screen.getByRole("combobox", { name: "Rekening" });
    await userEvent.type(veld, "0");
    expect(screen.getAllByRole("option")).toHaveLength(2);
    await userEvent.keyboard("{ArrowDown}{Enter}");
    expect(screen.getByTestId("waarde")).toHaveTextContent("6300");
    expect(verzend).not.toHaveBeenCalled();
  });

  it("Enter in een veld met een eerdere keuze verandert die keuze niet door de eerste optie te kiezen", async () => {
    const verzend = vi.fn();
    render(<Formulier begin="6300" onVerzend={verzend} />);
    const veld = screen.getByRole("combobox", { name: "Rekening" });
    await userEvent.click(veld);
    // De eerder gekozen optie is gemarkeerd, niet de eerste van de lijst.
    expect(veld).toHaveAttribute("aria-activedescendant", screen.getByRole("option", { name: "6300 Software en abonnementen" }).id);
    await userEvent.keyboard("{Enter}");
    expect(screen.getByTestId("waarde")).toHaveTextContent("6300");
    expect(verzend).not.toHaveBeenCalled();
    await userEvent.keyboard("{Enter}");
    expect(verzend).toHaveBeenCalledWith("6300");
  });

  it("halve zoektekst na Escape vervalt (de keuze is dan leeg); daarna werkt Enter als in elk tekstveld", async () => {
    const verzend = vi.fn();
    render(<Formulier begin="1100" onVerzend={verzend} />);
    const veld = screen.getByRole("combobox", { name: "Rekening" });
    await userEvent.click(veld);
    await userEvent.type(veld, "x{Enter}");
    expect(verzend).not.toHaveBeenCalled();
    await userEvent.keyboard("{Escape}");
    expect(veld).toHaveValue("");
    expect(veld).toHaveAttribute("aria-expanded", "false");
    await userEvent.keyboard("{Enter}");
    // Gesloten lijst, niets getypt: het formulier beslist zelf of een lege keuze mag.
    expect(verzend).toHaveBeenCalledTimes(1);
    expect(verzend).toHaveBeenCalledWith("");
  });

  it("Enter tijdens IME-samenstelling kiest niets", async () => {
    const verzend = vi.fn();
    render(<Formulier onVerzend={verzend} />);
    const veld = screen.getByRole("combobox", { name: "Rekening" });
    await userEvent.type(veld, "kasban");
    fireEvent.keyDown(veld, { key: "Enter", isComposing: true });
    expect(screen.getByTestId("waarde")).toHaveTextContent("");
    expect(verzend).not.toHaveBeenCalled();
  });

  it("pijl omlaag opent de gesloten lijst op de gekozen optie", async () => {
    render(<Formulier begin="6300" onVerzend={vi.fn()} />);
    const veld = screen.getByRole("combobox", { name: "Rekening" });
    await userEvent.click(veld);
    await userEvent.keyboard("{Escape}");
    expect(veld).toHaveAttribute("aria-expanded", "false");
    await userEvent.keyboard("{ArrowDown}");
    expect(veld).toHaveAttribute("aria-expanded", "true");
    expect(veld).toHaveAttribute("aria-activedescendant", screen.getByRole("option", { name: "6300 Software en abonnementen" }).id);
  });

  it("is toegankelijk met een open lijst en een gemarkeerde optie", async () => {
    const { container } = render(<Formulier begin="6300" onVerzend={vi.fn()} />);
    await userEvent.click(screen.getByRole("combobox", { name: "Rekening" }));
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });
});

async function controleerWcag22(element: Element): Promise<string[]> {
  const uitkomst = await axe.run(element, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false } },
  });
  return uitkomst.violations.map((v) => `${v.id}: ${v.help}`);
}

describe("Zoekkeuze: dubbele sleutels en tijdelijke selectiefout", () => {
  it("rendert opties met dubbele of lege waarden zonder React-sleutelwaarschuwingen", async () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    try {
      const dubbeleOpties = [
        { waarde: "", label: "Nog in te delen" },
        { waarde: "", label: "Geen grootboekrekening" },
        { waarde: "1", label: "1100 Bank A" },
        { waarde: "1", label: "1100 Bank B" },
        { waarde: "1", label: "1100 Bank B" },
      ];
      function DubbelProef() {
        const [waarde, setWaarde] = useState("");
        const [waarden, setWaarden] = useState<string[]>(["1"]);
        return (
          <>
            <Zoekkeuze label="Grootboekrekening" opties={dubbeleOpties} waarde={waarde} onChange={setWaarde} geenResultaat="Geen rekening gevonden." />
            <Zoekkeuze
              label="Rekeningen"
              opties={dubbeleOpties}
              waarde=""
              onChange={() => {}}
              geenResultaat="Geen rekening gevonden."
              meervoudig
              waarden={waarden}
              onWijzig={setWaarden}
            />
          </>
        );
      }

      const { container } = render(<DubbelProef />);
      const veld = screen.getByRole("combobox", { name: "Grootboekrekening" });
      await userEvent.click(veld);
      expect(screen.getAllByRole("option")).toHaveLength(5);

      await userEvent.type(veld, "Bank");
      expect(screen.getAllByRole("option")).toHaveLength(3);
      await userEvent.keyboard("{ArrowDown}{Enter}");
      expect(veld).toHaveAttribute("aria-expanded", "false");

      const sleutelWaarschuwingen = consoleError.mock.calls.filter((args) =>
        args.some((arg) => typeof arg === "string" && arg.includes("same key")),
      );
      expect(sleutelWaarschuwingen).toEqual([]);
      expect(await controleerToegankelijkheid(container)).toEqual([]);
      expect(await controleerWcag22(container)).toEqual([]);
    } finally {
      consoleError.mockRestore();
    }
  });

  it("toont bij Enter op een lege resultatenlijst aria-invalid en foutfeedback en blokkeert verzending", async () => {
    const verzend = vi.fn();
    const { container } = render(<Formulier onVerzend={verzend} />);
    const veld = screen.getByRole("combobox", { name: "Rekening" });

    await userEvent.type(veld, "xyz");
    expect(veld).not.toHaveAttribute("aria-invalid");
    expect(screen.queryByRole("alert")).toBeNull();

    await userEvent.keyboard("{Enter}");
    expect(verzend).not.toHaveBeenCalled();
    expect(veld).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByText("Ongeldige invoer")).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("Geen optie gekozen. Kies een optie uit de lijst.");
    expect(veld).toHaveAccessibleDescription(/Geen optie gekozen\. Kies een optie uit de lijst\./);
    expect(await controleerToegankelijkheid(container)).toEqual([]);
    expect(await controleerWcag22(container)).toEqual([]);
  });

  it("wist de tijdelijke selectiefout zodra de invoertekst verandert", async () => {
    const verzend = vi.fn();
    render(<Formulier onVerzend={verzend} />);
    const veld = screen.getByRole("combobox", { name: "Rekening" });

    await userEvent.type(veld, "xyz{Enter}");
    expect(veld).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("alert")).toBeInTheDocument();

    await userEvent.keyboard("{Backspace}");
    expect(veld).not.toHaveAttribute("aria-invalid");
    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.queryByText("Ongeldige invoer")).toBeNull();
  });

  it("wist de tijdelijke selectiefout wanneer de lijst sluit bij blur of Escape", async () => {
    const verzend = vi.fn();
    render(<Formulier onVerzend={verzend} />);
    const veld = screen.getByRole("combobox", { name: "Rekening" });

    await userEvent.type(veld, "xyz{Enter}");
    expect(veld).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("alert")).toBeInTheDocument();

    await userEvent.tab();
    expect(veld).toHaveAttribute("aria-expanded", "false");
    expect(veld).not.toHaveAttribute("aria-invalid");
    expect(screen.queryByRole("alert")).toBeNull();

    await userEvent.type(veld, "xyz{Enter}");
    expect(veld).toHaveAttribute("aria-invalid", "true");

    await userEvent.keyboard("{Escape}");
    expect(veld).toHaveAttribute("aria-expanded", "false");
    expect(veld).not.toHaveAttribute("aria-invalid");
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("toont bij Enter zonder gemarkeerde optie een fout die bij een geldige keuze verdwijnt, terwijl een externe fout voorrang houdt", async () => {
    const { rerender } = render(
      <Zoekkeuze label="Rekening" opties={opties} waarde="" onChange={() => {}} geenResultaat="Geen rekening gevonden." />,
    );
    const veld = screen.getByRole("combobox", { name: "Rekening" });

    await userEvent.click(veld);
    await userEvent.keyboard("{Enter}");
    expect(veld).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("alert")).toHaveTextContent("Geen optie gekozen. Kies een optie uit de lijst.");

    await userEvent.keyboard("{ArrowDown}{Enter}");
    expect(veld).not.toHaveAttribute("aria-invalid");
    expect(screen.queryByRole("alert")).toBeNull();

    rerender(
      <Zoekkeuze
        label="Rekening"
        opties={opties}
        waarde=""
        onChange={() => {}}
        fout="Kies een grootboekrekening."
        geenResultaat="Geen rekening gevonden."
      />,
    );
    expect(veld).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("alert")).toHaveTextContent("Kies een grootboekrekening.");
    await userEvent.type(veld, "1100");
    expect(veld).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("alert")).toHaveTextContent("Kies een grootboekrekening.");
  });
});

describe("Zoekkeuze: optienormalisatie en selectiefout-feedback", () => {
  it("normaliseert ontbrekende en dubbele optiewaarden zonder React-sleutelwaarschuwingen en met 1-op-1 aria-activedescendant", async () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    const consoleWarn = vi.spyOn(console, "warn").mockImplementation(() => {});
    try {
      const lijstMetDubbelen = [
        { waarde: "", label: "Rekening zonder code A" },
        { waarde: undefined as unknown as string, label: "Rekening zonder code B" },
        { waarde: "1100", label: "1100 Bank hoofdrekening" },
        { waarde: "1100", label: "1100 Bank hoofdrekening" },
        { waarde: "1100", label: "1100 Bank spaarrekening" },
      ];
      function ProefDubbel() {
        const [waarde, setWaarde] = useState("");
        return (
          <>
            <Zoekkeuze
              label="Rekening"
              opties={lijstMetDubbelen}
              waarde={waarde}
              onChange={setWaarde}
              geenResultaat="Geen rekening gevonden."
            />
            <output data-testid="waarde">{waarde}</output>
          </>
        );
      }

      const { container } = render(<ProefDubbel />);
      const veld = screen.getByRole("combobox", { name: "Rekening" });

      // Zonder eerdere keuze staat het veld leeg, ook als opties een lege waarde bevatten.
      expect(veld).toHaveValue("");
      await userEvent.click(veld);
      expect(veld).not.toHaveAttribute("aria-activedescendant");

      const gerenderdeOpties = screen.getAllByRole("option");
      expect(gerenderdeOpties.map((el) => el.textContent)).toEqual([
        "Rekening zonder code A",
        "Rekening zonder code B",
        "1100 Bank hoofdrekening",
        "1100 Bank hoofdrekening",
        "1100 Bank spaarrekening",
      ]);

      // Elke gerenderde optie heeft een unieke getokeniseerde id die 1-op-1 overeenkomt met aria-activedescendant.
      const ids = gerenderdeOpties.map((el) => el.id);
      expect(new Set(ids).size).toBe(gerenderdeOpties.length);
      for (const optieId of ids) {
        expect(optieId).toMatch(/-optie-\d+$/);
      }

      await userEvent.keyboard("{ArrowDown}{ArrowDown}");
      expect(veld).toHaveAttribute("aria-activedescendant", gerenderdeOpties[1]?.id);
      expect(await controleerToegankelijkheid(container)).toEqual([]);

      await userEvent.keyboard("{Enter}");
      expect(veld).toHaveValue("Rekening zonder code B");
      expect(veld).toHaveAttribute("aria-expanded", "false");

      // Navigeer vanaf de eerder gekozen optie (index 1) naar de laatste '1100'-optie (index 4).
      await userEvent.keyboard("{ArrowDown}{ArrowDown}{ArrowDown}{ArrowDown}{Enter}");
      expect(screen.getByTestId("waarde")).toHaveTextContent("1100");
      expect(veld).toHaveValue("1100 Bank spaarrekening");

      expect(consoleError).not.toHaveBeenCalled();
      expect(consoleWarn).not.toHaveBeenCalled();
    } finally {
      consoleError.mockRestore();
      consoleWarn.mockRestore();
    }
  });

  it("kondigt een mislukte Enter-keuze aan via een assertieve statusregio en toont een foutrand tot typen of focuswissel", async () => {
    const verzend = vi.fn();
    const { container } = render(<Formulier onVerzend={verzend} />);
    const veld = screen.getByRole("combobox", { name: "Rekening" });
    const statusRegio = container.querySelector('[role="status"][aria-live="assertive"]');
    expect(statusRegio).not.toBeNull();

    expect(statusRegio).toHaveAttribute("aria-live", "assertive");
    expect(statusRegio).toHaveTextContent("");
    expect(veld).not.toHaveAttribute("aria-invalid");
    expect(veld.className).not.toMatch(/(?:^|\s)border-error(?:\s|$)/);

    await userEvent.type(veld, "onbekend{Enter}");

    // F34 blijft behouden: geen formulierverzending en geen keuze.
    expect(verzend).not.toHaveBeenCalled();
    expect(screen.getByTestId("waarde")).toHaveTextContent("");

    // Schermlezers en visuele gebruikers krijgen direct terugkoppeling.
    expect(statusRegio).toHaveAttribute("aria-live", "assertive");
    expect(statusRegio).toHaveTextContent("Geen rekening gevonden. Geen optie gekozen.");
    expect(veld).toHaveAttribute("aria-invalid", "true");
    expect(veld.className).toMatch(/(?:^|\s)border-error(?:\s|$)/);
    expect(await controleerToegankelijkheid(container)).toEqual([]);

    // Zodra de gebruiker verder typt, verdwijnen foutrand en foutstatus.
    await userEvent.type(veld, "x");
    expect(veld).not.toHaveAttribute("aria-invalid");
    expect(veld.className).not.toMatch(/(?:^|\s)border-error(?:\s|$)/);
    expect(statusRegio).toHaveTextContent("");

    // Opnieuw Enter drukken op de lege zoeklijst zet de foutstatus weer aan; focusverlies wist haar.
    await userEvent.keyboard("{Enter}");
    expect(veld).toHaveAttribute("aria-invalid", "true");
    expect(veld.className).toMatch(/(?:^|\s)border-error(?:\s|$)/);
    expect(statusRegio).toHaveTextContent("Geen rekening gevonden. Geen optie gekozen.");

    await userEvent.tab();
    expect(veld).not.toHaveAttribute("aria-invalid");
    expect(veld.className).not.toMatch(/(?:^|\s)border-error(?:\s|$)/);
    expect(statusRegio).toHaveTextContent("");
  });

  it("combineert doorgegeven aria-describedby met selectiefout-status en portaalt ook de lege zoekmelding binnen een dialoog", async () => {
    const { container } = render(
      <div role="dialog" aria-label="Boekingsregel">
        <p id="extra-uitleg">Kies een bestaande grootboekrekening.</p>
        <Zoekkeuze
          id="dialoog-rekening"
          label="Rekening"
          opties={opties}
          waarde=""
          onChange={() => undefined}
          aria-describedby="extra-uitleg"
          geenResultaat="Geen rekening gevonden."
        />
      </div>,
    );

    const dialoog = screen.getByRole("dialog", { name: "Boekingsregel" });
    const veld = screen.getByRole("combobox", { name: "Rekening" });

    await userEvent.type(veld, "onbekend{Enter}");

    const leegMelding = screen.getByText("Geen rekening gevonden.");
    expect(dialoog).toContainElement(leegMelding);
    expect(leegMelding.parentElement?.parentElement).toBe(dialoog);

    const beschrijving = veld.getAttribute("aria-describedby") ?? "";
    expect(beschrijving).toContain("extra-uitleg");
    expect(beschrijving).toContain("dialoog-rekening-selectie-status");
    expect(veld).toHaveAttribute("aria-invalid", "true");
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });

  it("neemt label-fallbacks op in de optiesleutels wanneer waarde leeg of dubbel is", async () => {
    render(
      <Zoekkeuze
        id="rekening-sleutels"
        label="Rekening"
        opties={[
          { waarde: "", label: "Nog in te delen" },
          { waarde: "", label: "Kruisposten" },
          { waarde: "1100", label: "1100 Bank hoofdrekening" },
          { waarde: "1100", label: "1100 Bank spaarrekening" },
          { waarde: "", label: "" },
        ]}
        waarde=""
        onChange={() => undefined}
        geenResultaat="Geen rekening gevonden."
      />,
    );

    await userEvent.click(screen.getByRole("combobox", { name: "Rekening" }));
    const ids = screen.getAllByRole("option").map((el) => el.id);
    expect(new Set(ids).size).toBe(5);
    expect(ids[0]).toContain("Nog_in_te_delen-optie-0");
    expect(ids[1]).toContain("Kruisposten-optie-1");
    expect(ids[2]).toContain("1100-1100_Bank_hoofdrekening-optie-2");
    expect(ids[3]).toContain("1100-1100_Bank_spaarrekening-optie-3");
    expect(ids[4]).toContain("leeg-optie-4");
  });

  it("houdt aria-activedescendant en visuele markering synchroon bij uitgeschakelde opties aan kop, staart of als huidige waarde", async () => {
    const kies = vi.fn();
    const { container, rerender } = render(
      <Zoekkeuze
        label="Rekening"
        opties={[
          { waarde: "oud-begin", label: "0001 Vervallen beginrekening", uitgeschakeld: true },
          { waarde: "1100", label: "1100 Bank - betaalrekening" },
          { waarde: "6300", label: "6300 Software en abonnementen" },
          { waarde: "oud-eind", label: "9999 Vervallen eindrekening", uitgeschakeld: true },
        ]}
        waarde="oud-begin"
        onChange={kies}
        geenResultaat="Geen rekening gevonden."
      />,
    );

    const veld = screen.getByRole("combobox", { name: "Rekening" });
    await userEvent.click(veld);
    // Een uitgeschakelde huidige waarde mag niet als actief element worden aangewezen.
    expect(veld).not.toHaveAttribute("aria-activedescendant");

    // Pijl omlaag slaat de uitgeschakelde kopoptie over en markeert 1100.
    await userEvent.keyboard("{ArrowDown}");
    const optie1100 = screen.getByRole("option", { name: "1100 Bank - betaalrekening" });
    const optie6300 = screen.getByRole("option", { name: "6300 Software en abonnementen" });
    expect(veld).toHaveAttribute("aria-activedescendant", optie1100.id);
    expect(optie1100.className).toContain("bg-surface-container");

    // Pijl omhoog tegen een uitgeschakelde kopoptie aan behoudt de huidige markering i.p.v. terug te vallen op niets.
    await userEvent.keyboard("{ArrowUp}");
    expect(veld).toHaveAttribute("aria-activedescendant", optie1100.id);
    expect(optie1100.className).toContain("bg-surface-container");

    // Pijl omlaag naar 6300 en nogmaals omlaag tegen de uitgeschakelde staartoptie aan behoudt 6300.
    await userEvent.keyboard("{ArrowDown}{ArrowDown}");
    expect(veld).toHaveAttribute("aria-activedescendant", optie6300.id);
    expect(optie6300.className).toContain("bg-surface-container");
    expect(await controleerToegankelijkheid(container)).toEqual([]);

    // Krimpt de optielijst dynamisch, dan blijft aria-activedescendant gekoppeld aan een bestaande bruikbare optie.
    rerender(
      <Zoekkeuze
        label="Rekening"
        opties={[{ waarde: "1100", label: "1100 Bank - betaalrekening" }]}
        waarde=""
        onChange={kies}
        geenResultaat="Geen rekening gevonden."
      />,
    );
    const overgebleven = screen.getByRole("option", { name: "1100 Bank - betaalrekening" });
    expect(veld).toHaveAttribute("aria-activedescendant", overgebleven.id);
    expect(overgebleven.className).toContain("bg-surface-container");

    await userEvent.keyboard("{Enter}");
    expect(kies).toHaveBeenCalledWith("1100");
  });

  it("biedt na een onbekende zoekopdracht met Enter een directe herstelknop 'Zoektekst wissen' zonder de focus vast te zetten", async () => {
    const verzend = vi.fn();
    const { container } = render(<Formulier onVerzend={verzend} />);
    const veld = screen.getByRole("combobox", { name: "Rekening" });
    const opslaanKnop = screen.getByRole("button", { name: "Opslaan" });

    await userEvent.type(veld, "onbekend{Enter}");
    expect(verzend).not.toHaveBeenCalled();
    expect(veld).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("alert")).toHaveTextContent("Geen optie gekozen. Kies een optie uit de lijst.");

    const wisKnop = screen.getByRole("button", { name: "Zoektekst wissen" });
    expect(wisKnop).toBeInTheDocument();
    expect(await controleerToegankelijkheid(container)).toEqual([]);

    // Herstel via de knop wist zoektekst en foutmelding, houdt focus op het veld en heropent de bruikbare opties.
    await userEvent.click(wisKnop);
    expect(veld).toHaveFocus();
    expect(veld).toHaveValue("");
    expect(veld).not.toHaveAttribute("aria-invalid");
    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.getAllByRole("option")).toHaveLength(2);
    expect(veld).toHaveAttribute("aria-activedescendant", screen.getByRole("option", { name: "1100 Bank - betaalrekening" }).id);

    // Ook bij een nieuwe mislukte zoekopdracht zet Zoekkeuze de toetsenbordfocus niet vast: Tab gaat direct naar de volgende knop.
    await userEvent.type(veld, "onbekend{Enter}");
    expect(veld).toHaveAttribute("aria-invalid", "true");
    await userEvent.tab();
    expect(opslaanKnop).toHaveFocus();
    expect(veld).toHaveAttribute("aria-expanded", "false");
    expect(veld).not.toHaveAttribute("aria-invalid");
  });
  // D1 (ontwerpreview IMMERSIEF-BATCH-3): het label van Zoekkeuze en MeervoudigeKeuzelijst heeft hetzelfde gewicht
  // als het label van elk ander veld (VeldLabel in Invoer.tsx), zodat velden naast elkaar gelijk ogen.
  it("label heeft hetzelfde gewicht als het label van Invoer", () => {
    render(
      <>
        <Invoerveld label="Omschrijving" value="" onChange={() => {}} />
        <Zoekkeuze label="Rekening" opties={opties} waarde="" onChange={() => {}} geenResultaat="Niets gevonden." />
        <Zoekkeuze label="Relatie" uitleg={{ kort: "Kies een relatie." }} opties={opties} waarde="" onChange={() => {}} geenResultaat="Niets gevonden." />
        <MeervoudigeKeuzelijst label="Kostenplaatsen" opties={opties} waarden={[]} onWijzig={() => {}} />
      </>,
    );
    expect(screen.getByText("Omschrijving").className).toContain("font-semibold");
    for (const naam of ["Rekening", "Relatie", "Kostenplaatsen"]) {
      expect(screen.getByText(naam).className).toContain("font-semibold");
    }
  });
  // F1 (ontwerpreview IMMERSIEF-BATCH-3): geen veldlabel of groepslegenda in packages/ui is lichter dan VeldLabel.
  it("veldlabels in de componentbronnen dragen font-semibold", async () => {
    const { readFileSync } = await import("node:fs");
    const { resolve } = await import("node:path");
    for (const bestand of ["Wachtwoordveld.tsx", "Codeveld.tsx", "Beoordeling.tsx", "Keuzevelden.tsx", "Zoekveld.tsx", "Zoekkeuze.tsx", "HulpPaneel.tsx", "Selectievakje.tsx"]) {
      const bron = readFileSync(resolve(__dirname, "componenten", bestand), "utf8");
      const labels = bron.match(/<(?:label|legend|p|span)\b[^>]*text-label-md[^>]*text-on-surface(?:-variant)?["\s}][^>]*>/g) ?? [];
      expect(labels.length, bestand).toBeGreaterThan(0);
      for (const regel of labels) expect(regel, bestand).toContain("font-semibold");
    }
  });
});
