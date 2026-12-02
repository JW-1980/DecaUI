import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Aftelling, formatAftelling } from "./Aftelling";
import { controleerToegankelijkheid } from "../test/axe";

const START = new Date("2026-11-30T12:00:00Z");

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(START);
});
afterEach(() => {
  vi.useRealTimers();
});

const over = (ms: number) => new Date(START.getTime() + ms);
const tik = (ms: number) => act(() => vi.advanceTimersByTime(ms));
const status = () => screen.getByRole("status");
const balkwaarde = () => Number(screen.getByRole("progressbar").getAttribute("aria-valuenow"));

describe("formatAftelling", () => {
  it("toont mm:ss en rondt omhoog zodat 00:00 pas bij verlopen komt", () => {
    expect(formatAftelling(872_000)).toBe("14:32");
    expect(formatAftelling(59_100)).toBe("01:00");
    expect(formatAftelling(0)).toBe("00:00");
    expect(formatAftelling(-5000)).toBe("00:00");
    expect(formatAftelling(6_000_000)).toBe("100:00");
  });
});

describe("Aftelling", () => {
  it("toont Nog mm:ss geldig en telt af", () => {
    render(<Aftelling tot={over(872_000)} />);
    expect(screen.getByText("Nog 14:32 geldig")).toBeInTheDocument();
    tik(5000);
    expect(screen.getByText("Nog 14:27 geldig")).toBeInTheDocument();
  });

  it("laat een aflopende balk zien van 100% naar 0%", () => {
    render(<Aftelling tot={over(100_000)} label="Geldigheid" />);
    expect(screen.getByRole("progressbar", { name: "Geldigheid" })).toBeInTheDocument();
    expect(balkwaarde()).toBeCloseTo(100, 0);
    tik(50_000);
    expect(balkwaarde()).toBeCloseTo(50, 0);
    tik(50_000);
    expect(balkwaarde()).toBe(0);
  });

  it("gebruikt `duur` voor de lengte van de balk als de volle duur langer was", () => {
    render(<Aftelling tot={over(30_000)} duur={60_000} />);
    expect(balkwaarde()).toBeCloseTo(50, 0);
  });

  it("roept onVerlopen precies één keer aan, na afloop", () => {
    const onVerlopen = vi.fn();
    render(<Aftelling tot={over(3000)} onVerlopen={onVerlopen} />);
    tik(2000);
    expect(onVerlopen).not.toHaveBeenCalled();
    tik(1000);
    expect(onVerlopen).toHaveBeenCalledTimes(1);
    tik(10_000);
    expect(onVerlopen).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Niet meer geldig")).toBeInTheDocument();
  });

  it("meldt een tijd die al voorbij is bij het tonen meteen als verlopen", () => {
    const onVerlopen = vi.fn();
    render(<Aftelling tot={over(-1000)} onVerlopen={onVerlopen} />);
    tik(10);
    expect(onVerlopen).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Niet meer geldig")).toBeInTheDocument();
  });

  it("begint opnieuw bij een nieuwe eindtijd en meldt dan weer één keer", () => {
    const onVerlopen = vi.fn();
    const { rerender } = render(<Aftelling tot={over(2000)} onVerlopen={onVerlopen} />);
    tik(3000);
    expect(onVerlopen).toHaveBeenCalledTimes(1);
    rerender(<Aftelling tot={over(103_000)} onVerlopen={onVerlopen} />);
    tik(10);
    expect(screen.getByText(/^Nog 01:\d\d geldig$/)).toBeInTheDocument();
    expect(balkwaarde()).toBeGreaterThan(90);
    tik(100_000);
    expect(onVerlopen).toHaveBeenCalledTimes(2);
  });

  it("stopt met tikken na verlopen en bij verwijderen (geen lekkende timer)", () => {
    render(<Aftelling tot={over(2000)} />);
    tik(3000);
    expect(vi.getTimerCount()).toBe(0);
    const tweede = render(<Aftelling tot={over(60_000)} />);
    expect(vi.getTimerCount()).toBeGreaterThan(0);
    tweede.unmount();
    expect(vi.getTimerCount()).toBe(0);
  });

  it("meldt niet elke seconde aan een schermlezer: alleen bij één minuut en bij verlopen", () => {
    render(<Aftelling tot={over(120_000)} />);
    const meldingen: string[] = [];
    const lees = () => {
      const tekst = status().textContent ?? "";
      if (meldingen[meldingen.length - 1] !== tekst) meldingen.push(tekst);
    };
    lees();
    for (let s = 0; s < 125; s += 1) {
      tik(1000);
      lees();
    }
    expect(meldingen).toEqual(["", "Nog 1 minuut geldig.", "Niet meer geldig."]);
    expect(status()).toHaveAttribute("aria-live", "polite");
  });

  it("de zichtbare tijd staat niet in de leesboom, zodat hij niet elke seconde wordt voorgelezen", () => {
    render(<Aftelling tot={over(872_000)} />);
    expect(screen.getByText("Nog 14:32 geldig").closest("[aria-hidden='true']")).not.toBeNull();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuetext", "Nog 14:32 geldig");
  });
});

describe("Aftelling en toegankelijkheid", () => {
  it("is toegankelijk, ook na verlopen", async () => {
    // axe gebruikt zelf timers; die moeten echt zijn.
    vi.useRealTimers();
    const { container, rerender } = render(<Aftelling tot={new Date(Date.now() + 600_000)} />);
    expect(await controleerToegankelijkheid(container)).toEqual([]);
    rerender(<Aftelling tot={new Date(Date.now() - 1000)} />);
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });
});
