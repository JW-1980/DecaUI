import * as RadixDialog from "@radix-ui/react-dialog";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { Deklaag, deklaagKlassen } from "./Deklaag";
import { Dialoog } from "./Dialoog";

function Venster({ sterkte }: { sterkte?: "venster" | "blad" }) {
  const [open, setOpen] = useState(true);
  return (
    <RadixDialog.Root open={open} onOpenChange={setOpen}>
      <RadixDialog.Portal>
        <Deklaag sterkte={sterkte} className="print:hidden" />
        <RadixDialog.Content aria-describedby={undefined}>
          <RadixDialog.Title>Proef</RadixDialog.Title>
        </RadixDialog.Content>
      </RadixDialog.Portal>
    </RadixDialog.Root>
  );
}

describe("Deklaag (COMPONENT-BEVEILIGING-1)", () => {
  it("geeft per sterkte de juiste overlaykleur en nooit beide", () => {
    expect(deklaagKlassen("venster")).toContain("bg-overlay/30");
    expect(deklaagKlassen("venster")).not.toContain("bg-overlay/45");
    expect(deklaagKlassen("blad")).toContain("bg-overlay/45");
    expect(deklaagKlassen("blad")).not.toContain("bg-overlay/30");
    expect(deklaagKlassen()).toBe(deklaagKlassen("venster"));
  });

  it("bedekt de hele pagina onder het venster, met glas en animatie, en voegt extra klassen toe", () => {
    render(<Venster sterkte="blad" />);
    const laag = document.body.querySelector("[data-deklaag]");
    expect(laag).not.toBeNull();
    expect(laag).toHaveAttribute("data-deklaag", "blad");
    for (const k of ["glas-deklaag", "anim-overlay", "fixed", "inset-0", "z-40", "bg-overlay/45", "print:hidden"]) {
      expect(laag).toHaveClass(k);
    }
    expect(laag).not.toHaveAttribute("tabindex");
    expect(laag?.textContent).toBe("");
  });

  it("sluit het venster bij een klik op de laag (gedrag van het venster, niet van de laag)", async () => {
    const gebruiker = userEvent.setup();
    render(<Venster />);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    const laag = document.body.querySelector("[data-deklaag='venster']") as HTMLElement;
    await gebruiker.click(laag);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("is de deklaag van Dialoog: een modaal venster krijgt hem, een niet-modaal zijpaneel niet", () => {
    const { unmount } = render(
      <Dialoog open onOpenChange={() => {}} titel="Modaal">
        <p>Inhoud</p>
      </Dialoog>,
    );
    expect(document.body.querySelector("[data-deklaag]")).not.toBeNull();
    unmount();
    render(
      <Dialoog open onOpenChange={() => {}} titel="Paneel" variant="zijpaneel">
        <p>Inhoud</p>
      </Dialoog>,
    );
    expect(document.body.querySelector("[data-deklaag]")).toBeNull();
  });
});
