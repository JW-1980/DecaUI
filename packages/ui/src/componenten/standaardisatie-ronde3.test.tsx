import { act, fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { controleerToegankelijkheid } from "../test/axe";
import { Afbeelding } from "./Afbeelding";
import { Knoppengroep, Knoppenrij } from "./Knoppengroep";
import { Laadindicator } from "./Laadindicator";
import { Maskerveld } from "./Maskerveld";
import { Tijdveld } from "./Tijdveld";
import { Veldgroep } from "./Veldgroep";


function Segment({ start = "maand", onWijzig }: { start?: string; onWijzig?: (w: string) => void }) {
  const [w, setW] = useState<string | null>(start);
  return (
    <Knoppengroep
      label="Weergave"
      opties={[
        { waarde: "maand", label: "Maand" },
        { waarde: "kwartaal", label: "Kwartaal", uitgeschakeld: true },
        { waarde: "jaar", label: "Jaar" },
      ]}
      waarde={w}
      onWijzig={(n) => {
        setW(n);
        onWijzig?.(n);
      }}
    />
  );
}

describe("Knoppengroep", () => {
  it("is een radiogroep met één tabstop; pijltjes slaan uitgeschakelde opties over en lopen rond", async () => {
    const onWijzig = vi.fn();
    const { container } = render(<Segment onWijzig={onWijzig} />);
    const groep = screen.getByRole("radiogroup", { name: "Weergave" });
    expect(groep).toBeInTheDocument();
    const maand = screen.getByRole("radio", { name: "Maand" });
    const jaar = screen.getByRole("radio", { name: "Jaar" });
    expect(maand).toHaveAttribute("aria-checked", "true");
    expect(maand).toHaveAttribute("tabindex", "0");
    expect(jaar).toHaveAttribute("tabindex", "-1");
    maand.focus();
    fireEvent.keyDown(maand, { key: "ArrowRight" });
    expect(onWijzig).toHaveBeenLastCalledWith("jaar");
    expect(jaar).toHaveFocus();
    expect(jaar).toHaveAttribute("aria-checked", "true");
    fireEvent.keyDown(jaar, { key: "ArrowRight" });
    expect(onWijzig).toHaveBeenLastCalledWith("maand");
    fireEvent.keyDown(maand, { key: "End" });
    expect(onWijzig).toHaveBeenLastCalledWith("jaar");
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });

  it("meervoudig: aria-pressed per knop en wisselt de selectie", () => {
    const onWijzig = vi.fn();
    render(
      <Knoppengroep
        meervoudig
        label="Kolommen"
        opties={[
          { waarde: "a", label: "Debet" },
          { waarde: "b", label: "Credit" },
        ]}
        waarde={["a"]}
        onWijzig={onWijzig}
      />,
    );
    expect(screen.getByRole("group", { name: "Kolommen" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Debet" })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: "Credit" }));
    expect(onWijzig).toHaveBeenCalledWith(["a", "b"]);
    fireEvent.click(screen.getByRole("button", { name: "Debet" }));
    expect(onWijzig).toHaveBeenLastCalledWith([]);
  });

  it("Knoppenrij is een benoemde groep", () => {
    render(
      <Knoppenrij label="Acties">
        <button type="button">Opslaan</button>
      </Knoppenrij>,
    );
    expect(screen.getByRole("group", { name: "Acties" })).toContainElement(screen.getByRole("button", { name: "Opslaan" }));
  });
});

describe("Veldgroep", () => {
  it("fieldset met legend; hulptekst en fout zijn gekoppeld en uitgeschakeld werkt door", async () => {
    const { container } = render(
      <Veldgroep legenda="Contact" hulp="Hoe we u bereiken." fout="Vul minstens één veld in." uitgeschakeld>
        <label>
          E-mail <input />
        </label>
      </Veldgroep>,
    );
    const groep = screen.getByRole("group", { name: "Contact" });
    expect(groep.tagName).toBe("FIELDSET");
    const ids = groep.getAttribute("aria-describedby")?.split(" ") ?? [];
    expect(ids).toHaveLength(2);
    expect(document.getElementById(ids[0] as string)).toHaveTextContent("Hoe we u bereiken.");
    expect(document.getElementById(ids[1] as string)).toHaveTextContent("Vul minstens één veld in.");
    expect(groep).toBeDisabled();
    expect(screen.getByRole("textbox")).toBeDisabled();
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });

  it("zonder fout geen aria-invalid en geen foutmelding", () => {
    render(
      <Veldgroep legenda="Leeg">
        <span>x</span>
      </Veldgroep>,
    );
    expect(screen.getByRole("group", { name: "Leeg" })).not.toHaveAttribute("aria-invalid");
    expect(screen.queryByRole("alert")).toBeNull();
  });
});

describe("Laadindicator", () => {
  it("heeft role=status met label en toont de ring pas na de vertraging", () => {
    vi.useFakeTimers();
    try {
      const { container } = render(<Laadindicator label="Facturen laden" />);
      expect(screen.getByRole("status")).toHaveTextContent("Facturen laden");
      expect(container.querySelector("[data-laadring]")).toBeNull();
      act(() => {
        vi.advanceTimersByTime(399);
      });
      expect(container.querySelector("[data-laadring]")).toBeNull();
      act(() => {
        vi.advanceTimersByTime(1);
      });
      const ring = container.querySelector("[data-laadring]");
      expect(ring).not.toBeNull();
      expect(ring).toHaveAttribute("aria-hidden", "true");
      expect(ring?.getAttribute("class")).toContain("motion-reduce:animate-none");
    } finally {
      vi.useRealTimers();
    }
  });

  it("vertraging 0 toont direct; zichtbaar label is geen sr-only", () => {
    render(<Laadindicator vertraging={0} zichtbaarLabel label="Bezig" />);
    expect(screen.getByText("Bezig")).not.toHaveClass("sr-only");
  });
});

function TijdHouder({ start = "", min, max }: { start?: string; min?: string; max?: string }) {
  const [w, setW] = useState(start);
  return <Tijdveld label="Tijdstip" waarde={w} onWijzig={setW} min={min} max={max} />;
}

describe("Tijdveld", () => {
  it("maskeert, normaliseert bij verlaten en meldt een onmogelijke tijd", async () => {
    const { container } = render(<TijdHouder />);
    const veld = screen.getByLabelText("Tijdstip");
    fireEvent.change(veld, { target: { value: "930" } });
    expect(veld).toHaveValue("93:0");
    fireEvent.change(veld, { target: { value: "9:30" } });
    fireEvent.blur(veld);
    expect(veld).toHaveValue("09:30");
    expect(veld).not.toHaveAttribute("aria-invalid");
    fireEvent.change(veld, { target: { value: "2575" } });
    fireEvent.blur(veld);
    expect(veld).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByText(/Deze tijd bestaat niet/)).toBeInTheDocument();
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });

  it("pijltjes stappen per kwartier binnen min/max; buiten bereik is een fout", () => {
    render(<TijdHouder start="08:10" min="08:00" max="09:00" />);
    const veld = screen.getByLabelText("Tijdstip");
    fireEvent.keyDown(veld, { key: "ArrowUp" });
    expect(veld).toHaveValue("08:15");
    fireEvent.keyDown(veld, { key: "ArrowUp" });
    expect(veld).toHaveValue("08:30");
    fireEvent.keyDown(veld, { key: "PageUp" });
    expect(veld).toHaveValue("09:00");
    fireEvent.keyDown(veld, { key: "ArrowDown" });
    fireEvent.keyDown(veld, { key: "PageDown" });
    fireEvent.keyDown(veld, { key: "PageDown" });
    expect(veld).toHaveValue("08:00");
    fireEvent.change(veld, { target: { value: "10:00" } });
    fireEvent.blur(veld);
    expect(screen.getByText("Kies een tijd tussen 08:00 en 09:00.")).toBeInTheDocument();
  });
});

describe("Afbeelding", () => {
  it("toont het beeld met alt en valt bij een laadfout terug op tekst met herstelactie", () => {
    render(<Afbeelding src="https://voorbeeld.invalid/logo.png" alt="Logo van Bakkerij De Gouden Korst" verhouding="1/1" pasIn="bevat" />);
    const img = screen.getByRole("img", { name: "Logo van Bakkerij De Gouden Korst" });
    expect(img.tagName).toBe("IMG");
    expect(img).toHaveClass("object-contain");
    fireEvent.error(img);
    const terugval = screen.getByRole("img", { name: /Logo van Bakkerij De Gouden Korst \(afbeelding kon niet worden geladen\)/ });
    expect(terugval.tagName).toBe("SPAN");
    fireEvent.click(screen.getByRole("button", { name: "Opnieuw proberen" }));
    expect(screen.getByRole("img", { name: "Logo van Bakkerij De Gouden Korst" }).tagName).toBe("IMG");
  });

  it("decoratief: lege alt en buiten de toegankelijkheidsboom; bijschrift maakt een figure", () => {
    const { container } = render(<Afbeelding decoratief src="x.png" bijschrift="Ons kantoor" />);
    expect(container.querySelector("img")).toHaveAttribute("alt", "");
    expect(screen.queryByRole("img")).toBeNull();
    expect(screen.getByRole("figure")).toHaveTextContent("Ons kantoor");
  });

  it("zonder alt en zonder decoratief gooit het een fout", () => {
    const fout = vi.spyOn(console, "error").mockImplementation(() => {});
    try {
      // @ts-expect-error alt of decoratief is verplicht
      expect(() => render(<Afbeelding src="x.png" />)).toThrow(/alternatieve tekst/);
      expect(() => render(<Afbeelding src="x.png" alt="  " />)).toThrow(/alternatieve tekst/);
    } finally {
      fout.mockRestore();
    }
  });
});

function MaskerHouder({ soort, start = "", onWaarde }: { soort: "btw-id" | "kvk" | "bsn"; start?: string; onWaarde?: (w: string) => void }) {
  const [w, setW] = useState(start);
  return (
    <Maskerveld
      soort={soort}
      waarde={w}
      onWaarde={(n) => {
        setW(n);
        onWaarde?.(n);
      }}
    />
  );
}

describe("Maskerveld", () => {
  it("KvK: geeft het schone nummer door en groepeert bij verlaten", async () => {
    const onWaarde = vi.fn();
    const { container } = render(<MaskerHouder soort="kvk" onWaarde={onWaarde} />);
    const veld = screen.getByLabelText("KvK-nummer");
    expect(veld).toHaveAttribute("inputmode", "numeric");
    fireEvent.change(veld, { target: { value: "12.34 5678" } });
    expect(onWaarde).toHaveBeenLastCalledWith("12345678");
    fireEvent.blur(veld);
    expect(veld).toHaveValue("1234 5678");
    expect(veld).not.toHaveAttribute("aria-invalid");
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });

  it("BSN: een nummer dat de elfproef niet haalt, krijgt een melding; 8 cijfers krijgt een voorloopnul", () => {
    const onWaarde = vi.fn();
    render(<MaskerHouder soort="bsn" onWaarde={onWaarde} />);
    const veld = screen.getByLabelText("Burgerservicenummer (BSN)");
    fireEvent.change(veld, { target: { value: "111222334" } });
    fireEvent.blur(veld);
    expect(veld).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByText(/Dit BSN klopt niet/)).toBeInTheDocument();
    fireEvent.change(veld, { target: { value: "12345672" } });
    fireEvent.blur(veld);
    expect(onWaarde).toHaveBeenLastCalledWith("012345672");
    expect(veld).toHaveValue("012 345 672");
    expect(veld).not.toHaveAttribute("aria-invalid");
  });

  it("btw-id: hoofdletters, VIES-knop alleen bij een kloppende notatie", () => {
    const onControleer = vi.fn();
    function Houder() {
      const [w, setW] = useState("");
      return <Maskerveld soort="btw-id" waarde={w} onWaarde={setW} onControleerVies={onControleer} />;
    }
    render(<Houder />);
    const veld = screen.getByLabelText("Btw-identificatienummer");
    const knop = screen.getByRole("button", { name: "Controleren bij VIES" });
    fireEvent.change(veld, { target: { value: "nl12345678b01" } });
    expect(veld).toHaveValue("NL12345678B01");
    expect(knop).toBeDisabled();
    fireEvent.blur(veld);
    expect(veld).toHaveAttribute("aria-invalid", "true");
    fireEvent.change(veld, { target: { value: "NL123456789B01" } });
    expect(knop).toBeEnabled();
    fireEvent.click(knop);
    expect(onControleer).toHaveBeenCalledTimes(1);
  });

  it("leeg en niet verplicht is geen fout", () => {
    render(<MaskerHouder soort="kvk" />);
    const veld = screen.getByLabelText("KvK-nummer");
    fireEvent.blur(veld);
    expect(veld).not.toHaveAttribute("aria-invalid");
  });
});
