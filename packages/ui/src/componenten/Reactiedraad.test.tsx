import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Reactiedraad, type Bijdrage, type Reactie } from "../index";
import { controleerToegankelijkheid } from "../test/axe";

const ruud = { naam: "Ruud Peters", initiaal: "R" };
const eva = { naam: "Eva de Boer", initiaal: "E" };
const ai = { naam: "Boekhouder AI", initiaal: "B", rol: "Medewerker" };

function r(id: string, ouderId: string | null, over: Partial<Reactie> = {}): Reactie {
  return {
    id,
    ouderId,
    auteur: ruud,
    op: `2026-11-${String(10 + Number(id.replace(/\D/g, "") || 0)).padStart(2, "0")}T10:00:00Z`,
    tekst: `Tekst van ${id}`,
    type: "opmerking",
    ...over,
  };
}

const GESPREK: Reactie[] = [
  r("1", null, { tekst: "Hoort een dienst aan een Belgische klant ook in 3b?", type: "vraag", status: "beantwoord" }),
  r("2", "1", { auteur: ai, label: "Medewerker Boekhouder AI", tekst: "Ja, dat hoort in rubriek 3b.", isAntwoord: true }),
  r("3", "2", { tekst: "Duidelijk, dank." }),
  r("4", null, { auteur: eva, type: "betere-bron", status: "open", tekst: "Noem paragraaf 3.2." }),
];

/** Een keten 1 > 2 > 3 > 4 > 5 > 6 met elke keer een andere schrijver, om de inspringing te meten. */
const KETEN: Reactie[] = [1, 2, 3, 4, 5, 6].map((n) =>
  r(String(n), n === 1 ? null : String(n - 1), { auteur: { naam: `Schrijver ${n}`, initiaal: "S" }, tekst: `Bericht ${n}` }),
);

function aantalLijstenBoven(el: HTMLElement): number {
  let n = 0;
  for (let p = el.parentElement; p; p = p.parentElement) if (p.tagName === "UL") n += 1;
  return n;
}

describe("Reactiedraad: toestanden", () => {
  it("leeg: legt uit waarom en biedt Nieuw gesprek", async () => {
    const gebruiker = userEvent.setup();
    const nieuw = vi.fn();
    render(<Reactiedraad reacties={[]} onNieuwGesprek={nieuw} />);
    expect(screen.getByText("Nog geen gesprek over deze bron")).toBeInTheDocument();
    await gebruiker.click(screen.getByRole("button", { name: "Nieuw gesprek" }));
    expect(nieuw).toHaveBeenCalledTimes(1);
  });

  it("leeg zonder schrijfrecht toont geen Nieuw gesprek", () => {
    render(<Reactiedraad reacties={[]} alleenLezen />);
    expect(screen.queryByRole("button", { name: "Nieuw gesprek" })).not.toBeInTheDocument();
    expect(screen.getByText("Nog geen gesprek over deze bron")).toBeInTheDocument();
  });

  it("laden: meldt het laden en toont geen lijst", () => {
    render(<Reactiedraad reacties={GESPREK} laden />);
    expect(screen.getByText("Het gesprek wordt geladen…").closest("[role=status]")).not.toHaveAttribute("aria-busy");
    expect(screen.queryByRole("list")).not.toBeInTheDocument();
    expect(screen.queryByText("Noem paragraaf 3.2.")).not.toBeInTheDocument();
  });

  it("fout: toont de uitleg en Opnieuw proberen roept onOpnieuw aan", async () => {
    const gebruiker = userEvent.setup();
    const opnieuw = vi.fn();
    render(<Reactiedraad reacties={GESPREK} fout="De server antwoordt niet." onOpnieuw={opnieuw} />);
    expect(screen.getByRole("alert")).toHaveTextContent("De server antwoordt niet.");
    await gebruiker.click(screen.getByRole("button", { name: "Opnieuw proberen" }));
    expect(opnieuw).toHaveBeenCalledTimes(1);
    expect(screen.queryByText("Noem paragraaf 3.2.")).not.toBeInTheDocument();
  });

  it("alleen-lezen: geen schrijfveld en geen acties, wel Inloggen en Account maken", async () => {
    const gebruiker = userEvent.setup();
    const inloggen = vi.fn();
    const maken = vi.fn();
    render(
      <Reactiedraad
        reacties={GESPREK}
        alleenLezen
        onPlaatsen={vi.fn()}
        onMelden={vi.fn()}
        onBeantwoorden={vi.fn()}
        onNieuwGesprek={vi.fn()}
        onInloggen={inloggen}
        onAccountMaken={maken}
      />,
    );
    expect(screen.getByText("Noem paragraaf 3.2.")).toBeInTheDocument();
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Beantwoorden|Melden|Nieuw gesprek/ })).not.toBeInTheDocument();
    await gebruiker.click(screen.getByRole("button", { name: "Inloggen" }));
    await gebruiker.click(screen.getByRole("button", { name: "Account maken" }));
    expect(inloggen).toHaveBeenCalledTimes(1);
    expect(maken).toHaveBeenCalledTimes(1);
  });

  it("alleen-lezen: een eigen slot vervangt de standaardmelding", () => {
    render(<Reactiedraad reacties={GESPREK} alleenLezen alleenLezenSlot={<p>Eigen uitnodiging</p>} onInloggen={vi.fn()} />);
    expect(screen.getByText("Eigen uitnodiging")).toBeInTheDocument();
    expect(screen.queryByText("Doe mee aan het gesprek")).not.toBeInTheDocument();
  });
});

