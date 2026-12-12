import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { controleerToegankelijkheid } from "../test/axe";
import { Codeveld, groepenLengte, normaliseerCode, type CodeveldProps } from "./Codeveld";

const HERSTEL = { aantal: 8, grootte: 4, controle: 4 } as const;
// 8 groepen van 4 en een controlegroep van 4, zonder I, L, O en U.
const SLEUTEL = "7K3MQ9XA4TRDH2WZ6BNPC8EVJ5FG1YSQR3K9";

function Veld(props: Partial<CodeveldProps> & { begin?: string }) {
  const { begin = "", ...rest } = props;
  const [waarde, setWaarde] = useState(begin);
  return (
    <>
      <Codeveld label="Herstelsleutel" value={waarde} onWaarde={setWaarde} {...rest} />
      <output data-testid="waarde">{waarde}</output>
    </>
  );
}
const waarde = () => screen.getByTestId("waarde").textContent;
const vakken = () => screen.getAllByRole("textbox") as HTMLInputElement[];

describe("normaliseerCode", () => {
  it("cijfers: alleen cijfers, hoogstens de lengte", () => {
    expect(normaliseerCode("12-34 ab56 789", "cijfers", 6)).toBe("123456");
  });

  it("crockford: hoofdletterongevoelig, O als 0 en I en L als 1, zonder U; streepjes en spaties genegeerd", () => {
    expect(normaliseerCode("7k3m-q9xa 4trd", "crockford", 20)).toBe("7K3MQ9XA4TRD");
    expect(normaliseerCode("ILOU", "crockford", 20)).toBe("110");
    expect(normaliseerCode("i1l0o u9", "crockford", 20)).toBe("111009");
    expect(normaliseerCode("ABCDEFGHJKMNPQRSTVWXYZ0123456789", "crockford", 99)).toBe("ABCDEFGHJKMNPQRSTVWXYZ0123456789");
  });

  it("hex: hoofdletterongevoelig naar hoofdletters, alleen 0-9 en A-F", () => {
    expect(normaliseerCode("ab12 cd-ef G9z", "hex", 64)).toBe("AB12CDEF9");
    expect(normaliseerCode("0123456789abcdefABCDEF", "hex", 64)).toBe("0123456789ABCDEFABCDEF");
  });

  it("kapt af op de lengte", () => {
    expect(normaliseerCode("ABCDEF", "crockford", 3)).toBe("ABC");
  });
});

describe("Codeveld autoComplete", () => {
  it("de prop van de aanroeper wint in het groepenveld; zonder prop geldt one-time-code op het eerste vak", () => {
    const { unmount } = render(<Veld groepen={HERSTEL} tekenset="crockford" autoComplete="off" />);
    expect(vakken().every((v) => v.getAttribute("autocomplete") === "off")).toBe(true);
    unmount();
    render(<Veld groepen={HERSTEL} tekenset="crockford" />);
    expect(vakken()[0]).toHaveAttribute("autocomplete", "one-time-code");
    expect(vakken()[1]).toHaveAttribute("autocomplete", "off");
  });
});

