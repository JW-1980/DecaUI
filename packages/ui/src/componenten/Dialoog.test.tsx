import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { Dialoog } from "./Dialoog";

function Proef({ autoFocus }: { autoFocus: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        Openen
      </button>
      <Dialoog open={open} onOpenChange={setOpen} titel="Proefvenster">
        <input aria-label="Zoeken" autoFocus={autoFocus} />
      </Dialoog>
    </>
  );
}

describe("Dialoog: focus terug naar de opener (WCAG 2.4.3)", () => {
  it.each([true, false])("zet de focus bij Escape terug op de knop (autoFocus=%s)", async (autoFocus) => {
    const gebruiker = userEvent.setup();
    render(<Proef autoFocus={autoFocus} />);
    const knop = screen.getByRole("button", { name: "Openen" });
    await gebruiker.click(knop);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    if (autoFocus) expect(screen.getByLabelText("Zoeken")).toHaveFocus();
    await gebruiker.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(knop).toHaveFocus();
  });
});

describe("Dialoog: kop op telefoonbreedte", () => {
  it("laat de titelkolom krimpen en groeien zodat de sluitknop naast de titel blijft", () => {
    render(
      <Dialoog open onOpenChange={() => {}} titel={"Een heel lange titel die op een telefoon over meer regels loopt"} kopActies={<button type="button">Minimaliseren</button>}>
        <p>inhoud</p>
      </Dialoog>,
    );
    const titel = screen.getByRole("heading", { name: /Een heel lange titel/ });
    const kolom = titel.closest("div.flex.items-start");
    expect(kolom?.className).toMatch(/\bmin-w-0\b/);
    expect(kolom?.className).toMatch(/\bflex-1\b/);
    expect(kolom?.className).toMatch(/\bbasis-48\b/);
    const sluit = screen.getByRole("button", { name: "Sluiten" });
    // Titelkolom en de groep met acties en sluitknop zijn broers in dezelfde kop.
    expect(kolom?.parentElement).toBe(sluit.closest("div.flex.flex-wrap.items-center.justify-end")?.parentElement);
  });
});

describe("Dialoog: Podium-vensteropmaak (VENSTER-PODIUM-1)", () => {
  it("geeft gecentreerde venster-modals data-dialoog-venster, bg-overlay/30 en data-dialoog-voet", () => {
    render(
      <Dialoog open onOpenChange={() => {}} titel="Gecentreerd venster" voet={<button type="button">Opslaan</button>}>
        <p>inhoud</p>
      </Dialoog>,
    );
    const dialoog = screen.getByRole("dialog", { name: "Gecentreerd venster" });
    expect(dialoog).toHaveAttribute("data-dialoog-venster", "");
    expect(dialoog.querySelector("[data-dialoog-voet]")).not.toBeNull();
    expect(document.body.querySelector(".glas-deklaag")).toHaveClass("bg-overlay/30");
  });

  it("laat zijpaneel, lade en blad zonder data-dialoog-venster", () => {
    const { rerender } = render(
      <Dialoog open onOpenChange={() => {}} titel="Zijpaneel" variant="zijpaneel">
        <p>inhoud</p>
      </Dialoog>,
    );
    expect(screen.getByRole("dialog", { name: "Zijpaneel" })).not.toHaveAttribute("data-dialoog-venster");

    rerender(
      <Dialoog open onOpenChange={() => {}} titel="Lade" variant="lade">
        <p>inhoud</p>
      </Dialoog>,
    );
    expect(screen.getByRole("dialog", { name: "Lade" })).not.toHaveAttribute("data-dialoog-venster");

    rerender(
      <Dialoog open onOpenChange={() => {}} titel="Blad" variant="blad">
        <p>inhoud</p>
      </Dialoog>,
    );
    expect(screen.getByRole("dialog", { name: "Blad" })).not.toHaveAttribute("data-dialoog-venster");
  });
});

// COMPONENT-DIALOOG-DEKLAAG-1 (08-12-2026): de deklaag is onderdeel van Dialoog, geen losse klasse op een scherm.
describe("Dialoog: ingebouwde deklaag (COMPONENT-DIALOOG-DEKLAAG-1)", () => {
  it("rendert bij een modaal venster precies één vaste deklaag over het hele scherm, met tokenkleur", () => {
    render(
      <Dialoog open onOpenChange={() => {}} titel="Herstellen">
        <p>inhoud</p>
      </Dialoog>,
    );
    const lagen = document.body.querySelectorAll("[data-deklaag]");
    expect(lagen).toHaveLength(1);
    const laag = lagen[0];
    if (laag === undefined) throw new Error("dialooglaag ontbreekt");
    expect(laag).toHaveAttribute("data-deklaag", "venster");
    expect(laag).toHaveClass("fixed", "inset-0", "bg-overlay/30");
    expect(laag).not.toContainElement(screen.getByRole("dialog", { name: "Herstellen" }));
  });

  it("gebruikt de sterkere deklaag voor een onderblad", () => {
    render(
      <Dialoog open onOpenChange={() => {}} titel="Blad" variant="blad">
        <p>inhoud</p>
      </Dialoog>,
    );
    expect(document.body.querySelector("[data-deklaag]")).toHaveAttribute("data-deklaag", "blad");
    expect(document.body.querySelector("[data-deklaag]")).toHaveClass("fixed", "inset-0", "bg-overlay/45");
  });

  it("zet geen deklaag bij een niet-modaal zwevend venster", () => {
    render(
      <Dialoog open onOpenChange={() => {}} titel="Zwevend" variant="zwevend">
        <p>inhoud</p>
      </Dialoog>,
    );
    expect(document.body.querySelector("[data-deklaag]")).toBeNull();
  });
});
