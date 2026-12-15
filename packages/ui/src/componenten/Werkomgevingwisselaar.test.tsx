import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ImmersieProvider, immersieRolVoor, standaardImmersieVariant } from "../animaties/immersie";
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

  describe("immersief (IMMERSIEF-WISSELAAR-1)", () => {
    const css = readFileSync(resolve(__dirname, "../animaties.css"), "utf8");

    it("de standaard uit keuze.json is werkomgevingwisselaar·1 met een functionele rol", () => {
      expect(standaardImmersieVariant("werkomgevingwisselaar")).toBe("werkomgevingwisselaar·1");
      expect(immersieRolVoor("werkomgevingwisselaar·1")).toBe("functioneel");
      // De lichtvlek die de aanwijzer volgt (·8) is decoratief en nooit de standaard.
      expect(immersieRolVoor("werkomgevingwisselaar·8")).toBe("decoratief");
    });

    it("de wisselbare knop draagt zonder opt-in de standaardvariant, de rol en de pijlhaak", () => {
      render(<Werkomgevingwisselaar naam="Kantoor A" kanWisselen onWissel={() => {}} />);
      const knop = screen.getByRole("button");
      expect(knop).toHaveAttribute("data-immersief", "werkomgevingwisselaar·1");
      expect(knop).toHaveAttribute("data-im-rol", "functioneel");
      expect(knop.querySelector("[data-wissel-pijl]")).not.toBeNull();
    });

    it("immersief={false} laat de knop statisch", () => {
      render(<Werkomgevingwisselaar naam="Kantoor A" kanWisselen onWissel={() => {}} immersief={false} />);
      const knop = screen.getByRole("button");
      expect(knop).not.toHaveAttribute("data-immersief");
      expect(knop).not.toHaveAttribute("data-im-rol");
    });

    it("een schermkeuze of expliciete code wint van de standaard", () => {
      const { unmount } = render(
        <ImmersieProvider scherm="proef" keuzes={{ werkomgevingwisselaar: "werkomgevingwisselaar·2" }}>
          <Werkomgevingwisselaar naam="Kantoor A" kanWisselen onWissel={() => {}} />
        </ImmersieProvider>,
      );
      expect(screen.getByRole("button")).toHaveAttribute("data-immersief", "werkomgevingwisselaar·2");
      unmount();
      render(<Werkomgevingwisselaar naam="Kantoor A" kanWisselen onWissel={() => {}} immersief="werkomgevingwisselaar·5" />);
      expect(screen.getByRole("button")).toHaveAttribute("data-im-rol", "ondersteunend");
    });

    it("laden en één werkomgeving hebben geen effect (geen knop)", () => {
      const { container } = render(
        <div>
          <Werkomgevingwisselaar naam={null} kanWisselen />
          <Werkomgevingwisselaar naam="Kantoor A" kanWisselen={false} />
        </div>,
      );
      expect(container.querySelector("[data-immersief]")).toBeNull();
      expect(container.querySelector("[data-im-rol]")).toBeNull();
    });

    it("de CSS van ·1 animeert alleen transform in --anim-snel (pijl 2 px, indrukken 1 px), kleuren wisselen direct en Animaties uit zet indrukken terug", () => {
      const blok = css.slice(css.indexOf('button[data-immersief="werkomgevingwisselaar·1"],'), css.indexOf("IMMERSIEF-STANDAARD-2: accent"));
      expect(blok).toContain("translateY(2px)");
      expect(blok).toContain("translateY(1px)");
      expect(blok).toContain(":not(:disabled)");
      expect(blok).not.toMatch(/infinite|animation:|\d+ms/);
      const overgangen = [...blok.matchAll(/transition:\s*([^;]+);/g)].map((m) => (m[1] ?? "").trim());
      expect(overgangen).toEqual(["transform var(--anim-snel) var(--anim-uit)"]);
      expect(css).toMatch(/html\.animaties-uit button\[data-immersief="werkomgevingwisselaar·1"\]:active \{\s*transform: none;/);
    });

    it("uitgeschakeld zijn pictogram, label, naam en pijl gedempt en reageert het vlak niet op aanwijzen", () => {
      render(<Werkomgevingwisselaar naam="Kantoor A" kanWisselen uitgeschakeld onWissel={() => {}} />);
      const knop = screen.getByRole("button");
      expect(knop.className).toMatch(/(^| )group( |$)/);
      expect(knop.className).toContain("enabled:hover:bg-surface-container-low");
      expect(knop.className).not.toMatch(/(^| )hover:bg-/);
      const gedempt = [knop.querySelector("svg:first-child"), screen.getByText("Werkomgeving:"), screen.getByText("Kantoor A"), knop.querySelector("[data-wissel-pijl]")];
      for (const el of gedempt) expect(el?.getAttribute("class") ?? "").toContain("group-disabled:text-on-disabled");
    });

    it("uitgeschakeld dempt het rollabel met CSS en houdt de gekozen toon", () => {
      render(<Werkomgevingwisselaar naam="Kantoor A" rol="Eigenaar" rolToon="info" kanWisselen uitgeschakeld onWissel={() => {}} />);
      const label = screen.getByText("Eigenaar").closest("[data-statuslabel]") as HTMLElement;
      // De toon blijft info (pictogram in de infokleur); het dempen komt van de omhullende span.
      expect(label.querySelector("span")?.getAttribute("class") ?? "").toContain("text-status-info-tekst");
      const omhulsel = label.parentElement?.getAttribute("class") ?? "";
      expect(omhulsel).toContain("group-disabled:[&_[data-statuslabel]]:text-on-disabled");
      expect(omhulsel).toContain("group-disabled:[&_[data-statuslabel]>span]:text-on-disabled");
    });

    it("aan- en uitzetten speelt geen Statuswissel; een andere rol wel", () => {
      const animeer = vi.fn(() => ({ finished: Promise.resolve(), cancel: () => {} }));
      const oud = HTMLElement.prototype.animate;
      HTMLElement.prototype.animate = animeer as unknown as typeof HTMLElement.prototype.animate;
      try {
        const props = { naam: "Kantoor A", rolToon: "info" as const, kanWisselen: true, onWissel: () => {} };
        const { rerender } = render(<Werkomgevingwisselaar {...props} rol="Eigenaar" />);
        act(() => rerender(<Werkomgevingwisselaar {...props} rol="Eigenaar" uitgeschakeld />));
        act(() => rerender(<Werkomgevingwisselaar {...props} rol="Eigenaar" />));
        expect(animeer).not.toHaveBeenCalled();
        act(() => rerender(<Werkomgevingwisselaar {...props} rol="Adviseur" />));
        expect(animeer).toHaveBeenCalledTimes(1);
      } finally {
        HTMLElement.prototype.animate = oud;
      }
    });
  });
});
