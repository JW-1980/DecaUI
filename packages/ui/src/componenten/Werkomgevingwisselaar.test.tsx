import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Werkomgevingwisselaar } from "./Werkomgevingwisselaar";

describe("Werkomgevingwisselaar (MK-2)", () => {
  it("toont tijdens laden geen knop maar een status met aria-busy", () => {
    const { container } = render(<Werkomgevingwisselaar naam={null} kanWisselen />);
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getByRole("status")).toHaveTextContent("Werkomgeving laden…");
    expect(container.querySelector("[data-toestand='laden']")).toHaveAttribute("aria-busy", "true");
  });

  it("toont bij één werkomgeving alleen de naam, zonder knop", () => {
    render(<Werkomgevingwisselaar naam="Kantoor A" rol="Eigenaar" kanWisselen={false} onWissel={() => {}} />);
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getByText("Kantoor A")).toBeInTheDocument();
    expect(screen.getByText("Eigenaar")).toBeInTheDocument();
  });

  it("is wisselbaar met een toegankelijke naam en roept onWissel aan", () => {
    const onWissel = vi.fn();
    render(<Werkomgevingwisselaar naam="Kantoor A" rol="Accountant" kanWisselen onWissel={onWissel} />);
    const knop = screen.getByRole("button", { name: "Werkomgeving: Kantoor A. Wisselen" });
    expect(knop).toHaveAttribute("aria-haspopup", "dialog");
    expect(knop).toHaveAccessibleDescription("Accountant");
    fireEvent.click(knop);
    expect(onWissel).toHaveBeenCalledTimes(1);
    expect(knop.className).toContain("min-h-11");
  });

  it("roept onWissel niet aan als hij uitgeschakeld is", () => {
    const onWissel = vi.fn();
    render(<Werkomgevingwisselaar naam="Kantoor A" kanWisselen uitgeschakeld onWissel={onWissel} />);
    const knop = screen.getByRole("button");
    expect(knop).toBeDisabled();
    fireEvent.click(knop);
    expect(onWissel).not.toHaveBeenCalled();
  });

  it("gebruikt alleen tokenklassen, geen vaste kleuren (ook onder Podium)", () => {
    render(<Werkomgevingwisselaar naam="Kantoor A" kanWisselen onWissel={() => {}} />);
    expect(screen.getByRole("button").className).not.toMatch(/#[0-9a-f]{3,6}|rgb\(|bg-(white|black|gray|slate)/i);
  });
});
