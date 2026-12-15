import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { controleerToegankelijkheid } from "../test/axe";
import { Lijstregel } from "./Lijstregel";

describe("Lijstregel", () => {
  it("toont label en getal, zonder balk", () => {
    render(<Lijstregel label="Ongeboekte bankmutaties" getal={47} />);
    expect(screen.getByText("Ongeboekte bankmutaties")).toBeInTheDocument();
    expect(screen.getByText("47")).toBeInTheDocument();
    expect(screen.queryByRole("progressbar")).toBeNull();
  });

  it("toont een statuslabel in plaats van het getal", () => {
    render(<Lijstregel label="Btw-controle" badge={{ toon: "kritiek", tekst: "2 klanten" }} getal={9} />);
    expect(screen.getByText("2 klanten")).toBeInTheDocument();
    expect(screen.queryByText("9")).toBeNull();
  });

  it("toont een voortgangsbalk met naam en waarde", () => {
    render(<Lijstregel label="Bakkerij De Zon" subtekst="2025 · Beoordeling" voortgang={72} voortgangLabel="72% gereed" />);
    const balk = screen.getByRole("progressbar", { name: "72% gereed" });
    expect(balk).toHaveAttribute("aria-valuenow", "72");
    expect(screen.getByText("2025 · Beoordeling")).toBeInTheDocument();
  });

  it("is een li binnen een lijst en toegankelijk", async () => {
    const { container } = render(
      <ul>
        <Lijstregel element="li" label="Openstaand" getal={3} />
      </ul>,
    );
    expect(container.querySelector("li[data-lijstregel]")).not.toBeNull();
    await controleerToegankelijkheid(container);
  });

  it("toont de pijl alleen bij een doorklikbare regel", () => {
    const { container, rerender } = render(<Lijstregel label="Taak" href="#/x" pijl pictogram={<span>i</span>} />);
    expect(container.querySelector("[data-lijstregel-pijl]")).not.toBeNull();
    rerender(<Lijstregel label="Taak" pijl pictogram={<span>i</span>} />);
    expect(container.querySelector("[data-lijstregel-pijl]")).toBeNull();
  });

  it("zet de badge met pictogram ook onder de titel voor smalle schermen", () => {
    const { container } = render(<Lijstregel label="Taak" pictogram={<span>i</span>} badge={{ tekst: "Vandaag", toon: "kritiek" }} />);
    expect(container.querySelector("[data-badge-onder]")).not.toBeNull();
  });
});
