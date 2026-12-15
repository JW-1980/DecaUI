import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState, type ComponentProps } from "react";
import { describe, expect, it, vi } from "vitest";
import {
  Adresveld,
  Datumbereik,
  Invoerraster,
  Periodekiezer,
  type AdresWaarde,
  type DatumbereikWaarde,
  type InvoerrasterKolom,
  type InvoerrasterRegel,
  type PeriodeWaarde,
} from "./index";

const JAREN = [
  { jaar: 2026, status: "lopend" as const },
  { jaar: 2025, status: "open" as const },
];

function JaarPeriode() {
  const [waarde, setWaarde] = useState<PeriodeWaarde>({ jaar: 2026 });
  return <Periodekiezer label="Boekjaar" jaren={JAREN} waarde={waarde} onWijzig={setWaarde} />;
}

function MaandPeriode() {
  const [waarde, setWaarde] = useState<PeriodeWaarde>({ jaar: 2026, maand: 11 });
  return <Periodekiezer soort="maand" label="Periode" jaren={JAREN} waarde={waarde} onWijzig={setWaarde} />;
}

function TijdvakPeriode() {
  const [waarde, setWaarde] = useState<PeriodeWaarde>({ jaar: 2026, tijdvak: { soort: "kwartaal", nummer: 4 } });
  return <Periodekiezer soort="tijdvak" label="Periode" jaren={JAREN} waarde={waarde} onWijzig={setWaarde} />;
}

describe("Periodekiezer", () => {
  it("toont alleen de jaren van de aanroeper en wisselt gecontroleerd", async () => {
    const gebruiker = userEvent.setup();
    render(<JaarPeriode />);

    const jaar = screen.getByRole("combobox", { name: "Boekjaar" });
    expect(jaar).toHaveValue("2026");
    expect(within(jaar).getAllByRole("option").map((optie) => optie.textContent)).toEqual(["2026 (lopend)", "2025 (open)"]);
    expect(screen.queryByRole("option", { name: /2024/ })).toBeNull();
    expect(screen.getByRole("status")).toHaveTextContent("Lopend boekjaar");

    await gebruiker.selectOptions(jaar, "2025");
    expect(jaar).toHaveValue("2025");
    expect(screen.getByRole("status")).toHaveTextContent("Open boekjaar");
  });

  it("toont jaar en maand, met hulp en een fout als alert", () => {
    render(
      <Periodekiezer
        soort="maand"
        label="Periode"
        jaren={JAREN}
        waarde={{ jaar: 2026, maand: 11 }}
        onWijzig={() => {}}
        hulptekst="Kies de maand van de rapportage."
        fout="Kies een maand."
      />,
    );

    const groep = screen.getByRole("group", { name: "Periode" });
    expect(groep.querySelector(".grid")?.className).toContain("grid-cols-1");
    expect(groep.querySelector(".grid")?.className).toContain("sm:grid-cols-2");
    expect(screen.getByText("Kies de maand van de rapportage.")).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("Kies een maand.");
    const maand = screen.getByRole("combobox", { name: "Maand" });
    expect(maand).toHaveAccessibleDescription(/Kies de maand van de rapportage. Kies een maand./);
  });

  it("wisselt de maand en houdt het jaar vast", async () => {
    const gebruiker = userEvent.setup();
    render(<MaandPeriode />);

    const jaar = screen.getByRole("combobox", { name: "Jaar" });
    const maand = screen.getByRole("combobox", { name: "Maand" });
    expect(jaar).toHaveValue("2026");
    expect(maand).toHaveValue("11");

    await gebruiker.selectOptions(maand, "12");
    expect(maand).toHaveValue("12");
    expect(jaar).toHaveValue("2026");
  });

  it("wisselt het tijdvak en laat het nummer weg bij een tijdvak per jaar", async () => {
    const gebruiker = userEvent.setup();
    render(<TijdvakPeriode />);

    const soort = screen.getByRole("combobox", { name: "Soort tijdvak" });
    const kwartaal = screen.getByRole("combobox", { name: "Kwartaal" });
    expect(soort).toHaveValue("kwartaal");
    expect(kwartaal).toHaveValue("4");

    await gebruiker.selectOptions(kwartaal, "2");
    expect(kwartaal).toHaveValue("2");

    await gebruiker.selectOptions(soort, "jaar");
    expect(screen.queryByRole("combobox", { name: "Kwartaal" })).toBeNull();
  });

  it("schakelt alle keuzelijsten uit", () => {
    render(
      <Periodekiezer soort="tijdvak" label="Periode" jaren={JAREN} waarde={{ jaar: 2026, tijdvak: { soort: "maand", nummer: 1 } }} onWijzig={() => {}} uitgeschakeld />,
    );
    for (const veld of screen.getAllByRole("combobox")) expect(veld).toBeDisabled();
  });

  it("toont een afgesloten boekjaar met tekst en slotpictogram", () => {
    render(<Periodekiezer label="Boekjaar" jaren={[{ jaar: 2024, status: "afgesloten" }]} waarde={{ jaar: 2024 }} onWijzig={() => {}} />);
    const status = screen.getByRole("status");
    expect(status).toHaveTextContent("Afgesloten boekjaar");
    expect(status.querySelector("svg")).not.toBeNull();
  });
});

