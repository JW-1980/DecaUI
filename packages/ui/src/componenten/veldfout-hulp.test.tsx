import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Datumveld, Invoerveld, Keuzelijst, MeervoudigeKeuzelijst, Tekstvak } from "./Invoer";
import { VeldFout } from "./VeldFout";

// PASSKEY-COMP-2 (F27): hulptekst verborgen bij een fout; uitlegknop gecentreerd op de eerste foutregel.
/** Zoekt een element op zijn volledige tekst, ook als datums in een eigen nowrap-span staan (R5-2). */
const heelTekst = (tekst: string) => (_: string, el: Element | null) =>
  el?.textContent === tekst && !Array.from(el.children).some((kind) => kind.textContent === tekst);

describe("Invoer: hulptekst bij een fout (F27)", () => {
  it("verbergt de hulptekst en haalt haar uit aria-describedby zolang er een fout is", () => {
    render(<Invoerveld id="naam" label="Naam" hulptekst="Hoogstens 100 tekens." fout="De naam is te lang. Gebruik hoogstens 100 tekens." />);
    expect(screen.queryByText("Hoogstens 100 tekens.")).toBeNull();
    expect(document.getElementById("naam-hulp")).toBeNull();
    expect(screen.getByLabelText("Naam")).toHaveAttribute("aria-describedby", "naam-fout");
  });

  it("toont de hulptekst zonder fout en koppelt haar", () => {
    render(<Invoerveld id="naam" label="Naam" hulptekst="Hoogstens 100 tekens." />);
    expect(screen.getByText("Hoogstens 100 tekens.")).toBeInTheDocument();
    expect(screen.getByLabelText("Naam")).toHaveAttribute("aria-describedby", "naam-hulp");
  });

  it("houdt de hulptekst bij een fout met hulpBijFout", () => {
    render(<Invoerveld id="naam" label="Naam" hulptekst="Hoogstens 100 tekens." fout="Te lang." hulpBijFout />);
    expect(screen.getByText("Hoogstens 100 tekens.")).toBeInTheDocument();
    expect(screen.getByLabelText("Naam")).toHaveAttribute("aria-describedby", "naam-hulp naam-fout");
  });

  it("geldt ook voor Tekstvak en Keuzelijst", () => {
    render(
      <>
        <Tekstvak id="memo" label="Memo" hulptekst="Korte tekst." fout="Vul een memo in." />
        <Keuzelijst id="rel" label="Relatie" hulptekst="Kies er een." fout="Kies een relatie." opties={[{ waarde: "a", label: "A" }]} />
      </>,
    );
    expect(screen.queryByText("Korte tekst.")).toBeNull();
    expect(screen.queryByText("Kies er een.")).toBeNull();
    expect(screen.getByLabelText("Memo")).toHaveAttribute("aria-describedby", "memo-fout");
    expect(screen.getByLabelText("Relatie")).toHaveAttribute("aria-describedby", "rel-fout");
  });
});

