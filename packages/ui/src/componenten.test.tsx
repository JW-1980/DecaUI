import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  Bedrag,
  Dialoog,
  Invoerveld,
  Kaart,
  Keuzelijst,
  Keuzekaarten,
  Knop,
  Melding,
  Statuslabel,
  Voortgangsbalk,
  Downloadvoortgang,
  downloadvoortgangTekst,
  RapportContainer,
  Watermerk,
  watermerkTekst,
  watermerkZichtbaar,
} from "./index";
import { controleerToegankelijkheid } from "./test/axe";

describe("Kaart en Knop", () => {
  it("houdt de inwendige afstand in één prop, niet in className (Tailwind sorteert op utility)", () => {
    const { container, rerender } = render(<Kaart titel="Overzicht">inhoud</Kaart>);
    const kaart = () => container.querySelector("[data-kaart]") as HTMLElement;
    expect(kaart().className).toContain("p-5");
    expect(kaart().className).toContain("border-outline-variant");

    rerender(<Kaart titel="Overzicht" padding="compact">inhoud</Kaart>);
    expect(kaart().className).toContain("p-4");
    expect(kaart().className).not.toContain("p-5");

    rerender(<Kaart titel="Overzicht" padding="geen">inhoud</Kaart>);
    expect(kaart().className).toContain("p-0");
    expect(kaart().className).not.toContain("p-5");
  });

  it("gebruikt de hoofdtekstkleur voor het pictogram, niet de vulkleur van de knop", () => {
    const { container } = render(<Kaart titel="Overzicht" icoon={<span>i</span>}>inhoud</Kaart>);
    const icoon = container.querySelector("[data-kaart] span[aria-hidden='true'].text-primary");
    expect(icoon?.className).toContain("text-primary");
    expect(icoon?.className).not.toContain("text-primary-container");
  });

  it("geeft elke commandoknop het eigen minimum van 44 px (TOEGANKELIJKHEID §2.2)", () => {
    render(<Knop>Opslaan</Knop>);
    expect(screen.getByRole("button", { name: "Opslaan" }).className).toContain("min-h-11");
  });
});

describe("Bedrag", () => {
  it("breekt niet af en gebruikt tabulaire cijfers", () => {
    render(<Bedrag waarde="4120" teken="altijd" />);
    const el = screen.getByText(/4\.120,00/);
    expect(el).toHaveClass("whitespace-nowrap", "tabular-nums", "font-sans");
    expect(el.textContent).toBe("+\u00a0€\u00a04.120,00");
  });
  it("gebruikt monospace alleen als kerncijfer of in een tabel (D-3)", () => {
    render(<Bedrag waarde="1" variant="kerncijfer" />);
    expect(screen.getByText(/1,00/)).toHaveClass("font-mono");
  });
  it("toont een streepje in plaats van de app te laten stuklopen bij een ongeldige waarde", () => {
    const waarschuwing = vi.spyOn(console, "warn").mockImplementation(() => undefined);
    render(<Bedrag waarde="1.234,56" />);
    expect(screen.getByText("—")).toHaveAttribute("data-bedrag", "1.234,56");
    waarschuwing.mockRestore();
  });
});

