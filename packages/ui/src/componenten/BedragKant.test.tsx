import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Bedrag } from "./Bedrag";

describe("Bedrag met kant (PODIUMNEXT-1)", () => {
  it("toont D en voor schermlezers 'debet' bij een debetbedrag", () => {
    const { container } = render(<Bedrag waarde="12.50" variant="tabel" kant="debet" />);
    const el = container.querySelector("[data-kant='debet']");
    expect(el?.querySelector("[data-kant-teken]")?.textContent).toBe("D");
    expect(el?.textContent).toContain("debet");
  });
  it("toont C en 'credit' bij een creditbedrag", () => {
    const { container } = render(<Bedrag waarde="12.50" variant="tabel" kant="credit" />);
    expect(container.querySelector("[data-kant-teken]")?.textContent).toBe("C");
    expect(container.textContent).toContain("credit");
  });
  it("zonder kant geen markering", () => {
    const { container } = render(<Bedrag waarde="12.50" variant="tabel" />);
    expect(container.querySelector("[data-kant-teken]")).toBeNull();
  });
});
