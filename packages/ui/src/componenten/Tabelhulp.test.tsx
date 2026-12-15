import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Sorteerbaar, SorteerKeuze, SorteerKop, TabelGeenResultaat, TabelWerkbalk, useSorteerStaat, useTabelSortering } from "../index";
import { controleerToegankelijkheid } from "../test/axe";

const DATA = [
  { nr: "F-2", klant: "Zon", datum: "2026-10-16", totaal: "1000.00" },
  { nr: "F-1", klant: "Appel", datum: "2026-11-02", totaal: "-5.00" },
  { nr: "F-3", klant: "bakker", datum: "2026-01-01", totaal: "100.00" },
];

function Voorbeeld() {
  const s = useTabelSortering(DATA, {
    klant: { waarde: (r) => r.klant },
    datum: { waarde: (r) => r.datum, type: "datum" },
    totaal: { waarde: (r) => r.totaal, type: "bedrag" },
  });
  return (
    <table>
      <caption>Facturen</caption>
      <thead>
        <tr>
          <SorteerKop {...s.kop("klant")}>Klant</SorteerKop>
          <SorteerKop {...s.kop("datum")}>Datum</SorteerKop>
          <SorteerKop bedrag {...s.kop("totaal")}>Totaal</SorteerKop>
        </tr>
      </thead>
      <tbody>
        {s.rijen.map((r) => (
          <tr key={r.nr}>
            <td>{r.klant}</td>
            <td>{r.datum}</td>
            <td>{r.totaal}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const klanten = () =>
  screen
    .getAllByRole("row")
    .slice(1)
    .map((r) => within(r).getAllByRole("cell")[0]?.textContent);
const kopKnop = (naam: RegExp) => within(screen.getByRole("columnheader", { name: naam })).getByRole("button");

describe("SorteerKop", () => {
  it("start zonder sortering en heeft aria-sort none", () => {
    render(<Voorbeeld />);
    expect(screen.getByRole("columnheader", { name: /klant/i })).toHaveAttribute("aria-sort", "none");
    expect(klanten()).toEqual(["Zon", "Appel", "bakker"]);
  });

  it("gaat per klik van oplopend via aflopend terug naar geen en meldt dat in aria-sort", async () => {
    const user = userEvent.setup();
    render(<Voorbeeld />);
    await user.click(kopKnop(/klant/i));
    expect(screen.getByRole("columnheader", { name: /klant/i })).toHaveAttribute("aria-sort", "ascending");
    expect(klanten()).toEqual(["Appel", "bakker", "Zon"]);
    await user.click(kopKnop(/klant/i));
    expect(screen.getByRole("columnheader", { name: /klant/i })).toHaveAttribute("aria-sort", "descending");
    expect(klanten()).toEqual(["Zon", "bakker", "Appel"]);
    await user.click(kopKnop(/klant/i));
    expect(screen.getByRole("columnheader", { name: /klant/i })).toHaveAttribute("aria-sort", "none");
    expect(klanten()).toEqual(["Zon", "Appel", "bakker"]);
  });

  it("is met het toetsenbord te bedienen (Enter en spatie)", async () => {
    const user = userEvent.setup();
    render(<Voorbeeld />);
    kopKnop(/datum/i).focus();
    await user.keyboard("{Enter}");
    expect(klanten()).toEqual(["bakker", "Zon", "Appel"]);
    await user.keyboard(" ");
    expect(klanten()).toEqual(["Appel", "Zon", "bakker"]);
  });

  it("sorteert bedragen exact als decimaal en houdt één actieve kolom", async () => {
    const user = userEvent.setup();
    render(<Voorbeeld />);
    await user.click(kopKnop(/klant/i));
    await user.click(kopKnop(/totaal/i));
    expect(screen.getByRole("columnheader", { name: /klant/i })).toHaveAttribute("aria-sort", "none");
    expect(klanten()).toEqual(["Appel", "bakker", "Zon"]); // -5, 100, 1000
  });

  it("voldoet aan axe", async () => {
    const { container } = render(<Voorbeeld />);
    await controleerToegankelijkheid(container);
  });
});

describe("TabelWerkbalk", () => {
  it("heeft een filterpaneel dat standaard dicht is en opent met aria-expanded", async () => {
    const user = userEvent.setup();
    render(<TabelWerkbalk filters={<label>Status<input /></label>} actieveFilters={2} />);
    const knop = screen.getByRole("button", { name: "Filters (2)" });
    expect(knop).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByLabelText("Status")).not.toBeVisible();
    await user.click(knop);
    expect(knop).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByLabelText("Status")).toBeVisible();
  });

  it("zonder filters geen filterknop; Afdrukken roept window.print aan", async () => {
    const user = userEvent.setup();
    const print = vi.spyOn(window, "print").mockImplementation(() => {});
    render(<TabelWerkbalk />);
    expect(screen.queryByRole("button", { name: /filters/i })).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Afdrukken" }));
    expect(print).toHaveBeenCalledTimes(1);
    print.mockRestore();
  });
});

describe("Sorteerbaar met zoekfilter", () => {
  function Met() {
    return (
      <Sorteerbaar rijen={DATA} kolommen={{ klant: { waarde: (r) => r.klant } }} zoek={(r) => [r.klant, r.nr]}>
        {(s) => (
          <table>
            <caption>Facturen</caption>
            <thead>
              <tr>
                <SorteerKop {...s.kop("klant")}>Klant</SorteerKop>
              </tr>
            </thead>
            <tbody>
              {s.rijen.map((r) => (
                <tr key={r.nr}>
                  <td>{r.klant}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Sorteerbaar>
    );
  }

  it("filtert met het zoekveld op de filterregel (PODIUMNEXT-1), toont de lege toestand en herstelt na wissen", async () => {
    const user = userEvent.setup();
    render(<Met />);
    expect(screen.getAllByRole("row")).toHaveLength(4);
    // Zonder eigen filters is er geen knop Meer filters; het zoekveld staat direct zichtbaar op de regel.
    expect(screen.queryByRole("button", { name: /filters/i })).not.toBeInTheDocument();
    expect(screen.getByLabelText("Zoeken in de tabel")).toBeVisible();
    await user.type(screen.getByLabelText("Zoeken in de tabel"), "appel");
    expect(screen.getAllByRole("row")).toHaveLength(2);
    await user.clear(screen.getByLabelText("Zoeken in de tabel"));
    await user.type(screen.getByLabelText("Zoeken in de tabel"), "bestaatniet");
    expect(screen.queryByRole("table")).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Filters wissen" }));
    expect(screen.getAllByRole("row")).toHaveLength(4);
  });
});

describe("Sorteerbaar met eigen filters", () => {
  function Met() {
    return (
      <Sorteerbaar
        rijen={DATA}
        kolommen={{ klant: { waarde: (r) => r.klant } }}
        filters={<input aria-label="Status" />}
        actieveFilters={1}
      >
        {() => <p>inhoud</p>}
      </Sorteerbaar>
    );
  }

  it("zet eigen filters in hetzelfde uitklappaneel en telt ze mee op de knop", async () => {
    const user = userEvent.setup();
    render(<Met />);
    expect(screen.queryByLabelText("Status")).not.toBeVisible();
    const knop = screen.getByRole("button", { name: "Filters (1)" });
    await user.click(knop);
    expect(screen.getByLabelText("Status")).toBeVisible();
  });
});

describe("TabelGeenResultaat", () => {
  it("toont de lege toestand en wist de filters", async () => {
    const user = userEvent.setup();
    const wis = vi.fn();
    render(<TabelGeenResultaat onWis={wis} />);
    expect(screen.getByText("Geen rijen gevonden")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Filters wissen" }));
    expect(wis).toHaveBeenCalled();
  });
});

// UI-T1-REST: één kolomkop bestuurt meerdere groepen; vaste rijen (groepskop, subtotaal, totaal) gaan
// niet door `sorteer` en blijven dus op hun plaats.
const GROEPEN = [
  { naam: "Vaste activa", totaal: "300.00", rijen: [{ nr: "0100", bedrag: "200.00" }, { nr: "0200", bedrag: "100.00" }] },
  { naam: "Vlottende activa", totaal: "55.00", rijen: [{ nr: "1100", bedrag: "50.00" }, { nr: "1200", bedrag: "5.00" }] },
];

function Hierarchisch() {
  const s = useSorteerStaat<{ nr: string; bedrag: string }>({ nr: { waarde: (r) => r.nr }, bedrag: { waarde: (r) => r.bedrag, type: "bedrag" } });
  return (
    <table>
      <caption>Balans</caption>
      <thead>
        <tr>
          <SorteerKop {...s.kop("nr")}>Rekening</SorteerKop>
          <SorteerKop bedrag {...s.kop("bedrag")}>Bedrag</SorteerKop>
        </tr>
      </thead>
      {GROEPEN.map((g) => (
        <tbody key={g.naam}>
          <tr>
            <th scope="rowgroup" colSpan={2}>
              {g.naam}
            </th>
          </tr>
          {s.sorteer(g.rijen).map((r) => (
            <tr key={r.nr}>
              <td>{r.nr}</td>
              <td>{r.bedrag}</td>
            </tr>
          ))}
          <tr>
            <th scope="row">Subtotaal</th>
            <td>{g.totaal}</td>
          </tr>
        </tbody>
      ))}
      <tfoot>
        <tr>
          <th scope="row">Totaal</th>
          <td>355.00</td>
        </tr>
      </tfoot>
    </table>
  );
}

const rijtekst = () => screen.getAllByRole("row").slice(1).map((r) => (r.textContent ?? "").replace(/\s+/g, " ").trim());

describe("useSorteerStaat (hiërarchische tabel)", () => {
  it("sorteert binnen elke groep; groepskop, subtotaal en totaal blijven op hun plaats", async () => {
    const user = userEvent.setup();
    const { container } = render(<Hierarchisch />);
    const voor = rijtekst();
    await user.click(screen.getByRole("button", { name: "Bedrag" }));
    expect(rijtekst()).toEqual(["Vaste activa", "0200100.00", "0100200.00", "Subtotaal300.00", "Vlottende activa", "12005.00", "110050.00", "Subtotaal55.00", "Totaal355.00"]);
    // Over de hele tabel zou 1200 (5,00) bovenaan staan; het blijft in zijn eigen groep.
    expect(rijtekst().indexOf("12005.00")).toBeGreaterThan(rijtekst().indexOf("Vlottende activa"));
    // Dezelfde rijen, alleen een andere volgorde: geen bedrag veranderd.
    expect([...rijtekst()].sort()).toEqual([...voor].sort());
    await user.click(screen.getByRole("button", { name: /^Bedrag/ }));
    expect(screen.getByRole("columnheader", { name: /Bedrag/ })).toHaveAttribute("aria-sort", "descending");
    await user.click(screen.getByRole("button", { name: /^Bedrag/ }));
    expect(rijtekst()).toEqual(voor);
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });

  it("is met het toetsenbord te bedienen (Enter en spatie op de kolomknop)", async () => {
    const user = userEvent.setup();
    render(<Hierarchisch />);
    await user.tab();
    expect(screen.getByRole("button", { name: "Rekening" })).toHaveFocus();
    await user.keyboard("{Enter}");
    await user.keyboard(" ");
    expect(screen.getByRole("columnheader", { name: /Rekening/ })).toHaveAttribute("aria-sort", "descending");
    expect(rijtekst()[1]).toBe("0200100.00");
    expect(rijtekst().at(-1)).toBe("Totaal355.00");
  });
});

describe("SorteerKeuze", () => {
  it("zet kolom en richting en terug naar de standaardvolgorde", () => {
    const wijzig = vi.fn();
    render(<SorteerKeuze kolommen={[{ id: "k0", label: "Periode" }]} staat={{ kolom: "k0", richting: "aflopend" }} onWijzig={wijzig} />);
    const lijst = screen.getByLabelText("Sorteren") as HTMLSelectElement;
    expect(lijst.value).toBe("k0:aflopend");
    fireEvent.change(lijst, { target: { value: "k0:oplopend" } });
    expect(wijzig).toHaveBeenLastCalledWith({ kolom: "k0", richting: "oplopend" });
    fireEvent.change(lijst, { target: { value: "" } });
    expect(wijzig).toHaveBeenLastCalledWith(null);
  });
});
