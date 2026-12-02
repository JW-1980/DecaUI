import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { Bedragveld, Getalveld } from "../index";
import type { GelezenBedrag } from "../invoer-bedrag";
import { controleerToegankelijkheid } from "../test/axe";

function BedragProef({
  begin = "",
  decimalen,
  valuta,
  onGelezen,
}: {
  begin?: string;
  decimalen?: number;
  valuta?: string;
  onGelezen?: (uitkomst: GelezenBedrag) => void;
}) {
  const [waarde, setWaarde] = useState(begin);
  return <Bedragveld label="Bedrag" waarde={waarde} onWijzig={setWaarde} decimalen={decimalen} valuta={valuta} onGelezen={onGelezen} />;
}

function GetalProef({ onGelezen }: { onGelezen?: (uitkomst: GelezenBedrag) => void }) {
  const [waarde, setWaarde] = useState("");
  return <Getalveld label="Percentage" nasuffix="%" waarde={waarde} onWijzig={setWaarde} onGelezen={onGelezen} />;
}

describe("Bedragveld", () => {
  it("toont het euroteken als niet-bewerkbaar voorvoegsel in een invoergroep", () => {
    render(<BedragProef begin="1.234,56" />);
    const veld = screen.getByLabelText("Bedrag");
    expect(veld).toHaveValue("1.234,56");
    const teken = screen.getAllByText("€").find((element) => element.getAttribute("aria-hidden") === "true");
    if (!teken) throw new Error("Het zichtbare euroteken ontbreekt.");
    expect(teken.tagName).toBe("SPAN");
    expect(teken).toHaveAttribute("aria-hidden", "true");
    expect(teken.closest("[data-invoergroep]")).not.toBeNull();
    expect((veld as HTMLInputElement).value).not.toContain("€");
  });

  it("maakt van een punt bij blur een komma als dat ondubbelzinnig is", async () => {
    const gebruiker = userEvent.setup();
    const gelezen = vi.fn();
    render(<BedragProef onGelezen={gelezen} />);
    const veld = screen.getByLabelText("Bedrag");
    await gebruiker.type(veld, "12.50");
    await gebruiker.tab();
    expect(veld).toHaveValue("12,50");
    expect(gelezen).toHaveBeenLastCalledWith({ ok: true, waarde: "12.50", negatief: false, nul: false });
  });

  it("laat een geldige duizendtalgroepering staan", async () => {
    const gebruiker = userEvent.setup();
    render(<BedragProef />);
    const veld = screen.getByLabelText("Bedrag");
    await gebruiker.type(veld, "1.234");
    await gebruiker.tab();
    expect(veld).toHaveValue("1.234");
  });

  it("meldt een ongeldige waarde na het verlaten van het veld", async () => {
    const gebruiker = userEvent.setup();
    render(<BedragProef />);
    const veld = screen.getByLabelText("Bedrag");
    await gebruiker.type(veld, "abc");
    await gebruiker.tab();
    expect(screen.getByRole("alert")).toHaveTextContent("Gebruik een komma voor de decimalen");
    expect(veld).toHaveAttribute("aria-invalid", "true");
  });

  it("laat een koers met zes decimalen toe", async () => {
    const gebruiker = userEvent.setup();
    const gelezen = vi.fn();
    render(<BedragProef decimalen={6} onGelezen={gelezen} />);
    const veld = screen.getByLabelText("Bedrag");
    await gebruiker.type(veld, "1,123456");
    await gebruiker.tab();
    expect(gelezen).toHaveBeenLastCalledWith({ ok: true, waarde: "1.123456", negatief: false, nul: false });
  });

  it("toont een vreemde valuta als code en nooit een euroteken", () => {
    render(<BedragProef valuta="USD" />);
    const teken = screen.getAllByText("USD").find((element) => element.getAttribute("aria-hidden") === "true");
    if (!teken) throw new Error("Het zichtbare valutateken ontbreekt.");
    expect(teken).toHaveAttribute("aria-hidden", "true");
    expect(screen.getByLabelText("Bedrag")).toHaveAccessibleDescription("USD");
    expect(screen.queryByText("€")).toBeNull();
  });

  it("is toegankelijk", async () => {
    const { container } = render(<BedragProef begin="12,50" />);
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });
});

describe("Getalveld", () => {
  it("toont het procentteken als niet-bewerkbaar achtervoegsel in een invoergroep", () => {
    render(<GetalProef />);
    const teken = screen.getAllByText("%").find((element) => element.getAttribute("aria-hidden") === "true");
    if (!teken) throw new Error("Het zichtbare procentteken ontbreekt.");
    expect(teken.tagName).toBe("SPAN");
    expect(teken).toHaveAttribute("aria-hidden", "true");
    expect(teken.closest("[data-invoergroep]")).not.toBeNull();
    expect(screen.queryByText("€")).toBeNull();
  });

  it("normaliseert een punt naar een komma", async () => {
    const gebruiker = userEvent.setup();
    const gelezen = vi.fn();
    render(<GetalProef onGelezen={gelezen} />);
    const veld = screen.getByLabelText("Percentage");
    await gebruiker.type(veld, "1.5");
    await gebruiker.tab();
    expect(veld).toHaveValue("1,5");
    expect(gelezen).toHaveBeenLastCalledWith({ ok: true, waarde: "1.50", negatief: false, nul: false });
  });
});
