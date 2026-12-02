import { act, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { Revisie } from "@boekhouder/contracts";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  Bronfilter,
  Handelingregel,
  Herkomstlabel,
  Knop,
  Revisiehistorie,
  Terugdraaidialoog,
  terugdraaiPlan,
  redenFout,
  redenLengte,
  Tijdlijn,
  ToastHouder,
  useToast,
  type Handeling,
} from "../index";

function handeling(over: Partial<Handeling> = {}): Handeling {
  return {
    id: "h1",
    bron: { soort: "gebruiker", naam: "Anne Jansen", rol: "eigenaar" },
    omschrijving: "Factuur 2026-0142 aangemaakt",
    tijdstip: "2026-12-02T09:14:00Z",
    status: "uitgevoerd",
    terugdraaiklasse: "terugdraaibaar",
    ...over,
  };
}

describe("Herkomstlabel", () => {
  it("klapt de herkomst open met aria-expanded en noemt de client", async () => {
    const gebruiker = userEvent.setup();
    render(<Herkomstlabel bron={{ soort: "mcp-server", client: "Claude Desktop" }} details={[["Sessie", "2 december"]]} />);
    const knop = screen.getByRole("button", { name: "Herkomst: MCP-server · Claude Desktop" });
    expect(knop).toHaveAttribute("aria-expanded", "false");
    const paneel = document.getElementById(knop.getAttribute("aria-controls") ?? "");
    expect(paneel).not.toBeNull();
    expect(paneel).not.toHaveAttribute("data-open");
    await gebruiker.click(knop);
    expect(knop).toHaveAttribute("aria-expanded", "true");
    expect(paneel).toHaveAttribute("data-open");
    expect(within(screen.getByRole("group", { name: "Herkomst" })).getByText("Claude Desktop")).toBeInTheDocument();
    expect(screen.getByText("2 december")).toBeInTheDocument();
  });

  it("geeft een AI-bron een gestippelde rand en een gebruiker niet", () => {
    const { container } = render(
      <>
        <Herkomstlabel bron={{ soort: "ai", model: "Gemma" }} uitklapbaar={false} />
        <Herkomstlabel bron={{ soort: "uitbreiding", naam: "Webshop" }} uitklapbaar={false} />
      </>,
    );
    const [ai, plug] = container.querySelectorAll("[data-herkomst]");
    expect(ai?.className).toContain("border-dashed");
    expect(plug?.className).not.toContain("border-dashed");
    expect(screen.getByText(/Webshop/)).toBeInTheDocument();
  });
});

