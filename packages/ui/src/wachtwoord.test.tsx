import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { Codeveld, alleenCijfers } from "./componenten/Codeveld";
import { Wachtwoordveld } from "./componenten/Wachtwoordveld";
import { maakWachtwoord, wachtwoordSterkte } from "./wachtwoord";

describe("maakWachtwoord", () => {
  it("maakt een wachtwoord van de gevraagde lengte met alle tekenklassen en zonder verwarrende tekens", () => {
    for (let i = 0; i < 200; i++) {
      const w = maakWachtwoord(16);
      expect(w).toHaveLength(16);
      expect(w).toMatch(/[a-z]/);
      expect(w).toMatch(/[A-Z]/);
      expect(w).toMatch(/[0-9]/);
      expect(w).toMatch(/[^a-zA-Z0-9]/);
      expect(w).not.toMatch(/[0Oo1lI|]/);
    }
  });

  it("geeft telkens een ander wachtwoord en gebruikt de veilige bron", () => {
    const spion = vi.spyOn(crypto, "getRandomValues");
    const reeks = new Set(Array.from({ length: 50 }, () => maakWachtwoord()));
    expect(reeks.size).toBe(50);
    expect(spion).toHaveBeenCalled();
    spion.mockRestore();
  });

  it("weigert een te korte of te lange lengte", () => {
    expect(() => maakWachtwoord(11)).toThrow(RangeError);
    expect(() => maakWachtwoord(129)).toThrow(RangeError);
  });

  it("een gemaakt wachtwoord is zeer sterk", () => {
    expect(wachtwoordSterkte(maakWachtwoord()).niveau).toBe(4);
  });
});

describe("wachtwoordSterkte", () => {
  it.each([
    ["", 0],
    ["wachtwoord", 0],
    ["W@chtw00rd2026", 1],
    ["123456789012", 0],
    ["qwertyuiop12", 0],
    ["aaaaaaaaaaaaaaaa", 0],
  ])("%s is hoogstens niveau %i", (wachtwoord, max) => {
    expect(wachtwoordSterkte(wachtwoord).niveau).toBeLessThanOrEqual(max);
  });

  it("een lange zin met verschillende tekens is sterk", () => {
    expect(wachtwoordSterkte("Paars-Kanaal-Fiets-Trompet-73!").niveau).toBeGreaterThanOrEqual(3);
  });

  it("trekt delen van het e-mailadres af en geeft een tip", () => {
    const zonder = wachtwoordSterkte("jansen-Kx9#pQ2m");
    const met = wachtwoordSterkte("jansen-Kx9#pQ2m", ["p.jansen@voorbeeld.example"]);
    expect(met.bits).toBeLessThan(zonder.bits);
    expect(met.tips).toContain("Gebruik geen delen van uw naam of e-mailadres.");
  });

  it("een kort wachtwoord is nooit sterk, hoe willekeurig ook", () => {
    const uitkomst = wachtwoordSterkte("Kx9#pQ2m");
    expect(uitkomst.niveau).toBeLessThanOrEqual(1);
    expect(uitkomst.tips[0]).toBe("Maak het wachtwoord minstens 12 tekens lang.");
  });
});

function NieuwVeld() {
  const [waarde, setWaarde] = useState("");
  return <Wachtwoordveld label="Nieuw wachtwoord" soort="nieuw" value={waarde} onWaarde={setWaarde} />;
}

describe("Wachtwoordveld", () => {
  it("heeft voor inloggen current-password, een naam en een tonen-knop", () => {
    render(<Wachtwoordveld label="Wachtwoord" soort="huidig" value="geheim" onWaarde={() => undefined} />);
    const veld = screen.getByLabelText("Wachtwoord");
    expect(veld).toHaveAttribute("type", "password");
    expect(veld).toHaveAttribute("autocomplete", "current-password");
    expect(veld).toHaveAttribute("name", "wachtwoord");
    fireEvent.click(screen.getByRole("button", { name: "Tonen" }));
    expect(veld).toHaveAttribute("type", "text");
    expect(screen.getByRole("button", { name: "Verbergen" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.queryByRole("button", { name: "Sterk wachtwoord maken" })).toBeNull();
  });

  it("kan autocomplete en naam overschrijven voor een sleutelveld", () => {
    render(
      <Wachtwoordveld
        label="API-sleutel"
        soort="huidig"
        name="api-sleutel"
        autoComplete="off"
        value=""
        onWaarde={() => undefined}
      />,
    );
    const veld = screen.getByLabelText("API-sleutel");
    expect(veld).toHaveAttribute("autocomplete", "off");
    expect(veld).toHaveAttribute("name", "api-sleutel");
  });

  it("maakt bij een nieuw wachtwoord een sterk wachtwoord, toont het en toont de sterkte", () => {
    render(<NieuwVeld />);
    const veld = screen.getByLabelText("Nieuw wachtwoord");
    expect(veld).toHaveAttribute("autocomplete", "new-password");
    fireEvent.change(veld, { target: { value: "welkom" } });
    expect(screen.getByText("Zeer zwak")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Sterk wachtwoord maken" }));
    expect((veld as HTMLInputElement).value).toHaveLength(20);
    expect(veld).toHaveAttribute("type", "text");
    expect(screen.getByText("Zeer sterk")).toBeInTheDocument();
  });
});

function CodeTest({ onVolledig, uit = false }: { onVolledig: (c: string) => void; uit?: boolean }) {
  const [code, setCode] = useState("");
  return <Codeveld label="Code" value={code} onWaarde={setCode} onVolledig={onVolledig} disabled={uit} />;
}

describe("Codeveld", () => {
  it("toont het cijfertoetsenbord en laat het toestel de code invullen", () => {
    render(<CodeTest onVolledig={() => undefined} />);
    const veld = screen.getByLabelText("Code");
    expect(veld).toHaveAttribute("inputmode", "numeric");
    expect(veld).toHaveAttribute("autocomplete", "one-time-code");
    expect(veld).toHaveAttribute("pattern", "[0-9]*");
  });

  it("neemt alleen cijfers aan en gaat pas door als alle zes cijfers er zijn, één keer", () => {
    const onVolledig = vi.fn();
    render(<CodeTest onVolledig={onVolledig} />);
    const veld = screen.getByLabelText("Code");
    fireEvent.change(veld, { target: { value: "12a3" } });
    expect(veld).toHaveValue("123");
    expect(onVolledig).not.toHaveBeenCalled();
    fireEvent.change(veld, { target: { value: "123456" } });
    expect(onVolledig).toHaveBeenCalledTimes(1);
    expect(onVolledig).toHaveBeenCalledWith("123456");
    // Dezelfde code nogmaals geeft geen tweede verzending; een gewijzigde code wel.
    fireEvent.change(veld, { target: { value: "123456" } });
    fireEvent.change(veld, { target: { value: "12345" } });
    fireEvent.change(veld, { target: { value: "123457" } });
    expect(onVolledig).toHaveBeenCalledTimes(2);
  });

  it("neemt een geplakte code met spatie aan", () => {
    const onVolledig = vi.fn();
    render(<CodeTest onVolledig={onVolledig} />);
    fireEvent.paste(screen.getByLabelText("Code"), { clipboardData: { getData: () => "654 321" } });
    expect(onVolledig).toHaveBeenCalledWith("654321");
  });

  it("gaat niet door als het veld is uitgeschakeld", () => {
    const onVolledig = vi.fn();
    render(<CodeTest onVolledig={onVolledig} uit />);
    expect(onVolledig).not.toHaveBeenCalled();
    expect(alleenCijfers("12-34 56 78", 6)).toBe("123456");
  });
});
