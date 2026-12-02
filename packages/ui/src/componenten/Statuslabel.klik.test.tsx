import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Statuslabel } from "../index";
import { controleerToegankelijkheid } from "../test/axe";

describe("Statuslabel met onKlik", () => {
  it("is een knop met naam, aria-haspopup en roept onKlik aan met muis en toetsenbord", async () => {
    const onKlik = vi.fn();
    render(
      <Statuslabel toon="aandacht" onKlik={onKlik} klikLabel="Klantscore Let op 79. Open de uitleg.">
        Let op · 79
      </Statuslabel>,
    );
    const knop = screen.getByRole("button", { name: "Klantscore Let op 79. Open de uitleg." });
    expect(knop).toHaveAttribute("aria-haspopup", "dialog");
    await userEvent.click(knop);
    knop.focus();
    await userEvent.keyboard("{Enter}");
    await userEvent.keyboard(" ");
    expect(onKlik).toHaveBeenCalledTimes(3);
  });

  it("zonder onKlik blijft het een stil label zonder knop", () => {
    render(<Statuslabel toon="succes">Betrouwbaar</Statuslabel>);
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("met verwijderbaar geldt alleen de verwijderknop (geen geneste knoppen)", async () => {
    const onKlik = vi.fn();
    const onVerwijderen = vi.fn();
    render(
      <Statuslabel toon="kritiek" onKlik={onKlik} verwijderbaar onVerwijderen={onVerwijderen}>
        Risico
      </Statuslabel>,
    );
    expect(screen.getAllByRole("button")).toHaveLength(1);
    await userEvent.click(screen.getByRole("button", { name: "Verwijder Risico" }));
    expect(onVerwijderen).toHaveBeenCalledTimes(1);
    expect(onKlik).not.toHaveBeenCalled();
  });

  it("heeft geen toegankelijkheidsfouten", async () => {
    const { container } = render(
      <Statuslabel toon="kritiek" onKlik={() => {}} opent="menu">
        Risico · 48
      </Statuslabel>,
    );
    expect(screen.getByRole("button")).toHaveAttribute("aria-haspopup", "menu");
    await controleerToegankelijkheid(container);
  });
});
