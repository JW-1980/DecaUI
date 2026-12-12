import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { Keuzerondjegroep } from "./Keuzevelden";
import { Keuzekaarten } from "./Keuzekaarten";
import { Tabs } from "./Tabs";
import { Gegevenslijst } from "./Gegevenslijst";
import { Datumveld } from "./Invoer";
import { Afbeelding } from "./Afbeelding";
import { Veldgroep } from "./Veldgroep";
import { Bestandskiezer } from "./Bestandskiezer";
import { Zoekveld } from "./Zoekveld";
import { Beoordeling } from "./Beoordeling";
import { Knop } from "./Knop";
import { Kleurveld } from "./Kleurveld";
import { Dialoog } from "./Dialoog";

// Uitbreidingen ronde 5 (01-12-2026), docs/COMPONENTEN.md §12f.

const opties = [
  { waarde: "per-regel", label: "Per regel", hulptekst: "Elke regel wordt apart afgerond.", icoon: <svg data-testid="icoon-a" /> },
  { waarde: "totaal", label: "Op het totaal", hulptekst: "Eén afronding per tarief.", voorbeeld: <span>€ 21,00</span> },
  { waarde: "uit", label: "Niet beschikbaar", uitgeschakeld: true },
];

function KaartenProef({ begin = null as string | null }) {
  const [w, setW] = useState<string | null>(begin);
  return <Keuzerondjegroep variant="kaarten" label="Afronding" opties={opties} waarde={w} onWijzig={setW} />;
}

describe("Keuzerondjegroep variant kaarten", () => {
  it("geeft elk rondje alleen de titel als naam en de uitleg als beschrijving", () => {
    render(<KaartenProef />);
    const rondje = screen.getByRole("radio", { name: "Per regel" });
    expect(rondje).toHaveAccessibleDescription("Elke regel wordt apart afgerond.");
    expect(screen.getByRole("radio", { name: "Op het totaal" })).toHaveAccessibleDescription("Eén afronding per tarief.");
    // Het voorbeeld en het pictogram zijn decoratief en geen deel van de naam.
    expect(screen.queryByRole("radio", { name: /€ 21,00/ })).toBeNull();
    expect(screen.getByTestId("icoon-a").parentElement).toHaveAttribute("aria-hidden", "true");
    expect(screen.getByRole("radio", { name: "Niet beschikbaar" })).toBeDisabled();
  });

  it("kiest met een klik op de kaart en markeert de gekozen kaart", async () => {
    render(<KaartenProef />);
    await userEvent.click(screen.getByText("Op het totaal"));
    expect(screen.getByRole("radio", { name: "Op het totaal" })).toBeChecked();
    expect(screen.getByText("Op het totaal").closest("label")).toHaveAttribute("data-gekozen");
    expect(screen.getByText("Per regel").closest("label")).not.toHaveAttribute("data-gekozen");
  });

  it("de lijstvariant blijft ongewijzigd (geen kaarten)", () => {
    const { container } = render(<Keuzerondjegroep label="A" opties={opties} waarde={null} onWijzig={() => {}} />);
    expect(container.querySelector('[data-variant="kaarten"]')).toBeNull();
  });
});

describe("Keuzerondjegroep ref", () => {
  it("wijst naar het gekozen rondje", () => {
    const ref = createRef<HTMLInputElement>();
    render(<Keuzerondjegroep ref={ref} label="A" opties={opties} waarde="totaal" onWijzig={() => {}} />);
    ref.current?.focus();
    expect(document.activeElement).toBe(screen.getByRole("radio", { name: /Op het totaal/ }));
  });

  it("wijst zonder keuze naar het eerste bruikbare rondje, ook in de kaartvariant", () => {
    const ref = createRef<HTMLInputElement>();
    render(
      <Keuzerondjegroep
        ref={ref}
        variant="kaarten"
        label="A"
        opties={[{ waarde: "x", label: "X", uitgeschakeld: true }, ...opties]}
        waarde={null}
        onWijzig={() => {}}
      />,
    );
    expect(ref.current).toBe(screen.getByRole("radio", { name: "Per regel" }));
  });

  it("is null als de hele groep uitgeschakeld is", () => {
    const ref = createRef<HTMLInputElement>();
    render(<Keuzerondjegroep ref={ref} disabled label="A" opties={opties} waarde="totaal" onWijzig={() => {}} />);
    expect(ref.current).toBeNull();
  });
});

