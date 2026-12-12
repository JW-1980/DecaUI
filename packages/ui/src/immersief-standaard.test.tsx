import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AiToverknop } from "./componenten/AiToverknop";
import { Dialoog } from "./componenten/Dialoog";
import { Kaart } from "./componenten/Kaart";
import { Knop } from "./componenten/Knop";
import { LaadSkelet } from "./componenten/LaadSkelet";
import { Melding, Statuslabel } from "./componenten/Status";
import { Tabel, TabelCel, TabelKop } from "./componenten/Tabel";
import { Laden, LegeToestand } from "./componenten/Toestanden";
import { ImmersieProvider, immersieRolVoor } from "./animaties/immersie";

/**
 * IMMERSIEF-STANDAARD-1, partij 2: kaart, melding, statuslabel, toestanden, tabel en dialoog dragen zonder opt-in
 * hun standaardvariant uit `keuze.json`, `immersief={false}` laat ze statisch, en de CSS hoort bij de code.
 */
const css = readFileSync(resolve(__dirname, "animaties.css"), "utf8");
const tokens = readFileSync(resolve(__dirname, "tokens.css"), "utf8");

function proefTabel(immersief?: boolean) {
  return (
    <Tabel caption="Facturen" variant="tabel" immersief={immersief}>
      <thead>
        <tr>
          <TabelKop>Nummer</TabelKop>
          <TabelKop>Klant</TabelKop>
        </tr>
      </thead>
      <tbody>
        <tr>
          <TabelCel>F-1</TabelCel>
          <TabelCel>Jansen</TabelCel>
        </tr>
      </tbody>
    </Tabel>
  );
}

