import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { IBAN_FOUTTEKSTEN, IbanVeld, IbanWeergave, ibanFout } from "./IbanVeld";

function Beheerd({ begin = "" }: { begin?: string }) {
  const [waarde, setWaarde] = useState(begin);
  return (
    <>
      <IbanVeld label="IBAN" waarde={waarde} onWaarde={setWaarde} fout={waarde ? ibanFout(waarde) : null} />
      <output data-testid="waarde">{waarde}</output>
    </>
  );
}

describe("ibanFout", () => {
  it("geeft null bij een geldig IBAN, ook met spaties en kleine letters", () => {
    expect(ibanFout("NL91 ABNA 0417 1643 00")).toBeNull();
    expect(ibanFout("nl91abna0417164300")).toBeNull();
  });

  it("geeft per reden de Nederlandse tekst", () => {
    expect(ibanFout("")).toBe(IBAN_FOUTTEKSTEN.leeg);
    expect(ibanFout("NL91")).toBe(IBAN_FOUTTEKSTEN.lengte);
    expect(ibanFout("1291ABNA0417164300")).toBe(IBAN_FOUTTEKSTEN.land);
    expect(ibanFout("NLA1ABNA0417164300")).toBe(IBAN_FOUTTEKSTEN.controle);
    expect(ibanFout("NL91ABNA041716430!")).toBe(IBAN_FOUTTEKSTEN.tekens);
    expect(ibanFout("NL91ABNA04171643001")).toBe(IBAN_FOUTTEKSTEN.landlengte);
    expect(ibanFout("NL92ABNA0417164300")).toBe(IBAN_FOUTTEKSTEN.controlecijfers);
  });

  it("gebruikt de teksten van de aanroeper als die zijn gegeven", () => {
    const eigen = { ...IBAN_FOUTTEKSTEN, controlecijfers: "eigen tekst" };
    expect(ibanFout("NL92ABNA0417164300", eigen)).toBe("eigen tekst");
  });
});

describe("IbanVeld", () => {
  it("groepeert per vier tekens bij het verlaten van het veld en toont dan geen fout", async () => {
    const gebruiker = userEvent.setup();
    render(<Beheerd />);
    const veld = screen.getByLabelText("IBAN");
    await gebruiker.type(veld, "nl91abna0417164300");
    await gebruiker.tab();
    expect(screen.getByTestId("waarde")).toHaveTextContent("NL91 ABNA 0417 1643 00");
    expect(veld).toHaveValue("NL91 ABNA 0417 1643 00");
    expect(screen.queryByText(IBAN_FOUTTEKSTEN.controlecijfers)).toBeNull();
  });

  it("toont de fout die de aanroeper meegeeft bij een onjuist nummer", () => {
    render(<Beheerd begin="NL92ABNA0417164300" />);
    expect(screen.getByText(IBAN_FOUTTEKSTEN.controlecijfers)).toBeInTheDocument();
  });

  it("laat een leeg veld leeg bij het verlaten", async () => {
    const gebruiker = userEvent.setup();
    render(<Beheerd />);
    await gebruiker.click(screen.getByLabelText("IBAN"));
    await gebruiker.tab();
    expect(screen.getByTestId("waarde")).toHaveTextContent("");
  });
});

describe("IbanWeergave", () => {
  it("toont groepen van vier met harde spaties", () => {
    render(<IbanWeergave iban="nl91abna0417164300" data-testid="iban" />);
    expect(screen.getByTestId("iban").textContent).toBe("NL91 ABNA 0417 1643 00");
  });

  it("toont niets bij een leeg IBAN", () => {
    const { container } = render(<IbanWeergave iban="  " />);
    expect(container).toBeEmptyDOMElement();
  });
});