describe("Keuzekaarten naam", () => {
  it("de naam van een kaart is alleen de titel, niet de inhoud of het label", () => {
    render(
      <Keuzekaarten
        legenda="Abonnement"
        naam="abo"
        waarde="a"
        onChange={() => {}}
        keuzes={[
          { waarde: "a", titel: "Basis", inhoud: "Voor zzp'ers.", aanbevolen: true },
          { waarde: "b", titel: "Plus", inhoud: "Met loon.", ondertitel: "door Jan" },
        ]}
      />,
    );
    expect(screen.getByRole("radio", { name: "Basis" })).toHaveAccessibleDescription("Voor zzp'ers.");
    expect(screen.getByRole("radio", { name: "Plus" })).toBeInTheDocument();
    expect(screen.queryByRole("radio", { name: /Aanbevolen/ })).toBeNull();
  });
});

describe("Tabs variant kaarten en href", () => {
  const tabs = [
    { id: "open", label: "Open", status: "3 open", icoon: <svg /> },
    { id: "klaar", label: "Klaar", status: "12" },
  ];

  it("toont pictogram en status in de tab; de status hoort bij de naam", () => {
    render(<Tabs variant="kaarten" label="Taken" tabs={tabs.map((t) => ({ ...t, inhoud: t.label }))} actief="open" onWijzig={() => {}} />);
    expect(screen.getByRole("tab", { name: /^Open,\s?3 open$/ })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tablist")).toHaveClass("grid");
  });

  it("een link-tab is een <a href>; pijltjes zetten roving tabIndex en focus zonder te activeren, en Spatie activeert", async () => {
    const onWijzig = vi.fn();
    render(
      <Tabs
        alleenLijst
        label="Secties"
        actief="a"
        onWijzig={onWijzig}
        tabs={[
          { id: "a", label: "Algemeen", href: "#/a" },
          { id: "b", label: "Btw", href: "#/b" },
        ]}
      />,
    );
    const a = screen.getByRole("tab", { name: "Algemeen" });
    const b = screen.getByRole("tab", { name: "Btw" });
    expect(a.tagName).toBe("A");
    expect(a).toHaveAttribute("href", "#/a");
    expect(a).toHaveAttribute("aria-current", "page");
    expect(a).toHaveAttribute("tabindex", "0");
    expect(b).toHaveAttribute("tabindex", "-1");
    a.focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(document.activeElement).toBe(b);
    expect(b).toHaveAttribute("tabindex", "0");
    expect(a).toHaveAttribute("tabindex", "-1");
    expect(onWijzig).not.toHaveBeenCalled();
    expect(b).toHaveAttribute("aria-selected", "false");
    await userEvent.keyboard(" ");
    expect(onWijzig).toHaveBeenCalledWith("b");
    await userEvent.keyboard("{ArrowRight}");
    expect(document.activeElement).toBe(a);
    expect(a).toHaveAttribute("tabindex", "0");
    expect(b).toHaveAttribute("tabindex", "-1");
  });

  it("zonder href blijft automatische activering met pijltjes", async () => {
    const onWijzig = vi.fn();
    render(<Tabs label="T" actief="a" onWijzig={onWijzig} tabs={[{ id: "a", label: "A", inhoud: "1" }, { id: "b", label: "B", inhoud: "2" }]} />);
    screen.getByRole("tab", { name: "A" }).focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(onWijzig).toHaveBeenCalledWith("b");
  });
});

// ---- Punten 2–5, 7–11, 13 en 15 -------------------------------------------------------------------------------

describe("Gegevenslijst ronde 5", () => {
  it("zet id en testId op de lijst en ondersteunt vier kolommen", () => {
    render(<Gegevenslijst id="gl" testId="gl-test" kolommen={4} items={[{ term: "A", waarde: "1" }]} />);
    const dl = screen.getByTestId("gl-test");
    expect(dl.tagName).toBe("DL");
    expect(dl).toHaveAttribute("id", "gl");
    expect(dl.className).toContain("lg:grid-cols-4");
  });

  it("past mono en waardeKlasse toe op de waarde", () => {
    render(<Gegevenslijst items={[{ term: "IBAN", waarde: "NL91ABNA0417164300", mono: true, waardeKlasse: "text-primary" }, { term: "Naam", waarde: "Jansen" }]} />);
    expect(screen.getByText("NL91ABNA0417164300")).toHaveClass("font-mono", "text-primary");
    expect(screen.getByText("Jansen")).not.toHaveClass("font-mono");
  });

  it("leegTeken={false} toont geen streepje maar houdt de spraaktekst; standaard blijft het streepje", () => {
    const { container, rerender } = render(<Gegevenslijst items={[{ term: "Telefoon", waarde: null }]} />);
    expect(container.querySelector("dd")?.textContent).toBe("—niet ingevuld");
    rerender(<Gegevenslijst leegTeken={false} items={[{ term: "Telefoon", waarde: null }]} />);
    expect(container.querySelector("dd")?.textContent).toBe("niet ingevuld");
    rerender(<Gegevenslijst leegTeken="n.v.t." items={[{ term: "Telefoon", waarde: "" }]} />);
    expect(container.querySelector("dd")?.textContent).toBe("n.v.t.niet ingevuld");
  });
});

describe("Datumveld readOnly en min/max", () => {
  it("readOnly: geen kalenderknop", () => {
    render(<Datumveld label="Datum" waarde="23-11-2026" readOnly />);
    expect(screen.queryByRole("button", { name: /kalender/ })).toBeNull();
    expect(screen.getByRole("textbox", { name: /Datum/ })).toHaveAttribute("readonly");
  });

  it("zonder readOnly blijft de kalenderknop", () => {
    render(<Datumveld label="Datum" waarde="" />);
    expect(screen.getByRole("button", { name: /kalender/ })).toBeEnabled();
  });

  it("geeft min en max door als attribuut én blijft valideren", async () => {
    render(<Datumveld label="Datum" waarde="01-01-2020" min="2026-01-01" max="2026-12-31" onWijzig={() => {}} />);
    const veld = screen.getByRole("textbox", { name: /Datum/ });
    expect(veld).toHaveAttribute("min", "2026-01-01");
    expect(veld).toHaveAttribute("max", "2026-12-31");
    fireEvent.blur(veld);
    // De data staan elk in een eigen `whitespace-nowrap`-span (geen afbreking midden in een datum); daarom de hele melding.
    expect(await screen.findByRole("alert")).toHaveTextContent(/Kies een datum tussen 01-01-2026 en 31-12-2026/);
  });
});

describe("Afbeelding verhouding vrij", () => {
  it("heeft geen vaste verhouding en geen absoluut gepositioneerd beeld", () => {
    render(<Afbeelding src="data:image/png;base64,iVBORw0KGgo=" alt="QR-code" verhouding="vrij" />);
    const img = screen.getByRole("img", { name: "QR-code" });
    expect(img).toHaveAttribute("data-verhouding", "vrij");
    expect(img).not.toHaveClass("absolute");
    expect(img.parentElement?.className).not.toMatch(/aspect-/);
  });

  it("toont zonder bron de terugval met een minimale hoogte", () => {
    render(<Afbeelding src={null} alt="Schermafbeelding" verhouding="vrij" />);
    expect(screen.getByRole("img", { name: /Schermafbeelding \(geen afbeelding beschikbaar\)/ })).toHaveClass("min-h-24");
  });

  it("een vaste verhouding blijft ongewijzigd", () => {
    render(<Afbeelding src="x.png" alt="Logo" verhouding="1/1" />);
    expect(screen.getByRole("img", { name: "Logo" })).toHaveClass("absolute");
  });
});

describe("Veldgroep ref en aria-describedby", () => {
  it("is met een ref een focusdoel (tabIndex -1) en koppelt een extra beschrijving", () => {
    const ref = createRef<HTMLFieldSetElement>();
    render(
      <>
        <p id="extra">Let op de termijn.</p>
        <Veldgroep ref={ref} legenda="Adres" verborgenLegenda hulp="Postcode en huisnummer." aria-describedby="extra">
          <input aria-label="Postcode" />
        </Veldgroep>
      </>,
    );
    const groep = screen.getByRole("group", { name: "Adres" });
    expect(groep).toHaveAttribute("tabindex", "-1");
    expect(groep).toHaveAccessibleDescription("Postcode en huisnummer. Let op de termijn.");
    ref.current?.focus();
    expect(document.activeElement).toBe(groep);
  });

  it("zonder ref geen tabindex", () => {
    render(
      <Veldgroep legenda="Adres">
        <input aria-label="Postcode" />
      </Veldgroep>,
    );
    expect(screen.getByRole("group", { name: "Adres" })).not.toHaveAttribute("tabindex");
  });
});

function sleep(el: Element, soort: "dragEnter" | "dragOver" | "drop" | "dragLeave", files: File[] = []) {
  const dataTransfer = { types: ["Files"], files, dropEffect: "none" };
  fireEvent[soort](el, { dataTransfer });
}

describe("Bestandskiezer sleepgebied", () => {
  const pdf = new File(["%PDF"], "factuur.pdf", { type: "application/pdf" });
  const png = new File(["x"], "bon.png", { type: "image/png" });

  it("geeft losgelaten bestanden door, met terugkoppeling tijdens het slepen en daarna", () => {
    const onKies = vi.fn();
    const { container } = render(
      <Bestandskiezer sleepgebied multiple onKies={onKies}>
        Bestanden kiezen
      </Bestandskiezer>,
    );
    const gebied = container.querySelector("[data-sleepgebied]") as HTMLElement;
    expect(gebied).toHaveTextContent("Sleep bestanden hierheen of");
    sleep(gebied, "dragEnter");
    expect(gebied).toHaveAttribute("data-sleept");
    expect(gebied).toHaveTextContent("Laat los om toe te voegen");
    sleep(gebied, "drop", [pdf, png]);
    expect(onKies).toHaveBeenCalledWith([pdf, png]);
    expect(gebied).not.toHaveAttribute("data-sleept");
    expect(screen.getByRole("status")).toHaveTextContent("2 bestanden ontvangen");
    // Het gebied is niet focusbaar; de knop blijft de bediening.
    expect(gebied).not.toHaveAttribute("tabindex");
    expect(screen.getByRole("button", { name: "Bestanden kiezen" })).toBeInTheDocument();
  });

  it("zonder multiple telt alleen het eerste bestand", () => {
    const onKies = vi.fn();
    const { container } = render(
      <Bestandskiezer sleepgebied onKies={onKies}>
        Kies
      </Bestandskiezer>,
    );
    sleep(container.querySelector("[data-sleepgebied]") as HTMLElement, "drop", [pdf, png]);
    expect(onKies).toHaveBeenCalledWith([pdf]);
  });

  it("uitgeschakeld negeert een drop", () => {
    const onKies = vi.fn();
    const { container } = render(
      <Bestandskiezer sleepgebied disabled onKies={onKies}>
        Kies
      </Bestandskiezer>,
    );
    const gebied = container.querySelector("[data-sleepgebied]") as HTMLElement;
    sleep(gebied, "dragEnter");
    expect(gebied).not.toHaveAttribute("data-sleept");
    sleep(gebied, "drop", [pdf]);
    expect(onKies).not.toHaveBeenCalled();
  });

  it("zonder sleepgebied geen gebied", () => {
    const { container } = render(<Bestandskiezer onKies={() => {}}>Kies</Bestandskiezer>);
    expect(container.querySelector("[data-sleepgebied]")).toBeNull();
  });
});

describe("Zoekveld autoFocus en onKlaar", () => {
  it("zet de focus bij autoFocus en meldt klaar bij Enter en bij verlaten", async () => {
    const onKlaar = vi.fn();
    function Proef() {
      const [w, setW] = useState("");
      return <Zoekveld label="Zoeken" waarde={w} onWijzig={setW} autoFocus onKlaar={onKlaar} />;
    }
    render(<Proef />);
    const veld = screen.getByRole("searchbox", { name: "Zoeken" });
    expect(document.activeElement).toBe(veld);
    await userEvent.type(veld, "jan{Enter}");
    expect(onKlaar).toHaveBeenLastCalledWith("jan");
    expect(onKlaar).toHaveBeenCalledTimes(1);
    fireEvent.blur(veld);
    expect(onKlaar).toHaveBeenCalledTimes(2);
  });

  it("zonder autoFocus geen focus", () => {
    render(<Zoekveld label="Zoeken" waarde="" onWijzig={() => {}} />);
    expect(document.activeElement).not.toBe(screen.getByRole("searchbox"));
  });
});

describe("Beoordeling", () => {
  it("invoer is een radiogroep met namen per ster en kiest met pijltjes", async () => {
    function Proef() {
      const [w, setW] = useState<number | null>(null);
      return <Beoordeling label="Hoe tevreden ben je?" waarde={w} onWijzig={setW} />;
    }
    render(<Proef />);
    expect(screen.getByRole("group", { name: "Hoe tevreden ben je?" })).toBeInTheDocument();
    expect(screen.getAllByRole("radio")).toHaveLength(5);
    expect(screen.getByText("Geen keuze")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("radio", { name: "3 sterren" }));
    expect(screen.getByRole("radio", { name: "3 sterren" })).toBeChecked();
    expect(screen.getByText("3 van 5")).toBeInTheDocument();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("radio", { name: "4 sterren" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "1 ster" })).not.toBeChecked();
  });

  it("alleen lezen is één afbeelding met de waarde in de naam", () => {
    const { rerender } = render(<Beoordeling label="Score" waarde={4} />);
    expect(screen.getByRole("img", { name: "Score: 4 van 5 sterren" })).toBeInTheDocument();
    expect(screen.queryByRole("radio")).toBeNull();
    rerender(<Beoordeling label="Score" waarde={null} alleenLezen onWijzig={() => {}} />);
    expect(screen.getByRole("img", { name: "Score: nog geen beoordeling" })).toBeInTheDocument();
  });

  it("weigert een ongeldige waarde of max, en koppelt een fout", () => {
    const stil = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<Beoordeling label="S" waarde={6} />)).toThrow(/1 tot en met 5/);
    expect(() => render(<Beoordeling label="S" waarde={2.5} />)).toThrow();
    expect(() => render(<Beoordeling label="S" waarde={null} max={2} />)).toThrow(/max/);
    stil.mockRestore();
    render(<Beoordeling label="Tevreden" waarde={null} onWijzig={() => {}} fout="Kies een aantal sterren." />);
    expect(screen.getByRole("group", { name: "Tevreden" })).toHaveAccessibleDescription(/Kies een aantal sterren/);
  });

  it("uitgeschakeld: rondjes uit", () => {
    render(<Beoordeling label="S" waarde={2} onWijzig={() => {}} disabled />);
    for (const r of screen.getAllByRole("radio")) expect(r).toBeDisabled();
  });
});

