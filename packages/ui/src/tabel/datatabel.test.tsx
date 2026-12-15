import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { DataTabel } from "./DataTabel";
import { geordendeKolommen, pagina, STANDAARD_TABEL, verwerk, volgendeSortering, type TabelGegevens, type TabelInstellingen, type TabelKolom } from "./tabelLogica";

const kolommen: TabelKolom[] = [
  { id: "klant", label: "Klant", type: "tekst" },
  { id: "datum", label: "Datum", type: "datum" },
  { id: "bedrag", label: "Bedrag", type: "bedrag" },
];
const rijen: TabelGegevens[] = [
  { klant: "Émile", datum: "2026-03-01", bedrag: "100.10" },
  { klant: "anna", datum: "2025-12-31", bedrag: "9.99" },
  { klant: "Bert", datum: "2026-01-15", bedrag: "-5.00" },
  { klant: "Zoë", datum: "2026-02-01", bedrag: "100.0999" },
  { klant: "Cas", datum: null, bedrag: null },
];
const inst = (d: Partial<TabelInstellingen> = {}): TabelInstellingen => ({ ...STANDAARD_TABEL, ...d });

describe("tabelLogica", () => {
  it("sorteert bedragen exact numeriek (niet als tekst), leeg achteraan", () => {
    const op = verwerk(rijen, kolommen, inst({ sortering: { kolom: "bedrag", richting: "op" } })).map((r) => r.bedrag);
    expect(op).toEqual(["-5.00", "9.99", "100.0999", "100.10", null]);
    const af = verwerk(rijen, kolommen, inst({ sortering: { kolom: "bedrag", richting: "af" } })).map((r) => r.bedrag);
    expect(af).toEqual(["100.10", "100.0999", "9.99", "-5.00", null]);
  });
  it("sorteert datums chronologisch en tekst met de Nederlandse sortering", () => {
    expect(verwerk(rijen, kolommen, inst({ sortering: { kolom: "datum", richting: "op" } })).map((r) => r.klant)).toEqual(["anna", "Bert", "Zoë", "Émile", "Cas"]);
    expect(verwerk(rijen, kolommen, inst({ sortering: { kolom: "klant", richting: "op" } })).map((r) => r.klant)).toEqual(["anna", "Bert", "Cas", "Émile", "Zoë"]);
  });
  it("filtert op tekst, bedrag, datumbereik en keuzelijst", () => {
    expect(verwerk(rijen, kolommen, inst({ filters: { klant: { soort: "bevat", waarde: "er" } } })).map((r) => r.klant)).toEqual(["Bert"]);
    expect(verwerk(rijen, kolommen, inst({ filters: { bedrag: { soort: "vergelijk", operator: ">=", waarde: "100,10" } } })).map((r) => r.klant)).toEqual(["Émile"]);
    expect(verwerk(rijen, kolommen, inst({ filters: { datum: { soort: "datum", van: "2026-01-01", tot: "2026-02-28" } } })).map((r) => r.klant)).toEqual(["Bert", "Zoë"]);
    expect(verwerk(rijen, kolommen, inst({ filters: { klant: { soort: "keuze", waarden: ["Cas", "anna"] } } })).map((r) => r.klant)).toEqual(["anna", "Cas"]);
  });
  it("wisselt sortering op → af → uit en pagineert met grenzen", () => {
    expect(volgendeSortering(null, "a")).toEqual({ kolom: "a", richting: "op" });
    expect(volgendeSortering({ kolom: "a", richting: "op" }, "a")).toEqual({ kolom: "a", richting: "af" });
    expect(volgendeSortering({ kolom: "a", richting: "af" }, "a")).toBeNull();
    const p = pagina([1, 2, 3, 4, 5], 9, 2);
    expect(p).toEqual({ rijen: [5], aantalPaginas: 3, nummer: 3 });
  });
  it("houdt kolomvolgorde en zichtbaarheid aan, nieuwe kolommen achteraan", () => {
    const g = geordendeKolommen(kolommen, inst({ kolommen: [{ id: "bedrag", zichtbaar: true }, { id: "klant", zichtbaar: false }] }));
    expect(g.map((k) => [k.id, k.zichtbaar])).toEqual([["bedrag", true], ["klant", false], ["datum", true]]);
  });
});

function Houder({ start, gezien }: { start: TabelInstellingen; gezien: TabelInstellingen[] }) {
  const [i, setI] = useState(start);
  return (
    <DataTabel
      titel="Omzet"
      kolommen={kolommen}
      rijen={Array.from({ length: 30 }, (_, n) => ({ klant: `K${n}`, datum: "2026-01-01", bedrag: `${n}.00` }))}
      instellingen={i}
      onWijzig={(n) => {
        gezien.push(n);
        setI(n);
      }}
    />
  );
}

