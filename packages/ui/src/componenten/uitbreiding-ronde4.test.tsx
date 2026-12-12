import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { Datumveld } from "./Invoer";
import { Tabpaneel, Tabs } from "./Tabs";
import { MeerUitleg } from "./MeerUitleg";
import { Uitklapper } from "./Uitklapper";
import { Keuzerondjegroep } from "./Keuzevelden";
import { SelectievakjeGroep } from "./Selectievakje";
import { Schakelaar } from "./Schakelaar";
import { Gegevenslijst } from "./Gegevenslijst";
import { Wachtwoordveld } from "./Wachtwoordveld";
import { Kleurveld, leesKleur } from "./Kleurveld";
import { fireEvent } from "@testing-library/react";
import { Paginakop } from "./Paginakop";
import { KnopLink } from "./Knop";
import { Documentviewer } from "./Documentviewer";

function IsoProef({ onIso, begin = "2026-11-23" }: { onIso: (iso: string | null) => void; begin?: string }) {
  const [iso, setIso] = useState(begin);
  return (
    <>
      <Datumveld
        label="Datum"
        kalender={false}
        iso={iso}
        onIso={(nieuw) => {
          onIso(nieuw);
          setIso(nieuw ?? "");
        }}
      />
      <button type="button" onClick={() => setIso("2026-01-02")}>
        Zet van buiten
      </button>
      <output data-testid="iso">{iso}</output>
    </>
  );
}

describe("Datumveld in ISO-modus", () => {
  it("toont de ISO-waarde als dd-mm-jjjj en meldt een geldige getypte datum als ISO", async () => {
    const gebruiker = userEvent.setup();
    const onIso = vi.fn();
    render(<IsoProef onIso={onIso} />);
    const veld = screen.getByRole("textbox", { name: "Datum" });
    expect(veld).toHaveValue("23-11-2026");
    await gebruiker.clear(veld);
    expect(onIso).toHaveBeenLastCalledWith(null);
    await gebruiker.type(veld, "05032026");
    expect(veld).toHaveValue("05-03-2026");
    expect(onIso).toHaveBeenLastCalledWith("2026-03-05");
    expect(screen.getByTestId("iso")).toHaveTextContent("2026-03-05");
  });

  it("meldt een ongeldige datum nooit als waarde, houdt de tekst staan en toont de fout na blur", async () => {
    const gebruiker = userEvent.setup();
    const onIso = vi.fn();
    render(<IsoProef onIso={onIso} begin="" />);
    const veld = screen.getByRole("textbox", { name: "Datum" });
    await gebruiker.type(veld, "31022026");
    await gebruiker.tab();
    expect(onIso.mock.calls.every(([w]) => w === null)).toBe(true);
    expect(veld).toHaveValue("31-02-2026");
    expect(veld).toHaveAttribute("aria-invalid", "true");
  });

  it("ververst de tekst als de ISO-waarde van buiten verandert", async () => {
    const gebruiker = userEvent.setup();
    render(<IsoProef onIso={vi.fn()} />);
    await gebruiker.click(screen.getByRole("button", { name: "Zet van buiten" }));
    expect(screen.getByRole("textbox", { name: "Datum" })).toHaveValue("02-01-2026");
  });
});

function TabsLijstProef() {
  const [actief, setActief] = useState("a");
  return (
    <>
      <Tabs
        label="Onderdelen"
        alleenLijst
        actief={actief}
        onWijzig={setActief}
        tabs={[
          { id: "a", label: "Eerste", tabId: "tab-a", paneelId: "paneel" },
          { id: "b", label: "Tweede", tabId: "tab-b", paneelId: "paneel" },
        ]}
      />
      <Tabpaneel id="paneel" tabId={actief === "a" ? "tab-a" : "tab-b"}>
        Inhoud {actief}
      </Tabpaneel>
    </>
  );
}

