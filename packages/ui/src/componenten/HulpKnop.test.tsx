import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { HulpKnop } from "../index";
import { controleerToegankelijkheid } from "../test/axe";

const HULP = {
  titel: "Bankmutaties",
  kort: "Hier ziet u de mutaties van één bankrekening en koppelt u ze aan een factuur of memoriaal.",
  uitgebreid: [
    "Kies de bankrekening en de periode. De nieuwste mutatie staat bovenaan.",
    "Een gekoppelde factuur houdt het bedrag en de tegenpartij bij elkaar.",
  ],
};

const INHOUD = {
  kort: "Scan een bon of factuur.",
  velden: [{ veld: "Bestemming", uitleg: "De administratie waar de scan heen gaat." }],
  regels: [{ onderwerp: "De telefoon boekt niets.", uitleg: "De computer leest de scan opnieuw." }],
  letOp: ["Een scan wordt nooit stil verwijderd."],
};

describe("HulpKnop", () => {
  it("opent de korte uitleg en ontsluit de lange tekst", async () => {
    const gebruiker = userEvent.setup();
    render(<HulpKnop {...HULP} />);
    await gebruiker.click(screen.getByRole("button", { name: "Uitleg over Bankmutaties" }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText(HULP.kort)).toBeInTheDocument();
    expect(screen.queryByText(HULP.uitgebreid[0] ?? "")).toBeNull();
    await gebruiker.click(screen.getByRole("button", { name: "Meer uitleg" }));
    expect(screen.getByText(HULP.uitgebreid[0] ?? "")).toBeInTheDocument();
  });

  it("toont een vraagteken en wordt een sluitkruis zolang het paneel open is (aria-expanded)", async () => {
    const gebruiker = userEvent.setup();
    render(<HulpKnop {...HULP} />);
    const knop = screen.getByRole("button", { name: "Uitleg over Bankmutaties" });
    const pictogram = () => knop.querySelector("[data-hulp-pictogram]");
    expect(knop).toHaveAttribute("aria-expanded", "false");
    expect(pictogram()).toHaveAttribute("data-hulp-pictogram", "vraagteken");
    await gebruiker.click(knop);
    expect(knop).toHaveAttribute("aria-expanded", "true");
    expect(pictogram()).toHaveAttribute("data-hulp-pictogram", "kruis");
    await gebruiker.click(knop);
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(knop).toHaveAttribute("aria-expanded", "false");
    expect(pictogram()).toHaveAttribute("data-hulp-pictogram", "vraagteken");
  });

  it("geeft Meer uitleg een pijltje dat meedraait en sluit via de Knop in het paneel", async () => {
    const gebruiker = userEvent.setup();
    render(<HulpKnop {...HULP} />);
    await gebruiker.click(screen.getByRole("button", { name: "Uitleg over Bankmutaties" }));
    const meer = screen.getByRole("button", { name: "Meer uitleg" });
    const pijl = () => meer.querySelector("[data-uitklap-chevron]");
    expect(pijl()).not.toBeNull();
    expect(pijl()).not.toHaveClass("rotate-180");
    await gebruiker.click(meer);
    expect(meer).toHaveAttribute("aria-expanded", "true");
    expect(pijl()).toHaveClass("rotate-180");
    expect(screen.getByText(HULP.uitgebreid[0] ?? "").closest(".anim-uitklap")).not.toBeNull();
    await gebruiker.click(screen.getAllByRole("button", { name: "Uitleg sluiten" })[0] as HTMLElement);
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("ondersteunt een compacte variant met een eigen naam", async () => {
    const gebruiker = userEvent.setup();
    render(<HulpKnop {...HULP} compact ariaLabel="Uitleg bank" />);
    const knop = screen.getByRole("button", { name: "Uitleg bank" });
    expect(knop).toHaveClass("size-11");
    await gebruiker.click(knop);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("is op mobiel 48 px, standaard 44 px", () => {
    const { rerender } = render(<HulpKnop {...HULP} compact aanraakdoel="mobiel" />);
    expect(screen.getByRole("button", { name: "Uitleg over Bankmutaties" })).toHaveClass("size-12");
    expect(screen.getByRole("button", { name: "Uitleg over Bankmutaties" })).not.toHaveClass("size-11");
    rerender(<HulpKnop {...HULP} aanraakdoel="mobiel" />);
    expect(screen.getByRole("button", { name: "Uitleg over Bankmutaties" })).toHaveClass("min-h-12");
    rerender(<HulpKnop {...HULP} compact />);
    expect(screen.getByRole("button", { name: "Uitleg over Bankmutaties" })).toHaveClass("size-11");
  });

  it("toont een Schermhulpinhoud: kort, velden, regels en let op", async () => {
    const gebruiker = userEvent.setup();
    render(<HulpKnop titel="Scannen" inhoud={INHOUD} />);
    await gebruiker.click(screen.getByRole("button", { name: "Uitleg over Scannen" }));
    expect(screen.getByText(INHOUD.kort)).toBeInTheDocument();
    expect(screen.queryByText("Bestemming")).toBeNull();
    await gebruiker.click(screen.getByRole("button", { name: "Meer uitleg" }));
    expect(screen.getByRole("heading", { name: "Wat vult u hier in?" })).toBeInTheDocument();
    expect(screen.getByText("Bestemming")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Welke regels gelden?" })).toBeInTheDocument();
    expect(screen.getByText("De telefoon boekt niets.")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Let op" })).toBeInTheDocument();
    expect(screen.getByText("Een scan wordt nooit stil verwijderd.")).toBeInTheDocument();
    await gebruiker.click(screen.getByRole("button", { name: "Minder uitleg" }));
    expect(screen.queryByText("Bestemming")).toBeNull();
  });

  it("toont geen Meer uitleg bij een inhoud met alleen een korte tekst en zet geen bronnen in de DOM (HULP-5)", async () => {
    const gebruiker = userEvent.setup();
    const { rerender } = render(<HulpKnop titel="Leeg" inhoud={{ kort: "Alleen kort.", velden: [], regels: [] }} />);
    await gebruiker.click(screen.getByRole("button", { name: "Uitleg over Leeg" }));
    expect(screen.queryByRole("button", { name: "Meer uitleg" })).toBeNull();
    // Sinds HULP-8 heeft de inhoud geen bronnen meer: het paneel toont er nooit een.
    rerender(<HulpKnop titel="Leeg" inhoud={INHOUD} />);
    expect(document.querySelector("[data-bronnen]")).toBeNull();
  });

  it("sluit met Escape en geeft de focus terug", async () => {
    const gebruiker = userEvent.setup();
    render(<HulpKnop {...HULP} />);
    const knop = screen.getByRole("button", { name: "Uitleg over Bankmutaties" });
    await gebruiker.click(knop);
    await gebruiker.keyboard("{Escape}");
    await waitFor(() => expect(knop).toHaveFocus());
  });

  it("is toegankelijk met een Schermhulpinhoud in het open paneel", async () => {
    const gebruiker = userEvent.setup();
    render(<HulpKnop titel="Scannen" inhoud={INHOUD} />);
    await gebruiker.click(screen.getByRole("button", { name: "Uitleg over Scannen" }));
    await gebruiker.click(screen.getByRole("button", { name: "Meer uitleg" }));
    expect(await controleerToegankelijkheid(document.body)).toEqual([]);
  });

  it("is toegankelijk", async () => {
    const { container } = render(<HulpKnop {...HULP} />);
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });
});

describe("HulpPaneel: versie, gerelateerd en terugkoppeling (HULP-8)", () => {
  it("toont versie en status, opent een gerelateerde pagina en vraagt bij Nee een reden", async () => {
    const { HulpPaneel } = await import("./HulpPaneel");
    const gebruiker = userEvent.setup();
    const geef = vi.fn();
    const open = vi.fn();
    render(
      <HulpPaneel
        open
        onOpenChange={() => {}}
        titel="Boeken"
        kort="Hier boekt u."
        uitgebreid={["Meer."]}
        meta={{ tekst: "Versie 2 · bijgewerkt 30-11-2026", status: { label: "Nog niet gecontroleerd", toon: "aandacht" } }}
        gerelateerd={[
          { id: "a", titel: "Rekeningschema", onOpen: open },
          { id: "b", titel: "Perioden", onOpen: () => {} },
          { id: "c", titel: "Openingsbalans", onOpen: () => {} },
          { id: "d", titel: "Vierde", onOpen: () => {} },
        ]}
        terugkoppeling={{
          vraag: "Was deze uitleg nuttig?",
          jaLabel: "Ja",
          neeLabel: "Nee",
          redenVraag: "Wat ontbrak er?",
          redenen: [
            { waarde: "te-kort", label: "Te kort" },
            { waarde: "klopt-niet", label: "Klopt niet" },
          ],
          bedankt: "Dank u.",
          onGeef: geef,
        }}
      />,
    );
    expect(screen.getByText("Versie 2 · bijgewerkt 30-11-2026")).toBeInTheDocument();
    expect(screen.getByText("Nog niet gecontroleerd")).toBeInTheDocument();
    const nav = screen.getByRole("navigation", { name: "Gerelateerd" });
    // Hoogstens drie.
    expect(within(nav).getAllByRole("button")).toHaveLength(3);
    await gebruiker.click(within(nav).getByRole("button", { name: "Rekeningschema" }));
    expect(open).toHaveBeenCalledTimes(1);

    const groep = screen.getByRole("group", { name: "Was deze uitleg nuttig?" });
    await gebruiker.click(within(groep).getByRole("button", { name: "Nee" }));
    expect(geef).not.toHaveBeenCalled();
    await gebruiker.click(within(screen.getByRole("group", { name: "Wat ontbrak er?" })).getByRole("button", { name: "Klopt niet" }));
    expect(geef).toHaveBeenCalledWith(false, "klopt-niet");
    expect(screen.getByRole("status")).toHaveTextContent("Dank u.");
    expect(screen.queryByRole("group", { name: "Was deze uitleg nuttig?" })).toBeNull();
  });

  it("geeft bij Ja direct het antwoord zonder reden, en toont zonder props niets extra", async () => {
    const { HulpPaneel } = await import("./HulpPaneel");
    const gebruiker = userEvent.setup();
    const geef = vi.fn();
    const { unmount } = render(
      <HulpPaneel open onOpenChange={() => {}} titel="X" kort="Kort." uitgebreid={[]}
        terugkoppeling={{ vraag: "Was deze uitleg nuttig?", jaLabel: "Ja", neeLabel: "Nee", redenVraag: "?", redenen: [], bedankt: "Dank u.", onGeef: geef }} />,
    );
    await gebruiker.click(screen.getByRole("button", { name: "Ja" }));
    expect(geef).toHaveBeenCalledWith(true);
    unmount();
    render(<HulpPaneel open onOpenChange={() => {}} titel="X" kort="Kort." uitgebreid={[]} />);
    expect(screen.queryByRole("navigation", { name: "Gerelateerd" })).toBeNull();
    expect(screen.queryByText("Was deze uitleg nuttig?")).toBeNull();
    expect(document.querySelector("[data-hulp-meta]")).toBeNull();
  });

  it("wordt onder 48rem modaal (aria-modal=true) en verbergt achtergrondlandmarks voor schermlezers", async () => {
    const origBreedte = window.innerWidth;
    Object.defineProperty(window, "innerWidth", { configurable: true, writable: true, value: 390 });
    try {
      const { HulpPaneel } = await import("./HulpPaneel");
      const { isModaleDialoogOpen } = await import("./Dialoog");
      render(
        <div>
          <header data-testid="bovenbalk">Kop</header>
          <main id="hoofdinhoud">Hoofdinhoud</main>
          <HulpPaneel open onOpenChange={() => {}} titel="Mobiele hulp" kort="Uitleg." weergave="ingebed" />
        </div>,
      );
      const dialoog = screen.getByRole("dialog", { name: "Mobiele hulp" });
      expect(dialoog).toHaveAttribute("aria-modal", "true");
      expect(isModaleDialoogOpen()).toBe(true);
      expect(screen.getByTestId("bovenbalk").closest("[aria-hidden='true']")).not.toBeNull();
      expect(document.getElementById("hoofdinhoud")?.closest("[aria-hidden='true']")).not.toBeNull();
    } finally {
      Object.defineProperty(window, "innerWidth", { configurable: true, writable: true, value: origBreedte });
    }
  });

  it("monteert vanaf 80rem met weergave=ingebed niet-modaal in de stroom, zweeft tussen 48rem en 80rem, en sluit z-[55] weergave=modaal vóór WizardVenster", async () => {
    const origBreedte = window.innerWidth;
    const { HulpPaneel } = await import("./HulpPaneel");
    const { WizardVenster, WizardVensterKnoppen } = await import("./WizardVenster");
    const { isModaleDialoogOpen } = await import("./Dialoog");
    const { Knop } = await import("./Knop");
    const gebruiker = userEvent.setup();

    try {
      Object.defineProperty(window, "innerWidth", { configurable: true, writable: true, value: 1280 });
      const { unmount } = render(
        <div data-testid="werkrij">
          <HulpPaneel open onOpenChange={() => {}} titel="Schilhulp" kort="Ingebed." weergave="ingebed" />
        </div>,
      );
      const ingebed = screen.getByRole("dialog", { name: "Schilhulp" });
      expect(ingebed).toHaveAttribute("aria-modal", "false");
      expect(screen.getByTestId("werkrij").contains(ingebed)).toBe(true);
      expect(isModaleDialoogOpen()).toBe(false);
      unmount();

      // Tussen 48rem en 80rem opent weergave=ingebed als zwevend zijblad zonder de hoofdinhoud weg te drukken.
      Object.defineProperty(window, "innerWidth", { configurable: true, writable: true, value: 1024 });
      const zwevendRender = render(
        <div data-testid="werkrij">
          <HulpPaneel open onOpenChange={() => {}} titel="Zwevende hulp" kort="Zwevend." weergave="ingebed" />
        </div>,
      );
      const zwevend = screen.getByRole("dialog", { name: "Zwevende hulp" });
      expect(zwevend).toHaveAttribute("data-hulp-paneel", "zwevend");
      zwevendRender.unmount();

      Object.defineProperty(window, "innerWidth", { configurable: true, writable: true, value: 1280 });
    } finally {
      Object.defineProperty(window, "innerWidth", { configurable: true, writable: true, value: origBreedte });
    }

    const sluitWizard = vi.fn();
    const wijzigHulp = vi.fn();
    const { rerender } = render(
      <>
        <WizardVenster
          titel="Factuurwizard"
          onSluiten={sluitWizard}
          voet={
            <WizardVensterKnoppen
              links={<Knop variant="tekst" onClick={sluitWizard}>Annuleren</Knop>}
              rechts={
                <>
                  <Knop variant="secundair">Vorige</Knop>
                  <Knop variant="primair">Volgende</Knop>
                </>
              }
            />
          }
        >
          <p>Stapinhoud</p>
        </WizardVenster>
        <HulpPaneel open onOpenChange={wijzigHulp} titel="Wizardhulp" kort="Uitleg bij deze stap." weergave="modaal" />
      </>,
    );
    const hulpBlad = screen.getByRole("dialog", { name: "Wizardhulp" });
    expect(hulpBlad.className).toContain("z-[55]");
    expect(screen.getByRole("button", { name: "Annuleren" })).toBeEnabled();
    expect(screen.getByRole("button", { name: "Vorige" })).toBeEnabled();
    expect(screen.getByRole("button", { name: "Volgende" })).toBeEnabled();

    await gebruiker.keyboard("{Escape}");
    expect(wijzigHulp).toHaveBeenCalledWith(false);
    expect(sluitWizard).not.toHaveBeenCalled();

    rerender(
      <>
        <WizardVenster
          titel="Factuurwizard"
          onSluiten={sluitWizard}
          voet={<WizardVensterKnoppen links={<Knop variant="tekst" onClick={sluitWizard}>Annuleren</Knop>} />}
        >
          <p>Stapinhoud</p>
        </WizardVenster>
        <HulpPaneel open={false} onOpenChange={wijzigHulp} titel="Wizardhulp" kort="Uitleg bij deze stap." weergave="modaal" />
      </>,
    );
    await gebruiker.keyboard("{Escape}");
    expect(sluitWizard).toHaveBeenCalledTimes(1);
  });
});