describe("Knop variant tegel", () => {
  it("zet het pictogram boven de tekst en kan gestippeld", async () => {
    const klik = vi.fn();
    render(
      <Knop variant="tegel" gestippeld icoon={<svg data-testid="ic" />} onClick={klik}>
        Bon uploaden
      </Knop>,
    );
    const knop = screen.getByRole("button", { name: "Bon uploaden" });
    expect(knop).toHaveClass("flex-col", "border-dashed", "min-h-24");
    expect(screen.getByTestId("ic").parentElement).toHaveAttribute("data-knop-icoon");
    await userEvent.click(knop);
    expect(klik).toHaveBeenCalledTimes(1);
  });

  it("zonder gestippeld geen stippellijn; gestippeld werkt niet op andere varianten", () => {
    render(
      <>
        <Knop variant="tegel">Nieuwe factuur</Knop>
        <Knop gestippeld>Gewoon</Knop>
      </>,
    );
    expect(screen.getByRole("button", { name: "Nieuwe factuur" })).not.toHaveClass("border-dashed");
    expect(screen.getByRole("button", { name: "Gewoon" })).not.toHaveClass("border-dashed");
  });
});

describe("Kleurveld standaard en null", () => {
  it("markeert de standaardkleur en zet met de knop terug", async () => {
    const onWijzig = vi.fn();
    function Proef() {
      const [k, setK] = useState<string | null>("#ff0000");
      return (
        <Kleurveld
          label="Accentkleur"
          waarde={k}
          standaard="#1a6b3c"
          onWijzig={(h) => {
            onWijzig(h);
            setK(h);
          }}
        />
      );
    }
    render(<Proef />);
    await userEvent.click(screen.getByRole("button", { name: "Accentkleur: standaardkleur herstellen" }));
    expect(onWijzig).toHaveBeenLastCalledWith("#1a6b3c");
    expect(screen.getByRole("textbox", { name: "Accentkleur" })).toHaveValue("#1a6b3c");
    expect(screen.queryByRole("button", { name: /standaardkleur herstellen/ })).toBeNull();
    expect(screen.getByRole("textbox", { name: "Accentkleur" })).toHaveAccessibleDescription(/Standaard/);
  });

  it("accepteert null als lege waarde en toont dan de herstelknop", () => {
    render(<Kleurveld label="Kleur" waarde={null} standaard="#000000" onWijzig={() => {}} />);
    expect(screen.getByRole("textbox", { name: "Kleur" })).toHaveValue("");
    expect(screen.getByRole("button", { name: "Kleur: standaardkleur herstellen" })).toBeInTheDocument();
  });

  it("zonder standaard geen markering of knop", () => {
    render(<Kleurveld label="Kleur" waarde="#1a6b3c" onWijzig={() => {}} />);
    expect(screen.queryByRole("button", { name: /standaardkleur/ })).toBeNull();
    expect(screen.queryByText("Standaard")).toBeNull();
  });
});

