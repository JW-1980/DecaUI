import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Knop, ToastHouder, useToast } from "../index";

function Toon({ toon = "succes" as const, sleutel }: { toon?: "succes" | "info" | "aandacht" | "kritiek"; sleutel?: string }) {
  const { toon: meld } = useToast();
  return (
    <Knop
      onClick={() =>
        meld({
          toon,
          titel: "Factuur opgeslagen",
          tekst: "Concept 2026-0151",
          sleutel,
          ...(toon === "succes" || toon === "info" ? {} : { duur: 0 }),
        })
      }
    >
      Toon
    </Knop>
  );
}

describe("ToastHouder", () => {
  afterEach(() => vi.useRealTimers());

  it("toont een succesmelding, aankondigt haar en sluit na de duur", () => {
    vi.useFakeTimers();
    render(
      <ToastHouder>
        <Toon />
      </ToastHouder>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Toon" }));
    expect(screen.getByRole("status")).toHaveTextContent("Factuur opgeslagen");
    act(() => vi.advanceTimersByTime(5000));
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  it("laat aandacht en kritiek staan tot sluiten", () => {
    vi.useFakeTimers();
    render(
      <ToastHouder>
        <Toon toon="kritiek" />
      </ToastHouder>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Toon" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Factuur opgeslagen");
    act(() => vi.advanceTimersByTime(60_000));
    expect(screen.getByRole("alert")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Melding sluiten/ }));
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("voegt herhalingen met dezelfde sleutel samen", () => {
    render(
      <ToastHouder>
        <Toon sleutel="opgeslagen" />
      </ToastHouder>,
    );
    const knop = screen.getByRole("button", { name: "Toon" });
    fireEvent.click(knop);
    fireEvent.click(knop);
    expect(screen.getAllByRole("status")).toHaveLength(1);
    expect(screen.getByText("× 2")).toBeInTheDocument();
  });

  it("sluit met Escape zonder de focus te stelen", () => {
    render(
      <ToastHouder>
        <Toon toon="kritiek" />
      </ToastHouder>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Toon" }));
    const alert = screen.getByRole("alert");
    fireEvent.keyDown(alert, { key: "Escape" });
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
});

type Opties = Parameters<ReturnType<typeof useToast>["toon"]>[0];

function Melder2({ opties }: { opties: Opties[] }) {
  const { toon } = useToast();
  return (
    <>
      {opties.map((o, i) => (
        <Knop key={i} onClick={() => toon(o)}>{`Melding ${i + 1}`}</Knop>
      ))}
    </>
  );
}

describe("ToastHouder: timers, ongedaan en toetsenbord", () => {
  afterEach(() => vi.useRealTimers());

  it("pauzeert per bron zonder dubbel aftrekken en hervat met één timer, precies op tijd", () => {
    vi.useFakeTimers();
    render(
      <ToastHouder>
        <Melder2 opties={[{ toon: "succes", titel: "Opgeslagen", duur: 5000 }]} />
      </ToastHouder>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Melding 1" }));
    act(() => vi.advanceTimersByTime(2000));
    const toast = screen.getByRole("status");
    fireEvent.mouseEnter(toast);
    fireEvent.mouseEnter(toast);
    fireEvent.focus(toast);
    act(() => vi.advanceTimersByTime(60_000));
    expect(screen.getByRole("status")).toBeInTheDocument();
    fireEvent.mouseLeave(toast);
    act(() => vi.advanceTimersByTime(60_000));
    expect(screen.getByRole("status")).toBeInTheDocument();
    fireEvent.blur(toast);
    fireEvent.mouseLeave(toast);
    expect(vi.getTimerCount()).toBe(1);
    act(() => vi.advanceTimersByTime(2999));
    expect(screen.getByRole("status")).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(1));
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  it("geeft een toast met ongedaan minstens 10 s en een tekst voor schermlezers", () => {
    vi.useFakeTimers();
    render(
      <ToastHouder>
        <Melder2 opties={[{ toon: "succes", titel: "Boeking verwijderd", ongedaan: vi.fn(), duur: 3000 }]} />
      </ToastHouder>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Melding 1" }));
    expect(screen.getByText(/Ongedaan maken kan maar even\. Druk op F6/)).toBeInTheDocument();
    expect(document.querySelector("[data-resttijd]")).toHaveTextContent("nog 10 s");
    act(() => vi.advanceTimersByTime(9999));
    expect(screen.getByText("Boeking verwijderd")).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(1));
    expect(screen.queryByText("Boeking verwijderd")).toBeNull();
  });

  it("verdringt een toast met ongedaan nooit en pauzeert hem zolang hij achter ligt", () => {
    vi.useFakeTimers();
    render(
      <ToastHouder max={1}>
        <Melder2 opties={[{ toon: "succes", titel: "Boeking verwijderd", ongedaan: vi.fn() }, { toon: "info", titel: "Tweede" }]} />
      </ToastHouder>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Melding 1" }));
    fireEvent.click(screen.getByRole("button", { name: "Melding 2" }));
    act(() => vi.advanceTimersByTime(4999));
    expect(screen.getByText("Boeking verwijderd")).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(1));
    expect(screen.queryByText("Tweede")).toBeNull();
    // Achter lag hij stil; nu vooraan loopt de volle 10 s.
    act(() => vi.advanceTimersByTime(9999));
    expect(screen.getByText("Boeking verwijderd")).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(1));
    expect(screen.queryByText("Boeking verwijderd")).toBeNull();
  });

  it("brengt de focus met F6 naar de nieuwste melding en met F6 terug", () => {
    render(
      <ToastHouder>
        <Melder2 opties={[{ toon: "succes", titel: "Boeking verwijderd", ongedaan: vi.fn() }]} />
      </ToastHouder>,
    );
    const knop = screen.getByRole("button", { name: "Melding 1" });
    knop.focus();
    fireEvent.click(knop);
    expect(document.activeElement).toBe(knop);
    fireEvent.keyDown(window, { key: "F6" });
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Ongedaan maken" }));
    fireEvent.keyDown(window, { key: "F6" });
    expect(document.activeElement).toBe(knop);
  });

  it("houdt bij uitwaaieren dezelfde kaarten, de focus op de stapelknop en geen dubbele live-regio", () => {
    render(
      <ToastHouder>
        <Melder2 opties={[{ toon: "succes", titel: "Een" }, { toon: "info", titel: "Twee" }]} />
      </ToastHouder>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Melding 1" }));
    fireEvent.click(screen.getByRole("button", { name: "Melding 2" }));
    const kaartVoor = screen.getByText("Een").closest("[data-diepte]");
    const stapelknop = screen.getByRole("button", { name: "Alle meldingen tonen (2)" });
    stapelknop.focus();
    fireEvent.click(stapelknop);
    expect(stapelknop).toHaveAttribute("aria-expanded", "true");
    expect(stapelknop).toHaveTextContent("Meldingen inklappen");
    expect(document.activeElement).toBe(stapelknop);
    expect(screen.getByText("Een").closest("[data-diepte]")).toBe(kaartVoor);
    expect(document.querySelector("[aria-live]")).toBeNull();
  });
});