describe("Handelingregel", () => {
  it("geeft terugdraaien en opnieuw doen de id van de handeling", async () => {
    const gebruiker = userEvent.setup();
    const ongedaan = vi.fn();
    const opnieuw = vi.fn();
    const { rerender } = render(<Handelingregel handeling={handeling({ id: "abc" })} onOngedaanMaken={ongedaan} onOpnieuwDoen={opnieuw} />);
    await gebruiker.click(screen.getByRole("button", { name: "Terugdraaien" }));
    expect(ongedaan).toHaveBeenCalledWith("abc");
    expect(screen.queryByRole("button", { name: "Opnieuw doen" })).toBeNull();
    rerender(<Handelingregel handeling={handeling({ id: "abc", status: "ongedaan" })} onOngedaanMaken={ongedaan} onOpnieuwDoen={opnieuw} />);
    expect(screen.getByText("Teruggedraaid")).toBeInTheDocument();
    await gebruiker.click(screen.getByRole("button", { name: "Opnieuw doen" }));
    expect(opnieuw).toHaveBeenCalledWith("abc");
    expect(ongedaan).toHaveBeenCalledTimes(1);
  });

  it("toont bij een grens geen terugdraaiknop maar de route", async () => {
    const gebruiker = userEvent.setup();
    const ongedaan = vi.fn();
    const route = vi.fn();
    render(
      <Handelingregel
        handeling={handeling({ id: "f1", grens: { soort: "factuur-verzonden" } })}
        onOngedaanMaken={ongedaan}
        onRoute={route}
      />,
    );
    expect(screen.queryByRole("button", { name: "Terugdraaien" })).toBeNull();
    expect(screen.getByText("Factuur verzonden")).toBeInTheDocument();
    expect(screen.getByText(/Maak een creditnota/)).toBeInTheDocument();
    await gebruiker.click(screen.getByRole("button", { name: "Creditnota maken" }));
    expect(route).toHaveBeenCalledWith("f1", "factuur-verzonden");
    expect(ongedaan).not.toHaveBeenCalled();
  });

  it("wacht bij synchronisatie zonder routeknop, en een onomkeerbare handeling heeft geen knop", () => {
    const { rerender } = render(<Handelingregel handeling={handeling({ grens: { soort: "gesynchroniseerd" } })} onOngedaanMaken={vi.fn()} onRoute={vi.fn()} />);
    expect(screen.getByText(/Wacht tot de synchronisatie klaar is/)).toBeInTheDocument();
    expect(screen.queryAllByRole("button").filter((b) => !b.getAttribute("aria-label")?.startsWith("Herkomst"))).toHaveLength(0);
    rerender(<Handelingregel handeling={handeling({ terugdraaiklasse: "onomkeerbaar" })} onOngedaanMaken={vi.fn()} />);
    expect(screen.getAllByText("Onomkeerbaar").length).toBeGreaterThan(0);
    expect(screen.queryByRole("button", { name: "Terugdraaien" })).toBeNull();
  });

  it("noemt compenseren en de afhankelijkheden", () => {
    render(
      <Handelingregel
        handeling={handeling({ terugdraaiklasse: "compenseerbaar", hangtAfVan: ["h0"] })}
        afhankelijkheidNamen={{ h0: "Relatie Bakkerij De Molen aangemaakt" }}
        onOngedaanMaken={vi.fn()}
      />,
    );
    expect(screen.getByRole("button", { name: "Compenseren" })).toBeInTheDocument();
    expect(screen.getByText("Relatie Bakkerij De Molen aangemaakt")).toBeInTheDocument();
  });

  it("klapt de revisie-diff open", async () => {
    const gebruiker = userEvent.setup();
    const revisies = [
      { id: "r2", versie: 2, tijdstipUtc: "2026-12-02T09:14:00Z", gebruikerNaam: "Anne", rol: null, snapshot: JSON.stringify({ bedrag: "€ 120,00" }), reden: null },
      { id: "r1", versie: 1, tijdstipUtc: "2026-12-01T09:14:00Z", gebruikerNaam: "Anne", rol: null, snapshot: JSON.stringify({ bedrag: "€ 100,00" }), reden: null },
    ] as unknown as Revisie[];
    render(<Handelingregel handeling={handeling()} revisies={revisies} veldLabels={{ bedrag: "Bedrag" }} />);
    const knop = screen.getByRole("button", { name: "Wijzigingen tonen" });
    expect(knop).toHaveAttribute("aria-expanded", "false");
    await gebruiker.click(knop);
    expect(knop).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Versie 2")).toBeInTheDocument();
  });

  it("schakelt beweging uit bij reduced motion en de schakelaar Animaties", () => {
    render(<Handelingregel handeling={handeling()} details={<p>x</p>} />);
    const paneel = document.getElementById(screen.getByRole("button", { name: "Wijzigingen tonen" }).getAttribute("aria-controls") ?? "");
    expect(paneel?.className).toContain("motion-reduce:transition-none");
    expect(paneel?.className).toContain("[.animaties-uit_&]:transition-none");
  });
});