describe("Tabs alleenLijst met Tabpaneel", () => {
  it("tekent geen eigen paneel en koppelt de actieve tab aan het paneel van buiten", async () => {
    const gebruiker = userEvent.setup();
    render(<TabsLijstProef />);
    expect(screen.getAllByRole("tabpanel")).toHaveLength(1);
    const eerste = screen.getByRole("tab", { name: "Eerste" });
    expect(eerste).toHaveAttribute("id", "tab-a");
    expect(eerste).toHaveAttribute("aria-controls", "paneel");
    expect(screen.getByRole("tabpanel", { name: "Eerste" })).toHaveTextContent("Inhoud a");
    eerste.focus();
    await gebruiker.keyboard("{ArrowRight}");
    const tweede = screen.getByRole("tab", { name: "Tweede" });
    expect(tweede).toHaveFocus();
    expect(tweede).toHaveAttribute("aria-selected", "true");
    expect(eerste).not.toHaveAttribute("aria-controls");
    expect(screen.getByRole("tabpanel", { name: "Tweede" })).toHaveTextContent("Inhoud b");
  });

  it("zet zonder paneelId geen aria-controls naar een element dat niet bestaat", () => {
    render(<Tabs label="X" alleenLijst actief="a" onWijzig={() => {}} tabs={[{ id: "a", label: "A" }]} />);
    expect(screen.getByRole("tab", { name: "A" })).not.toHaveAttribute("aria-controls");
    expect(screen.queryByRole("tabpanel")).toBeNull();
  });

  it("houdt zonder alleenLijst het eigen paneel", () => {
    render(<Tabs label="X" actief="a" onWijzig={() => {}} tabs={[{ id: "a", label: "A", inhoud: "Paneel A" }]} />);
    expect(screen.getByRole("tabpanel", { name: "A" })).toHaveTextContent("Paneel A");
  });
});

describe("MeerUitleg en Uitklapper met dichtInDom", () => {
  it.each(["klein", "inleiding"] as const)("MeerUitleg (%s) houdt het dichte deel verborgen in de DOM", async (grootte) => {
    const gebruiker = userEvent.setup();
    render(<MeerUitleg kort="Kort." meer="Lang." grootte={grootte} dichtInDom />);
    const link = screen.getByRole("button", { name: "meer…" });
    const doel = document.getElementById(link.getAttribute("aria-controls") ?? "");
    expect(doel).not.toBeNull();
    expect(doel).not.toBeVisible();
    await gebruiker.click(link);
    expect(screen.getByText("Lang.")).toBeVisible();
  });

  it("MeerUitleg zonder dichtInDom laat het dichte deel weg", () => {
    render(<MeerUitleg kort="Kort." meer="Lang." />);
    expect(screen.queryByText("Lang.")).toBeNull();
  });

  it("Uitklapper houdt het dichte paneel verborgen in de DOM en opent het", async () => {
    const gebruiker = userEvent.setup();
    render(
      <Uitklapper titel="Details" dichtInDom>
        <button type="button">Binnen</button>
      </Uitklapper>,
    );
    const kop = screen.getByRole("button", { name: /Details/ });
    const paneel = document.getElementById(kop.getAttribute("aria-controls") ?? "");
    expect(paneel).not.toBeNull();
    expect(paneel).toHaveAttribute("hidden");
    expect(screen.queryByRole("button", { name: "Binnen" })).toBeNull();
    await gebruiker.click(kop);
    expect(paneel).not.toHaveAttribute("hidden");
    expect(screen.getByRole("button", { name: "Binnen" })).toBeVisible();
  });
});