function Bereik({
  begin = { van: "", tot: "" },
  onWijzig,
  ...rest
}: {
  begin?: DatumbereikWaarde;
  onWijzig?: (waarde: DatumbereikWaarde) => void;
} & Omit<ComponentProps<typeof Datumbereik>, "van" | "tot" | "onWijzig">) {
  const [waarde, setWaarde] = useState(begin);
  return (
    <Datumbereik
      {...rest}
      van={waarde.van}
      tot={waarde.tot}
      onWijzig={(nieuweWaarde) => {
        setWaarde(nieuweWaarde);
        onWijzig?.(nieuweWaarde);
      }}
    />
  );
}

describe("Datumbereik", () => {
  it("toont ISO-waarden als dd-mm-jjjj en houdt het contract ISO", async () => {
    const gebruiker = userEvent.setup();
    const wijzig = vi.fn();
    render(<Bereik begin={{ van: "2026-01-01", tot: "2026-03-31" }} onWijzig={wijzig} />);

    const van = screen.getByLabelText("Vanaf");
    const tot = screen.getByLabelText("Tot en met");
    expect(van).toHaveValue("01-01-2026");
    expect(tot).toHaveValue("31-03-2026");

    await gebruiker.clear(van);
    await gebruiker.type(van, "01-02-2026");
    expect(van).toHaveValue("01-02-2026");
    expect(wijzig).toHaveBeenLastCalledWith({ van: "2026-02-01", tot: "2026-03-31" });
  });

  it("zet een omgekeerd bereik als fout bij het tweede veld", async () => {
    const gebruiker = userEvent.setup();
    render(<Bereik />);

    const van = screen.getByLabelText("Vanaf");
    const tot = screen.getByLabelText("Tot en met");
    await gebruiker.type(van, "31-12-2026");
    await gebruiker.type(tot, "01-01-2026");

    expect(screen.getByRole("alert")).toHaveTextContent("De einddatum ligt vóór de begindatum.");
    expect(tot).toHaveAttribute("aria-invalid", "true");
    expect(tot).toHaveAccessibleDescription(/De einddatum ligt vóór de begindatum/);
  });

  it("past een voorinstelling toe en toont de gedrukte stand", async () => {
    const gebruiker = userEvent.setup();
    render(
      <Bereik
        voorinstellingen={[
          { id: "q1", label: "Eerste kwartaal", van: "2026-01-01", tot: "2026-03-31" },
          { id: "q2", label: "Tweede kwartaal", van: "2026-04-01", tot: "2026-06-30" },
        ]}
      />,
    );

    const eerste = screen.getByRole("button", { name: "Eerste kwartaal" });
    expect(eerste).toHaveAttribute("aria-pressed", "false");
    await gebruiker.click(eerste);
    expect(eerste).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByLabelText("Vanaf")).toHaveValue("01-01-2026");
    expect(screen.getByLabelText("Tot en met")).toHaveValue("31-03-2026");
  });

  it("geeft min en max door aan beide datumvelden", async () => {
    const gebruiker = userEvent.setup();
    render(<Bereik min="2026-01-01" max="2026-12-31" />);

    const van = screen.getByLabelText("Vanaf");
    await gebruiker.type(van, "31-12-2025");
    await gebruiker.tab();
    expect(
      screen.getByText((_, el) => el?.textContent === "Kies een datum tussen 01-01-2026 en 31-12-2026." && !Array.from(el.children).some((k) => k.textContent === el.textContent)),
    ).toBeInTheDocument();
    // R5-2: elke datum in de melding staat in een eigen nowrap-span.
    expect(screen.getByText("31-12-2026").className).toContain("whitespace-nowrap");
  });

  it("toont een fout van buiten, schakelt de groep uit en stapelt op 320 px", () => {
    render(<Bereik fout="Deze periode is niet toegestaan." uitgeschakeld voorinstellingen={[{ id: "q1", label: "Eerste kwartaal", van: "2026-01-01", tot: "2026-03-31" }]} />);

    const groep = screen.getByRole("group", { name: "Periode" });
    expect(groep.querySelector(".grid")?.className).toContain("grid-cols-1");
    expect(groep.querySelector(".grid")?.className).toContain("sm:grid-cols-2");
    expect(screen.getByRole("alert")).toHaveTextContent("Deze periode is niet toegestaan.");
    expect(screen.getByLabelText("Vanaf")).toBeDisabled();
    expect(screen.getByLabelText("Tot en met")).toBeDisabled();
    expect(screen.getByRole("button", { name: "Eerste kwartaal" })).toBeDisabled();
  });
});