describe("Terugdraaidialoog", () => {
  const a = handeling({ id: "a", omschrijving: "Boeking 1", tijdstip: "2026-12-02T09:00:00Z" });
  const b = handeling({ id: "b", omschrijving: "Boeking 2", tijdstip: "2026-12-02T10:00:00Z", bron: { soort: "ai", model: "Gemma" } });

  it("draait pas terug met een geldige reden en geeft reden en id's (nieuwste eerst) mee", async () => {
    const gebruiker = userEvent.setup();
    const bevestig = vi.fn();
    const lijst = [a, b, handeling({ id: "c", status: "ongedaan" })];
    render(<Terugdraaidialoog open bereik={{ soort: "sessie", label: "2 december 10:14" }} handelingen={lijst} alleHandelingen={lijst} onBevestig={bevestig} onSluit={vi.fn()} />);
    expect(screen.getByText("Sessie terugdraaien: 2 december 10:14")).toBeInTheDocument();
    const knop = screen.getByRole("button", { name: "2 handelingen terugdraaien" });
    expect(knop).toBeDisabled();
    await gebruiker.type(screen.getByLabelText(/Reden/), "  Verkeerde sessie  ");
    expect(knop).toBeEnabled();
    await gebruiker.click(knop);
    expect(bevestig).toHaveBeenCalledWith(["b", "a"], { reden: "Verkeerde sessie", afhankelijk: [] });
  });

  it("toont de fout na verlaten van een leeg veld en meteen tijdens typen boven 500 tekens", async () => {
    const gebruiker = userEvent.setup();
    render(<Terugdraaidialoog open bereik={{ soort: "handeling" }} handelingen={[a]} alleHandelingen={[a]} onBevestig={vi.fn()} onSluit={vi.fn()} />);
    const veld = screen.getByLabelText(/Reden/);
    expect(screen.queryByText("Vul een reden in.")).toBeNull();
    fireEvent.change(veld, { target: { value: "x".repeat(501) } });
    expect(screen.getAllByText("De reden is te lang: hoogstens 500 tekens.").length).toBeGreaterThan(0);
    expect(screen.getByText("501/500")).toBeInTheDocument();
    fireEvent.change(veld, { target: { value: "" } });
    await gebruiker.click(veld);
    await gebruiker.tab();
    expect(screen.getAllByText("Vul een reden in.").length).toBeGreaterThan(0);
    expect(screen.getByRole("button", { name: "1 handeling terugdraaien" })).toBeDisabled();
  });

  it("blokkeert alles of niets bij een grens en toont de route", async () => {
    const gebruiker = userEvent.setup();
    const bevestig = vi.fn();
    const route = vi.fn();
    const btw = handeling({ id: "btw", omschrijving: "Boeking Q3", grens: { soort: "btw-ingediend" } });
    render(<Terugdraaidialoog open bereik={{ soort: "sinds", datum: "2026-12-01T00:00:00Z" }} handelingen={[a, btw]} alleHandelingen={[a, btw]} onBevestig={bevestig} onSluit={vi.fn()} onRoute={route} />);
    await gebruiker.type(screen.getByLabelText(/Reden/), "Test");
    expect(screen.getByRole("button", { name: "2 handelingen terugdraaien" })).toBeDisabled();
    expect(screen.getByText("1 handeling houdt het terugdraaien tegen.")).toBeInTheDocument();
    expect(screen.getByText("Raakt een grens (1)")).toBeInTheDocument();
    await gebruiker.click(screen.getByRole("button", { name: "Suppletie voorbereiden" }));
    expect(route).toHaveBeenCalledWith("btw", "btw-ingediend");
    expect(bevestig).not.toHaveBeenCalled();
  });

  it("blokkeert de hele terugdraaiing bij een onomkeerbare handeling en verbergt een lege sectie", async () => {
    const gebruiker = userEvent.setup();
    const mail = handeling({ id: "m", omschrijving: "Mail verstuurd", terugdraaiklasse: "onomkeerbaar" });
    render(<Terugdraaidialoog open bereik={{ soort: "handeling" }} handelingen={[mail]} alleHandelingen={[mail]} onBevestig={vi.fn()} onSluit={vi.fn()} />);
    await gebruiker.type(screen.getByLabelText(/Reden/), "Test");
    expect(screen.getByRole("button", { name: "1 handeling terugdraaien" })).toBeDisabled();
    expect(screen.getByText(/onomkeerbaar; verklein de selectie/)).toBeInTheDocument();
    expect(screen.queryByText(/Zonder blokkade/)).toBeNull();
  });

  it("neemt een afhankelijke handeling van een ander alleen mee na aanvinken, onder een eigen kop", async () => {
    const gebruiker = userEvent.setup();
    const bevestig = vi.fn();
    const later = handeling({ id: "z", omschrijving: "Betaling", tijdstip: "2026-12-01T08:00:00Z", hangtAfVan: ["a"], bron: { soort: "gebruiker", naam: "Piet" } });
    render(<Terugdraaidialoog open bereik={{ soort: "handeling" }} handelingen={[a]} alleHandelingen={[a, later]} onBevestig={bevestig} onSluit={vi.fn()} />);
    await gebruiker.type(screen.getByLabelText(/Reden/), "Dubbel");
    expect(screen.getByText("Bouwt hierop voort (1)")).toBeInTheDocument();
    expect(screen.queryByText(/Raakt een grens/)).toBeNull();
    const vinkje = screen.getByRole("checkbox", { name: /Betaling meenemen/ });
    expect(vinkje).not.toBeChecked();
    expect(screen.getByRole("button", { name: "1 handeling terugdraaien" })).toBeDisabled();
    await gebruiker.click(vinkje);
    const knop = screen.getByRole("button", { name: "2 handelingen terugdraaien" });
    expect(knop).toBeEnabled();
    await gebruiker.click(knop);
    // De afhankelijke handeling gaat vóór haar basis, ook al is zij ouder.
    expect(bevestig).toHaveBeenCalledWith(["z", "a"], { reden: "Dubbel", afhankelijk: ["z"] });
  });
});

