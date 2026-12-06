import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { StrictMode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { controleerToegankelijkheid } from "../test/axe";
import { Codeblok } from "./Codeblok";

function klembord(schrijf: (t: string) => Promise<void>) {
  Object.defineProperty(navigator, "clipboard", { value: { writeText: schrijf }, configurable: true });
}

afterEach(() => {
  Object.defineProperty(navigator, "clipboard", { value: undefined, configurable: true });
  Object.defineProperty(document, "execCommand", { value: undefined, configurable: true });
});

describe("Codeblok", () => {
  it("toont de code in een benoemde groep met vaste-breedteletter en een kopieerknop", () => {
    render(<Codeblok code="ABCD-EFGH-JKLM-NPQR" label="Herstelcode" />);
    const groep = screen.getByRole("group", { name: "Herstelcode" });
    const code = groep.querySelector("code");
    expect(code?.textContent).toBe("ABCD-EFGH-JKLM-NPQR");
    expect(code?.className).toContain("font-mono");
    expect(code?.className).toContain("select-all");
    expect(screen.getByRole("button", { name: "Herstelcode kopiëren" })).toBeTruthy();
  });

  it("kopieert de exacte code, niet de weergave, en zegt dat het gelukt is", async () => {
    const schrijf = vi.fn().mockResolvedValue(undefined);
    klembord(schrijf);
    render(<Codeblok code="ABCDEFGH" weergave="ABCD EFGH" label="Herstelcode" />);
    expect(screen.getByRole("group", { name: "Herstelcode" }).querySelector("code")?.textContent).toBe("ABCD EFGH");
    await userEvent.click(screen.getByRole("button", { name: "Herstelcode kopiëren" }));
    expect(schrijf).toHaveBeenCalledWith("ABCDEFGH");
    expect(await screen.findByRole("button", { name: "Herstelcode: Gekopieerd" })).toBeTruthy();
    expect(screen.getByRole("status").textContent).toBe("Herstelcode: Gekopieerd");
  });

  it("meldt eerlijk dat kopiëren mislukt is als het klembord weigert en de terugval ook", async () => {
    klembord(vi.fn().mockRejectedValue(new Error("geweigerd")));
    render(<Codeblok code="ABCDEFGH" label="Herstelcode" />);
    await userEvent.click(screen.getByRole("button", { name: "Herstelcode kopiëren" }));
    expect(await screen.findByRole("button", { name: "Herstelcode: Kopiëren mislukt" })).toBeTruthy();
    expect(screen.queryByText("Gekopieerd")).toBeNull();
    expect(screen.getByRole("status").textContent).toBe("Herstelcode: Kopiëren mislukt");
  });

  it("valt na twee seconden terug naar de rusttoestand", async () => {
    klembord(vi.fn().mockResolvedValue(undefined));
    render(<Codeblok code="ABCDEFGH" label="Herstelcode" />);
    await userEvent.click(screen.getByRole("button", { name: "Herstelcode kopiëren" }));
    expect(await screen.findByRole("button", { name: "Herstelcode: Gekopieerd" })).toBeTruthy();
    await waitFor(() => expect(screen.getByRole("button", { name: "Herstelcode kopiëren" })).toBeTruthy(), { timeout: 3500 });
    expect(screen.getByRole("status").textContent).toBe("");
  });

  it("breekt alleen op een groepsgrens: overflow-wrap als laatste redmiddel en nooit break-all", () => {
    render(<Codeblok code="ABCD-EFGH-JKLM" label="Herstelcode" />);
    const code = screen.getByRole("group", { name: "Herstelcode" }).querySelector("code");
    expect(code?.className).toContain("[overflow-wrap:break-word]");
    expect(code?.className).not.toContain("break-all");
    expect(code?.textContent).toBe("ABCD-EFGH-JKLM");
  });

  it("groot: de kopieerknop staat op een smalle breedte onder de code (kolom), vanaf sm ernaast", () => {
    render(<Codeblok code="ABCD-EFGH" label="Nieuwe herstelcode" groot />);
    const groep = screen.getByRole("group", { name: "Nieuwe herstelcode" });
    expect(groep.className).toContain("flex-col");
    expect(groep.className).toContain("sm:flex-row");
  });

  it("kopieert ook bij weergave met groepen exact de code", async () => {
    const schrijf = vi.fn().mockResolvedValue(undefined);
    klembord(schrijf);
    render(<Codeblok code="ABCDEFGHJKLM" weergave="ABCD-EFGH-JKLM" label="Herstelcode" groot />);
    await userEvent.click(screen.getByRole("button", { name: "Herstelcode kopiëren" }));
    expect(schrijf).toHaveBeenCalledWith("ABCDEFGHJKLM");
  });

  it("StrictMode: de stand wordt na kopiëren nog bijgewerkt (gemount wordt na de dubbele effect weer waar)", async () => {
    klembord(vi.fn().mockResolvedValue(undefined));
    render(
      <StrictMode>
        <Codeblok code="ABCDEFGH" label="Herstelcode" />
      </StrictMode>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Herstelcode kopiëren" }));
    expect(await screen.findByRole("button", { name: "Herstelcode: Gekopieerd" })).toBeTruthy();
    expect(screen.getByRole("status").textContent).toBe("Herstelcode: Gekopieerd");
  });

  it("compact: bij een mislukte kopie staat de foutmelding zichtbaar in de foutkleur, niet alleen een pictogram", async () => {
    klembord(vi.fn().mockRejectedValue(new Error("geweigerd")));
    render(<Codeblok code="ABCDEFGH" label="Herstelcode 1" compact />);
    expect(document.querySelector("[data-codeblok-fout]")).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Herstelcode 1 kopiëren" }));
    const melding = await waitFor(() => {
      const e = document.querySelector("[data-codeblok-fout]");
      expect(e).not.toBeNull();
      return e as HTMLElement;
    });
    expect(melding.textContent).toBe("Kopiëren mislukt");
    expect(melding.className).toContain("text-status-kritiek-tekst");
    expect(screen.getByRole("button", { name: "Herstelcode 1: Kopiëren mislukt" }).className).toContain("text-status-kritiek-tekst");
  });

  it("compact: een pictogramknop met dezelfde toegankelijke naam, zonder zichtbare tekst", () => {
    render(<Codeblok code="ABCDEFGH" label="Herstelcode 1" compact />);
    const knop = screen.getByRole("button", { name: "Herstelcode 1 kopiëren" });
    expect(knop.textContent).toBe("");
  });

  it("een lege code kan niet gekopieerd worden", async () => {
    const schrijf = vi.fn().mockResolvedValue(undefined);
    klembord(schrijf);
    render(<Codeblok code="" label="Herstelcode" />);
    const knop = screen.getByRole("button", { name: "Herstelcode kopiëren" }) as HTMLButtonElement;
    expect(knop.disabled).toBe(true);
    await userEvent.click(knop);
    expect(schrijf).not.toHaveBeenCalled();
  });

  it("stelt na het ontkoppelen geen toestand meer in", async () => {
    let los: () => void = () => {};
    klembord(() => new Promise<void>((klaar) => (los = klaar)));
    const fouten = vi.spyOn(console, "error").mockImplementation(() => {});
    const { unmount } = render(<Codeblok code="ABCDEFGH" label="Herstelcode" />);
    await userEvent.click(screen.getByRole("button", { name: "Herstelcode kopiëren" }));
    unmount();
    los();
    await Promise.resolve();
    expect(fouten).not.toHaveBeenCalled();
    fouten.mockRestore();
  });

  it("eigen teksten voor de knop en de uitkomst", async () => {
    klembord(vi.fn().mockResolvedValue(undefined));
    render(<Codeblok code="X" label="Koppelcode" kopieerTekst="Kopieer code" gekopieerdTekst="Klaar" />);
    expect(screen.getByText("Kopieer code")).toBeTruthy();
    await userEvent.click(screen.getByRole("button", { name: "Koppelcode kopiëren" }));
    expect((await screen.findByRole("button", { name: "Koppelcode: Klaar" })).textContent).toBe("Klaar");
  });

  it("haalt geen toegankelijkheidsovertredingen (axe), gewoon en compact", async () => {
    const { container } = render(
      <>
        <Codeblok code="ABCD-EFGH" label="Herstelcode" />
        <Codeblok code="IJKL-MNPQ" label="Herstelcode 2" compact groot />
      </>,
    );
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });
});
