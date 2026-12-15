import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ValidatieOverzicht } from "./ValidatieOverzicht";

afterEach(cleanup);

describe("ValidatieOverzicht", () => {
  it("rendert niets wanneer er geen validatiepunten zijn", () => {
    const { container } = render(
      <ValidatieOverzicht
        titel="0 controlepunten"
        punten={[]}
        onGaNaar={vi.fn()}
        gaNaarLabel="Ga naar tab"
      />,
    );
    expect(container).toBeEmptyDOMElement();
  });

  it("groepeert meldingen per doelId en roept onGaNaar aan bij klik", () => {
    const onGaNaar = vi.fn();
    render(
      <ValidatieOverzicht
        titel="3 controlepunten blokkeren opslaan"
        punten={[
          { doelId: "brief", doelLabel: "Brief", bericht: "Afzender ontbreekt" },
          { doelId: "brief", doelLabel: "Brief", bericht: "Dagtekening ontbreekt" },
          { doelId: "loonstrook", doelLabel: "Loonstrook", bericht: "Brutoloon is verplicht" },
        ]}
        onGaNaar={onGaNaar}
        gaNaarLabel="Ga naar tab"
      />,
    );

    expect(screen.getByRole("region", { name: "3 controlepunten blokkeren opslaan" })).toBeInTheDocument();
    expect(screen.getByText("Afzender ontbreekt")).toBeInTheDocument();
    expect(screen.getByText("Dagtekening ontbreekt")).toBeInTheDocument();
    expect(screen.getByText("Brutoloon is verplicht")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Ga naar tab: Brief" }));
    expect(onGaNaar).toHaveBeenCalledWith("brief");

    fireEvent.click(screen.getByRole("button", { name: "Ga naar tab: Loonstrook" }));
    expect(onGaNaar).toHaveBeenCalledWith("loonstrook");
  });
});