describe("terugdraaiPlan en redenFout: randgevallen", () => {
  const a = handeling({ id: "a", tijdstip: "2026-12-02T09:00:00Z" });
  const b = handeling({ id: "b", tijdstip: "2026-12-02T10:00:00Z" });

  it("rekent afhankelijkheden transitief, telt unieke blokkades en houdt onomkeerbaar blokkerend", () => {
    const later = handeling({ id: "z", hangtAfVan: ["a"], tijdstip: "2026-12-02T11:00:00Z" });
    const nog = handeling({ id: "y", hangtAfVan: ["z"], terugdraaiklasse: "onomkeerbaar", tijdstip: "2026-12-02T12:00:00Z" });
    const alle = [a, later, nog];
    const plan = terugdraaiPlan([a], alle);
    expect(plan.wacht.map((w) => w.handeling.id)).toEqual(["a"]);
    expect(plan.geblokkeerd).toHaveLength(0);
    expect(plan.afhankelijk.map((h) => h.id)).toEqual(["z"]);
    const mee = terugdraaiPlan([a], alle, new Set(["z"]));
    expect(mee.terug.map((h) => h.id)).toEqual(["z", "a"]);
    expect(mee.afhankelijk.map((h) => h.id)).toEqual(["z", "y"]);
    const alles = terugdraaiPlan([a], alle, new Set(["z", "y"]));
    expect(alles.terug.map((h) => h.id)).toEqual(["y", "z", "a"]);
    expect(alles.geblokkeerd.map((g) => g.handeling.id)).toEqual(["y"]);
    expect(alles.aantalBlokkades).toBe(1);
  });

  it("telt een handeling die zowel wacht als een grens raakt één keer", () => {
    const g = handeling({ id: "g", grens: { soort: "btw-ingediend" } });
    const op = handeling({ id: "o", hangtAfVan: ["g"] });
    expect(terugdraaiPlan([g], [g, op]).aantalBlokkades).toBe(1);
  });

  it("meerdere bereikhandelingen met één afhankelijke: één vinkje, beide wachten", () => {
    const op = handeling({ id: "o", hangtAfVan: ["a", "b"] });
    const plan = terugdraaiPlan([a, b], [a, b, op]);
    expect(plan.afhankelijk.map((h) => h.id)).toEqual(["o"]);
    expect(plan.wacht.map((w) => w.handeling.id).sort()).toEqual(["a", "b"]);
    expect(terugdraaiPlan([a, b], [a, b, op], new Set(["o"])).terug.map((h) => h.id)).toEqual(["o", "b", "a"]);
  });

  it("loopt niet vast op een cyclus en telt dubbele id's één keer", () => {
    const x = handeling({ id: "x", hangtAfVan: ["w"] });
    const w = handeling({ id: "w", hangtAfVan: ["x"] });
    const plan = terugdraaiPlan([x, w, x], [x, w]);
    expect(plan.terug.map((h) => h.id).sort()).toEqual(["w", "x"]);
    expect(plan.wacht).toHaveLength(0);
  });

  it("geeft bij een leeg bereik een leeg plan", () => {
    const plan = terugdraaiPlan([], [a]);
    expect(plan).toMatchObject({ terug: [], geblokkeerd: [], wacht: [], afhankelijk: [], aantalBlokkades: 0 });
  });

  it("telt de reden in codepunten na bijsnijden", () => {
    expect(redenFout("   ")).toBe("Vul een reden in.");
    expect(redenFout("x".repeat(500))).toBeNull();
    expect(redenFout("x".repeat(501))).toBe("De reden is te lang: hoogstens 500 tekens.");
    expect(redenFout("😀".repeat(500))).toBeNull();
    expect(redenLengte("  😀a  ")).toBe(2);
  });
});