describe("Invoerveld", () => {
  it("koppelt label en fout aan het veld (hulptekst verborgen bij een fout, F27) en gebruikt de outline-rand (D-1)", async () => {
    const { container } = render(<Invoerveld label="Naam" hulptekst="Zoals bij de KvK" fout="Vul een naam in." />);
    const veld = screen.getByLabelText("Naam");
    expect(veld).toHaveAttribute("aria-invalid", "true");
    expect(veld).toHaveAccessibleDescription("Vul een naam in."); // F27: hulptekst verborgen bij een fout
    expect(veld.className).toContain("border-outline");
    expect(veld.className).not.toContain("border-outline-variant");
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });

  it("markeert een ongeldig veld en toont de uitleg in een popover bij hover, focus en Escape", async () => {
    const gebruiker = userEvent.setup();
    const { container } = render(<Invoerveld label="Naam" fout="Vul een naam in." />);
    const veld = screen.getByLabelText("Naam");
    expect(veld.className).toContain("aria-invalid:border-2");
    expect(veld.className).toContain("aria-invalid:bg-status-kritiek-vlak");

    const uitlegKnop = screen.getByRole("button", { name: "Uitleg bij deze fout" });
    // Zonder Tailwind-preflight (mobiele app) tekent een kale button een standaardrand en -vlak: de klassen houden hem vlak.
    expect(uitlegKnop.className).toContain("border-0");
    expect(uitlegKnop.className).toContain("bg-transparent");
    const popover = () =>document.getElementById(uitlegKnop.getAttribute("aria-controls") ?? "");
    // De uitleg staat niet dubbel in de DOM zolang hij dicht is: de inline melding blijft de enige tekst.
    expect(popover()).toBeNull();
    expect(uitlegKnop).toHaveAttribute("aria-expanded", "false");

    await gebruiker.hover(uitlegKnop);
    expect(popover()).toBeVisible();
    expect(uitlegKnop).toHaveAttribute("aria-expanded", "true");
    expect(popover()?.className).toContain("max-sm:static");
    expect(popover()?.className).toContain("top-full");
    expect(popover()?.textContent).toContain("Controleer dit veld");
    expect(popover()?.textContent).toContain("Vul een naam in.");
    expect(await controleerToegankelijkheid(container)).toEqual([]);

    await gebruiker.unhover(uitlegKnop);
    expect(popover()).toBeNull();

    act(() => uitlegKnop.focus());
    expect(popover()).toBeVisible();
    await gebruiker.keyboard("{Escape}");
    expect(popover()).toBeNull();
    expect(uitlegKnop).toHaveFocus();

    // De inline melding blijft de bestaande plek en wordt voorgelezen.
    expect(screen.getByRole("alert")).toHaveTextContent("Vul een naam in.");
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });

  it("klapt de uitleg boven het veld als er onder te weinig ruimte is", async () => {
    const gebruiker = userEvent.setup();
    const origineel = window.innerHeight;
    Object.defineProperty(window, "innerHeight", { configurable: true, value: 10 });
    try {
      render(<Invoerveld label="Naam" fout="Vul een naam in." />);
      const knop = screen.getByRole("button", { name: "Uitleg bij deze fout" });
      await gebruiker.hover(knop);
      await waitFor(() => {
        const popover = document.getElementById(knop.getAttribute("aria-controls") ?? "");
        expect(popover?.className).toContain("bottom-full");
      });
    } finally {
      Object.defineProperty(window, "innerHeight", { configurable: true, value: origineel });
    }
  });

  it("kan het label visueel verbergen zonder de toegankelijke naam te verliezen", () => {
    render(<Invoerveld label="Naam" labelZichtbaar={false} value="Bakker" onChange={() => undefined} />);
    expect(screen.getByLabelText("Naam")).toHaveValue("Bakker");
    expect(screen.getByText("Naam").closest("div")?.className).toContain("sr-only");
  });

  it("geeft een keuzelijst dezelfde foutmarkering en uitleg", async () => {
    const gebruiker = userEvent.setup();
    render(<Keuzelijst label="Rol" fout="Kies een rol." opties={[{ waarde: "", label: "—" }]} />);
    const veld = screen.getByLabelText("Rol");
    expect(veld).toHaveAttribute("aria-invalid", "true");
    expect(veld).toHaveAccessibleDescription("Kies een rol.");
    await gebruiker.click(screen.getByRole("button", { name: "Uitleg bij deze fout" }));
    expect(screen.getByText("Controleer dit veld")).toBeVisible();
  });
});