describe("Codeveld (één veld, bestaand gedrag)", () => {
  it("blijft een cijferveld: numeriek toetsenbord, één-keer-code, geen eigen groepen", () => {
    render(<Veld />);
    const veld = screen.getByLabelText("Herstelsleutel");
    expect(vakken()).toHaveLength(1);
    expect(veld).toHaveAttribute("inputmode", "numeric");
    expect(veld).toHaveAttribute("pattern", "[0-9]*");
    expect(veld).toHaveAttribute("autocomplete", "one-time-code");
    expect(veld).toHaveAttribute("maxlength", "6");
  });

  it("toont bij een fout nog steeds de badge, de foutregel en aria-invalid", () => {
    render(<Codeveld label="Code" value="" onWaarde={() => {}} fout="Code klopt niet" />);
    expect(screen.getByRole("alert")).toHaveTextContent("Code klopt niet");
    expect(screen.getByLabelText("Code")).toHaveAttribute("aria-invalid", "true");
  });

  it("met tekenset crockford: tekstveld, hoofdletters, O als 0, I en L als 1, geen U", async () => {
    render(<Veld tekenset="crockford" lengte={10} />);
    const veld = screen.getByLabelText("Herstelsleutel");
    expect(veld).toHaveAttribute("inputmode", "text");
    expect(veld).toHaveAttribute("autocapitalize", "characters");
    await userEvent.type(veld, "k3-m ilou q9");
    expect(waarde()).toBe("K3M110Q9");
  });

  it("ongeldig zet alleen de foutstand, zonder tekst", () => {
    render(<Codeveld label="Code" value="" onWaarde={() => {}} ongeldig />);
    expect(screen.getByLabelText("Code")).toHaveAttribute("aria-invalid", "true");
    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.queryByText("Ongeldige invoer")).toBeNull();
  });

  it("zonder fout of ongeldig geen aria-invalid", () => {
    render(<Codeveld label="Code" value="" onWaarde={() => {}} />);
    expect(screen.getByLabelText("Code")).not.toHaveAttribute("aria-invalid");
  });
});

describe("Codeveld met tekenset koppelcode", () => {
  it("normaliseert naar A–Z zonder I en O en de cijfers 2–9", () => {
    expect(normaliseerCode("k7qm-2xpa 9trd", "koppelcode", 12)).toBe("K7QM2XPA9TRD");
    expect(normaliseerCode("IO01", "koppelcode", 12)).toBe("");
    expect(normaliseerCode("LU", "koppelcode", 12)).toBe("LU");
  });

  it("verdeelt een geplakte koppelcode over drie groepen van vier", () => {
    const onVolledig = vi.fn();
    render(<Veld label="Uitnodigingscode" groepen={{ aantal: 3, grootte: 4 }} tekenset="koppelcode" onVolledig={onVolledig} />);
    expect(vakken()).toHaveLength(3);
    expect(vakken()[0]).toHaveAttribute("pattern", "[A-HJ-NP-Za-hj-np-z2-9]*");
    fireEvent.paste(screen.getByLabelText("Groep 2"), { clipboardData: { getData: () => "k7qm-2xpa-9trd" } });
    expect(vakken().map((v) => v.value)).toEqual(["K7QM", "2XPA", "9TRD"]);
    expect(onVolledig).toHaveBeenCalledWith("K7QM2XPA9TRD");
  });
});