describe("Bronfilter", () => {
  it("toont tabs met tellers en meldt de keuze", async () => {
    const gebruiker = userEvent.setup();
    const wijzig = vi.fn();
    render(<Bronfilter actief="alle" onWijzig={wijzig} tellers={{ gebruiker: 3, ai: 2 }} paneelId="lijst" />);
    expect(screen.getByRole("tablist", { name: "Filter op bron" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /Alle/ })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tab", { name: /Alle.*5 handelingen/ })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /AI.*2 handelingen/ })).toBeInTheDocument();
    await gebruiker.click(screen.getByRole("tab", { name: /AI/ }));
    expect(wijzig).toHaveBeenCalledWith("ai");
  });
});

describe("Tijdlijn", () => {
  it("is een lijst met time-elementen en uitklapbare details", async () => {
    const gebruiker = userEvent.setup();
    render(
      <Tijdlijn
        label="Verloop van factuur 2026-0142"
        gebeurtenissen={[
          { id: "1", tijd: "2026-12-01T09:00:00Z", titel: "Aangemaakt" },
          { id: "2", tijd: "2026-12-02T09:00:00Z", titel: "Verzonden", details: <p>Per e-mail aan de klant</p> },
        ]}
      />,
    );
    const lijst = screen.getByRole("list", { name: "Verloop van factuur 2026-0142" });
    expect(within(lijst).getAllByRole("listitem")).toHaveLength(2);
    expect(document.querySelector('time[datetime="2026-12-01T09:00:00Z"]')).not.toBeNull();
    expect(screen.getByText("(laatste gebeurtenis)")).toBeInTheDocument();
    const knop = screen.getByRole("button", { name: "Details" });
    expect(knop).toHaveAccessibleDescription("Verzonden");
    await gebruiker.click(knop);
    expect(knop).toHaveAttribute("aria-expanded", "true");
  });

  it("noemt bij nieuw-eerst de bovenste gebeurtenis de laatste", () => {
    render(
      <Tijdlijn
        label="Verloop"
        volgorde="nieuw-eerst"
        gebeurtenissen={[
          { id: "1", tijd: "2026-12-01T09:00:00Z", titel: "Aangemaakt" },
          { id: "2", tijd: "2026-12-02T09:00:00Z", titel: "Verzonden" },
        ]}
      />,
    );
    const items = screen.getAllByRole("listitem");
    expect(items[0]).toHaveTextContent("(laatste gebeurtenis)");
    expect(items[0]).toHaveTextContent("Verzonden");
    expect(items[1]).not.toHaveTextContent("(laatste gebeurtenis)");
  });
});

describe("Handelingregel: toegankelijkheid", () => {
  it("beschrijft Wijzigingen tonen met de handeling en toont geen ruwe id", () => {
    render(<Handelingregel handeling={handeling({ omschrijving: "Relatie gewijzigd", hangtAfVan: ["onbekend-17"] })} details={<p>x</p>} />);
    expect(screen.getByRole("button", { name: "Wijzigingen tonen" })).toHaveAccessibleDescription("Relatie gewijzigd");
    expect(screen.queryByText(/onbekend-17/)).toBeNull();
    expect(screen.getByText("een eerdere handeling")).toBeInTheDocument();
  });
});

describe("Revisiehistorie als tijdlijn", () => {
  it("klapt een versie open en kleurt de stip", async () => {
    const gebruiker = userEvent.setup();
    const r = (id: string, versie: number, naam: string) =>
      ({ id, versie, tijdstipUtc: "2026-12-02T09:00:00Z", gebruikerNaam: "Anne", rol: null, snapshot: JSON.stringify({ naam }), reden: null }) as unknown as Revisie;
    const { container } = render(<Revisiehistorie revisies={[r("r2", 2, "Nieuw"), r("r1", 1, "Oud")]} veldLabels={{ naam: "Naam" }} magHerstellen={false} onHerstel={() => null} />);
    const knop = screen.getAllByRole("button", { name: "Gewijzigde velden tonen" })[0];
    if (!knop) throw new Error("knop ontbreekt");
    expect(knop).toHaveAttribute("aria-expanded", "false");
    await gebruiker.click(knop);
    expect(knop).toHaveAttribute("aria-expanded", "true");
    expect(container.querySelector("[data-revisie-stip]")?.className).toContain("bg-primary");
  });
});

function Melder({ ongedaan }: { ongedaan: () => void }) {
  const { toon } = useToast();
  return (
    <>
      <Knop onClick={() => toon({ toon: "succes", titel: "Boeking verwijderd", ongedaan })}>Een</Knop>
      <Knop onClick={() => toon({ toon: "info", titel: "Tweede melding" })}>Twee</Knop>
    </>
  );
}

describe("Toast: stapel met diepte en ongedaan maken", () => {
  afterEach(() => vi.useRealTimers());

  it("roept ongedaan aan, sluit en toont een aftelring", () => {
    const ongedaan = vi.fn();
    render(
      <ToastHouder>
        <Melder ongedaan={ongedaan} />
      </ToastHouder>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Een" }));
    expect(document.querySelector("[data-aftelring]")).not.toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Ongedaan maken" }));
    expect(ongedaan).toHaveBeenCalledTimes(1);
    expect(screen.queryByText("Boeking verwijderd")).toBeNull();
  });

  it("legt oudere toasts inert achter de nieuwste en waaiert uit met pauze", () => {
    vi.useFakeTimers();
    render(
      <ToastHouder>
        <Melder ongedaan={vi.fn()} />
      </ToastHouder>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Een" }));
    fireEvent.click(screen.getByRole("button", { name: "Twee" }));
    const achter = document.querySelector('[data-diepte="1"]');
    expect(achter).toHaveAttribute("inert");
    fireEvent.click(screen.getByRole("button", { name: "Alle meldingen tonen (2)" }));
    expect(document.querySelector('[data-stapel="open"]')).not.toBeNull();
    expect(document.querySelector('[data-diepte="1"]')).not.toHaveAttribute("inert");
    act(() => vi.advanceTimersByTime(10_000));
    expect(screen.getByText("Tweede melding")).toBeInTheDocument();
  });
});