describe("DataTabel", () => {
  it("sorteert via de kop met aria-sort, pagineert en meldt het totaal", async () => {
    const gezien: TabelInstellingen[] = [];
    render(<Houder start={inst({ paginagrootte: 10 })} gezien={gezien} />);
    expect(screen.getByText("30 van 30 rijen")).toBeInTheDocument();
    expect(screen.getByText("Pagina 1 van 3")).toBeInTheDocument();
    const kop = screen.getByRole("columnheader", { name: /Bedrag/ });
    expect(kop).toHaveAttribute("aria-sort", "none");
    await userEvent.click(within(kop).getByRole("button"));
    await userEvent.click(within(screen.getByRole("columnheader", { name: /Bedrag/ })).getByRole("button"));
    expect(screen.getByRole("columnheader", { name: /Bedrag/ })).toHaveAttribute("aria-sort", "descending");
    expect(screen.getAllByRole("row")[1]).toHaveTextContent("K29");
    await userEvent.click(screen.getByRole("button", { name: "Volgende" }));
    expect(screen.getByText("Pagina 2 van 3")).toBeInTheDocument();
    await userEvent.selectOptions(screen.getByLabelText("Rijen per pagina"), "50");
    expect(screen.getByText("Pagina 1 van 1")).toBeInTheDocument();
    expect(gezien.at(-1)?.paginagrootte).toBe(50);
  });

  it("zet zebra uit en verbergt een kolom; de keuze gaat terug naar de aanroeper", async () => {
    const gezien: TabelInstellingen[] = [];
    render(<Houder start={inst()} gezien={gezien} />);
    expect(document.querySelector("[data-zebra=ja]")).not.toBeNull();
    await userEvent.click(screen.getByRole("button", { name: /Tabelinstellingen/ }));
    await userEvent.click(screen.getByRole("checkbox", { name: "Zebrastrepen" }));
    expect(document.querySelector("[data-zebra=ja]")).toBeNull();
    await userEvent.click(screen.getByRole("checkbox", { name: "Datum" }));
    expect(screen.queryByRole("columnheader", { name: /Datum/ })).toBeNull();
    expect(gezien.at(-1)).toMatchObject({ zebra: false, kolommen: expect.arrayContaining([{ id: "datum", zichtbaar: false }]) });
    expect(screen.getByRole("table", { name: "Omzet" })).toHaveAttribute("data-geen-zebra", "");
  });

  it("gebruikt omhoog/omlaag-labels, laat verborgen kolommen uit de mobiele sorteerkeuze en geeft rijActies een Acties-label", async () => {
    const gezien: TabelInstellingen[] = [];
    function MetKaarten() {
      const [i, setI] = useState(inst({ kolommen: [{ id: "klant", zichtbaar: true }, { id: "datum", zichtbaar: false }, { id: "bedrag", zichtbaar: true }] }));
      return (
        <DataTabel
          titel="Omzet"
          variant="kaarten"
          kolommen={kolommen}
          rijen={rijen.slice(0, 2)}
          instellingen={i}
          onWijzig={(n) => {
            gezien.push(n);
            setI(n);
          }}
          rijActies={(r) => <button type="button">{`Open ${String(r.klant)}`}</button>}
        />
      );
    }
    render(<MetKaarten />);
    await userEvent.click(screen.getByRole("button", { name: /Tabelinstellingen/ }));
    expect(screen.getByRole("button", { name: "Klant omlaag" })).toBeEnabled();
    expect(screen.getByRole("button", { name: "Klant omhoog" })).toBeDisabled();

    const sorteerSelect = screen.getByLabelText("Sorteren") as HTMLSelectElement;
    const optieTeksten = [...sorteerSelect.options].map((o) => o.textContent);
    expect(optieTeksten).toContain("Klant oplopend");
    expect(optieTeksten).not.toContain("Datum oplopend");

    const bedragKnop = within(screen.getByRole("columnheader", { name: /Bedrag/ })).getByRole("button");
    expect(bedragKnop).toHaveClass("flex-row-reverse");

    const actieCel = screen.getByRole("button", { name: "Open Émile" }).closest("td");
    expect(actieCel).toHaveAttribute("data-label", "Acties");
  });

  it("toont in afdrukmodus alle rijen voorbij rij 25 zonder paginering en bewaart vervolgrijen voor @media print", () => {
    const dertig = Array.from({ length: 30 }, (_, n) => ({ klant: `Klant-${n + 1}`, datum: "2026-01-01", bedrag: `${n + 1}.00` }));
    const { unmount } = render(<DataTabel titel="Omzet" kolommen={kolommen} rijen={dertig} instellingen={inst({ paginagrootte: 25 })} onWijzig={() => {}} />);
    expect(screen.getByText("Pagina 1 van 2")).toBeInTheDocument();
    // Op het scherm zijn 25 rijen zichtbaar; rijen 26 t/m 30 staan klaar met `data-afdruk-vervolg` voor @media print.
    expect(screen.getAllByRole("row")).toHaveLength(26);
    expect(document.querySelectorAll("tbody tr[data-afdruk-vervolg]")).toHaveLength(5);
    expect(document.querySelector("tbody tr[data-afdruk-vervolg]")?.textContent).toContain("Klant-26");
    unmount();

    render(<DataTabel titel="Omzet" kolommen={kolommen} rijen={dertig} instellingen={inst({ paginagrootte: 25 })} onWijzig={() => {}} afdruk />);
    expect(screen.queryByText(/Pagina 1/)).toBeNull();
    expect(screen.queryByRole("button", { name: /Tabelinstellingen/ })).toBeNull();
    expect(screen.getAllByRole("row")).toHaveLength(31);
    expect(screen.getByText("Klant-30")).toBeInTheDocument();
  });
});
