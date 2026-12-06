import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Aantal, Percentage } from "../index";

describe("Aantal", () => {
  it("groepeert duizendtallen en gebruikt een komma", () => {
    render(<Aantal waarde="1234.5" />);
    expect(screen.getByText("1.234,5")).toBeInTheDocument();
  });

  it("rondt nooit af", () => {
    render(<Aantal waarde="1.2345" decimalen={2} />);
    expect(screen.getByText("1,2345")).toBeInTheDocument();
  });

  it("toont een streepje bij een ongeldige waarde", () => {
    render(<Aantal waarde="geen getal" />);
    expect(screen.getByText("—")).toBeInTheDocument();
  });
});

describe("Percentage", () => {
  it("toont een komma en een procentteken", () => {
    render(<Percentage waarde="1.5" />);
    expect(screen.getByText("1,5%")).toBeInTheDocument();
  });

  it("groepeert duizendtallen", () => {
    render(<Percentage waarde="1234.5" />);
    expect(screen.getByText("1.234,5%")).toBeInTheDocument();
  });
});