describe("Codeveld met groepen", () => {
  it("telt 9 vakken met een controlegroep als laatste en een totale lengte van 36", () => {
    expect(groepenLengte(HERSTEL)).toBe(36);
    render(<Veld groepen={HERSTEL} tekenset="crockford" />);
    expect(vakken()).toHaveLength(9);
    expect(screen.getByLabelText("Groep 1")).toBeInTheDocument();
    expect(screen.getByLabelText("Groep 8")).toBeInTheDocument();
    expect(screen.getByLabelText("Controlegroep")).toBeInTheDocument();
    expect(screen.queryByLabelText("Groep 9")).toBeNull();
    expect(vakken().every((v) => v.getAttribute("maxlength") === "4")).toBe(true);
  });

  it("is één groep met de naam van het veld, met de vakken erin", () => {
    render(<Veld groepen={HERSTEL} tekenset="crockford" />);
    const groep = screen.getByRole("group", { name: "Herstelsleutel" });
    expect(groep.querySelectorAll("input")).toHaveLength(9);
  });

  it("verdeelt een geplakte volledige code over de groepen, ook als streepjes en spaties erin staan", () => {
    const onVolledig = vi.fn();
    render(<Veld groepen={HERSTEL} tekenset="crockford" onVolledig={onVolledig} />);
    const geplakt = "7k3m-q9xa 4trd-h2wz 6bnp-c8ev j5fg-1ysq r3k9";
    fireEvent.paste(screen.getByLabelText("Groep 1"), { clipboardData: { getData: () => geplakt } });
    expect(vakken().map((v) => v.value)).toEqual(["7K3M", "Q9XA", "4TRD", "H2WZ", "6BNP", "C8EV", "J5FG", "1YSQ", "R3K9"]);
    expect(waarde()).toBe(SLEUTEL);
    expect(onVolledig).toHaveBeenCalledTimes(1);
    expect(onVolledig).toHaveBeenCalledWith(SLEUTEL);
  });

  it("plakken in een later vakje verdeelt de hele code toch vanaf het begin", () => {
    render(<Veld groepen={HERSTEL} tekenset="crockford" />);
    fireEvent.paste(screen.getByLabelText("Groep 5"), { clipboardData: { getData: () => SLEUTEL } });
    expect(vakken().map((v) => v.value)).toEqual(["7K3M", "Q9XA", "4TRD", "H2WZ", "6BNP", "C8EV", "J5FG", "1YSQ", "R3K9"]);
  });

  it("een te korte of onvolledige plak vult alleen het begin en geeft geen onVolledig", () => {
    const onVolledig = vi.fn();
    render(<Veld groepen={HERSTEL} tekenset="crockford" onVolledig={onVolledig} />);
    fireEvent.paste(screen.getByLabelText("Groep 1"), { clipboardData: { getData: () => "7K3MQ9XA4T" } });
    expect(vakken().map((v) => v.value)).toEqual(["7K3M", "Q9XA", "4T", "", "", "", "", "", ""]);
    expect(onVolledig).not.toHaveBeenCalled();
    expect(vakken()[2]).toHaveFocus();
  });

  it("een kort stukje plakken in één vakje werkt als typen en laat de rest staan", () => {
    render(<Veld groepen={HERSTEL} tekenset="crockford" begin="7K3MQ9XA" />);
    fireEvent.paste(screen.getByLabelText("Groep 3"), { clipboardData: { getData: () => "4t" } });
    expect(vakken().slice(0, 4).map((v) => v.value)).toEqual(["7K3M", "Q9XA", "4T", ""]);
  });

  it("verspringt na een vol vakje naar het volgende en gaat met Backspace in een leeg vakje terug", async () => {
    render(<Veld groepen={HERSTEL} tekenset="crockford" />);
    await userEvent.type(screen.getByLabelText("Groep 1"), "7k3m");
    expect(vakken()[1]).toHaveFocus();
    await userEvent.keyboard("q9");
    expect(vakken()[1]).toHaveValue("Q9");
    expect(vakken()[1]).toHaveFocus();
    await userEvent.keyboard("{Backspace}{Backspace}");
    expect(vakken()[1]).toHaveValue("");
    await userEvent.keyboard("{Backspace}");
    expect(vakken()[0]).toHaveFocus();
  });

  it("negeert in een vakje tekens buiten de tekenset en leest O als 0 en L als 1", async () => {
    render(<Veld groepen={HERSTEL} tekenset="crockford" />);
    await userEvent.type(screen.getByLabelText("Groep 1"), "u-! ?");
    expect(vakken()[0]).toHaveValue("");
    expect(waarde()).toBe("");
    await userEvent.type(screen.getByLabelText("Groep 1"), "o-l");
    expect(vakken()[0]).toHaveValue("01");
  });

  it("een half gevuld vakje met een volgend vakje erachter schuift de tekens niet op", async () => {
    render(<Veld groepen={{ aantal: 3, grootte: 2 }} tekenset="cijfers" begin="123456" />);
    await userEvent.clear(screen.getByLabelText("Groep 2"));
    await userEvent.type(screen.getByLabelText("Groep 2"), "9");
    expect(vakken().map((v) => v.value)).toEqual(["12", "9", "56"]);
  });

  it("neemt een nieuwe waarde van de aanroeper over (bijvoorbeeld wissen)", () => {
    const { rerender } = render(<Codeveld label="Sleutel" value="1234" onWaarde={() => {}} groepen={{ aantal: 2, grootte: 2 }} />);
    expect(vakken().map((v) => v.value)).toEqual(["12", "34"]);
    rerender(<Codeveld label="Sleutel" value="" onWaarde={() => {}} groepen={{ aantal: 2, grootte: 2 }} />);
    expect(vakken().map((v) => v.value)).toEqual(["", ""]);
  });

  it("cijfers per groep: letters worden geweigerd", async () => {
    render(<Veld groepen={{ aantal: 2, grootte: 3 }} />);
    await userEvent.type(screen.getByLabelText("Groep 1"), "1a2b3");
    expect(vakken()[0]).toHaveValue("123");
    expect(vakken()[0]).toHaveAttribute("inputmode", "numeric");
  });

  it("foutstand alleen via rode rand en aria-invalid, zonder eigen foutregel", () => {
    render(<Veld groepen={HERSTEL} tekenset="crockford" ongeldig={[8]} />);
    expect(screen.getByLabelText("Controlegroep")).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByLabelText("Groep 1")).not.toHaveAttribute("aria-invalid");
    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.queryByText("Ongeldige invoer")).toBeNull();
  });

  it("ongeldig=true markeert alle vakken zonder tekst; `fout` toont badge en foutregel en koppelt aria-describedby", () => {
    const { unmount } = render(<Veld groepen={{ aantal: 2, grootte: 2 }} ongeldig />);
    expect(vakken().every((v) => v.getAttribute("aria-invalid") === "true")).toBe(true);
    expect(screen.queryByRole("alert")).toBeNull();
    unmount();

    render(<Veld label="Andere" groepen={{ aantal: 2, grootte: 2 }} fout="Klopt niet" />);
    const alert = screen.getByRole("alert");
    expect(alert).toHaveTextContent("Klopt niet");
    expect(screen.getByText("Ongeldige invoer")).toBeInTheDocument();
    const groep = screen.getByRole("group", { name: "Andere" });
    expect(groep.getAttribute("aria-describedby")).toContain(alert.id);
    expect(vakken().every((v) => v.getAttribute("aria-invalid") === "true" && v.getAttribute("aria-describedby") === alert.id)).toBe(true);
  });

  it("een eigen label voor groep en controlegroep", () => {
    render(<Veld groepen={{ aantal: 1, grootte: 2, controle: 2 }} groepLabel={(n) => `Blok ${n}`} controleLabel="Check" />);
    expect(screen.getByLabelText("Blok 1")).toBeInTheDocument();
    expect(screen.getByLabelText("Check")).toBeInTheDocument();
  });

  it("zet alle vakken uit bij disabled en meldt dan niet", () => {
    const onVolledig = vi.fn();
    render(<Codeveld label="S" value="1234" onWaarde={() => {}} groepen={{ aantal: 2, grootte: 2 }} disabled onVolledig={onVolledig} />);
    expect(vakken().every((v) => v.disabled)).toBe(true);
    expect(onVolledig).not.toHaveBeenCalled();
  });

  it("koppelt de hulptekst aan de groep", () => {
    render(<Veld groepen={{ aantal: 1, grootte: 2 }} hulptekst="Letters en cijfers" />);
    const groep = screen.getByRole("group", { name: "Herstelsleutel" });
    expect(groep.getAttribute("aria-describedby")).toBeTruthy();
    expect(screen.getByText("Letters en cijfers")).toHaveAttribute("id", groep.getAttribute("aria-describedby") ?? "");
  });

  it("geeft de ref aan het eerste vak", () => {
    let ref: HTMLInputElement | null = null;
    render(<Codeveld ref={(el) => { ref = el; }} label="S" value="" onWaarde={() => {}} groepen={{ aantal: 2, grootte: 2 }} />);
    expect(ref).toBe(vakken()[0]);
  });

  it("is toegankelijk, met en zonder foutstand", async () => {
    const { container, rerender } = render(<Veld groepen={HERSTEL} tekenset="crockford" hulptekst="Acht groepen van vier en een controlegroep" />);
    expect(await controleerToegankelijkheid(container)).toEqual([]);
    rerender(<Veld groepen={HERSTEL} tekenset="crockford" ongeldig={[8]} />);
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });
});

