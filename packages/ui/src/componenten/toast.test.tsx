import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type React from "react";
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
    expect(screen.getByText(/Ongedaan maken kan maar even\. Druk op Ctrl\+Z om ongedaan te maken/)).toBeInTheDocument();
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

  describe("Ctrl+Z en Ctrl+Y (UNDO-SNELTOETS-1)", () => {
    function opzet(extra?: React.ReactNode) {
      const ongedaan = vi.fn();
      const opnieuw = vi.fn();
      render(
        <ToastHouder>
          <Melder2 opties={[{ toon: "succes", titel: "Boeking verwijderd", ongedaan, opnieuw }]} />
          <input aria-label="Omschrijving" />
          {extra}
        </ToastHouder>,
      );
      fireEvent.click(screen.getByRole("button", { name: "Melding 1" }));
      return { ongedaan, opnieuw };
    }

    it("maakt buiten een veld de nieuwste handeling ongedaan, meldt dat en doet haar met Ctrl+Y opnieuw", async () => {
      const gebruiker = userEvent.setup();
      const { ongedaan, opnieuw } = opzet();
      await gebruiker.keyboard("{Control>}z{/Control}");
      expect(ongedaan).toHaveBeenCalledTimes(1);
      expect(screen.queryByRole("button", { name: "Ongedaan maken" })).toBeNull();
      const melding = screen.getByText("Ongedaan gemaakt: Boeking verwijderd").closest("[role='status']");
      expect(melding).not.toBeNull();
      expect(screen.getByRole("button", { name: "Opnieuw doen" })).toBeInTheDocument();
      // Nog eens Ctrl+Z: er is niets meer ongedaan te maken, geen fout en geen tweede aanroep.
      await gebruiker.keyboard("{Control>}z{/Control}");
      expect(ongedaan).toHaveBeenCalledTimes(1);
      await gebruiker.keyboard("{Control>}y{/Control}");
      expect(opnieuw).toHaveBeenCalledTimes(1);
      expect(screen.getByText("Opnieuw gedaan: Boeking verwijderd")).toBeInTheDocument();
      await gebruiker.keyboard("{Control>}y{/Control}");
      expect(opnieuw).toHaveBeenCalledTimes(1);
    });

    it("werkt met Cmd+Z en Cmd+Shift+Z, en Ctrl+Shift+Z doet ook opnieuw", async () => {
      const gebruiker = userEvent.setup();
      const { ongedaan, opnieuw } = opzet();
      await gebruiker.keyboard("{Meta>}z{/Meta}");
      expect(ongedaan).toHaveBeenCalledTimes(1);
      await gebruiker.keyboard("{Meta>}{Shift>}z{/Shift}{/Meta}");
      expect(opnieuw).toHaveBeenCalledTimes(1);
      cleanup();
      const tweede = opzet();
      await gebruiker.keyboard("{Control>}z{/Control}");
      await gebruiker.keyboard("{Control>}{Shift>}z{/Shift}{/Control}");
      expect(tweede.opnieuw).toHaveBeenCalledTimes(1);
    });

    it("laat Ctrl+Z in een invoerveld aan het veld", async () => {
      const gebruiker = userEvent.setup();
      const { ongedaan } = opzet();
      await gebruiker.click(screen.getByRole("textbox", { name: "Omschrijving" }));
      await gebruiker.keyboard("{Control>}z{/Control}");
      expect(ongedaan).not.toHaveBeenCalled();
      expect(screen.getByRole("button", { name: "Ongedaan maken" })).toBeInTheDocument();
    });

    it("doet niets binnen een open dialoog", async () => {
      const gebruiker = userEvent.setup();
      const { ongedaan } = opzet(
        <div role="dialog" aria-modal="true" aria-label="Dialoog">
          <button type="button">In dialoog</button>
        </div>,
      );
      screen.getByRole("button", { name: "In dialoog" }).focus();
      await gebruiker.keyboard("{Control>}z{/Control}");
      expect(ongedaan).not.toHaveBeenCalled();
    });

    it("geeft voorrang aan een eerdere handler die de toets al afhandelt", () => {
      const { ongedaan } = opzet();
      const vang = (e: KeyboardEvent) => e.preventDefault();
      document.addEventListener("keydown", vang);
      fireEvent.keyDown(document.body, { key: "z", ctrlKey: true });
      document.removeEventListener("keydown", vang);
      expect(ongedaan).not.toHaveBeenCalled();
    });

    it("geeft zonder iets ongedaan te maken geen fout", async () => {
      const gebruiker = userEvent.setup();
      render(<ToastHouder><p>Leeg</p></ToastHouder>);
      await gebruiker.keyboard("{Control>}z{/Control}{Control>}y{/Control}");
      expect(screen.queryByRole("status")).toBeNull();
    });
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
