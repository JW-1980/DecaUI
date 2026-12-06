import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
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