describe("Keuzerondjegroep, SelectievakjeGroep en Schakelaar (ronde 4)", () => {
  const opties = [
    { waarde: "ja", label: "Ja" },
    { waarde: "nee", label: "Nee" },
  ];

  it("Keuzerondjegroep horizontaal koppelt fout, hulptekst en een beschrijving van buiten", () => {
    render(
      <>
        <p id="extern">Externe uitleg</p>
        <Keuzerondjegroep label="Akkoord" opties={opties} waarde={null} onWijzig={() => {}} richting="horizontaal" hulptekst="Kies één." fout="Maak een keuze." aria-describedby="extern" />
      </>,
    );
    const groep = screen.getByRole("group", { name: "Akkoord" });
    expect(groep).toHaveAttribute("data-richting", "horizontaal");
    expect(groep).toHaveAccessibleDescription(/Kies één\..*Maak een keuze\..*Externe uitleg/);
  });

  it("Keuzerondjegroep compact heeft alleen een toegankelijke naam en kiest nog steeds", async () => {
    const gebruiker = userEvent.setup();
    const onWijzig = vi.fn();
    render(<Keuzerondjegroep label="Btw-plicht regel 3" opties={opties} waarde="ja" onWijzig={onWijzig} compact hulptekst="Niet zichtbaar" />);
    const groep = screen.getByRole("group", { name: "Btw-plicht regel 3" });
    expect(screen.getByText("Btw-plicht regel 3")).toHaveClass("sr-only");
    expect(screen.queryByText("Niet zichtbaar")).toBeNull();
    expect(groep).not.toHaveAttribute("aria-describedby");
    await gebruiker.click(screen.getByRole("radio", { name: "Nee" }));
    expect(onWijzig).toHaveBeenCalledWith("nee");
  });

  it("Keuzerondjegroep zonder nieuwe props blijft verticaal zonder data-richting", () => {
    render(<Keuzerondjegroep label="Groep" opties={opties} waarde={null} onWijzig={() => {}} />);
    expect(screen.getByRole("group", { name: "Groep" })).not.toHaveAttribute("data-richting");
  });

  it("SelectievakjeGroep koppelt de fout en een beschrijving van buiten", () => {
    render(
      <>
        <p id="ext">Meer info</p>
        <SelectievakjeGroep legenda="Kanalen" opties={opties} waarden={[]} onWijzig={() => {}} richting="horizontaal" fout="Kies minstens één." aria-describedby="ext" />
      </>,
    );
    const groep = screen.getByRole("group", { name: "Kanalen" });
    expect(groep).toHaveAccessibleDescription(/Kies minstens één\..*Meer info/);
    expect(screen.getByRole("checkbox", { name: "Ja" }).parentElement?.closest("div.flex")).not.toBeNull();
  });

  it("SelectievakjeGroep zonder fout heeft geen beschrijving", () => {
    render(<SelectievakjeGroep legenda="Kanalen" opties={opties} waarden={[]} onWijzig={() => {}} />);
    expect(screen.getByRole("group", { name: "Kanalen" })).not.toHaveAttribute("aria-describedby");
  });

  it("Schakelaar labelVerborgen houdt de naam maar verbergt het label visueel", async () => {
    const gebruiker = userEvent.setup();
    const onWijzig = vi.fn();
    render(<Schakelaar label="Actief" aan={false} onWijzig={onWijzig} labelVerborgen />);
    const knop = screen.getByRole("switch", { name: "Actief" });
    expect(screen.getByText("Actief")).toHaveClass("sr-only");
    await gebruiker.click(knop);
    expect(onWijzig).toHaveBeenCalledWith(true);
  });
});

describe("Gegevenslijst uitlijning kolommen en per-item testId/className", () => {
  it("zet twee kolommen met de waarde links en geeft testId en className per regel door", () => {
    render(
      <Gegevenslijst
        uitlijning="kolommen"
        items={[
          { sleutel: "naam", term: "Naam", waarde: "Jansen BV", testId: "regel-naam", className: "extra" },
          { sleutel: "kvk", term: "KvK", waarde: "" },
        ]}
      />,
    );
    const regel = screen.getByTestId("regel-naam");
    expect(regel).toHaveClass("extra");
    expect(regel.className).toMatch(/sm:grid-cols-/);
    expect(regel.querySelector("dd")).toHaveClass("justify-start");
    expect(screen.getByText("niet ingevuld")).toHaveClass("sr-only");
  });

  it("houdt standaard de waarde rechts en zonder testId geen data-testid", () => {
    const { container } = render(<Gegevenslijst items={[{ sleutel: "naam", term: "Naam", waarde: "A" }]} />);
    const regel = container.querySelector("[data-veld]");
    expect(regel).not.toHaveAttribute("data-testid");
    expect(regel?.querySelector("dd")).toHaveClass("justify-end");
  });
});

describe("Wachtwoordveld uitleg", () => {
  it("toont een uitlegknop naast het label en houdt de hulptekst", async () => {
    const gebruiker = userEvent.setup();
    render(<Wachtwoordveld label="Wachtwoord" soort="huidig" value="" onWaarde={() => {}} hulptekst="Minstens 12 tekens." uitleg={{ kort: "Het wachtwoord van je account." }} />);
    const veld = screen.getByLabelText("Wachtwoord");
    expect(veld).toHaveAccessibleDescription("Minstens 12 tekens.");
    const knop = screen.getByRole("button", { name: /Uitleg over Wachtwoord/ });
    await gebruiker.click(knop);
    expect(screen.getByText("Het wachtwoord van je account.")).toBeVisible();
  });

  it("heeft zonder uitleg geen uitlegknop", () => {
    render(<Wachtwoordveld label="Wachtwoord" soort="huidig" value="" onWaarde={() => {}} />);
    expect(screen.queryByRole("button", { name: /Uitleg over/ })).toBeNull();
  });
});

