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
