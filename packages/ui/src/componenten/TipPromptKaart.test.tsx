import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TipPromptKaart } from "./TipPromptKaart";

describe("TipPromptKaart", () => {
  it("toont het label Partneraanbod en gebruikt role='note', niet role='alert'", () => {
    render(
      <TipPromptKaart
        id="tip-1"
        label="Partneraanbod"
        titel="Zakelijk bankieren"
        beschrijving="Een rustige tip."
        sluitLabel="Tip verbergen"
        onDismiss={vi.fn()}
      />,
    );

    const kaart = screen.getByRole("note", { name: "Partneraanbod: Zakelijk bankieren" });
    expect(kaart).toBeInTheDocument();
    expect(screen.getByText("Partneraanbod")).toBeInTheDocument();
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("roept onDismiss met het id aan bij sluiten", () => {
    const handleDismiss = vi.fn();
    render(
      <TipPromptKaart
        id="partner-bank"
        label="Partneraanbod"
        titel="Bankieren"
        beschrijving="Sluit uw bankrekening aan."
        sluitLabel="Tip verbergen"
        onDismiss={handleDismiss}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Tip verbergen" }));
    expect(handleDismiss).toHaveBeenCalledWith("partner-bank");
  });

  it("toont de CTA en de drie tipacties met Nederlandse tekst", () => {
    const handleDismiss = vi.fn();
    const handleCta = vi.fn();
    const handlePartner = vi.fn();
    const handleAlles = vi.fn();
    const handleRapport = vi.fn();

    render(
      <TipPromptKaart
        id="tip-2"
        label="Partneraanbod"
        titel="Financiering"
        beschrijving="Details"
        actieTekst="Bekijk mogelijkheden"
        onActieClick={handleCta}
        sluitLabel="Tip verbergen"
        onDismiss={handleDismiss}
        partnerUitzettenLabel="Deze partner niet meer tonen"
        onPartnerUitzetten={handlePartner}
        allesUitzettenLabel="Alle tips uitzetten"
        onAllesUitzetten={handleAlles}
        rapporterenLabel="Tip rapporteren"
        onRapporteren={handleRapport}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Bekijk mogelijkheden" }));
    fireEvent.click(screen.getByRole("button", { name: "Deze partner niet meer tonen" }));
    fireEvent.click(screen.getByRole("button", { name: "Alle tips uitzetten" }));
    fireEvent.click(screen.getByRole("button", { name: "Tip rapporteren" }));

    expect(handleCta).toHaveBeenCalledTimes(1);
    expect(handlePartner).toHaveBeenCalledTimes(1);
    expect(handleAlles).toHaveBeenCalledTimes(1);
    expect(handleRapport).toHaveBeenCalledTimes(1);
  });

  it("toont de uitleg pas na een klik en zet aria-expanded en aria-controls goed", () => {
    const onDismiss = vi.fn();
    render(
      <TipPromptKaart
        id="adv-1"
        label="Advertentie"
        titel="Titel"
        beschrijving="Tekst"
        actieTekst="Bekijken"
        actieUrl="https://example.invalid/c"
        actieExtern
        sluitLabel="Tip verbergen"
        onDismiss={onDismiss}
        uitleg={{
          knopLabel: "Waarom zie ik dit?",
          tekst: "Uitlegtekst.",
          instellingenLabel: "Advertentie-instellingen",
          instellingenHref: "#/instellingen/over",
          verbergenLabel: "Verbergen",
        }}
      />,
    );
    const knop = screen.getByRole("button", { name: "Waarom zie ik dit?" });
    expect(knop).toHaveAttribute("aria-expanded", "false");
    const paneel = document.getElementById(knop.getAttribute("aria-controls") as string) as HTMLElement;
    expect(paneel).not.toBeVisible();
    fireEvent.click(knop);
    expect(knop).toHaveAttribute("aria-expanded", "true");
    expect(paneel).toBeVisible();
    expect(screen.getByText("Uitlegtekst.")).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Verbergen" }));
    expect(onDismiss).toHaveBeenCalledWith("adv-1");
  });

  it("RESTB-2: toont de redenen als lijst en de slotregel in de uitleg", () => {
    render(
      <TipPromptKaart
        id="tip-1"
        label="Partneraanbod"
        titel="T"
        beschrijving="B"
        sluitLabel="Tip verbergen"
        onDismiss={vi.fn()}
        uitleg={{
          knopLabel: "Waarom zie ik dit?",
          tekst: "Deze tip voldeed aan deze voorwaarden:",
          redenen: ["Uw bedrijf heeft tussen 5 en 19 medewerkers.", "Uw bedrijf is gevestigd in de provincie Utrecht."],
          slot: "Andere voorwaarden noemen we hier niet.",
          instellingenLabel: "Instellingen voor partnertips",
          instellingenHref: "#/instellingen/over",
          verbergenLabel: "Verbergen",
        }}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Waarom zie ik dit?" }));
    const items = screen.getAllByRole("listitem");
    expect(items.map((li) => li.textContent)).toEqual([
      "Uw bedrijf heeft tussen 5 en 19 medewerkers.",
      "Uw bedrijf is gevestigd in de provincie Utrecht.",
    ]);
    expect(screen.getByText("Andere voorwaarden noemen we hier niet.")).toBeVisible();
  });

  it("toont zonder uitleg-prop geen uitklapknop", () => {
    render(
      <TipPromptKaart id="t" label="Partneraanbod" titel="T" beschrijving="B" sluitLabel="Tip verbergen" onDismiss={vi.fn()} />,
    );
    expect(screen.queryByRole("button", { name: /Waarom/ })).toBeNull();
  });
});