describe("Codeveld met hex in 16 groepen van 4", () => {
  const CODE = { aantal: 16, grootte: 4 } as const;

  it("16 vakken zonder controlegroep, vier per regel, hex-patroon en tekstentoetsenbord", () => {
    expect(groepenLengte(CODE)).toBe(64);
    render(<Veld label="Werkomgevingscode" groepen={CODE} tekenset="hex" />);
    expect(vakken()).toHaveLength(16);
    expect(screen.queryByLabelText("Controlegroep")).toBeNull();
    expect(vakken().every((v) => v.getAttribute("pattern") === "[0-9A-Fa-f]*" && v.getAttribute("inputmode") === "text")).toBe(true);
    expect(vakken()[0]?.closest(".grid")?.className).toContain("grid-cols-4");
  });

  it("de hele code plakken in het eerste vak verdeelt haar over 16 groepen, in hoofdletters", () => {
    const onVolledig = vi.fn();
    render(<Veld groepen={CODE} tekenset="hex" onVolledig={onVolledig} />);
    fireEvent.paste(vakken()[0] as HTMLInputElement, { clipboardData: { getData: () => "ab12 cd34 ".repeat(8) } });
    expect(waarde()).toBe("AB12CD34".repeat(8));
    expect(vakken()[15]?.value).toBe("CD34");
    expect(onVolledig).toHaveBeenCalledWith("AB12CD34".repeat(8));
  });

  it("letters buiten A-F worden geweigerd", async () => {
    const gebruiker = userEvent.setup();
    render(<Veld groepen={CODE} tekenset="hex" />);
    await gebruiker.click(vakken()[0] as HTMLInputElement);
    await gebruiker.keyboard("gz1o2fA");
    expect(waarde()).toBe("12FA");
  });

  it("labelMeta staat naast het label, in beide vormen", () => {
    render(<Veld groepen={CODE} tekenset="hex" labelMeta="Verplicht" />);
    expect(screen.getByText("Verplicht")).toBeInTheDocument();
  });

  it("labelMeta bij één veld", () => {
    render(<Veld labelMeta="Optioneel" />);
    expect(screen.getByText("Optioneel")).toBeInTheDocument();
  });

  it("is toegankelijk met 16 groepen", async () => {
    const { container } = render(<Veld groepen={CODE} tekenset="hex" labelMeta="Verplicht" ongeldig />);
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });
});

describe("Codeveld met 6 TOTP-cijfervakjes op één rij", () => {
  it("toont 6 losse cijfervakjes op één rij, ondersteunt plakken en doorstaat axe", async () => {
    const onVolledig = vi.fn();
    const { container } = render(
      <Veld
        label="Zescijferige verificatiecode"
        groepen={{ aantal: 6, grootte: 1 }}
        groepLabel={(n) => `Cijfer ${n}`}
        vakjesOpEenRij
        onVolledig={onVolledig}
      />,
    );
    expect(screen.getByRole("group", { name: "Zescijferige verificatiecode" })).toBeInTheDocument();
    expect(vakken()).toHaveLength(6);
    expect(vakken()[0]?.closest(".grid")?.className).toContain("grid-cols-6");
    fireEvent.paste(screen.getByLabelText("Cijfer 1"), { clipboardData: { getData: () => "482 917" } });
    expect(vakken().map((v) => v.value)).toEqual(["4", "8", "2", "9", "1", "7"]);
    expect(onVolledig).toHaveBeenCalledWith("482917");
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });
});
