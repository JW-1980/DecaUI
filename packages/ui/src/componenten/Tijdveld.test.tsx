import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { controleerToegankelijkheid } from "../test/axe";
import { leesTijd, maskeerTijdInvoer, tijdBinnenBereik } from "../tijd-invoer";
import type { GelezenTijd } from "../tijd-invoer";
import { Tijdveld, type TijdveldProps } from "./Tijdveld";

function Veld(props: Partial<TijdveldProps> & { begin?: string }) {
  const { begin = "", ...rest } = props;
  const [waarde, setWaarde] = useState(begin);
  return <Tijdveld label="Van" waarde={waarde} onWijzig={setWaarde} {...rest} />;
}
const veld = () => screen.getByLabelText("Van") as HTMLInputElement;

describe("leesTijd", () => {
  it("leest de vormen die gebruikers typen en geeft altijd HH:MM", () => {
    expect(leesTijd("09:30")).toMatchObject({ ok: true, tijd: "09:30" });
    expect(leesTijd("9:30")).toMatchObject({ ok: true, tijd: "09:30" });
    expect(leesTijd("9.30")).toMatchObject({ ok: true, tijd: "09:30" });
    expect(leesTijd("0930")).toMatchObject({ ok: true, tijd: "09:30" });
    expect(leesTijd("930")).toMatchObject({ ok: true, tijd: "09:30" });
    expect(leesTijd("00:00")).toMatchObject({ ok: true, tijd: "00:00" });
    expect(leesTijd("23:59")).toMatchObject({ ok: true, tijd: "23:59" });
  });

  it("weigert onmogelijke tijden met een eigen reden", () => {
    expect(leesTijd("24:00")).toEqual({ ok: false, reden: "bestaat_niet" });
    expect(leesTijd("25:10")).toEqual({ ok: false, reden: "bestaat_niet" });
    expect(leesTijd("09:75")).toEqual({ ok: false, reden: "bestaat_niet" });
  });

  it("weigert een verkeerde vorm en lege invoer", () => {
    expect(leesTijd("")).toEqual({ ok: false, reden: "leeg" });
    expect(leesTijd("   ")).toEqual({ ok: false, reden: "leeg" });
    expect(leesTijd("9")).toEqual({ ok: false, reden: "vorm" });
    expect(leesTijd("09:3")).toEqual({ ok: false, reden: "vorm" });
    expect(leesTijd("negen uur")).toEqual({ ok: false, reden: "vorm" });
    expect(leesTijd("09:30:15")).toEqual({ ok: false, reden: "vorm" });
  });
});

describe("maskeerTijdInvoer", () => {
  it("zet de dubbele punt na het tweede cijfer en kapt af op vier cijfers", () => {
    expect(maskeerTijdInvoer("0")).toBe("0");
    expect(maskeerTijdInvoer("09")).toBe("09");
    expect(maskeerTijdInvoer("093")).toBe("09:3");
    expect(maskeerTijdInvoer("0930")).toBe("09:30");
    expect(maskeerTijdInvoer("093045")).toBe("09:30");
  });

  it("houdt een getypt scheidingsteken en verwijdert andere tekens", () => {
    expect(maskeerTijdInvoer("9:30")).toBe("9:30");
    expect(maskeerTijdInvoer("9.30")).toBe("9:30");
  });
});

describe("tijdBinnenBereik", () => {
  it("vergelijkt HH:MM en laat ontbrekende grenzen vrij", () => {
    expect(tijdBinnenBereik("10:00", "09:00", "17:00")).toBe(true);
    expect(tijdBinnenBereik("08:59", "09:00")).toBe(false);
    expect(tijdBinnenBereik("17:01", undefined, "17:00")).toBe(false);
    expect(tijdBinnenBereik("12:00")).toBe(true);
  });
});