describe("IMMERSIEF-STANDAARD-1: standaardvarianten staan standaard aan", () => {
  it("geeft elk component van partij 2 zijn standaardcode en de rol van het effect", () => {
    const { container } = render(
      <div>
        <Kaart titel="Omzet" alsLink href="#/omzet">
          Inhoud
        </Kaart>
        <Melding toon="info" titel="Bijgewerkt" />
        <Statuslabel status="concept">Concept</Statuslabel>
        <LegeToestand icoon={null} titel="Nog geen facturen" />
        <LaadSkelet regels={2} />
        {proefTabel()}
      </div>,
    );
    expect(container.querySelector("[data-kaart]")).toHaveAttribute("data-immersief", "kaart·D1");
    expect(container.querySelector("[data-kaart]")).toHaveAttribute("data-im-rol", "ondersteunend");
    expect(container.querySelector("[data-melding]")).toHaveAttribute("data-immersief", "melding·8");
    expect(container.querySelector("[data-statuslabel]")).toHaveAttribute("data-immersief", "statuslabel·4");
    expect(container.querySelector("[data-lege-toestand]")).toHaveAttribute("data-immersief", "toestanden·4");
    expect(container.querySelector("[data-laden]")).toHaveAttribute("data-immersief", "toestanden·4");
    expect(container.querySelector("[data-laden]")).toHaveAttribute("data-im-rol", "bezig");
    expect(screen.getByRole("table")).toHaveAttribute("data-immersief", "tabel·4");
  });

  it("laat elk component statisch met immersief={false}, ook op een scherm met keuzes", () => {
    const { container } = render(
      <ImmersieProvider scherm="boekhouding/journaal" keuzes={{ kaart: "kaart·D1", tabel: "tabel·4" }}>
        <Kaart titel="Omzet" immersief={false}>
          Inhoud
        </Kaart>
        <Melding toon="info" titel="Bijgewerkt" immersief={false} />
        <Statuslabel status="concept" immersief={false}>
          Concept
        </Statuslabel>
        <LegeToestand icoon={null} titel="Leeg" immersief={false} />
        <Laden label="Laden" immersief={false} />
        {proefTabel(false)}
      </ImmersieProvider>,
    );
    for (const sel of ["[data-kaart]", "[data-melding]", "[data-statuslabel]", "[data-lege-toestand]", "[data-laden]", "table"]) {
      expect(container.querySelector(sel), sel).not.toHaveAttribute("data-immersief");
      expect(container.querySelector(sel), sel).not.toHaveAttribute("data-im-rol");
    }
  });

  it("geeft het gecentreerde venster dialoog·1 en laat het blad en zijpaneel op de familie", () => {
    const { rerender } = render(
      <Dialoog open onOpenChange={() => {}} titel="Venster">
        Inhoud
      </Dialoog>,
    );
    expect(screen.getByRole("dialog", { name: "Venster" })).toHaveAttribute("data-immersief", "dialoog·1");
    rerender(
      <Dialoog open onOpenChange={() => {}} titel="Paneel" variant="zijpaneel">
        Inhoud
      </Dialoog>,
    );
    expect(screen.getByRole("dialog", { name: "Paneel" })).toHaveAttribute("data-immersief", "overlay");
    rerender(
      <Dialoog open onOpenChange={() => {}} titel="Rustig" immersief={false}>
        Inhoud
      </Dialoog>,
    );
    expect(screen.getByRole("dialog", { name: "Rustig" })).not.toHaveAttribute("data-immersief");
  });

  it("speelt de Statuswissel pas bij een andere status, niet bij het eerste tonen", () => {
    const animeer = vi.fn(() => ({ finished: Promise.resolve(), cancel: () => {} }));
    const oud = HTMLElement.prototype.animate;
    HTMLElement.prototype.animate = animeer as unknown as typeof HTMLElement.prototype.animate;
    try {
      const { rerender } = render(<Statuslabel status="concept">Concept</Statuslabel>);
      expect(animeer).not.toHaveBeenCalled();
      act(() => rerender(<Statuslabel status="betaald">Betaald</Statuslabel>));
      expect(animeer).toHaveBeenCalledTimes(1);
      const [frames, opties] = animeer.mock.calls[0] as unknown as [Keyframe[], KeyframeAnimationOptions];
      expect(frames[0]).toMatchObject({ opacity: 0, transform: "translateY(5px)" });
      expect(opties.duration).toBe(400);
    } finally {
      HTMLElement.prototype.animate = oud;
    }
  });

  it("geeft Stil bijwerkend geen extra markering bij een andere uitkomst (alleen de kleurovergang)", () => {
    const animeer = vi.fn(() => ({ finished: Promise.resolve(), cancel: () => {} }));
    const oud = HTMLElement.prototype.animate;
    HTMLElement.prototype.animate = animeer as unknown as typeof HTMLElement.prototype.animate;
    try {
      const { rerender } = render(<Melding toon="aandacht" titel="Verschil" />);
      act(() => rerender(<Melding toon="succes" titel="In balans" />));
      expect(animeer).not.toHaveBeenCalled();
      act(() => rerender(<Melding toon="aandacht" titel="Verschil" immersief={false} />));
      expect(animeer).toHaveBeenCalledTimes(1);
    } finally {
      HTMLElement.prototype.animate = oud;
    }
  });

  it("heeft voor elke nieuwe standaardcode een CSS-regel, en de beweging alleen transform en opacity", () => {
    for (const code of ["kaart·D1", "melding·8", "statuslabel·4", "toestanden·4", "tabel·4", "dialoog·1"]) {
      expect(css, code).toContain(`[data-immersief="${code}"]`);
    }
    for (const naam of ["anim-toestand-in", "anim-dialoog-uit-knop"]) {
      const lichaam = css.match(new RegExp(`@keyframes ${naam}\\s*\\{(?:[^{}]*\\{[^}]*\\})+\\s*\\}`))?.[0] ?? "";
      const eigenschappen = [...lichaam.matchAll(/([a-z-]+)\s*:/g)].map((m) => m[1]);
      expect(eigenschappen.length).toBeGreaterThan(0);
      expect(eigenschappen.every((e) => e === "transform" || e === "opacity"), naam).toBe(true);
    }
  });

  it("zet met Animaties uit elk immersief effect direct in de eindtoestand en tilt de kaart niet op", () => {
    expect(tokens).toMatch(/:root\.animaties-uit :is\(\[data-immersief\], \[data-immersief\] \*\)/);
    expect(css).toMatch(/html\.animaties-uit \[data-immersief="kaart·D1"\]\[data-als-link\],[^{]*knop·6[^{]*\{\s*transform: none;\s*translate: none;/);
  });
});

describe("AiToverknop blijft herkenbaar (eis operator bij IMMERSIEF-STANDAARD-1)", () => {
  const basis = { functie: "A01" as const, label: "Met AI invullen", watAiDoet: "maakt een omschrijving", onStart: () => {} };
  it.each(["ingeschakeld", "niet_toegestaan"] as const)("houdt in toestand %s het lila vlak, het toverstokje en geen knop-variant", (toestand) => {
    const { container } = render(<AiToverknop {...basis} toestand={toestand} />);
    const knop = container.querySelector("button.ai-toverknop") as HTMLButtonElement;
    expect(knop).not.toBeNull();
    expect(knop.getAttribute("data-immersief") ?? "").not.toMatch(/^knop·/);
    expect(container.querySelector('[data-immersief^="knop·"]')).toBeNull();
    expect(knop.querySelector("svg.lucide-wand-sparkles")).not.toBeNull();
    if (toestand === "ingeschakeld") {
      expect(knop.className).toContain("bg-(--ai-vlak)");
      expect(knop.className).toContain("var(--ai-vlak-verloop)");
      expect(knop.querySelector("[data-ai-glinster]")).not.toBeNull();
    }
  });
  it("heeft geen immersieve CSS-regel die een knop zonder knop-code raakt", () => {
    expect(css).not.toMatch(/\.ai-toverknop/);
    expect(css).not.toMatch(/button\[data-immersief\]\s*[,{]/);
  });
});

/**
 * IMMERSIEF-STANDAARD-2: accent- en functionele/ondersteunende varianten zijn alleen met een expliciete code te kiezen,
 * dragen de rol uit `keuze.json` en hebben eenmalige beweging van alleen transform en opacity.
 */
describe("IMMERSIEF-STANDAARD-2 — extra varianten op aanvraag", () => {
  it("leest de effectrol per code uit keuze.json", () => {
    expect(immersieRolVoor("knop·6")).toBe("functioneel");
    expect(immersieRolVoor("tabs·3")).toBe("ondersteunend");
    expect(immersieRolVoor("melding·3")).toBe("functioneel");
    expect(immersieRolVoor("bestaat·niet")).toBeUndefined();
  });

  it("zet de gekozen code en rol op knop en kaart, en standaard niet", () => {
    render(
      <>
        <Knop immersief="knop·6">Opslaan</Knop>
        <Knop>Annuleren</Knop>
        <Kaart immersief="kaart·4" data-testid="k4">x</Kaart>
        <Kaart data-testid="k0">y</Kaart>
      </>,
    );
    const veer = screen.getByRole("button", { name: "Opslaan" });
    expect(veer).toHaveAttribute("data-immersief", "knop·6");
    expect(veer).toHaveAttribute("data-im-rol", "functioneel");
    expect(screen.getByRole("button", { name: "Annuleren" })).not.toHaveAttribute("data-immersief", "knop·6");
    expect(screen.getByTestId("k4")).toHaveAttribute("data-im-rol", "functioneel");
    expect(screen.getByTestId("k0")).toHaveAttribute("data-immersief", "kaart·D1");
  });

  it("heeft voor elke extra code een CSS-regel met eenmalige transform/opacity-beweging", () => {
    for (const code of ["knop·6", "kaart·4", "melding·1", "melding·3", "tabs·3", "paginakop·1", "dialoog·3", "datumveld·3", "keuzelijst·2"]) {
      expect(css, code).toContain(`[data-immersief="${code}"]`);
    }
    for (const naam of ["anim-melding-in", "anim-rand-groei"]) {
      const lichaam = css.match(new RegExp(`@keyframes ${naam}\\s*\\{(?:[^{}]*\\{[^}]*\\})+\\s*\\}`))?.[0] ?? "";
      const eigenschappen = [...lichaam.matchAll(/([a-z-]+)\s*:/g)].map((m) => m[1]);
      expect(eigenschappen.length, naam).toBeGreaterThan(0);
      expect(eigenschappen.every((e) => e === "transform" || e === "opacity"), naam).toBe(true);
    }
    expect(css).not.toMatch(/knop·6[^}]*infinite/);
  });
});

describe("IMMERSIEF-STANDAARD-1 — ontwerpreview tabel", () => {
  it("wist de kolomtint als de aanwijzer de tabel verlaat", () => {
    render(proefTabel());
    const tabelEl = screen.getByRole("table");
    const cel = tabelEl.querySelector("tbody td")!;
    fireEvent.pointerOver(cel);
    expect(tabelEl.querySelectorAll("[data-kolom-hover]").length).toBeGreaterThan(0);
    fireEvent.pointerLeave(tabelEl);
    expect(tabelEl.querySelectorAll("[data-kolom-hover]").length).toBe(0);
  });

  it("geeft een focusbare cel een zichtbare focusring met het secundaire token", () => {
    render(
      <Tabel caption="Bedragen" variant="tabel">
        <tbody>
          <tr>
            <TabelCel tabIndex={0}>F-1</TabelCel>
            <TabelCel variant="bedrag" tabIndex={0}>€ 1.210,00</TabelCel>
          </tr>
        </tbody>
      </Tabel>,
    );
    for (const cel of screen.getAllByRole("cell")) {
      expect(cel.className).toMatch(/focus-visible:outline-secondary/);
    }
  });

  it("houdt het eurosteken bij het bedrag: geldcellen en bedragkoppen breken niet af", () => {
    render(
      <Tabel caption="Bedragen" variant="tabel">
        <thead>
          <tr>
            <TabelKop bedrag>Bedrag</TabelKop>
          </tr>
        </thead>
        <tbody>
          <tr>
            <TabelCel variant="bedrag">€ 1.210,00</TabelCel>
          </tr>
        </tbody>
      </Tabel>,
    );
    expect(screen.getByRole("cell").className).toMatch(/\bwhitespace-nowrap\b/);
    expect(screen.getByRole("columnheader").className).toMatch(/\bwhitespace-nowrap\b/);
  });
});

describe("PodiumNext — dialoogvlak", () => {
  it("zet het venster op het oppervlaktetoken zonder podiumverloop", () => {
    const pn = readFileSync(resolve(__dirname, "podium-next.css"), "utf8");
    expect(pn).toMatch(/\[data-dialoog-venster\] \{\s*background-image: none;\s*background-color: var\(--color-surface-container-lowest\);/);
  });
});