describe("Invoer: hulptekst blijft bereikbaar bij een fout (F-C1)", () => {
  it("zet de verborgen hulptekst in de uitleg-popover van de foutmelding", async () => {
    render(<Invoerveld id="kvk" label="KvK" hulptekst="Alleen de notatie wordt gecontroleerd." fout="Een KvK-nummer bestaat uit 8 cijfers." />);
    expect(screen.queryByText("Alleen de notatie wordt gecontroleerd.")).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Uitleg bij deze fout" }));
    const popover = document.getElementById("kvk-uitleg") as HTMLElement;
    expect(popover).not.toBeNull();
    expect(within(popover).getByText("Hulp bij dit veld")).toBeInTheDocument();
    expect(within(popover).getByText("Alleen de notatie wordt gecontroleerd.")).toBeInTheDocument();
  });

  it("toont de hulpkop niet zonder hulptekst", async () => {
    render(<Invoerveld id="kvk" label="KvK" fout="Te kort." />);
    await userEvent.click(screen.getByRole("button", { name: "Uitleg bij deze fout" }));
    expect(screen.queryByText("Hulp bij dit veld")).toBeNull();
  });

  it("zet de hulptekst niet dubbel in de popover als hulpBijFout hem al onder het veld houdt", async () => {
    render(<Invoerveld id="kvk" label="KvK" hulptekst="Onder het veld." fout="Te kort." hulpBijFout />);
    await userEvent.click(screen.getByRole("button", { name: "Uitleg bij deze fout" }));
    expect(screen.getAllByText("Onder het veld.")).toHaveLength(1);
    expect(screen.queryByText("Hulp bij dit veld")).toBeNull();
  });

  it("Tekstvak en Keuzelijst: hulpBijFout houdt hulp en koppeling; zonder blijft de hulp in de popover", async () => {
    const { rerender } = render(
      <>
        <Tekstvak id="memo" label="Memo" hulptekst="Korte tekst." fout="Vul een memo in." hulpBijFout />
        <Keuzelijst id="rel" label="Relatie" hulptekst="Kies er een." fout="Kies een relatie." hulpBijFout opties={[{ waarde: "a", label: "A" }]} />
      </>,
    );
    expect(screen.getByText("Korte tekst.")).toBeInTheDocument();
    expect(screen.getByText("Kies er een.")).toBeInTheDocument();
    expect(screen.getByLabelText("Memo")).toHaveAttribute("aria-describedby", "memo-hulp memo-fout");
    expect(screen.getByLabelText("Relatie")).toHaveAttribute("aria-describedby", "rel-hulp rel-fout");
    rerender(
      <>
        <Tekstvak id="memo" label="Memo" hulptekst="Korte tekst." fout="Vul een memo in." />
        <Keuzelijst id="rel" label="Relatie" hulptekst="Kies er een." fout="Kies een relatie." opties={[{ waarde: "a", label: "A" }]} />
      </>,
    );
    const knoppen = screen.getAllByRole("button", { name: "Uitleg bij deze fout" });
    await userEvent.click(knoppen[0]!);
    expect(within(document.getElementById("memo-uitleg") as HTMLElement).getByText("Korte tekst.")).toBeInTheDocument();
    await userEvent.click(knoppen[1]!);
    expect(within(document.getElementById("rel-uitleg") as HTMLElement).getByText("Kies er een.")).toBeInTheDocument();
  });

  it("MeervoudigeKeuzelijst: verbergt de hulp bij een fout, houdt hem met hulpBijFout, en zet hem in de popover", async () => {
    const opties = [{ waarde: "a", label: "A" }];
    const { rerender } = render(<MeervoudigeKeuzelijst label="Rollen" hulptekst="Minstens een rol." fout="Kies een rol." opties={opties} waarden={[]} onWijzig={() => {}} />);
    expect(screen.queryByText("Minstens een rol.")).toBeNull();
    expect(screen.getByRole("group", { name: "Rollen" }).getAttribute("aria-describedby")).not.toMatch(/-hulp/);
    await userEvent.click(screen.getByRole("button", { name: "Uitleg bij deze fout" }));
    expect(screen.getByText("Hulp bij dit veld")).toBeInTheDocument();
    expect(screen.getAllByText("Minstens een rol.")).toHaveLength(1);
    rerender(<MeervoudigeKeuzelijst label="Rollen" hulptekst="Minstens een rol." fout="Kies een rol." hulpBijFout opties={opties} waarden={[]} onWijzig={() => {}} />);
    expect(screen.getByText("Minstens een rol.")).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "Rollen" }).getAttribute("aria-describedby")).toMatch(/-hulp .*-fout/);
  });

  it("Datumveld: de standaardhulp verdwijnt bij een fout en staat in de popover; hulpBijFout houdt haar", async () => {
    const { unmount } = render(<Datumveld id="d" label="Datum" waarde="" onWijzig={() => {}} fout="Vul een datum in." />);
    expect(screen.queryByText(heelTekst("Gebruik dd-mm-jjjj, bijvoorbeeld 23-11-2026."))).toBeNull();
    expect(screen.getByLabelText("Datum")).toHaveAttribute("aria-describedby", "d-fout");
    await userEvent.click(screen.getByRole("button", { name: "Uitleg bij deze fout" }));
    expect(screen.getByText("Gebruik dd-mm-jjjj, bijvoorbeeld 23-11-2026.")).toBeInTheDocument();
    unmount();
    render(<Datumveld id="d" label="Datum" waarde="" onWijzig={() => {}} fout="Vul een datum in." hulpBijFout />);
    expect(screen.getByText(heelTekst("Gebruik dd-mm-jjjj, bijvoorbeeld 23-11-2026."))).toBeInTheDocument();
    // R5-2: de voorbeelddatum breekt niet af.
    expect(screen.getByText("23-11-2026").className).toContain("whitespace-nowrap");
    expect(screen.getByLabelText("Datum").getAttribute("aria-describedby")).toBe("d-hulp d-fout");
  });

  it("zoekbare Keuzelijst: de hulp verdwijnt bij een fout en staat in de popover; hulpBijFout houdt haar", async () => {
    const opties = [{ waarde: "a", label: "Alfa" }, { waarde: "b", label: "Beta" }];
    const { unmount } = render(<Keuzelijst id="z" label="Relatie" zoekbaar hulptekst="Typ om te zoeken." fout="Kies een relatie." opties={opties} />);
    expect(screen.queryByText("Typ om te zoeken.")).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Uitleg bij deze fout" }));
    expect(within(document.getElementById("z-uitleg") as HTMLElement).getByText("Typ om te zoeken.")).toBeInTheDocument();
    unmount();
    render(<Keuzelijst id="z" label="Relatie" zoekbaar hulptekst="Typ om te zoeken." fout="Kies een relatie." hulpBijFout opties={opties} />);
    expect(screen.getByText("Typ om te zoeken.")).toBeInTheDocument();
    expect(document.getElementById("z-hulp")).not.toBeNull();
  });
});

