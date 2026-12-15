import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Kaart } from "./Kaart";
import { Knop } from "./Knop";
import { PodiumKaartPagina } from "./PodiumKaartPagina";
import { controleerToegankelijkheid } from "../test/axe";

describe("PodiumKaartPagina", () => {
  it("rendert zwevende merkbalk, gecentreerd podium en statusstrook en slaagt voor toegankelijkheid", async () => {
    const { container } = render(
      <PodiumKaartPagina
        merkNaam="Boekhouder 360"
        ondertitel="Boekhouden op uw eigen computer"
        balkActies={<Knop variant="secundair">Inloggen</Knop>}
        statusLinks={<span>Versleuteld op dit apparaat</span>}
        statusRechts={<span>Privacy gewaarborgd</span>}
      >
        <h1>Hoe wilt u Boekhouder 360 gebruiken?</h1>
        <Kaart titel="Alleen op deze computer">
          <p>Uw administratie staat in een versleuteld bestand.</p>
        </Kaart>
      </PodiumKaartPagina>,
    );

    expect(container.querySelector('[data-weergave="pagina"][data-podium-kaart]')).not.toBeNull();
    expect(container.querySelector('[data-weergave="balk"]')).not.toBeNull();
    expect(container.querySelector('main[data-weergave="podium"]')).not.toBeNull();
    expect(container.querySelector('footer[data-weergave="statusbalk"]')).not.toBeNull();
    expect(screen.getByText("Boekhouder 360")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Inloggen" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: "Hoe wilt u Boekhouder 360 gebruiken?" })).toBeInTheDocument();
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });
});
