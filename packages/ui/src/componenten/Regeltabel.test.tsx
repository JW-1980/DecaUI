import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { Invoerveld, Knop, Regeltabel, regelLabel } from "../index";

interface R {
  omschrijving: string;
  bedrag: string;
}

function Voorbeeld({ begin = 2 }: { begin?: number }) {
  const [regels, setRegels] = useState<R[]>(Array.from({ length: begin }, () => ({ omschrijving: "", bedrag: "" })));
  return (
    <Regeltabel<R>
      caption="Regels"
      regels={regels}
      kolommen={[
        { id: "o", kop: "Omschrijving", cel: (r, { label, index }) => <Invoerveld label={label} labelZichtbaar={false} value={r.omschrijving} onChange={(e) => setRegels(regels.map((x, i) => (i === index ? { ...x, omschrijving: e.target.value } : x)))} /> },
        { id: "b", kop: "Bedrag", uitlijning: "rechts", cel: (r, { label }) => <Invoerveld label={label} labelZichtbaar={false} value={r.bedrag} readOnly /> },
      ]}
      onToevoegen={() => setRegels([...regels, { omschrijving: "", bedrag: "" }])}
      onVerwijderen={(i) => setRegels(regels.filter((_, j) => j !== i))}
      kanVerwijderen={() => regels.length > 1}
      totalen={<span>Totaal</span>}
    />
  );
}

describe("regelLabel", () => {
  it("maakt een naam met kolom en regelnummer", () => {
    expect(regelLabel("Omschrijving", 4)).toBe("Omschrijving, regel 4");
    expect(regelLabel("Description", 1, "line")).toBe("Description, line 1");
  });
});

describe("Regeltabel", () => {
  it("toont elke kolomkop één keer en geen label met regelnummer", () => {
    render(<Voorbeeld begin={3} />);
    expect(screen.getAllByRole("columnheader", { name: "Omschrijving" })).toHaveLength(1);
    expect(screen.getAllByRole("columnheader", { name: "Bedrag" })).toHaveLength(1);
    // Geen zichtbare labels: de veldlabels zijn visueel verborgen.
    for (const label of document.querySelectorAll("label")) expect(label.parentElement).toHaveClass("sr-only");
    // Het regelnummer staat één keer per rij in de eerste cel.
    const rijen = screen.getAllByRole("row").slice(1);
    expect(rijen).toHaveLength(3);
    expect(within(rijen[2] as HTMLElement).getAllByRole("cell")[0]).toHaveTextContent(/3$/);
  });

  it("geeft elk veld een unieke toegankelijke naam", () => {
    render(<Voorbeeld begin={3} />);
    const namen = screen.getAllByRole("textbox").map((e) => e.getAttribute("id")).map((id) => document.querySelector(`label[for="${id}"]`)?.textContent);
    expect(new Set(namen).size).toBe(6);
    expect(screen.getByLabelText("Omschrijving, regel 3")).toBeInTheDocument();
    expect(screen.getByLabelText("Bedrag, regel 1")).toBeInTheDocument();
  });

  it("voegt een regel toe en verwijdert een regel; de laatste regel blijft staan", () => {
    render(<Voorbeeld begin={2} />);
    fireEvent.click(screen.getByRole("button", { name: "Regel toevoegen" }));
    expect(screen.getByLabelText("Omschrijving, regel 3")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Omschrijving, regel 3"), { target: { value: "drie" } });
    fireEvent.click(screen.getByRole("button", { name: "Regel 1 verwijderen" }));
    expect(screen.queryByLabelText("Omschrijving, regel 3")).not.toBeInTheDocument();
    expect(screen.getByLabelText("Omschrijving, regel 2")).toHaveValue("drie");
    fireEvent.click(screen.getByRole("button", { name: "Regel 1 verwijderen" }));
    expect(screen.getByRole("button", { name: "Regel 1 verwijderen" })).toBeDisabled();
    expect(screen.getByText("Totaal")).toBeInTheDocument();
  });

  it("geeft de verwijderknop een tooltip", () => {
    render(<Voorbeeld />);
    const knop = screen.getByRole("button", { name: "Regel 2 verwijderen" });
    expect(knop).not.toHaveAttribute("title");
    fireEvent.focus(knop);
    expect(screen.getByRole("tooltip")).toHaveTextContent("Regel 2 verwijderen");
  });
});

describe("Regeltabel met kolomhulp (ZES-B10)", () => {
  function MetHulp({ regels = 2 }: { regels?: number }) {
    return (
      <Regeltabel<R>
        caption="Regels"
        regels={Array.from({ length: regels }, () => ({ omschrijving: "", bedrag: "" }))}
        kolommen={[
          {
            id: "o",
            kop: "Omschrijving",
            uitleg: { kort: "Wat deze regel is.", anker: "test/scherm.omschrijving" },
            cel: (r, { label }) => <Invoerveld label={label} labelZichtbaar={false} value={r.omschrijving} readOnly />,
          },
          { id: "b", kop: "Bedrag", cel: (r, { label }) => <Invoerveld label={label} labelZichtbaar={false} value={r.bedrag} readOnly /> },
        ]}
      />
    );
  }

  it("zet de uitleg één keer bij de kolomkop en houdt de naam van de kop schoon", async () => {
    const gebruiker = userEvent.setup();
    render(<MetHulp regels={3} />);
    const kop = screen.getByRole("columnheader", { name: "Omschrijving" });
    expect(kop).toHaveAccessibleName("Omschrijving");
    const knop = within(kop).getByRole("button", { name: "Uitleg over Omschrijving" });
    expect(kop.querySelector('[data-hulpanker="test/scherm.omschrijving"]')).not.toBeNull();
    // Niet per cel: de kop en de kaartkop van de eerste regel (smal scherm), nooit drie keer.
    expect(screen.getAllByRole("button", { name: "Uitleg over Omschrijving" })).toHaveLength(2);
    // Een kolom zonder uitleg heeft geen icoon.
    expect(screen.queryByRole("button", { name: "Uitleg over Bedrag" })).toBeNull();
    // De velden houden hun eigen naam.
    expect(screen.getByRole("textbox", { name: "Omschrijving, regel 2" })).toBeInTheDocument();
    await gebruiker.click(knop);
    expect(screen.getByText("Wat deze regel is.")).toBeInTheDocument();
  });

  it("toont zonder regels alleen de uitleg in de kop", () => {
    render(<MetHulp regels={0} />);
    expect(screen.getAllByRole("button", { name: "Uitleg over Omschrijving" })).toHaveLength(1);
  });
});

describe("Knop met hulpanker (ZES-B10)", () => {
  it("zet het anker op de knop zelf, zonder de naam te wijzigen", () => {
    render(
      <>
        <Knop hulpanker="boekhouding/boeken.boeken">Boeken</Knop>
        <Knop>Annuleren</Knop>
      </>,
    );
    expect(screen.getByRole("button", { name: "Boeken" })).toHaveAttribute("data-hulpanker", "boekhouding/boeken.boeken");
    expect(screen.getByRole("button", { name: "Annuleren" })).not.toHaveAttribute("data-hulpanker");
  });
});