describe("VeldFout: uitlegknop op de eerste regel (F27, F-C3)", () => {
  it("opent de uitleg met toetsenbord en sluit met Escape, de focus terug op de knop", async () => {
    render(<VeldFout id="x" fout="Te lang." />);
    const knop = screen.getByRole("button", { name: "Uitleg bij deze fout" });
    await userEvent.tab();
    expect(knop).toHaveFocus();
    expect(knop).toHaveAttribute("aria-expanded", "true");
    await userEvent.keyboard("{Escape}");
    expect(knop).toHaveAttribute("aria-expanded", "false");
    expect(knop).toHaveFocus();
  });

  it("geeft de knop een toegankelijke beschrijving met de foutmelding", () => {
    render(<VeldFout id="x" fout="Te lang." />);
    expect(screen.getByRole("button", { name: "Uitleg bij deze fout" })).toHaveAccessibleDescription("Te lang.");
  });

  // Klassencontract: jsdom heeft geen layout, dus dit toetst alleen de afgesproken Tailwind-klassen
  // (1 stap = 4px), niet de gemeten geometrie. Een Playwright-geometriecontrole (getBoundingClientRect van
  // knop en volgend label) volgt bij een testrun op afroep van de operator (NOT EXECUTED).
  it("klassencontract: pictogramknop van 24px, 0px boven, rij 16px, doel horizontaal binnen de eigen marge", () => {
    render(<VeldFout id="x" fout="Te lang." />);
    const knop = screen.getByRole("button", { name: "Uitleg bij deze fout" });
    const rij = knop.parentElement as HTMLElement;
    const px = (klasse: string) => {
      const m = new RegExp(`(?:^|\\s)(-?)${klasse}-(\\d+(?:\\.\\d+)?)(?=\\s|$)`).exec(knop.className);
      return m ? (m[1] ? -1 : 1) * Number(m[2]) * 4 : 0;
    };
    const hoogte = px("size");
    expect(rij.className).toContain("mt-1");
    expect(hoogte).toBe(24);
    expect(-px("mt")).toBeLessThanOrEqual(4); // geen overlap met het veld erboven
    expect(hoogte + px("mt") + px("mb")).toBeLessThanOrEqual(16); // de rij blijft 16px hoog
    expect(knop.className).toContain("before:-inset-x-2"); // doel horizontaal 40px
    expect(knop.className).toContain("mx-2"); // en precies binnen de eigen marge
    expect(knop.className).not.toMatch(/(^|\s)-mb-7(\s|$)/); // geen strook onder de rij
    expect(knop.className).not.toMatch(/(^|\s)size-11(\s|$)/);
  });

  it("structuur: focusring op de knop met het pictogram, en de rij heeft geen element na de uitlegknop dat een volgend veld kan raken", () => {
    render(
      <div>
        <VeldFout id="x" fout="Te lang." />
        <label htmlFor="y">Volgend veld</label>
      </div>,
    );
    const knop = screen.getByRole("button", { name: "Uitleg bij deze fout" });
    expect(knop.className).toContain("focus-visible:outline-2");
    expect(knop.className).toContain("size-6");
    expect(knop.querySelector("svg")).not.toBeNull();
    const rij = knop.parentElement as HTMLElement;
    // De knop zit in de eigen rij; het volgende label is een broer van de rij, niet van de knop.
    expect(rij.contains(screen.getByText("Volgend veld"))).toBe(false);
    expect(rij.nextElementSibling).toBe(screen.getByText("Volgend veld"));
    // Gesloten popover: er is geen absoluut gepositioneerd kind dat de volgende rij kan afdekken.
    expect(rij.querySelector("[id='x-uitleg']")).toBeNull();
  });
});