describe("Reactiedraad: boom", () => {
  it("toont een gesprek als geneste lijsten met een naam en met type, status en label als pil met woord", () => {
    render(<Reactiedraad reacties={GESPREK} />);
    const kinderen = screen.getByRole("list", { name: "Antwoorden op Ruud Peters" });
    expect(within(kinderen).getByText("Ja, dat hoort in rubriek 3b.")).toBeInTheDocument();
    expect(within(kinderen).getByRole("list", { name: "Antwoorden op Boekhouder AI" })).toBeInTheDocument();
    expect(screen.getByText("Vraag")).toBeInTheDocument();
    expect(screen.getByText("Beantwoord")).toBeInTheDocument();
    expect(screen.getByText("Betere bron")).toBeInTheDocument();
    expect(screen.getByText("Medewerker Boekhouder AI")).toBeInTheDocument();
    expect(screen.getByText("Gemarkeerd als antwoord")).toBeInTheDocument();
  });

  it("zegt voor een schermlezer het niveau en waarop een reactie antwoordt", () => {
    render(<Reactiedraad reacties={GESPREK} />);
    const kop = screen.getByText(/Niveau 3, antwoord op Boekhouder AI/);
    expect(kop).toHaveClass("sr-only");
    expect(screen.getAllByText(/Niveau 1, begin van een gesprek/)).toHaveLength(2);
  });

  it("springt na drie niveaus niet verder in en gaat plat door met Antwoord op …", () => {
    render(<Reactiedraad reacties={KETEN} />);
    const art = (n: number) => screen.getByText(`Bericht ${n}`).closest("article") as HTMLElement;
    // 1 zonder inspringing; 2, 3 en 4 elk één lijst dieper.
    expect(aantalLijstenBoven(art(2))).toBe(aantalLijstenBoven(art(1)) + 1);
    expect(aantalLijstenBoven(art(3))).toBe(aantalLijstenBoven(art(1)) + 2);
    expect(aantalLijstenBoven(art(4))).toBe(aantalLijstenBoven(art(1)) + 3);
    // 5 en 6 staan plat: samen in één lijst onder 4, dus 6 niet dieper dan 5.
    expect(aantalLijstenBoven(art(5))).toBe(aantalLijstenBoven(art(4)) + 1);
    expect(aantalLijstenBoven(art(6))).toBe(aantalLijstenBoven(art(5)));
    expect(within(art(5)).getByText("Antwoord op Schrijver 4")).toBeVisible();
    expect(within(art(6)).getByText("Antwoord op Schrijver 5")).toBeVisible();
    // Genest hoort het verband vanzelf: geen zichtbare verwijzing.
    expect(within(art(2)).queryByText(/^Antwoord op/)).not.toBeInTheDocument();
    expect(within(art(4)).queryByText(/^Antwoord op/)).not.toBeInTheDocument();
  });

  it("houdt platte antwoorden in leesvolgorde, ook met een zijtak", () => {
    const reacties = [...KETEN, r("7", "4", { auteur: { naam: "Schrijver 7", initiaal: "S" }, tekst: "Bericht 7" })];
    render(<Reactiedraad reacties={reacties} />);
    const platte = screen.getByRole("list", { name: "Antwoorden op Schrijver 4" });
    const teksten = within(platte)
      .getAllByRole("article")
      .map((a) => a.textContent ?? "");
    const volgorde = ["Bericht 5", "Bericht 6", "Bericht 7"].map((t) => teksten.findIndex((x) => x.includes(t)));
    expect(volgorde).toEqual([0, 1, 2]);
  });

  it("vervangt de tekst van een verwijderde reactie en houdt de antwoorden eronder", () => {
    const reacties = [
      r("1", null, { tekst: "Beginvraag" }),
      r("2", "1", { auteur: eva, tekst: "Geheime tekst", verwijderd: true }),
      r("3", "2", { tekst: "Antwoord dat blijft staan" }),
    ];
    render(
      <Reactiedraad reacties={reacties} onBeantwoorden={vi.fn()} onMelden={vi.fn()} onMarkeerAlsAntwoord={vi.fn()} onPlaatsen={vi.fn()} />,
    );
    expect(screen.getByText("Verwijderd door de schrijver")).toBeInTheDocument();
    expect(screen.queryByText("Geheime tekst")).not.toBeInTheDocument();
    expect(screen.queryByText("Eva de Boer")).not.toBeInTheDocument();
    expect(screen.getByText("Antwoord dat blijft staan")).toBeInTheDocument();
    expect(screen.getByText(/Niveau 3, antwoord op een verwijderde reactie/)).toBeInTheDocument();
    const weg = screen.getByText("Verwijderd door de schrijver").closest("article") as HTMLElement;
    expect(within(weg).queryByRole("button")).not.toBeInTheDocument();
  });

  it("verliest geen reactie met een onbekende ouder of een kring", () => {
    const reacties = [
      r("1", null, { tekst: "Gewoon" }),
      r("2", "bestaat-niet", { tekst: "Wees" }),
      r("3", "4", { tekst: "Kring A" }),
      r("4", "3", { tekst: "Kring B" }),
    ];
    render(<Reactiedraad reacties={reacties} />);
    for (const t of ["Gewoon", "Wees", "Kring A", "Kring B"]) expect(screen.getByText(t)).toBeInTheDocument();
  });

  it("zet een reactie met een dubbel id maar één keer neer", () => {
    render(<Reactiedraad reacties={[r("1", null, { tekst: "Eerste" }), r("1", null, { tekst: "Dubbel" })]} />);
    expect(screen.getByText("Eerste")).toBeInTheDocument();
    expect(screen.queryByText("Dubbel")).not.toBeInTheDocument();
  });

  it("sorteert gesprekken op verzoek nieuwste eerst, antwoorden blijven oudste eerst", () => {
    const reacties = [
      r("1", null, { op: "2026-11-01T10:00:00Z", tekst: "Oud gesprek" }),
      r("2", null, { op: "2026-11-20T10:00:00Z", tekst: "Nieuw gesprek tekst" }),
      r("3", "1", { op: "2026-11-03T10:00:00Z", tekst: "Later antwoord" }),
      r("4", "1", { op: "2026-11-02T10:00:00Z", tekst: "Eerder antwoord" }),
    ];
    render(<Reactiedraad reacties={reacties} volgorde="nieuwste-eerst" />);
    const alle = screen.getAllByRole("article").map((a) => a.textContent ?? "");
    const plek = (t: string) => alle.findIndex((x) => x.includes(t));
    expect(plek("Nieuw gesprek tekst")).toBeLessThan(plek("Oud gesprek"));
    expect(plek("Eerder antwoord")).toBeLessThan(plek("Later antwoord"));
  });

  it("toont de datum in de Nederlandse notatie", () => {
    render(<Reactiedraad reacties={[r("1", null, { op: "2026-11-28T10:00:00Z" })]} />);
    expect(screen.getByText("28-11-2026")).toBeInTheDocument();
  });

  it("zet tekst nooit om in opmaak", () => {
    render(<Reactiedraad reacties={[r("1", null, { tekst: "<b>vet</b> <img src=x onerror=alert(1)>" })]} />);
    expect(screen.getByText(/<b>vet<\/b>/)).toBeInTheDocument();
    expect(document.querySelector("img")).toBeNull();
  });

  it("heeft geen toegankelijkheidsfouten", async () => {
    const { container } = render(
      <Reactiedraad
        reacties={[...GESPREK, r("5", "3", { verwijderd: true })]}
        onPlaatsen={vi.fn()}
        onBeantwoorden={vi.fn()}
        onMelden={vi.fn()}
        onNieuwGesprek={vi.fn()}
        onMarkeerAlsAntwoord={vi.fn()}
        onOplossen={vi.fn()}
      />,
    );
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });
});