describe("Statuslabel en Melding", () => {
  it("toont altijd een pictogram naast de tekst (D-4)", () => {
    const { container } = render(<Statuslabel toon="succes">In balans</Statuslabel>);
    expect(screen.getByText("In balans")).toBeInTheDocument();
    expect(container.querySelector("svg")).not.toBeNull();
  });
  it("leest kritieke meldingen voor als alert en info als status", () => {
    render(
      <>
        <Melding toon="kritiek" titel="Mislukt" />
        <Melding toon="info" titel="Ter info" />
      </>,
    );
    expect(screen.getByRole("alert")).toHaveTextContent("Mislukt");
    expect(screen.getByRole("status")).toHaveTextContent("Ter info");
  });
  it("laat de rol overschrijven en toont zonder titel de inhoud naast het pictogram (MOB-UI-1b)", () => {
    const { container } = render(
      <>
        <Melding toon="aandacht" rol="status">
          Let op de termijn.
        </Melding>
        <Melding toon="kritiek" foutcode="ABCDEFGH">
          Niet gelukt.
        </Melding>
      </>,
    );
    expect(screen.getByRole("status")).toHaveTextContent("Let op de termijn.");
    expect(screen.getByRole("alert")).toHaveTextContent("Niet gelukt.");
    expect(screen.getByRole("alert")).toHaveTextContent("Foutcode: ABCDEFGH");
    // Zonder titel is er geen kopregel met een lege alinea.
    expect(container.querySelectorAll("[data-melding] p.text-title-md")).toHaveLength(0);
  });
});

describe("Downloadvoortgang", () => {
  afterEach(() => {
    vi.useRealTimers();
  });
  it("toont bytes en percentage, ook als het totaal onbekend is", () => {
    expect(downloadvoortgangTekst(2_400_000, 7_100_000)).toEqual({ percentage: 33, tekst: "2,4\u00a0MB van 7,1\u00a0MB (33%)" });
    expect(downloadvoortgangTekst(9_000, 4_000).percentage).toBe(100);
    expect(downloadvoortgangTekst(1_500, null)).toEqual({ percentage: null, tekst: "1,5\u00a0kB ontvangen" });
    expect(downloadvoortgangTekst(0, 0).percentage).toBeNull();
    render(<Downloadvoortgang label="Voortgang van de update" ontvangen={2_400_000} totaal={7_100_000} status="Bezig met downloaden" />);
    const balk = screen.getByRole("progressbar", { name: "Voortgang van de update" });
    expect(balk).toHaveAttribute("aria-valuenow", "33");
    expect(screen.getByText(/van 7,1/).textContent).toBe("2,4\u00a0MB van 7,1\u00a0MB (33%)");
    expect(screen.getByText("Bezig met downloaden")).toBeInTheDocument();
  });
  it("meldt 'nog bezig' na stilte en haalt die weg zodra er weer bytes binnenkomen", () => {
    vi.useFakeTimers();
    const { rerender } = render(<Downloadvoortgang label="x" ontvangen={10} totaal={100} stilteNaMs={5000} />);
    expect(screen.queryByRole("status")).toBeNull();
    act(() => {
      vi.advanceTimersByTime(4999);
    });
    expect(screen.queryByRole("status")).toBeNull();
    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(screen.getByRole("status")).toHaveTextContent("Nog bezig… er komt even niets binnen.");
    rerender(<Downloadvoortgang label="x" ontvangen={20} totaal={100} stilteNaMs={5000} />);
    expect(screen.queryByRole("status")).toBeNull();
    rerender(<Downloadvoortgang label="x" ontvangen={100} totaal={100} stilteNaMs={5000} klaar />);
    act(() => {
      vi.advanceTimersByTime(60_000);
    });
    expect(screen.queryByRole("status")).toBeNull();
  });
});

