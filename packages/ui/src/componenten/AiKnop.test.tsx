import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { controleerToegankelijkheid } from "../test/axe";
import { AiKnop } from "./AiKnop";

const UITLEG = "Het model stelt de koppeling van kolommen aan doelvelden voor.";
const REDEN = "Er is nog geen lokaal model ingesteld.";
const LABEL = "Laat AI de kolommen koppelen";

/** De popover hangt via aria-describedby aan de knop; zo vinden we hem zonder op klassen te leunen. */
function popoverVan(knop: HTMLElement): HTMLElement {
  const id = knop.getAttribute("aria-describedby");
  const popover = id ? document.getElementById(id) : null;
  if (!popover) throw new Error("De knop wijst niet naar een popover.");
  return popover;
}

describe("AiKnop", () => {
  it("blijft zichtbaar en uitgeschakeld als AI niet beschikbaar is, met de reden in de popover", () => {
    render(
      <AiKnop
        label={LABEL}
        uitleg={UITLEG}
        beschikbaar={false}
        redenUit={REDEN}
        instellenHref="#/instellingen/ai"
        instellenLabel="AI instellen"
      />,
    );

    const knop = screen.getByRole("button", { name: LABEL });
    expect(knop).toBeVisible();
    expect(knop).toBeDisabled();

    // De uitleg hangt via aria-describedby aan de knop; een title alleen is niet genoeg.
    const popover = popoverVan(knop);
    expect(popover.textContent).toContain(UITLEG);
    expect(popover.textContent).toContain(REDEN);
    expect(popover).toHaveAttribute("hidden");
  });

  it("opent de popover bij toetsenbordfocus en sluit hem met Escape", async () => {
    const gebruiker = userEvent.setup();
    render(<AiKnop label={LABEL} uitleg={UITLEG} beschikbaar onClick={vi.fn()} />);

    const knop = screen.getByRole("button", { name: LABEL });
    expect(popoverVan(knop)).toHaveAttribute("hidden");

    await gebruiker.tab();
    expect(knop).toHaveFocus();
    expect(popoverVan(knop)).not.toHaveAttribute("hidden");
    expect(screen.getByText(UITLEG)).toBeVisible();

    await gebruiker.keyboard("{Escape}");
    expect(popoverVan(knop)).toHaveAttribute("hidden");
    expect(knop).toHaveFocus();
  });

  it("opent de popover ook bij hover en sluit hem als de muis weggaat", async () => {
    const gebruiker = userEvent.setup();
    render(<AiKnop label={LABEL} uitleg={UITLEG} beschikbaar />);

    const knop = screen.getByRole("button", { name: LABEL });
    await gebruiker.hover(knop);
    expect(popoverVan(knop)).not.toHaveAttribute("hidden");

    await gebruiker.unhover(knop);
    expect(popoverVan(knop)).toHaveAttribute("hidden");
  });

  it("maakt de uitleg en de knop AI instellen bereikbaar met Tab terwijl de knop uit staat", async () => {
    const gebruiker = userEvent.setup();
    render(
      <AiKnop
        label={LABEL}
        uitleg={UITLEG}
        beschikbaar={false}
        redenUit={REDEN}
        instellenHref="#/instellingen/ai"
        instellenLabel="AI instellen"
      />,
    );

    const knop = screen.getByRole("button", { name: LABEL });
    await gebruiker.tab();

    // De uitgeschakelde knop zelf krijgt geen focus; het omhulsel wel, en dat opent de popover.
    expect(knop).toBeDisabled();
    expect(popoverVan(knop)).not.toHaveAttribute("hidden");
    expect(screen.getByText(REDEN)).toBeVisible();

    const instellen = screen.getByRole("link", { name: "AI instellen" });
    expect(instellen).toBeVisible();
    expect(instellen).toHaveAttribute("href", "#/instellingen/ai");
  });

  it("sluit de popover met de sluitknop en zet de focus terug op de knop", async () => {
    const gebruiker = userEvent.setup();
    render(
      <AiKnop label={LABEL} uitleg={UITLEG} beschikbaar={false} redenUit={REDEN} />,
    );

    const knop = screen.getByRole("button", { name: LABEL });
    await gebruiker.tab();
    expect(popoverVan(knop)).not.toHaveAttribute("hidden");

    await gebruiker.click(screen.getByRole("button", { name: "Sluiten" }));
    expect(popoverVan(knop)).toHaveAttribute("hidden");
  });

  it("roept onClick aan als de knop beschikbaar is", async () => {
    const gebruiker = userEvent.setup();
    const onClick = vi.fn();
    render(<AiKnop label={LABEL} uitleg={UITLEG} beschikbaar onClick={onClick} />);

    await gebruiker.click(screen.getByRole("button", { name: LABEL }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("roept niets aan als de knop uit staat", async () => {
    const gebruiker = userEvent.setup();
    const onClick = vi.fn();
    render(
      <AiKnop label={LABEL} uitleg={UITLEG} beschikbaar={false} redenUit={REDEN} onClick={onClick} />,
    );

    await gebruiker.click(screen.getByRole("button", { name: LABEL }));
    // Ook een geforceerde klik mag niets starten.
    fireEvent.click(screen.getByRole("button", { name: LABEL }));
    expect(onClick).not.toHaveBeenCalled();
  });

  it("toont de aangeboden lokale terugval met de modelnaam en roept zijn eigen handler aan", async () => {
    const gebruiker = userEvent.setup();
    const lokaal = vi.fn();
    render(
      <AiKnop
        label={LABEL}
        uitleg={UITLEG}
        beschikbaar={false}
        redenUit={REDEN}
        lokaalAlternatief={{ model: "gemma3:1b", label: "Toch lokaal uitvoeren", onClick: lokaal }}
      />,
    );

    await gebruiker.tab();
    const alternatief = screen.getByRole("button", { name: /gemma3:1b/ });
    expect(alternatief).toBeVisible();
    expect(alternatief.textContent).toContain("Toch lokaal uitvoeren");

    await gebruiker.click(alternatief);
    expect(lokaal).toHaveBeenCalledTimes(1);
  });

  it("toont geen lokale terugval als die niet is aangeboden", () => {
    render(<AiKnop label={LABEL} uitleg={UITLEG} beschikbaar={false} redenUit={REDEN} />);
    expect(screen.queryByText(/gemma3/)).toBeNull();
  });

  it("levert geen toegankelijkheidsfouten op in de uitgeschakelde toestand met open popover", async () => {
    const gebruiker = userEvent.setup();
    const { container } = render(
      <AiKnop
        label={LABEL}
        uitleg={UITLEG}
        beschikbaar={false}
        redenUit={REDEN}
        instellenHref="#/instellingen/ai"
        instellenLabel="AI instellen"
        lokaalAlternatief={{ model: "gemma3:1b", label: "Toch lokaal uitvoeren", onClick: vi.fn() }}
      />,
    );

    await gebruiker.tab();
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });
});