function KleurProef({ onWijzig, begin = "#1a6b3c", fout }: { onWijzig: (h: string | null) => void; begin?: string; fout?: string }) {
  const [kleur, setKleur] = useState(begin);
  return (
    <Kleurveld
      label="Accentkleur"
      waarde={kleur}
      fout={fout}
      onWijzig={(h) => {
        onWijzig(h);
        setKleur(h ?? "");
      }}
    />
  );
}

describe("Kleurveld", () => {
  it("leest #rgb, #rrggbb en zonder # en weigert de rest", () => {
    expect(leesKleur("#ABC")).toBe("#aabbcc");
    expect(leesKleur("1A6B3C")).toBe("#1a6b3c");
    expect(leesKleur("#12345")).toBeNull();
    expect(leesKleur("#gggggg")).toBeNull();
  });

  it("geeft een getypte geldige code door en houdt tekst en kiezer gelijk", async () => {
    const gebruiker = userEvent.setup();
    const onWijzig = vi.fn();
    render(<KleurProef onWijzig={onWijzig} />);
    const tekst = screen.getByRole("textbox", { name: "Accentkleur" });
    const kiezer = screen.getByLabelText("Accentkleur: kleur kiezen");
    expect(kiezer).toHaveValue("#1a6b3c");
    await gebruiker.clear(tekst);
    expect(onWijzig).toHaveBeenLastCalledWith(null);
    await gebruiker.type(tekst, "#FF0000");
    expect(onWijzig).toHaveBeenLastCalledWith("#ff0000");
    expect(kiezer).toHaveValue("#ff0000");
  });

  it("geeft een ongeldige code nooit door en toont na verlaten een fout", async () => {
    const gebruiker = userEvent.setup();
    const onWijzig = vi.fn();
    render(<KleurProef onWijzig={onWijzig} begin="" />);
    const tekst = screen.getByRole("textbox", { name: "Accentkleur" });
    await gebruiker.type(tekst, "#12zz");
    await gebruiker.tab();
    expect(onWijzig).not.toHaveBeenCalled();
    expect(tekst).toHaveAttribute("aria-invalid", "true");
    expect(tekst).toHaveAccessibleDescription(/kleurcode/);
  });

  it("neemt een keuze uit de kiezer over in het tekstveld", () => {
    const onWijzig = vi.fn();
    render(<KleurProef onWijzig={onWijzig} />);
    fireEvent.change(screen.getByLabelText("Accentkleur: kleur kiezen"), { target: { value: "#0000ff" } });
    expect(onWijzig).toHaveBeenCalledWith("#0000ff");
    expect(screen.getByRole("textbox", { name: "Accentkleur" })).toHaveValue("#0000ff");
  });

  it("toont een fout van buiten", () => {
    render(<KleurProef onWijzig={vi.fn()} fout="Te weinig contrast met wit." />);
    expect(screen.getByRole("textbox", { name: "Accentkleur" })).toHaveAccessibleDescription(/Te weinig contrast/);
  });
});

describe("Paginakop introMeer", () => {
  it("toont de intro met meer… en klapt de rest ter plaatse uit, zonder geneste p", async () => {
    const gebruiker = userEvent.setup();
    const { container } = render(<Paginakop titel="Btw" intro="Je aangifte per tijdvak." introMeer="De rest van de uitleg." />);
    const link = screen.getByRole("button", { name: "meer…" });
    expect(document.getElementById(link.getAttribute("aria-controls") ?? "")).not.toBeVisible();
    await gebruiker.click(link);
    expect(screen.getByText("De rest van de uitleg.")).toBeVisible();
    expect(container.querySelector("p p")).toBeNull();
  });

  it("zet een intro-element met een eigen p in een div", () => {
    const { container } = render(<Paginakop titel="Btw" intro={<p>Eigen alinea.</p>} />);
    expect(container.querySelector("p p")).toBeNull();
    expect(screen.getByText("Eigen alinea.").parentElement?.tagName).toBe("DIV");
  });

  it("houdt een tekstintro zonder introMeer in een p zonder meer-link", () => {
    render(<Paginakop titel="Btw" intro="Kort." />);
    expect(screen.getByText("Kort.").tagName).toBe("P");
    expect(screen.queryByRole("button", { name: "meer…" })).toBeNull();
  });
});