describe("Tijdveld", () => {
  it("heeft een label, een Nederlandse plaatshouder en een hulptekst", () => {
    render(<Veld />);
    expect(veld().placeholder).toBe("uu:mm");
    expect(veld().getAttribute("aria-describedby")).toBeTruthy();
    expect(screen.getByText("24-uursnotatie, bijvoorbeeld 14:30.")).toBeTruthy();
  });

  it("maskeert tijdens het typen", async () => {
    render(<Veld />);
    await userEvent.type(veld(), "0930");
    expect(veld().value).toBe("09:30");
  });

  it("normaliseert bij blur naar HH:MM en meldt de gelezen tijd", async () => {
    const gelezen = vi.fn<(u: GelezenTijd) => void>();
    render(
      <>
        <Veld onGelezen={gelezen} />
        <button type="button">elders</button>
      </>,
    );
    await userEvent.type(veld(), "9.30");
    await userEvent.click(screen.getByRole("button", { name: "elders" }));
    expect(veld().value).toBe("09:30");
    expect(gelezen).toHaveBeenLastCalledWith(expect.objectContaining({ ok: true, tijd: "09:30" }));
    expect(veld().getAttribute("aria-invalid")).toBeNull();
  });

  it("toont na blur een foutmelding bij een onmogelijke tijd en geen stille correctie", async () => {
    const gelezen = vi.fn<(u: GelezenTijd) => void>();
    render(
      <>
        <Veld onGelezen={gelezen} />
        <button type="button">elders</button>
      </>,
    );
    await userEvent.type(veld(), "25:10");
    expect(screen.queryByText(/bestaat niet/)).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "elders" }));
    expect(veld().value).toBe("25:10");
    expect(veld().getAttribute("aria-invalid")).toBe("true");
    expect(screen.getByText(/Deze tijd bestaat niet/)).toBeTruthy();
    expect(gelezen).toHaveBeenLastCalledWith({ ok: false, reden: "bestaat_niet" });
  });

  it("een leeg veld is alleen een fout als het verplicht is", async () => {
    const { rerender } = render(
      <>
        <Tijdveld label="Van" waarde="" onWijzig={() => {}} />
        <button type="button">elders</button>
      </>,
    );
    veld().focus();
    await userEvent.click(screen.getByRole("button", { name: "elders" }));
    expect(veld().getAttribute("aria-invalid")).toBeNull();
    rerender(
      <>
        <Tijdveld label="Van" waarde="" onWijzig={() => {}} required />
        <button type="button">elders</button>
      </>,
    );
    veld().focus();
    await userEvent.click(screen.getByRole("button", { name: "elders" }));
    expect(screen.getByText("Vul een tijd in.")).toBeTruthy();
  });

  it("weigert een tijd buiten min en max", async () => {
    render(
      <>
        <Veld min="08:00" max="17:00" begin="18:30" />
        <button type="button">elders</button>
      </>,
    );
    veld().focus();
    await userEvent.click(screen.getByRole("button", { name: "elders" }));
    expect(screen.getByText("Kies een tijd tussen 08:00 en 17:00.")).toBeTruthy();
    expect(veld().getAttribute("aria-invalid")).toBe("true");
  });

  it("een foutmelding van de aanroeper gaat voor en is aan het veld gekoppeld", () => {
    render(<Veld fout="Tot moet na Van liggen." begin="09:00" />);
    expect(screen.getByText("Tot moet na Van liggen.")).toBeTruthy();
    expect(veld().getAttribute("aria-invalid")).toBe("true");
    expect(veld().getAttribute("aria-describedby")).toContain("-fout");
  });

  it("uitgeschakeld: niet te bewerken", async () => {
    render(<Veld disabled begin="09:00" />);
    expect(veld().disabled).toBe(true);
    await userEvent.type(veld(), "1111");
    expect(veld().value).toBe("09:00");
  });

  it("een eigen hulptekst vervangt de standaard", () => {
    render(<Veld hulptekst="Begin van het tijdvak." />);
    expect(screen.getByText("Begin van het tijdvak.")).toBeTruthy();
    expect(screen.queryByText(/bijvoorbeeld 09:30/)).toBeNull();
  });

  it("haalt geen toegankelijkheidsovertredingen (axe), ook met een fout", async () => {
    const { container } = render(<Veld fout="Gebruik uu:mm." begin="9" />);
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });
});
