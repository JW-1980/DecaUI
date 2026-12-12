import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { controleerToegankelijkheid } from "../test/axe";
import { Formulierwerkvlak, FormulierSectie, Invoerveld, Keuzelijst, Knop, Zoekkeuze } from "../index";

function Voorbeeld({ onSubmit }: { onSubmit?: () => void }) {
  return (
    <Formulierwerkvlak
      titel="Gegevens van de relatie"
      icoon={<span>i</span>}
      onSubmit={
        onSubmit
          ? (e) => {
              e.preventDefault();
              onSubmit();
            }
          : undefined
      }
      links={<Knop variant="tekst">Annuleren</Knop>}
      rechts={<Knop type="submit">Opslaan</Knop>}
    >
      <FormulierSectie titel="Algemeen" uitleg="Basisgegevens.">
        <Invoerveld label="Naam *" />
      </FormulierSectie>
      <FormulierSectie titel="Adres">
        <Invoerveld label="Straat" />
      </FormulierSectie>
    </Formulierwerkvlak>
  );
}

describe("Formulierwerkvlak", () => {
  it("toont titel, standaardregel, secties als groep en de actiebalk", () => {
    render(<Voorbeeld />);
    expect(screen.getByRole("region", { name: "Gegevens van de relatie" })).toBeInTheDocument();
    expect(screen.getByText("Velden met * zijn verplicht")).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "Algemeen" })).toContainElement(screen.getByLabelText("Naam *"));
    expect(screen.getByRole("group", { name: "Adres" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Annuleren" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Opslaan" })).toBeInTheDocument();
  });

  it("wordt een form met onSubmit en verzendt vanuit de balk", async () => {
    const verzend = vi.fn();
    render(<Voorbeeld onSubmit={verzend} />);
    expect(screen.getByRole("form", { name: "Gegevens van de relatie" })).toBeInTheDocument();
    await userEvent.setup().click(screen.getByRole("button", { name: "Opslaan" }));
    expect(verzend).toHaveBeenCalledTimes(1);
  });

  it("laat de omschrijving en de balk weg als dat gevraagd wordt", () => {
    render(
      <Formulierwerkvlak titel="Kort" omschrijving={null}>
        <FormulierSectie titel="A">
          <Invoerveld label="Veld" />
        </FormulierSectie>
      </Formulierwerkvlak>,
    );
    expect(screen.queryByText("Velden met * zijn verplicht")).not.toBeInTheDocument();
    expect(document.querySelector("[data-werkvlak-voet]")).toBeNull();
  });

  it("tint de sectie met focus (focus-within) en houdt de balk sticky", () => {
    render(<Voorbeeld />);
    expect(screen.getByRole("group", { name: "Algemeen" }).className).toContain("focus-within:bg-");
    expect(document.querySelector("[data-werkvlak-voet]")?.className).toContain("sticky");
    expect(document.querySelector("[data-formulierwerkvlak]")?.className).toContain("overflow-clip");
  });

  it("heeft geen toegankelijkheidsschendingen", async () => {
    const { container } = render(<Voorbeeld onSubmit={() => undefined} />);
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });

  it("portaalt de Zoekkeuze-optielijst buiten Formulierwerkvlak zodat overflow-clip niet afkapt", async () => {
    render(
      <Formulierwerkvlak titel="Boeking">
        <FormulierSectie titel="Regel">
          <Zoekkeuze
            label="Rekening voor de btw"
            waarde=""
            onChange={() => undefined}
            geenResultaat="Geen resultaat"
            opties={[
              { waarde: "1520", label: "1520 Te vorderen BTW" },
              { waarde: "2100", label: "2100 Te betalen BTW" },
            ]}
          />
        </FormulierSectie>
      </Formulierwerkvlak>,
    );

    const werkvlak = document.querySelector("[data-formulierwerkvlak]");
    expect(werkvlak).not.toBeNull();
    await userEvent.setup().click(screen.getByRole("combobox", { name: "Rekening voor de btw" }));

    const keuzelijst = screen.getByRole("listbox", { name: "Rekening voor de btw" });
    expect(werkvlak).not.toContainElement(keuzelijst);
    expect(keuzelijst.parentElement).toBe(document.body);
    expect(keuzelijst.className).toContain("z-50");
    expect(keuzelijst.className).toContain("max-h-64");
  });

  it("portaalt de Zoekkeuze-optielijst binnen een omliggende dialoog in plaats van document.body", async () => {
    render(
      <div role="dialog" aria-label="Nieuwe factuur">
        <Formulierwerkvlak titel="Factuurgegevens">
          <FormulierSectie titel="Klant">
            <Zoekkeuze
              label="Relatie"
              waarde=""
              onChange={() => undefined}
              geenResultaat="Geen resultaat"
              opties={[{ waarde: "rel-1", label: "Bakkerij Jansen" }]}
            />
          </FormulierSectie>
        </Formulierwerkvlak>
      </div>,
    );

    const dialoog = screen.getByRole("dialog", { name: "Nieuwe factuur" });
    const gebruiker = userEvent.setup();
    const combobox = screen.getByRole("combobox", { name: "Relatie" });
    expect(combobox).not.toHaveAttribute("data-sluit-escape-zelf");

    await gebruiker.click(combobox);
    expect(combobox).toHaveAttribute("data-sluit-escape-zelf", "");

    const keuzelijst = screen.getByRole("listbox", { name: "Relatie" });
    expect(dialoog).toContainElement(keuzelijst);
    expect(keuzelijst.parentElement).toBe(dialoog);

    await gebruiker.keyboard("{Escape}");
    expect(screen.queryByRole("listbox", { name: "Relatie" })).toBeNull();
    expect(combobox).not.toHaveAttribute("data-sluit-escape-zelf");
  });

  it("geeft id, aria-describedby en onBlur door vanuit een zoekbare Keuzelijst naar Zoekkeuze", async () => {
    const bijBlur = vi.fn();
    render(
      <div>
        <p id="externe-toelichting">Kies een actieve grootboekrekening.</p>
        <Keuzelijst
          zoekbaar
          id="btw-rekening-veld"
          label="Rekening"
          hulptekst="Standaard 21%"
          fout="Kies een rekening."
          aria-describedby="externe-toelichting"
          onBlur={bijBlur}
          value=""
          onChange={() => undefined}
          opties={[{ waarde: "2100", label: "2100 Te betalen BTW" }]}
        />
      </div>,
    );

    const combobox = screen.getByRole("combobox", { name: /Rekening/ });
    expect(combobox).toHaveAttribute("id", "btw-rekening-veld");
    const beschrijving = combobox.getAttribute("aria-describedby") ?? "";
    expect(beschrijving).toContain("externe-toelichting");
    // F27 (PASSKEY-COMP-2): bij een fout staat de hulptekst niet in de beschrijving.
    expect(beschrijving).not.toContain("btw-rekening-veld-hulp");
    expect(beschrijving).toContain("btw-rekening-veld-fout");

    await userEvent.setup().click(combobox);
    await userEvent.setup().tab();
    expect(bijBlur).toHaveBeenCalled();
  });
});
