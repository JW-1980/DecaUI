import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { AiKnopToestand } from "@boekhouder/contracts";
import { act, fireEvent } from "@testing-library/react";
import {
  AI_CENTRUM_HREF,
  AI_CLIENTTOESTANDEN,
  AI_KNOPTOESTANDEN,
  AiToverknop,
  AiVoorstel,
  AI_STAP_KLAAR_TEKEN,
  type AiStapWeergave,
  bestemmingTekst,
  isUitvoerbaar,
  linkTekst,
} from "./componenten/AiToverknop";
import { controleerToegankelijkheid } from "./test/axe";

const basis = {
  functie: "A01" as const,
  label: "Met AI invullen",
  watAiDoet: "maakt van ruwe regels een nette omschrijving",
  onStart: vi.fn(),
};

describe("AiToverknop", () => {
  it("toont alle elf toestanden uit het ontwerp en kent elke toestand een uitleg toe", () => {
    expect(AI_KNOPTOESTANDEN).toHaveLength(11);
    const namen = new Set<string>();
    for (const toestand of AI_KNOPTOESTANDEN) {
      const { unmount } = render(<AiToverknop {...basis} toestand={toestand} uitleg={`Uitleg bij ${toestand}`} />);
      // Elke toestand heeft een knop met een zichtbare naam; tijdens een taak heet hij anders.
      const knop = screen.getByRole("button");
      expect(knop.textContent?.trim()).not.toBe("");
      namen.add(knop.textContent ?? "");
      expect(knop).toHaveAttribute("aria-disabled", toestand === "ingeschakeld" || toestand === "voorstel_klaar" || toestand === "hulp_nodig" ? "false" : "true");
      unmount();
    }
    // De knoptekst alleen onderscheidt niet elke toestand (drie teksten); de uitleg en het icoon
    // doen de rest. De test bewijst dat elke toestand minstens een zichtbare naam heeft.
    expect(namen.size).toBeGreaterThanOrEqual(3);
  });

  it("start de taak als AI is ingesteld en meldt de bestemming", async () => {
    const onStart = vi.fn();
    render(<AiToverknop {...basis} toestand="ingeschakeld" bestemming="lokaal" onStart={onStart} />);
    const knop = screen.getByRole("button", { name: "Met AI invullen" });
    expect(knop).not.toHaveAttribute("aria-disabled", "true");
    await userEvent.click(knop);
    expect(onStart).toHaveBeenCalledTimes(1);
  });

  it("een uitgeschakelde knop blijft focusbaar en toont de uitleg met een link naar het AI-centrum", async () => {
    const onStart = vi.fn();
    const onNaarAiCentrum = vi.fn();
    render(
      <AiToverknop
        {...basis}
        toestand="niet_ingesteld"
        onStart={onStart}
        onNaarAiCentrum={onNaarAiCentrum}
      />,
    );
    const knop = screen.getByRole("button", { name: "Met AI invullen" });
    expect(knop).toHaveAttribute("aria-disabled", "true");
    expect(knop).not.toBeDisabled();
    // Met het toetsenbord: de uitleg verschijnt bij focus, zonder klik.
    await userEvent.tab();
    expect(knop).toHaveFocus();
    expect(knop).toHaveAttribute("aria-expanded", "true");
    expect(await screen.findByRole("status")).toHaveTextContent("AI staat nog uit");
    await userEvent.click(knop);
    expect(onStart).not.toHaveBeenCalled();
    const link = screen.getByRole("link", { name: "AI instellen" });
    await userEvent.click(link);
    expect(onNaarAiCentrum).toHaveBeenCalledTimes(1);
  });

  // Gap N1: op geen enkel echt scherm gaf een pagina `onNaarAiCentrum` mee, en dan was er geen link.
  // De link is nu standaard een gewone link naar het AI-centrum.
  it("heeft zonder extra instelling altijd een link naar de AI-instelpagina", async () => {
    render(<AiToverknop {...basis} toestand="niet_ingesteld" />);
    await userEvent.tab();
    expect(await screen.findByRole("status")).toHaveTextContent("AI staat nog uit");
    const link = screen.getByRole("link", { name: "AI instellen" });
    expect(link).toHaveAttribute("href", "#/instellingen/ai");
    expect(AI_CENTRUM_HREF).toBe("#/instellingen/ai");
    // De link is met Tab bereikbaar vanaf de knop.
    await userEvent.tab();
    expect(link).toHaveFocus();
  });

  it("toont ook bij een werkende knop wat AI doet en waar de gegevens heen gaan", async () => {
    const onStart = vi.fn();
    render(
      <AiToverknop
        {...basis}
        toestand="ingeschakeld"
        bestemming="vs"
        uitleg="Met AI: maakt van ruwe regels een nette omschrijving. Via internet naar de Verenigde Staten (OpenRouter)."
        onStart={onStart}
      />,
    );
    const knop = screen.getByRole("button", { name: "Met AI invullen" });
    await userEvent.tab();
    expect(knop).toHaveFocus();
    const uitleg = await screen.findByText(/Via internet naar de Verenigde Staten \(OpenRouter\)/);
    expect(knop).toHaveAttribute("aria-describedby", uitleg.closest("[id]")?.id);
    expect(screen.getByRole("link", { name: "AI-centrum" })).toHaveAttribute("href", "#/instellingen/ai");
    // Een klik start de functie en sluit de toelichting.
    await userEvent.click(knop);
    expect(onStart).toHaveBeenCalledTimes(1);
    expect(screen.queryByText(/Verenigde Staten/)).not.toBeInTheDocument();
  });

  it("noemt zonder uitleg van de router de bestemming in gewone taal", async () => {
    render(<AiToverknop {...basis} toestand="ingeschakeld" bestemming="china" />);
    await userEvent.tab();
    expect(await screen.findByText("Bestemming: via internet naar China.")).toBeInTheDocument();
  });

  it("opent de toelichting bij aanwijzen na 300 ms, ook als de knop werkt", () => {
    vi.useFakeTimers();
    try {
      render(<AiToverknop {...basis} toestand="ingeschakeld" bestemming="lokaal" />);
      const knop = screen.getByRole("button", { name: "Met AI invullen" });
      fireEvent.pointerEnter(knop.parentElement as HTMLElement);
      act(() => vi.advanceTimersByTime(299));
      expect(screen.queryByText("Wat AI hier kan doen")).not.toBeInTheDocument();
      act(() => vi.advanceTimersByTime(1));
      expect(screen.getByText("Wat AI hier kan doen")).toBeInTheDocument();
      expect(screen.getByText("Maakt van ruwe regels een nette omschrijving.")).toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });

  it("zegt zonder recht niet dat AI niet is ingesteld en toont geen link die niets oplost", async () => {
    render(<AiToverknop {...basis} toestand="geen_recht" />);
    const knop = screen.getByRole("button", { name: "Met AI invullen" });
    expect(knop).toHaveAttribute("aria-disabled", "true");
    await userEvent.tab();
    const status = await screen.findByRole("status");
    // AI-RBAC-1: het rolbrede recht heet AI — Assistent, niet AI — Modelbeheer.
    expect(status).toHaveTextContent("Uw rol mag AI niet gebruiken");
    expect(status).toHaveTextContent("AI — Assistent");
    expect(status).not.toHaveTextContent("Modelbeheer");
    expect(status).not.toHaveTextContent("nog niet ingesteld");
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it("zegt in de browser dat AI alleen in de Windows-app werkt", async () => {
    render(<AiToverknop {...basis} toestand="alleen_desktop" />);
    await userEvent.tab();
    const status = await screen.findByRole("status");
    expect(status).toHaveTextContent("alleen in de Windows-app");
    expect(status).not.toHaveTextContent("nog niet ingesteld");
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it("legt een uitgezette functie voor de rol uit en verwijst naar Rollen en rechten zonder link", async () => {
    render(<AiToverknop {...basis} toestand="uit_voor_rol" />);
    const knop = screen.getByRole("button", { name: "Met AI invullen" });
    expect(knop).toHaveAttribute("aria-disabled", "true");
    await userEvent.tab();
    const status = await screen.findByRole("status");
    expect(status).toHaveTextContent("Functie uitgeschakeld voor uw rol");
    expect(status).toHaveTextContent("Beheer → Rollen en rechten");
    // Ook uitgeschakeld leert de gebruiker wat AI hier zou doen.
    expect(status).toHaveTextContent("Wat AI hier kan doen");
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it("verwijst zonder recht op AI-beheer naar de beheerder in plaats van naar de instelpagina", async () => {
    render(<AiToverknop {...basis} toestand="niet_ingesteld" magAiInstellen={false} />);
    await userEvent.tab();
    const status = await screen.findByRole("status");
    expect(status).toHaveTextContent("Vraag de eigenaar of beheerder om AI in te stellen");
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it("toont het glinsterpunt alleen op een werkende knop en noemt de terugval", async () => {
    const { container, rerender } = render(<AiToverknop {...basis} toestand="ingeschakeld" terugval="U typt de omschrijving zelf." />);
    expect(container.querySelector("[data-ai-glinster]")).not.toBeNull();
    await userEvent.tab();
    expect(await screen.findByText("Zonder AI: U typt de omschrijving zelf.")).toBeInTheDocument();
    expect(screen.getByText("U beslist: niets wordt geboekt of verstuurd zonder uw akkoord.")).toBeInTheDocument();
    for (const t of ["niet_ingesteld", "geen_recht", "uit_voor_rol", "bezig"] as const) {
      rerender(<AiToverknop {...basis} toestand={t} />);
      expect(container.querySelector("[data-ai-glinster]"), t).toBeNull();
    }
  });

  it("kent per toestand de juiste linktekst", () => {
    expect(linkTekst("uit_voor_rol")).toBeNull();
    expect(linkTekst("uit_voor_administratie")).toBe("AI instellen");
    expect(linkTekst("niet_ingesteld", false)).toBeNull();
    expect(linkTekst("niet_ingesteld")).toBe("AI instellen");
    expect(linkTekst("niet_toegestaan")).toBe("AI-centrum");
    expect(linkTekst("limiet_bereikt")).toBe("AI-centrum");
    expect(linkTekst("ingeschakeld")).toBe("AI-centrum");
    expect(linkTekst("bezig")).toBeNull();
    for (const t of AI_CLIENTTOESTANDEN) {
      expect(linkTekst(t)).toBeNull();
      expect(isUitvoerbaar(t)).toBe(false);
    }
  });

  it("Escape sluit de uitleg en de focus blijft op de knop", async () => {
    render(<AiToverknop {...basis} toestand="niet_toegestaan" />);
    const knop = screen.getByRole("button", { name: "Met AI invullen" });
    await userEvent.tab();
    expect(await screen.findByRole("status")).toBeInTheDocument();
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    expect(knop).toHaveFocus();
  });

  it("toont de uitleg van de router in plaats van een zelfbedachte tekst", async () => {
    render(<AiToverknop {...basis} toestand="niet_toegestaan" uitleg="Deze functie leest een document en vraagt een model met beeldinvoer." />);
    await userEvent.tab();
    expect(await screen.findByRole("status")).toHaveTextContent("vraagt een model met beeldinvoer.");
  });

  it("toont tijdens een taak een stoppknop en verbergt die daarna weer", async () => {
    const onStop = vi.fn();
    const { rerender } = render(<AiToverknop {...basis} toestand="bezig" onStop={onStop} />);
    expect(screen.getByRole("button", { name: /AI invullen|AI werkt/ })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Stoppen" }));
    expect(onStop).toHaveBeenCalledTimes(1);
    rerender(<AiToverknop {...basis} toestand="ingeschakeld" onStop={onStop} />);
    expect(screen.queryByRole("button", { name: "Stoppen" })).not.toBeInTheDocument();
  });

  it("heeft een toegankelijke naam als alleen het icoon wordt getoond", () => {
    render(<AiToverknop {...basis} toestand="ingeschakeld" alleenIcoon />);
    expect(screen.getByRole("button", { name: /Met AI invullen/ })).toBeInTheDocument();
  });

  it("noemt de bestemming in gewone taal (eis 7: waar gaan de gegevens heen)", () => {
    expect(bestemmingTekst("lokaal")).toBe("op deze computer");
    expect(bestemmingTekst("china")).toContain("China");
    expect(bestemmingTekst("vs")).toContain("Verenigde Staten");
    expect(bestemmingTekst(undefined)).toContain("AI-aanbieder");
  });

  it("weet welke toestanden iets kunnen doen", () => {
    const kunnen: AiKnopToestand[] = AI_KNOPTOESTANDEN.filter(isUitvoerbaar);
    expect(kunnen).toEqual(["ingeschakeld", "voorstel_klaar", "hulp_nodig"]);
  });

  it("is toegankelijk zonder overtredingen in de uitgeschakelde toestand met open uitleg", async () => {
    const { container } = render(
      <AiToverknop {...basis} toestand="niet_ingesteld" onNaarAiCentrum={() => {}} />,
    );
    await userEvent.tab();
    expect(screen.getByRole("status")).toBeInTheDocument();
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });
});

describe("AiVoorstel", () => {
  it("biedt overnemen, aanpassen en afwijzen en verzendt nooit zelf (I6)", async () => {
    const onOvernemen = vi.fn();
    const onAanpassen = vi.fn();
    const onAfwijzen = vi.fn();
    render(
      <AiVoorstel
        toestand="voorstel_klaar"
        onOvernemen={onOvernemen}
        onAanpassen={onAanpassen}
        onAfwijzen={onAfwijzen}
      >
        Ontwerp en realisatie website
      </AiVoorstel>,
    );
    expect(screen.getByText("Ontwerp en realisatie website")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Overnemen" }));
    await userEvent.click(screen.getByRole("button", { name: "Aanpassen" }));
    await userEvent.click(screen.getByRole("button", { name: "Afwijzen" }));
    expect(onOvernemen).toHaveBeenCalledTimes(1);
    expect(onAanpassen).toHaveBeenCalledTimes(1);
    expect(onAfwijzen).toHaveBeenCalledTimes(1);
  });

  it("toont bij Hulp nodig de reden en geen knoppen om over te nemen", () => {
    render(
      <AiVoorstel toestand="hulp_nodig" reden="Het voorstel noemt een bedrag dat niet in de opdracht staat.">
        ...
      </AiVoorstel>,
    );
    expect(screen.getByText("Hulp nodig")).toBeInTheDocument();
    expect(screen.getByText(/bedrag dat niet in de opdracht staat/)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Overnemen" })).not.toBeInTheDocument();
  });
});

describe("AiToverknop voortgang", () => {
  const stap = (sleutel: string, status: AiStapWeergave["status"], toelichting?: string): AiStapWeergave => ({
    sleutel,
    label: `Stap ${sleutel}`,
    status,
    toelichting,
  });

  it("toont tijdens een taak zelf de lijst op de aandachtskleur: wortelteken voor klaar, streepje voor de rest", () => {
    render(
      <AiToverknop
        {...basis}
        toestand="bezig"
        stappen={[stap("a", "klaar"), stap("b", "klaar"), stap("c", "bezig"), stap("d", "wacht")]}
      />,
    );
    const lijst = screen.getByRole("status");
    expect(lijst.className).toContain("bg-status-aandacht-vlak");
    expect(AI_STAP_KLAAR_TEKEN).toBe("\u221A");
    const rijen = within(lijst).getAllByRole("listitem");
    expect(rijen.map((r) => r.getAttribute("data-status"))).toEqual(["klaar", "klaar", "bezig", "wacht"]);
    expect(rijen[0]).toHaveTextContent(/^\u221A\s*Stap a/);
    expect(rijen[1]).toHaveTextContent(/^\u221A\s*Stap b/);
    expect(rijen[2]).not.toHaveTextContent(AI_STAP_KLAAR_TEKEN);
    expect(rijen[2]).toHaveTextContent(/^-\s*Stap c/);
    expect(rijen[3]).toHaveTextContent(/^-\s*Stap d/);
    const balk = within(lijst).getByRole("progressbar");
    expect(balk).toHaveAttribute("aria-valuenow", "2");
    expect(balk).toHaveAttribute("aria-valuemax", "4");
    expect(lijst).toHaveTextContent("AI voert uit");
  });

  it("toont bij een mislukte stap een rood kruis, de reden en geen voortgangsbalk meer", () => {
    render(
      <AiToverknop
        {...basis}
        toestand="fout"
        stappen={[stap("a", "klaar"), stap("b", "fout", "De AI-aanbieder is niet bereikbaar."), stap("c", "wacht")]}
      />,
    );
    const lijst = screen.getByRole("status");
    const fout = within(lijst).getAllByRole("listitem")[1] as HTMLElement;
    expect(fout.querySelector("svg")).not.toBeNull();
    expect(fout).toHaveTextContent("De AI-aanbieder is niet bereikbaar.");
    expect(fout).toHaveTextContent("mislukt");
    expect(fout.innerHTML).toContain("text-status-kritiek-tekst");
    expect(lijst).toHaveTextContent("AI kon niet doorgaan");
    expect(within(lijst).queryByRole("progressbar")).not.toBeInTheDocument();
  });

  it("toont zonder stappen tijdens een taak niets en daarna weer de gewone uitleg", async () => {
    const { rerender } = render(<AiToverknop {...basis} toestand="bezig" />);
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    rerender(<AiToverknop {...basis} toestand="niet_ingesteld" />);
    await userEvent.tab();
    expect(await screen.findByRole("status")).toHaveTextContent("AI staat nog uit");
  });

  it("Escape sluit de voortgangslijst", async () => {
    render(<AiToverknop {...basis} toestand="bezig" stappen={[stap("a", "bezig")]} />);
    expect(screen.getByRole("status")).toBeInTheDocument();
    await userEvent.tab();
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  it("is toegankelijk zonder overtredingen met een lopende en een mislukte lijst", async () => {
    const { container, rerender } = render(
      <AiToverknop {...basis} toestand="bezig" stappen={[stap("a", "klaar"), stap("b", "bezig")]} />,
    );
    expect(await controleerToegankelijkheid(container)).toEqual([]);
    rerender(<AiToverknop {...basis} toestand="fout" stappen={[stap("a", "klaar"), stap("b", "fout", "Mislukt.")]} />);
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });
});
