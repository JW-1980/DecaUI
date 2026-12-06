import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Stapper } from "./Stapper";

describe("Stapper", () => {
  it("markeert de actieve stap en houdt een nog niet bezochte stap gesloten", () => {
    const onKies = vi.fn();
    render(
      <Stapper
        stappen={["Een", "Twee", "Drie"]}
        huidig={2}
        label="Stappen"
        onKies={onKies}
      />,
    );

    expect(screen.getByRole("navigation", { name: "Stappen" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "2. Twee, huidige stap" })).toHaveAttribute(
      "aria-current",
      "step",
    );
    const toekomst = screen.getByRole("button", { name: "3. Drie, nog niet afgerond" });
    expect(toekomst).toBeDisabled();
    fireEvent.click(toekomst);
    expect(onKies).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: "1. Een, afgerond" }));
    expect(onKies).toHaveBeenCalledWith(1);
  });

  it("noemt de actieve stap niet afgerond, ook niet als hij in de afgeronde lijst staat", () => {
    render(
      <Stapper
        stappen={["Een", "Twee", "Drie"]}
        huidig={2}
        label="Stappen"
        afgerond={[1, 2]}
      />,
    );

    expect(screen.getByText("(huidige stap)")).toHaveClass("sr-only");
    expect(screen.queryByText("(afgerond)")).toHaveTextContent("(afgerond)");
    expect(screen.getByText("Een")).toBeInTheDocument();
  });

  it("toont een afgeronde stap met een vinkje en het woord Afgerond voor een schermlezer", () => {
    render(
      <Stapper
        stappen={["Een", "Twee", "Drie"]}
        huidig={2}
        label="Stappen"
        afgerond={[1]}
      />,
    );

    expect(screen.getByText("(afgerond)")).toHaveClass("sr-only");
    expect(screen.getByText("Een")).toBeInTheDocument();
  });
});