const ADRES: AdresWaarde = {
  postcode: "1234 AB",
  huisnummer: "12",
  toevoeging: "A",
  straat: "Voorbeeldstraat",
  plaats: "Voorbeeldstad",
};

function Adres({
  begin = ADRES,
  onWijzig,
  ...rest
}: {
  begin?: AdresWaarde;
  onWijzig?: (waarde: AdresWaarde) => void;
} & Omit<ComponentProps<typeof Adresveld>, "waarde" | "onWijzig">) {
  const [waarde, setWaarde] = useState(begin);
  return (
    <Adresveld
      {...rest}
      waarde={waarde}
      onWijzig={(nieuweWaarde) => {
        setWaarde(nieuweWaarde);
        onWijzig?.(nieuweWaarde);
      }}
    />
  );
}

describe("Adresveld", () => {
  it("bewerkt elk deel gecontroleerd en stuurt één volledig adres terug", async () => {
    const gebruiker = userEvent.setup();
    const wijzig = vi.fn();
    render(<Adres label="Bezoekadres" onWijzig={wijzig} />);

    expect(screen.getByLabelText("Postcode")).toHaveValue("1234 AB");
    expect(screen.getByLabelText("Huisnummer")).toHaveValue("12");
    expect(screen.getByLabelText("Toevoeging")).toHaveValue("A");
    expect(screen.getByLabelText("Straat")).toHaveValue("Voorbeeldstraat");
    expect(screen.getByLabelText("Plaats")).toHaveValue("Voorbeeldstad");

    const straat = screen.getByLabelText("Straat");
    await gebruiker.clear(straat);
    await gebruiker.type(straat, "Nieuwe straat");
    expect(wijzig).toHaveBeenLastCalledWith({ ...ADRES, straat: "Nieuwe straat" });
  });

  it("doet geen postcodevalidatie van zichzelf", async () => {
    const gebruiker = userEvent.setup();
    render(<Adres label="Bezoekadres" />);

    const postcode = screen.getByLabelText("Postcode");
    await gebruiker.clear(postcode);
    await gebruiker.type(postcode, "abc");
    expect(postcode).toHaveValue("abc");
    expect(postcode).not.toHaveAttribute("aria-invalid");
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("toont een fout per deel met aria-invalid en aria-describedby", () => {
    render(<Adres label="Bezoekadres" fouten={{ postcode: "Vul een geldige postcode in." }} />);
    const postcode = screen.getByLabelText("Postcode");
    expect(postcode).toHaveAttribute("aria-invalid", "true");
    expect(postcode).toHaveAccessibleDescription("Vul een geldige postcode in.");
    expect(screen.getByRole("alert")).toHaveTextContent("Vul een geldige postcode in.");
  });

  it("toont een groepsfout en hulp bij alle velden", () => {
    render(<Adres label="Bezoekadres" hulptekst="Vul het adres in zoals het op de brief staat." fout="Het adres is niet compleet." />);
    expect(screen.getByRole("alert")).toHaveTextContent("Het adres is niet compleet.");
    expect(screen.getByLabelText("Straat")).toHaveAccessibleDescription(/Vul het adres in zoals het op de brief staat. Het adres is niet compleet./);
    expect(screen.getByRole("group", { name: "Bezoekadres" }).querySelector(".grid")?.className).toContain("grid-cols-1");
    expect(screen.getByLabelText("Straat").className).toContain("min-h-11");
  });

  it("toont een alleen-lezen adres zonder invoervelden", () => {
    render(<Adres label="Bezoekadres" alleenLezen />);
    expect(screen.queryByRole("textbox")).toBeNull();
    expect(screen.getByText("Voorbeeldstraat 12 A")).toBeInTheDocument();
    expect(screen.getByText("1234 AB Voorbeeldstad")).toBeInTheDocument();
  });

  it("schakelt alle velden uit", () => {
    render(<Adres label="Bezoekadres" uitgeschakeld />);
    for (const veld of screen.getAllByRole("textbox")) expect(veld).toBeDisabled();
  });
});

const KOLOMMEN: InvoerrasterKolom[] = [
  { sleutel: "omschrijving", label: "Omschrijving", soort: "tekst" },
  { sleutel: "aantal", label: "Aantal", soort: "aantal", decimalen: 0 },
  { sleutel: "prijs", label: "Prijs", soort: "bedrag" },
  {
    sleutel: "btw",
    label: "Btw",
    soort: "keuze",
    opties: [
      { waarde: "21", label: "21%" },
      { waarde: "9", label: "9%" },
    ],
  },
  { sleutel: "bedrag", label: "Bedrag", soort: "alleenTonen" },
];

const REGELS: InvoerrasterRegel[] = [
  { id: "r1", waarden: { omschrijving: "Advieswerk", aantal: "12", prijs: "95,00", btw: "21", bedrag: "€ 1.140,00" } },
  { id: "r2", waarden: { omschrijving: "Reiskosten", aantal: "1", prijs: "25,00", btw: "9", bedrag: "€ 27,25" } },
];

function Raster({
  begin = REGELS,
  ...rest
}: {
  begin?: InvoerrasterRegel[];
} & Omit<ComponentProps<typeof Invoerraster>, "caption" | "kolommen" | "regels" | "onWijzig">) {
  const [regels, setRegels] = useState(begin);
  return (
    <Invoerraster
      caption="Factuurregels"
      kolommen={KOLOMMEN}
      regels={regels}
      onWijzig={(id, sleutel, waarde) =>
        setRegels((huidig) => huidig.map((regel) => (regel.id === id ? { ...regel, waarden: { ...regel.waarden, [sleutel]: waarde } } : regel)))
      }
      {...rest}
    />
  );
}

describe("Invoerraster", () => {
  it("bewerkt tekst, aantal, bedrag en keuze per cel", async () => {
    const gebruiker = userEvent.setup();
    render(<Raster />);

    const omschrijving = screen.getByLabelText("Omschrijving, regel 1");
    const aantal = screen.getByLabelText("Aantal, regel 1");
    const prijs = screen.getByLabelText("Prijs, regel 1");
    const btw = screen.getByLabelText("Btw, regel 1");
    expect(omschrijving).toHaveValue("Advieswerk");
    expect(aantal).toHaveValue("12");
    expect(prijs).toHaveValue("95,00");
    expect(btw).toHaveValue("21");

    await gebruiker.clear(omschrijving);
    await gebruiker.type(omschrijving, "Advieswerk mei");
    expect(omschrijving).toHaveValue("Advieswerk mei");

    await gebruiker.clear(prijs);
    await gebruiker.type(prijs, "100,00");
    expect(prijs).toHaveValue("100,00");

    await gebruiker.selectOptions(btw, "9");
    expect(btw).toHaveValue("9");
    expect(screen.getByText("€ 1.140,00")).toBeInTheDocument();
  });

  it("voegt toe en verwijdert met een naam die regel en omschrijving noemt", async () => {
    const gebruiker = userEvent.setup();
    const toevoegen = vi.fn();
    const verwijderen = vi.fn();
    render(<Raster onToevoegen={toevoegen} onVerwijderen={verwijderen} />);

    await gebruiker.click(screen.getByRole("button", { name: "Regel toevoegen" }));
    expect(toevoegen).toHaveBeenCalledTimes(1);

    await gebruiker.click(screen.getByRole("button", { name: "Regel 1 verwijderen: Advieswerk" }));
    expect(verwijderen).toHaveBeenCalledWith("r1", expect.objectContaining({ id: "r1" }));
  });

  it("toont een lege toestand", () => {
    render(<Raster begin={[]} />);
    expect(screen.getByText("Nog geen regels.")).toBeInTheDocument();
    expect(screen.queryByRole("textbox")).toBeNull();
  });

  it("toont een fout per cel", () => {
    render(<Raster fouten={{ r1: { prijs: "Vul een prijs in." } }} />);
    const prijs = screen.getByLabelText("Prijs, regel 1");
    expect(prijs).toHaveAttribute("aria-invalid", "true");
    expect(prijs).toHaveAccessibleDescription(/Vul een prijs in\./);
  });

  it("toont een laadtoestand en een fouttoestand", () => {
    const { rerender } = render(<Raster laden />);
    expect(screen.getByRole("status")).not.toHaveAttribute("aria-busy");
    expect(screen.getByRole("status")).toHaveTextContent("Regels worden geladen");
    expect(screen.queryByRole("textbox")).toBeNull();

    rerender(<Raster fout="De regels konden niet worden geladen." />);
    expect(screen.getByRole("alert")).toHaveTextContent("De regels konden niet worden geladen.");
    expect(screen.queryByRole("table")).toBeNull();
  });

  it("toont een afgesloten raster als tekst zonder toevoegen of verwijderen", () => {
    render(<Raster alleenLezen="De periode is afgesloten; alleen lezen." />);
    expect(screen.getByText("De periode is afgesloten; alleen lezen.")).toBeInTheDocument();
    expect(screen.queryByRole("textbox")).toBeNull();
    expect(screen.queryByRole("combobox")).toBeNull();
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getByText("Advieswerk")).toBeInTheDocument();
    expect(screen.getByText("€ 1.140,00")).toBeInTheDocument();
  });

  it("gebruikt de kaartvariant en een scrollgebied op 320 px", () => {
    const { container } = render(<Raster totaal={<span>€ 1.167,25</span>} />);
    expect(screen.getByRole("table")).toHaveAttribute("data-variant", "kaarten");
    expect(screen.getByRole("region", { name: "Factuurregels" })).toBeInTheDocument();
    expect(container.querySelector('td[data-label="Omschrijving"]')).not.toBeNull();
    expect(screen.getByText("€ 1.167,25")).toBeInTheDocument();
  });
});