describe("KnopLink", () => {
  it("is een echte link met knopstijl", () => {
    render(<KnopLink href="#/btw">Naar btw</KnopLink>);
    const link = screen.getByRole("link", { name: "Naar btw" });
    expect(link).toHaveAttribute("href", "#/btw");
    expect(link.className).toMatch(/min-h-11/);
    expect(link).not.toHaveAttribute("target");
  });

  it("opent extern in een nieuw venster met noopener en spraaktekst", () => {
    render(
      <KnopLink href="https://example.org" extern variant="primair">
        Handleiding
      </KnopLink>,
    );
    const link = screen.getByRole("link", { name: /Handleiding\s*\(opent in een nieuw venster\)/ });
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("weigert een lege href", () => {
    const fout = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<KnopLink href=" ">Leeg</KnopLink>)).toThrow(/href/);
    fout.mockRestore();
  });
});

describe("Documentviewer met srcDoc", () => {
  it("toont html in een iframe met een lege zandbak als standaard", () => {
    render(<Documentviewer titel="Factuurvoorbeeld" bron={{ soort: "html", srcDoc: "<p>Factuur</p>" }} />);
    const frame = screen.getByTitle("Factuurvoorbeeld");
    expect(frame.tagName).toBe("IFRAME");
    expect(frame).toHaveAttribute("sandbox", "");
    expect(frame).toHaveAttribute("srcdoc", "<p>Factuur</p>");
    expect(frame).not.toHaveAttribute("src");
  });

  it("neemt een verruimde zandbak over en laat pdf ongewijzigd", () => {
    const { rerender } = render(<Documentviewer titel="Doc" bron={{ soort: "html", srcDoc: "x", sandbox: "allow-same-origin" }} />);
    expect(screen.getByTitle("Doc")).toHaveAttribute("sandbox", "allow-same-origin");
    rerender(<Documentviewer titel="Doc" bron={{ soort: "pdf", url: "/a.pdf" }} />);
    expect(screen.getByTitle("Doc")).toHaveAttribute("src", "/a.pdf");
    expect(screen.getByTitle("Doc")).not.toHaveAttribute("sandbox");
  });

  it("wisselt de buitenmaten bij 90° en 270° draaien en houdt OCR-markeringen uitgelijnd", async () => {
    const gebruiker = userEvent.setup();
    render(
      <Documentviewer
        titel="Kassabon"
        bron={{ soort: "beeld", url: "data:image/png;base64,iVBORw0KGgo=" }}
        markeringen={[{ x: 0.1, y: 0.2, breedte: 0.5, hoogte: 0.08, soort: "gevonden", label: "Leverancier" }]}
      />,
    );
    const scroller = screen.getByRole("region", { name: "Kassabon" });
    Object.defineProperty(scroller, "clientWidth", { configurable: true, value: 300 });
    const img = screen.getByRole("img", { name: "Kassabon" });
    Object.defineProperty(img, "naturalWidth", { configurable: true, value: 600 });
    Object.defineProperty(img, "naturalHeight", { configurable: true, value: 1000 });
    fireEvent.load(img);

    await gebruiker.click(screen.getByRole("button", { name: "Een kwartslag draaien" }));
    const omslag = screen.getByTestId("documentviewer-omslag");
    expect(omslag).toHaveStyle({ width: "500px", height: "300px" });
    const binnen = omslag.firstElementChild as HTMLElement;
    expect(binnen).toHaveAttribute("data-draai", "90");
    expect(binnen.style.transform).toBe("translate(500px, 0px) rotate(90deg)");

    const markering = screen.getByText(/Leverancier/).closest("li") as HTMLElement;
    expect(markering).toHaveStyle({ left: "10%", top: "20%", width: "50%", height: "8%" });

    await gebruiker.click(screen.getByRole("button", { name: "Een kwartslag draaien" }));
    await gebruiker.click(screen.getByRole("button", { name: "Een kwartslag draaien" }));
    expect(omslag).toHaveStyle({ width: "500px", height: "300px" });
    expect(binnen).toHaveAttribute("data-draai", "270");
    expect(binnen.style.transform).toBe("translate(0px, 300px) rotate(270deg)");
  });
});
