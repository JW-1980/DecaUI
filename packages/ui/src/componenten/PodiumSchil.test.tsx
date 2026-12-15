import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { PodiumSchil } from "./PodiumSchil";
import { controleerToegankelijkheid } from "../test/axe";

const ORIG_INNER_WIDTH = window.innerWidth;

function zetScherm(breedtePx: number, tekstgrootte?: "standaard" | "groot" | "groter" | "grootst") {
  act(() => {
    Object.defineProperty(window, "innerWidth", { configurable: true, writable: true, value: breedtePx });
    if (tekstgrootte) {
      document.documentElement.dataset.tekstgrootte = tekstgrootte;
    } else {
      delete document.documentElement.dataset.tekstgrootte;
    }
    window.dispatchEvent(new Event("resize"));
  });
}

afterEach(() => {
  zetScherm(ORIG_INNER_WIDTH);
});

describe("PodiumSchil", () => {
  it("rendert data-weergave pagina, balk, podium en statusbalk en slaagt voor toegankelijkheid", async () => {
    zetScherm(1024);
    const { container } = render(
      <PodiumSchil
        ondertitel="Gemeenschap"
        zijbalkLabel="Hub-navigatie"
        zijbalk={
          <ul>
            <li>
              <a href="#/kanalen">Kanalen</a>
            </li>
          </ul>
        }
        detailPaneel={<p>Detailinhoud</p>}
        detailLabel="Kanaaldetails"
        statusLinks={<span>Verbonden</span>}
      >
        <h1>Welkom op het podium</h1>
      </PodiumSchil>,
    );

    const pagina = container.querySelector('[data-weergave="pagina"]');
    expect(pagina).not.toBeNull();
    expect(pagina).toHaveAttribute("data-schaal-breedte", "breed");
    expect(container.querySelector('[data-weergave="balk"]')).not.toBeNull();
    expect(container.querySelector('[data-weergave="podium"]')).not.toBeNull();
    expect(container.querySelector('[data-weergave="statusbalk"]')).not.toBeNull();
    expect(screen.getByRole("navigation", { name: "Hub-navigatie" })).toBeInTheDocument();
    expect(screen.getByRole("complementary", { name: "Kanaaldetails" })).toHaveTextContent("Detailinhoud");
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });

  it("opent en sluit de uitschuiflade met focusval, Escape en inert bovenBalk op smalle schermen", async () => {
    zetScherm(390);
    const gebruiker = userEvent.setup();
    const { container } = render(
      <PodiumSchil
        bovenBalk={<div data-testid="boven-balk">Melding</div>}
        zijbalkLabel="Portaalmenu"
        zijbalk={
          <ul>
            <li>
              <a href="#/documenten">Documenten</a>
            </li>
            <li>
              <a href="#/profiel">Profiel</a>
            </li>
          </ul>
        }
      >
        <h1>Documenten</h1>
      </PodiumSchil>,
    );

    expect(container.querySelector('[data-weergave="pagina"]')).toHaveAttribute("data-schaal-breedte", "smal");

    const openKnop = screen.getByRole("button", { name: "Menu openen" });
    expect(openKnop).not.toHaveClass("hidden");
    expect(openKnop).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByTestId("menu-doek")).toBeNull();

    await gebruiker.click(openKnop);
    expect(openKnop).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByTestId("menu-doek")).toBeInTheDocument();
    const sluitKnop = screen.getByRole("button", { name: "Menu sluiten" });
    expect(sluitKnop).toHaveFocus();

    // bovenBalk is inert wanneer de lade open staat.
    expect(screen.getByTestId("boven-balk").closest("[inert]")).not.toBeNull();

    // Focusval: Tab op het laatste item springt terug naar de sluitknop; Shift+Tab op de sluitknop naar het laatste item.
    const laatsteLink = screen.getByRole("link", { name: "Profiel" });
    laatsteLink.focus();
    fireEvent.keyDown(laatsteLink, { key: "Tab" });
    expect(sluitKnop).toHaveFocus();

    fireEvent.keyDown(sluitKnop, { key: "Tab", shiftKey: true });
    expect(laatsteLink).toHaveFocus();

    // Ook met focus op de sluitknop (en tooltip actief) sluit Escape de lade direct dankzij laatEscapeBijFocusDoor.
    sluitKnop.focus();
    await gebruiker.keyboard("{Escape}");
    expect(screen.queryByTestId("menu-doek")).toBeNull();
    expect(openKnop).toHaveAttribute("aria-expanded", "false");
  });

  it("koppelt de zijbalk vast vanaf 48rem geschaalde breedte (768px–1023px bij 100%, mobiele lade bij 1024px–1151px op 150%)", () => {
    for (const breedte of [768, 820, 1023]) {
      zetScherm(breedte);
      const { container, unmount } = render(
        <PodiumSchil zijbalkLabel="Hoofdmenu" zijbalk={<a href="#/overzicht">Overzicht</a>}>
          <h1>Overzicht</h1>
        </PodiumSchil>,
      );
      expect(container.querySelector('[data-weergave="pagina"]')).toHaveAttribute("data-schaal-breedte", "middel");
      expect(screen.getByRole("button", { name: "Menu openen" })).toHaveClass("hidden");
      const nav = screen.getByRole("navigation", { name: "Hoofdmenu" });
      expect(nav).toHaveClass("static", "visible");
      unmount();
    }

    for (const breedte of [1024, 1151]) {
      zetScherm(breedte, "grootst");
      const { unmount } = render(
        <PodiumSchil zijbalkLabel="Hoofdmenu" zijbalk={<a href="#/overzicht">Overzicht</a>}>
          <h1>Overzicht</h1>
        </PodiumSchil>,
      );
      expect(screen.getByRole("button", { name: "Menu openen" })).not.toHaveClass("hidden");
      const nav = screen.getByRole("navigation", { name: "Hoofdmenu" });
      expect(nav).toHaveClass("fixed", "invisible");
      unmount();
    }

    zetScherm(1152, "grootst");
    const { unmount } = render(
      <PodiumSchil zijbalkLabel="Hoofdmenu" zijbalk={<a href="#/overzicht">Overzicht</a>}>
        <h1>Overzicht</h1>
      </PodiumSchil>,
    );
    expect(screen.getByRole("button", { name: "Menu openen" })).toHaveClass("hidden");
    expect(screen.getByRole("navigation", { name: "Hoofdmenu" })).toHaveClass("static", "visible");
    unmount();
  });
});
