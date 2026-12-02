import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { controleerToegankelijkheid } from "../test/axe";
import { Formulierwerkvlak, FormulierSectie, Invoerveld, Knop } from "../index";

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
});