describe("Voortgangsbalk", () => {
  it("heeft role=progressbar met waarden", () => {
    render(<Voortgangsbalk label="Downloadvoortgang" percentage={34} waardetekst="2,4 GB van 7,1 GB, 34%" />);
    const balk = screen.getByRole("progressbar", { name: "Downloadvoortgang" });
    expect(balk).toHaveAttribute("aria-valuenow", "34");
    expect(balk).toHaveAttribute("aria-valuemin", "0");
    expect(balk).toHaveAttribute("aria-valuemax", "100");
    expect(balk).toHaveAttribute("aria-valuetext", "2,4 GB van 7,1 GB, 34%");
  });
  it("laat aria-valuenow weg zolang het totaal onbekend is", () => {
    render(<Voortgangsbalk label="Downloadvoortgang" percentage={null} />);
    expect(screen.getByRole("progressbar")).not.toHaveAttribute("aria-valuenow");
  });
  it("kapt waarden buiten 0–100 af", () => {
    render(<Voortgangsbalk label="x" percentage={140} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");
  });
});

function DialoogProef({ onSluit }: { onSluit: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Knop onClick={() => setOpen(true)}>Openen</Knop>
      <Dialoog
        open={open}
        onOpenChange={(o) => {
          setOpen(o);
          if (!o) onSluit();
        }}
        titel="AI instellen"
        ondertitel="Stap 1 van 2"
        voet={<Knop>Doorgaan</Knop>}
      >
        <Invoerveld label="Model" />
      </Dialoog>
    </>
  );
}

describe("Dialoog", () => {
  it("toont extra kopknoppen, zet de focus op de titel en geeft de focus na sluiten aan een gekozen element", async () => {
    const gebruiker = userEvent.setup();
    function Proef() {
      const [open, setOpen] = useState(false);
      return (
        <>
          <Knop onClick={() => setOpen(true)}>Openen</Knop>
          <button type="button" id="doel">
            Doel
          </button>
          <Dialoog
            open={open}
            onOpenChange={setOpen}
            titel="AI wordt geïnstalleerd"
            focusOpTitel
            focusNaSluiten={() => document.getElementById("doel")}
            kopActies={<Knop onClick={() => setOpen(false)}>Minimaliseren</Knop>}
          >
            <Invoerveld label="Model" />
          </Dialoog>
        </>
      );
    }
    render(<Proef />);
    await gebruiker.click(screen.getByRole("button", { name: "Openen" }));
    const dialoog = screen.getByRole("dialog", { name: "AI wordt geïnstalleerd" });
    await waitFor(() => expect(document.activeElement).toHaveTextContent("AI wordt geïnstalleerd"));
    expect(document.activeElement?.tagName).toBe("H2");
    await gebruiker.click(screen.getByRole("button", { name: "Minimaliseren" }));
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(dialoog.isConnected).toBe(false);
    await waitFor(() => expect(document.activeElement).toBe(screen.getByRole("button", { name: "Doel" })));
  });

  it("heeft dialoogsemantiek, houdt de focus vast, sluit met Esc en zet de focus terug", async () => {
    const gebruiker = userEvent.setup();
    const onSluit = vi.fn();
    render(<DialoogProef onSluit={onSluit} />);
    const opener = screen.getByRole("button", { name: "Openen" });
    // Toetsenbordgebruiker: focus op de knop, openen met Enter.
    opener.focus();
    await gebruiker.keyboard("{Enter}");

    const dialoog = screen.getByRole("dialog", { name: "AI instellen" });
    expect(dialoog).toHaveAttribute("aria-modal", "true");
    expect(dialoog).toHaveAccessibleDescription("Stap 1 van 2");
    expect(dialoog.contains(document.activeElement)).toBe(true);

    // Focusval: na veel Tabs blijft de focus in het venster.
    for (let i = 0; i < 8; i++) {
      await gebruiker.tab();
      expect(dialoog.contains(document.activeElement)).toBe(true);
    }
    await gebruiker.tab({ shift: true });
    expect(dialoog.contains(document.activeElement)).toBe(true);
    expect(await controleerToegankelijkheid(dialoog)).toEqual([]);

    await gebruiker.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(onSluit).toHaveBeenCalledTimes(1);
    // Radix zet de focus asynchroon terug.
    await waitFor(() => expect(document.activeElement).toBe(opener));
  });

  it("heeft een sluitknop met Nederlands label", async () => {
    const gebruiker = userEvent.setup();
    render(<DialoogProef onSluit={() => {}} />);
    await gebruiker.click(screen.getByRole("button", { name: "Openen" }));
    await gebruiker.click(screen.getByRole("button", { name: "Sluiten" }));
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("houdt het gewone formaat als standaard en geeft 'groot' bijna het hele scherm (MC-VENSTER-1)", () => {
    function Proef({ formaat }: { formaat?: "normaal" | "groot" }) {
      return (
        <Dialoog open onOpenChange={() => {}} titel="Meldingscentrum" formaat={formaat}>
          <p>Inhoud</p>
        </Dialoog>
      );
    }
    const { unmount } = render(<Proef />);
    expect(screen.getByRole("dialog", { name: "Meldingscentrum" }).className).toContain("w-[min(56rem");
    unmount();
    render(<Proef formaat="groot" />);
    const groot = screen.getByRole("dialog", { name: "Meldingscentrum" });
    expect(groot.className).toContain("h-[calc(100dvh-1rem)]");
    expect(groot.className).toContain("sm:w-[min(90rem");
  });

  it("schuift als lade van onderen omhoog, met greep en dezelfde dialoogsemantiek", async () => {
    const gebruiker = userEvent.setup();
    const onSluit = vi.fn();
    function Proef() {
      const [open, setOpen] = useState(false);
      return (
        <>
          <button type="button" onClick={() => setOpen(true)}>
            Geschiedenis
          </button>
          <Dialoog
            open={open}
            onOpenChange={(nieuw) => {
              setOpen(nieuw);
              if (!nieuw) onSluit();
            }}
            titel="Bewaargeschiedenis"
            variant="lade"
          >
            <p>Opgeslagen om 14:32:07</p>
          </Dialoog>
        </>
      );
    }
    render(<Proef />);
    await gebruiker.click(screen.getByRole("button", { name: "Geschiedenis" }));
    const lade = screen.getByRole("dialog", { name: "Bewaargeschiedenis" });
    expect(lade.className).toContain("anim-lade");
    expect(lade.className).toContain("bottom-[calc(var(--spacing-statusbalk)");
    expect(lade.querySelector("[data-blad-greep]")).not.toBeNull();
    expect(lade).toHaveAttribute("aria-modal", "true");
    expect(await controleerToegankelijkheid(lade)).toEqual([]);
    await gebruiker.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(onSluit).toHaveBeenCalledTimes(1);
  });
});

describe("Keuzekaarten", () => {
  function Proef() {
    const [w, setW] = useState<"a" | "b" | "c">("a");
    return (
      <Keuzekaarten
        legenda="Kies hoe u AI wilt gebruiken"
        naam="keuze"
        waarde={w}
        onChange={setW}
        keuzes={[
          { waarde: "a", titel: "Lokaal", inhoud: "Privé", label: "Aanbevolen" },
          { waarde: "b", titel: "Cloud", inhoud: "Slimmer", uitgeschakeld: true, uitgeschakeldReden: "Nog niet beschikbaar" },
          { waarde: "c", titel: "Geen AI", inhoud: "Alles werkt" },
        ]}
      />
    );
  }

  it("is een echte radiogroep die met pijltoetsen werkt en uitgeschakelde keuzes overslaat", async () => {
    const gebruiker = userEvent.setup();
    const { container } = render(<Proef />);
    expect(screen.getByRole("group", { name: "Kies hoe u AI wilt gebruiken" })).toBeInTheDocument();
    const lokaal = screen.getByRole("radio", { name: /Lokaal/ });
    expect(lokaal).toBeChecked();
    expect(screen.getByRole("radio", { name: /Cloud/ })).toBeDisabled();
    lokaal.focus();
    await gebruiker.keyboard("{ArrowDown}");
    expect(screen.getByRole("radio", { name: /Geen AI/ })).toBeChecked();
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });
});

describe("RapportContainer", () => {
  it("toont alleen de labels en teksten die de aanroeper aanlevert (geen vaste taal)", async () => {
    const { container } = render(
      <RapportContainer
        titel="Balans"
        subtitel="Per 16 oktober 2026"
        administratieLabel="Administratie"
        administratie="Test B.V."
        bron="12 boekingen"
        gegenereerdTekst="Gegenereerd op 17 oktober 2026 om 15:00"
        indelingTitel="Voorlopige indeling"
        indelingTekst="Indeling volgens RGS."
      >
        <p>Inhoud van het rapport</p>
      </RapportContainer>,
    );
    const blad = screen.getByRole("article", { name: "Balans" });
    expect(blad).toHaveClass("rapportdocument");
    expect(screen.getByText("Administratie: Test B.V.")).toBeInTheDocument();
    expect(screen.getByText(/12 boekingen\. Gegenereerd op 17 oktober 2026 om 15:00\./)).toBeInTheDocument();
    expect(screen.getByText("Voorlopige indeling")).toBeInTheDocument();
    expect(screen.getByText("Inhoud van het rapport")).toBeInTheDocument();
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });

  it("neemt een ander label over en laat lege onderdelen weg", () => {
    render(
      <RapportContainer titel="Proefbalans" administratieLabel="Boekhouding" administratie="X">
        <p>x</p>
      </RapportContainer>,
    );
    expect(screen.getByText("Boekhouding: X")).toBeInTheDocument();
    expect(screen.queryByText(/Gegenereerd/)).toBeNull();
    expect(document.querySelector("footer")).toBeNull();
  });

  it("toont een gelokaliseerde paginaTekst en geeft die voorrang op paginanummer/totaalPaginas", () => {
    render(
      <RapportContainer
        titel="Balance Sheet"
        administratieLabel="Administration"
        administratie="Acme Ltd"
        paginaTekst="Page 2 of 5"
        paginanummer={1}
        totaalPaginas={9}
      >
        <p>Content</p>
      </RapportContainer>,
    );
    expect(screen.getByText("Page 2 of 5")).toBeInTheDocument();
    expect(screen.queryByText(/Pagina 1/)).toBeNull();
  });
});

describe("Watermerk", () => {
  it("een digitaal watermerk staat op het scherm én in de afdruk", () => {
    const watermerk = { tekst: "VERTROUWELIJK", soort: "digitaal" as const };
    const { container } = render(<Watermerk watermerk={watermerk} />);
    const scherm = container.querySelector("[data-watermerk-medium='scherm']");
    expect(scherm).not.toBeNull();
    expect(scherm).toHaveClass("flex");
    expect(scherm).toHaveClass("print:hidden");
    expect(scherm?.textContent).toBe("VERTROUWELIJK");
    const afdruk = container.querySelector("[data-watermerk-medium='afdruk']");
    expect(afdruk).not.toBeNull();
    expect(afdruk).toHaveClass("hidden");
    expect(afdruk).toHaveClass("print:flex");
    expect(afdruk).toHaveAttribute("data-watermerk", "digitaal");
    expect(watermerkZichtbaar(watermerk, "scherm")).toBe(true);
    expect(watermerkZichtbaar(watermerk, "afdruk")).toBe(true);
  });

  it("een fysiek watermerk verschijnt alleen bij het afdrukken", () => {
    const watermerk = { tekst: "KOPIE", soort: "fysiek" as const };
    const { container } = render(<Watermerk watermerk={watermerk} />);
    expect(container.querySelector("[data-watermerk-medium='scherm']")).toBeNull();
    const afdruk = container.querySelector("[data-watermerk-medium='afdruk']");
    expect(afdruk).not.toBeNull();
    expect(afdruk).toHaveClass("hidden");
    expect(afdruk).toHaveClass("print:flex");
    expect(afdruk).toHaveAttribute("data-watermerk", "fysiek");
    expect(watermerkZichtbaar(watermerk, "scherm")).toBe(false);
    expect(watermerkZichtbaar(watermerk, "afdruk")).toBe(true);
  });

  it("zonder tekst of met soort 'geen' staat er geen laag in het document", () => {
    const zonderTekst = render(<Watermerk watermerk={{ tekst: "   ", soort: "digitaal" }} />);
    expect(zonderTekst.container.querySelector("[data-watermerk]")).toBeNull();
    zonderTekst.unmount();
    const geen = render(<Watermerk watermerk={{ tekst: "KOPIE", soort: "geen" }} />);
    expect(geen.container.querySelector("[data-watermerk]")).toBeNull();
  });

  it("gebruikt de getrimde tekst en neemt geen lege laag op in de afdruk", () => {
    expect(watermerkTekst({ tekst: "  CONCEPT  ", soort: "fysiek" })).toBe("CONCEPT");
    expect(watermerkTekst({ tekst: "", soort: "digitaal" })).toBeNull();
    render(<Watermerk watermerk={{ tekst: " CONCEPT ", soort: "digitaal" }} />);
    expect(screen.getAllByText("CONCEPT")).toHaveLength(2);
  });

  it("een fysiek watermerk is verborgen voor een schermlezer", () => {
    const { container } = render(<Watermerk watermerk={{ tekst: "KOPIE", soort: "fysiek" }} />);
    expect(container.querySelector("[data-watermerk='fysiek']")).toHaveAttribute("aria-hidden", "true");
  });

  it("een tekst met opmaak of een bidi-override wordt als platte tekst getoond", () => {
    const { container } = render(
      <Watermerk watermerk={{ tekst: "<img src=x onerror=alert(1)> \u202E KOPIE", soort: "digitaal" }} />,
    );
    expect(container.querySelector("img")).toBeNull();
    expect(container.textContent).toContain("<img src=x onerror=alert(1)>");
    expect(container.textContent).not.toContain("\u202E");
  });
});

describe("Keuzelijst title", () => {
  const opties = [
    { waarde: "a", label: "Korte optie" },
    { waarde: "b", label: "Een heel lange optie die op telefoonbreedte wordt afgekapt" },
  ];
  it("toont het label van de gekozen optie in title, ook na een wijziging zonder value", async () => {
    render(<Keuzelijst label="Keuze" opties={opties} defaultValue="a" />);
    const lijst = screen.getByLabelText("Keuze");
    expect(lijst).toHaveAttribute("title", "Korte optie");
    await userEvent.selectOptions(lijst, "b");
    expect(lijst).toHaveAttribute("title", "Een heel lange optie die op telefoonbreedte wordt afgekapt");
  });
  it("volgt een gecontroleerde value en laat een eigen title voorgaan", () => {
    const { rerender } = render(<Keuzelijst label="Keuze" opties={opties} value="b" onChange={() => {}} />);
    const tweedeOptie = opties[1];
    if (tweedeOptie === undefined) throw new Error("tweede optie ontbreekt");
    expect(screen.getByLabelText("Keuze")).toHaveAttribute("title", tweedeOptie.label);
    rerender(<Keuzelijst label="Keuze" opties={opties} value="a" onChange={() => {}} title="Eigen" />);
    expect(screen.getByLabelText("Keuze")).toHaveAttribute("title", "Eigen");
  });
  it("gebruikt leegLabel bij een lege keuze", () => {
    render(<Keuzelijst label="Keuze" opties={opties} leegLabel="Kies…" value="" onChange={() => {}} />);
    expect(screen.getByLabelText("Keuze")).toHaveAttribute("title", "Kies…");
  });
});