describe("Dialoog variant blad", () => {
  it("zonder titel: benoemd door een kop in de inhoud, geen kop of sluitknop", () => {
    render(
      <Dialoog open onOpenChange={() => {}} variant="blad" aria-labelledby="blad-kop">
        <h2 id="blad-kop">Administratie kiezen</h2>
        <button>Jansen BV</button>
      </Dialoog>,
    );
    const dialoog = screen.getByRole("dialog", { name: "Administratie kiezen" });
    expect(dialoog).toHaveAttribute("data-variant", "blad");
    expect(dialoog).toHaveAttribute("aria-modal", "true");
    expect(screen.queryByRole("button", { name: "Sluiten" })).toBeNull();
    expect(dialoog.querySelector("[data-blad-greep]")).not.toBeNull();
  });

  it("met titel en voet: de gewone kop en de knoppen onder elkaar", () => {
    render(
      <Dialoog open onOpenChange={() => {}} variant="blad" titel="Verbinding verbreken" voet={<button>Verbreken</button>}>
        <p>Weet je het zeker?</p>
      </Dialoog>,
    );
    expect(screen.getByRole("dialog", { name: "Verbinding verbreken" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Sluiten" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Verbreken" }).parentElement).toHaveClass("flex-col");
  });

  it("sluit met Escape via onOpenChange", async () => {
    const onOpenChange = vi.fn();
    render(
      <Dialoog open onOpenChange={onOpenChange} variant="blad" aria-label="Snelle acties">
        <button>Scannen</button>
      </Dialoog>,
    );
    expect(screen.getByRole("dialog", { name: "Snelle acties" })).toBeInTheDocument();
    await userEvent.keyboard("{Escape}");
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("weigert een blad zonder titel en zonder naam, en een gewoon venster zonder titel", () => {
    const stil = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<Dialoog open onOpenChange={() => {}} variant="blad">x</Dialoog>)).toThrow(/titel/);
    expect(() => render(<Dialoog open onOpenChange={() => {}} aria-label="X">x</Dialoog>)).toThrow(/titel/);
    stil.mockRestore();
  });
});