describe("Reactiedraad: acties", () => {
  it("roept de callbacks aan met de reactie en toont alleen wat past", async () => {
    const gebruiker = userEvent.setup();
    const beantwoorden = vi.fn();
    const melden = vi.fn();
    const oplossen = vi.fn();
    const markeer = vi.fn();
    render(
      <Reactiedraad reacties={GESPREK} onBeantwoorden={beantwoorden} onMelden={melden} onOplossen={oplossen} onMarkeerAlsAntwoord={markeer} />,
    );
    // Oplossen: alleen op het begin van een gesprek dat nog niet verwerkt is (twee gesprekken).
    expect(screen.getAllByRole("button", { name: /Als opgelost markeren/ })).toHaveLength(2);
    // Markeren: alleen op een antwoord dat nog niet is gemarkeerd (alleen reactie 3).
    expect(screen.getAllByRole("button", { name: /Markeren als antwoord/ })).toHaveLength(1);

    await gebruiker.click(screen.getByRole("button", { name: "Markeren als antwoord van Ruud Peters" }));
    expect(markeer).toHaveBeenCalledWith(expect.objectContaining({ id: "3" }));
    await gebruiker.click(screen.getByRole("button", { name: "Beantwoorden: reactie van Eva de Boer" }));
    expect(beantwoorden).toHaveBeenCalledWith(expect.objectContaining({ id: "4" }));
    await gebruiker.click(screen.getByRole("button", { name: "Melden: reactie van Eva de Boer" }));
    expect(melden).toHaveBeenCalledWith(expect.objectContaining({ id: "4" }));
    await gebruiker.click(screen.getByRole("button", { name: "Als opgelost markeren: gesprek van Eva de Boer" }));
    expect(oplossen).toHaveBeenCalledWith(expect.objectContaining({ id: "4" }));
  });

  it("verbergt Oplossen op een gesprek dat al verwerkt is en toont niets zonder callbacks", () => {
    const { rerender } = render(<Reactiedraad reacties={[r("1", null, { status: "verwerkt" })]} onOplossen={vi.fn()} />);
    expect(screen.queryByRole("button", { name: /opgelost/ })).not.toBeInTheDocument();
    rerender(<Reactiedraad reacties={GESPREK} />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});

describe("Reactiedraad: schrijven", () => {
  it("opent bij Nieuw gesprek een schrijfveld, weigert een lege tekst en plaatst met het gekozen soort", async () => {
    const gebruiker = userEvent.setup();
    const plaats = vi.fn<(b: Bijdrage) => Promise<void>>().mockResolvedValue(undefined);
    const nieuw = vi.fn();
    render(<Reactiedraad reacties={GESPREK} onPlaatsen={plaats} onNieuwGesprek={nieuw} gebruikersnaam="Mila Jansen" />);
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
    const knop = screen.getByRole("button", { name: "Nieuw gesprek" });
    expect(knop).toHaveAttribute("aria-expanded", "false");
    await gebruiker.click(knop);
    expect(nieuw).toHaveBeenCalledTimes(1);
    expect(knop).toHaveAttribute("aria-expanded", "true");
    const veld = screen.getByRole("textbox", { name: "Je vraag of opmerking" });
    expect(veld).toHaveFocus();
    expect(screen.getByText("Mila Jansen")).toBeInTheDocument();

    // Negatief: alleen spaties.
    await gebruiker.type(veld, "   ");
    await gebruiker.click(screen.getByRole("button", { name: "Plaatsen" }));
    expect(plaats).not.toHaveBeenCalled();
    expect(screen.getByRole("alert")).toHaveTextContent("Schrijf eerst een tekst.");

    await gebruiker.type(veld, "Welke rubriek?");
    expect(screen.queryByText("Schrijf eerst een tekst.")).not.toBeInTheDocument();
    const vraag = screen.getByRole("button", { name: "Vraag" });
    expect(vraag).toHaveAttribute("aria-pressed", "true");
    await gebruiker.click(screen.getByRole("button", { name: "Foutmelding over de bron" }));
    expect(screen.getByRole("button", { name: "Foutmelding over de bron" })).toHaveAttribute("aria-pressed", "true");
    expect(vraag).toHaveAttribute("aria-pressed", "false");
    await gebruiker.click(screen.getByRole("button", { name: "Plaatsen" }));

    expect(plaats).toHaveBeenCalledTimes(1);
    expect(plaats).toHaveBeenCalledWith({ tekst: "Welke rubriek?", type: "foutmelding", ouderId: null });
    await waitFor(() => expect(screen.queryByRole("textbox")).not.toBeInTheDocument());
    await waitFor(() => expect(screen.getByRole("button", { name: "Nieuw gesprek" })).toHaveFocus());
    expect(screen.getByText("Je gesprek is geplaatst.")).toBeInTheDocument();
  });

  it("houdt de tekst en meldt de fout als plaatsen mislukt, en laat opnieuw proberen toe", async () => {
    const gebruiker = userEvent.setup();
    const plaats = vi
      .fn<(b: Bijdrage) => Promise<void>>()
      .mockRejectedValueOnce(new Error("Een bijdrage mag geen links bevatten."))
      .mockResolvedValueOnce(undefined);
    render(<Reactiedraad reacties={GESPREK} onPlaatsen={plaats} />);
    await gebruiker.click(screen.getByRole("button", { name: "Nieuw gesprek" }));
    await gebruiker.type(screen.getByRole("textbox"), "Kijk op www.voorbeeld.nl");
    await gebruiker.click(screen.getByRole("button", { name: "Plaatsen" }));

    const fout = await screen.findByRole("alert");
    expect(fout).toHaveTextContent("Plaatsen is niet gelukt. Een bijdrage mag geen links bevatten.");
    expect(fout).toHaveTextContent("Je tekst staat nog in het veld");
    expect(screen.getByRole("textbox")).toHaveValue("Kijk op www.voorbeeld.nl");
    expect(screen.getByRole("textbox")).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("button", { name: "Plaatsen" })).toBeEnabled();

    await gebruiker.click(screen.getByRole("button", { name: "Plaatsen" }));
    expect(plaats).toHaveBeenCalledTimes(2);
    await waitFor(() => expect(screen.queryByRole("textbox")).not.toBeInTheDocument());
  });

  it("houdt de tekst ook bij een fout die synchroon wordt gegooid", async () => {
    const gebruiker = userEvent.setup();
    const plaats = vi.fn(() => {
      throw new Error("Geen verbinding.");
    });
    render(<Reactiedraad reacties={GESPREK} onPlaatsen={plaats} />);
    await gebruiker.click(screen.getByRole("button", { name: "Nieuw gesprek" }));
    await gebruiker.type(screen.getByRole("textbox"), "Mijn tekst");
    await gebruiker.click(screen.getByRole("button", { name: "Plaatsen" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Geen verbinding.");
    expect(screen.getByRole("textbox")).toHaveValue("Mijn tekst");
  });

  it("zet alles uit zolang het plaatsen loopt en plaatst niet dubbel", async () => {
    const gebruiker = userEvent.setup();
    let klaar: () => void = () => {};
    const plaats = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          klaar = resolve;
        }),
    );
    render(<Reactiedraad reacties={GESPREK} onPlaatsen={plaats} />);
    await gebruiker.click(screen.getByRole("button", { name: "Nieuw gesprek" }));
    await gebruiker.type(screen.getByRole("textbox"), "Een vraag");
    await gebruiker.click(screen.getByRole("button", { name: "Plaatsen" }));

    const bezig = screen.getByRole("button", { name: /Plaatsen…/ });
    expect(bezig).toBeDisabled();
    expect(bezig).toHaveAttribute("aria-busy", "true");
    expect(screen.getByRole("textbox")).toHaveAttribute("readonly");
    expect(screen.getByRole("button", { name: "Annuleren" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Opmerking" })).toBeDisabled();
    expect(screen.getByText("Je bijdrage wordt geplaatst.")).toBeInTheDocument();
    await gebruiker.click(bezig);
    await gebruiker.keyboard("{Escape}");
    expect(plaats).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("textbox")).toBeInTheDocument();

    klaar();
    await waitFor(() => expect(screen.queryByRole("textbox")).not.toBeInTheDocument());
  });

  it("klapt onder een reactie een antwoordveld uit, plaatst met de ouder en sluit met Escape", async () => {
    const gebruiker = userEvent.setup();
    const plaats = vi.fn<(b: Bijdrage) => Promise<void>>().mockResolvedValue(undefined);
    render(<Reactiedraad reacties={GESPREK} onPlaatsen={plaats} />);
    const knop = screen.getByRole("button", { name: "Beantwoorden: reactie van Eva de Boer" });
    expect(knop).toHaveAttribute("aria-expanded", "false");
    await gebruiker.click(knop);
    expect(knop).toHaveAttribute("aria-expanded", "true");
    const veld = screen.getByRole("textbox", { name: "Je antwoord op Eva de Boer" });
    expect(veld).toHaveFocus();
    expect(document.getElementById(knop.getAttribute("aria-controls") ?? "")).toBeInTheDocument();
    // Het veld staat direct onder de reactie waarop wordt geantwoord.
    expect(veld.closest("li")).toBe(screen.getByText("Noem paragraaf 3.2.").closest("li"));

    await gebruiker.keyboard("{Escape}");
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
    await waitFor(() => expect(knop).toHaveFocus());
    expect(knop).toHaveAttribute("aria-expanded", "false");
    expect(plaats).not.toHaveBeenCalled();

    await gebruiker.click(knop);
    await gebruiker.type(screen.getByRole("textbox"), "  Goed idee.  ");
    await gebruiker.click(screen.getByRole("button", { name: "Plaatsen" }));
    expect(plaats).toHaveBeenCalledWith({ tekst: "Goed idee.", type: "opmerking", ouderId: "4" });
    await waitFor(() => expect(screen.queryByRole("textbox")).not.toBeInTheDocument());
  });

  it("verliest een getypte tekst niet als het scherm met nieuwe reacties opnieuw wordt getekend", async () => {
    const gebruiker = userEvent.setup();
    const plaats = vi.fn();
    const { rerender } = render(<Reactiedraad reacties={GESPREK} onPlaatsen={plaats} />);
    await gebruiker.click(screen.getByRole("button", { name: "Beantwoorden: reactie van Eva de Boer" }));
    await gebruiker.type(screen.getByRole("textbox"), "Half getypt");
    rerender(<Reactiedraad reacties={[...GESPREK, r("9", null, { tekst: "Net binnengekomen" })]} onPlaatsen={plaats} />);
    expect(screen.getByText("Net binnengekomen")).toBeInTheDocument();
    expect(screen.getByRole("textbox")).toHaveValue("Half getypt");
  });

  it("beantwoordt ook een plat getoonde reactie", async () => {
    const gebruiker = userEvent.setup();
    const plaats = vi.fn<(b: Bijdrage) => Promise<void>>().mockResolvedValue(undefined);
    render(<Reactiedraad reacties={KETEN} onPlaatsen={plaats} />);
    await gebruiker.click(screen.getByRole("button", { name: "Beantwoorden: reactie van Schrijver 6" }));
    await gebruiker.type(screen.getByRole("textbox", { name: "Je antwoord op Schrijver 6" }), "Eens");
    await gebruiker.click(screen.getByRole("button", { name: "Plaatsen" }));
    expect(plaats).toHaveBeenCalledWith({ tekst: "Eens", type: "opmerking", ouderId: "6" });
  });

  it("zonder onPlaatsen blijft Beantwoorden een melding naar de aanroeper zonder schrijfveld", async () => {
    const gebruiker = userEvent.setup();
    const beantwoorden = vi.fn();
    render(<Reactiedraad reacties={GESPREK} onBeantwoorden={beantwoorden} />);
    const knop = screen.getByRole("button", { name: "Beantwoorden: reactie van Eva de Boer" });
    expect(knop).not.toHaveAttribute("aria-expanded");
    await gebruiker.click(knop);
    expect(beantwoorden).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
  });

  it("begrenst de lengte van een bijdrage", async () => {
    const gebruiker = userEvent.setup();
    render(<Reactiedraad reacties={[]} onPlaatsen={vi.fn()} maxLengte={10} />);
    await gebruiker.click(screen.getByRole("button", { name: "Nieuw gesprek" }));
    await gebruiker.type(screen.getByRole("textbox"), "0123456789ABC");
    expect(screen.getByRole("textbox")).toHaveValue("0123456789");
  });
});

describe("Reactiedraad: telefoon, draad als volgend scherm", () => {
  it("opent diepe antwoorden als eigen scherm met Terug en zet de focus terug", async () => {
    const gebruiker = userEvent.setup();
    render(<Reactiedraad reacties={KETEN} volgendScherm />);
    // Alleen het begin en het eerste antwoord staan op het hoofdscherm; de rest zit achter de knop.
    expect(screen.getByText("Bericht 1")).toBeInTheDocument();
    expect(screen.getByText("Bericht 2")).toBeInTheDocument();
    expect(screen.queryByText("Bericht 3")).not.toBeInTheDocument();
    const lees = screen.getByRole("button", { name: "4 antwoorden lezen op Schrijver 2" });
    await gebruiker.click(lees);

    const scherm = screen.getByRole("region", { name: "Antwoorden op Schrijver 2" });
    expect(within(scherm).getByText(/Bericht 2/, { selector: "blockquote" })).toBeInTheDocument();
    expect(within(scherm).getByText("Bericht 3")).toBeInTheDocument();
    expect(screen.queryByText("Bericht 1")).not.toBeInTheDocument();
    expect(within(scherm).getByRole("heading", { name: "Antwoorden op Schrijver 2" })).toHaveFocus();

    await gebruiker.click(within(scherm).getByRole("button", { name: /Terug/ }));
    expect(screen.queryByRole("region", { name: /^Antwoorden op/ })).not.toBeInTheDocument();
    expect(screen.getByText("Bericht 1")).toBeInTheDocument();
    await waitFor(() => expect(screen.getByRole("button", { name: "4 antwoorden lezen op Schrijver 2" })).toHaveFocus());
  });

  it("gaat per scherm één stap terug", async () => {
    const gebruiker = userEvent.setup();
    render(<Reactiedraad reacties={KETEN} volgendScherm />);
    await gebruiker.click(screen.getByRole("button", { name: "4 antwoorden lezen op Schrijver 2" }));
    await gebruiker.click(screen.getByRole("button", { name: "2 antwoorden lezen op Schrijver 4" }));
    expect(screen.getByRole("region", { name: "Antwoorden op Schrijver 4" })).toBeInTheDocument();
    await gebruiker.click(screen.getByRole("button", { name: /Terug/ }));
    expect(screen.getByRole("region", { name: "Antwoorden op Schrijver 2" })).toBeInTheDocument();
  });

  it("valt terug op de gewone weergave als de reactie waarop het scherm rust verdwijnt", async () => {
    const gebruiker = userEvent.setup();
    const { rerender } = render(<Reactiedraad reacties={KETEN} volgendScherm />);
    await gebruiker.click(screen.getByRole("button", { name: "4 antwoorden lezen op Schrijver 2" }));
    rerender(<Reactiedraad reacties={KETEN.slice(0, 1)} volgendScherm />);
    expect(screen.queryByRole("region", { name: /^Antwoorden op/ })).not.toBeInTheDocument();
    expect(screen.getByText("Bericht 1")).toBeInTheDocument();
  });

  it("laat zonder volgendScherm alles in de draad staan", () => {
    render(<Reactiedraad reacties={KETEN} />);
    expect(screen.queryByRole("button", { name: /antwoorden lezen/ })).not.toBeInTheDocument();
    expect(screen.getByText("Bericht 3")).toBeInTheDocument();
  });
});

describe("Reactiedraad — intern gesprek (BRON-INGANG-1)", () => {
  const INTERN: Reactie[] = [
    r("1", null, { type: "notitie", status: "open", magWissen: true, tekst: "Eigen notitie" }),
    r("2", "1", { auteur: eva, type: "notitie", tekst: "Antwoord van Eva" }),
    r("3", null, { type: "feedback", status: "opgelost", tekst: "Opgeloste feedback" }),
  ];

  it("kiest alleen uit de opgegeven soorten en een antwoord kiest geen soort en toont geen soortpil", async () => {
    const user = userEvent.setup();
    const onPlaatsen = vi.fn<(b: Bijdrage) => void>();
    render(<Reactiedraad reacties={INTERN} typen={["opmerking", "notitie", "feedback"]} typeBijAntwoord={false} onPlaatsen={onPlaatsen} nieuwGesprekExtra={<p>Extra invoer</p>} nieuwGesprekLabel="Je bericht" />);
    // Het antwoord van Eva toont geen soortpil; de beginberichten wel.
    const antwoord = screen.getByText("Antwoord van Eva").closest("article") as HTMLElement;
    expect(within(antwoord).queryByText("Notitie")).not.toBeInTheDocument();
    expect(within(screen.getByText("Eigen notitie").closest("article") as HTMLElement).getByText("Notitie")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Nieuw gesprek" }));
    const groep = screen.getAllByRole("group", { name: "Soort bijdrage" }).at(-1) as HTMLElement;
    expect(within(groep).getAllByRole("button").map((b) => b.textContent)).toEqual(["Opmerking", "Notitie", "Feedback"]);
    expect(screen.getByText("Extra invoer")).toBeInTheDocument();
    await user.click(within(groep).getByRole("button", { name: "Feedback" }));
    await user.type(screen.getByRole("textbox", { name: "Je bericht" }), "Nieuw");
    await user.click(screen.getByRole("button", { name: "Plaatsen" }));
    expect(onPlaatsen).toHaveBeenCalledWith({ tekst: "Nieuw", type: "feedback", ouderId: null });
    // Antwoorden: geen soortkeuze.
    await user.click(within(antwoord).getByRole("button", { name: /^Beantwoorden/ }));
    expect(screen.queryByRole("group", { name: "Soort bijdrage" })).not.toBeInTheDocument();
  });

  it("oplossen alleen bij een open gesprek, heropenen alleen bij een opgelost gesprek", async () => {
    const user = userEvent.setup();
    const onOplossen = vi.fn();
    const onHeropenen = vi.fn();
    render(<Reactiedraad reacties={INTERN} onOplossen={onOplossen} onHeropenen={onHeropenen} />);
    const open = screen.getByText("Eigen notitie").closest("article") as HTMLElement;
    const opgelost = screen.getByText("Opgeloste feedback").closest("article") as HTMLElement;
    expect(within(opgelost).getByText("Opgelost")).toBeInTheDocument();
    expect(within(opgelost).queryByRole("button", { name: /^Als opgelost markeren/ })).not.toBeInTheDocument();
    expect(within(open).queryByRole("button", { name: /^Heropenen/ })).not.toBeInTheDocument();
    await user.click(within(opgelost).getByRole("button", { name: /^Heropenen/ }));
    expect(onHeropenen).toHaveBeenCalledWith(expect.objectContaining({ id: "3" }));
    await user.click(within(open).getByRole("button", { name: /^Als opgelost markeren/ }));
    expect(onOplossen).toHaveBeenCalledWith(expect.objectContaining({ id: "1" }));
  });

  it("wissen alleen met magWissen, pas na bevestiging; een fout blijft zichtbaar en annuleren wist niets", async () => {
    const user = userEvent.setup();
    const onWissen = vi.fn().mockRejectedValueOnce(new Error("Dit bericht is al gewist.")).mockResolvedValueOnce(undefined);
    render(<Reactiedraad reacties={INTERN} onWissen={onWissen} />);
    const eigen = screen.getByText("Eigen notitie").closest("article") as HTMLElement;
    const ander = screen.getByText("Antwoord van Eva").closest("article") as HTMLElement;
    expect(within(ander).queryByRole("button", { name: /^Wissen/ })).not.toBeInTheDocument();
    await user.click(within(eigen).getByRole("button", { name: /^Wissen/ }));
    await user.click(within(eigen).getByRole("button", { name: "Annuleren" }));
    expect(onWissen).not.toHaveBeenCalled();
    await user.click(within(eigen).getByRole("button", { name: /^Wissen/ }));
    await user.click(within(eigen).getByRole("button", { name: "Definitief wissen" }));
    expect(await within(eigen).findByRole("alert")).toHaveTextContent("Dit bericht is al gewist.");
    await user.click(within(eigen).getByRole("button", { name: "Definitief wissen" }));
    await waitFor(() => expect(within(eigen).queryByRole("button", { name: "Definitief wissen" })).not.toBeInTheDocument());
    expect(onWissen).toHaveBeenCalledTimes(2);
  });
});
