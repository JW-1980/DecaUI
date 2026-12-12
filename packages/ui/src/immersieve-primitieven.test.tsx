import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { Bedragveld, Getalveld } from "./componenten/Bedragveld";
import { Codeveld } from "./componenten/Codeveld";
import { Dialoog } from "./componenten/Dialoog";
import { Datumveld, Invoerveld, Keuzelijst, Tekstvak } from "./componenten/Invoer";
import { Knop } from "./componenten/Knop";
import { MeerUitleg } from "./componenten/MeerUitleg";
import { Paginakop } from "./componenten/Paginakop";
import { Stapper } from "./componenten/Stapper";
import { Melding } from "./componenten/Status";
import { Tabel, TabelCel, TabelKop, TabelRij, TabelScroller } from "./componenten/Tabel";
import { Tabs } from "./componenten/Tabs";
import { Uitklapkop } from "./componenten/Uitklapkop";
import { Uitklapper } from "./componenten/Uitklapper";
import { Voortgangsbalk } from "./componenten/Voortgangsbalk";
import { Zoekkeuze } from "./componenten/Zoekkeuze";
import { DataTabel } from "./tabel/DataTabel";
import { STANDAARD_TABEL } from "./tabel/tabelLogica";

describe("Immersieve primitieven (eisen 1 t/m 9)", () => {
  it("Invoerveld, Tekstvak, Keuzelijst en Datumveld hebben data-immersief, focuslijn, draaiende chevron, portaalkalender en datumVoluit", async () => {
    const { container } = render(
      <div>
        <Invoerveld label="Naam" defaultValue="" />
        <Tekstvak label="Toelichting" defaultValue="" />
        <Keuzelijst label="Soort" opties={[{ waarde: "a", label: "Optie A" }]} value="a" onChange={() => {}} />
        <Datumveld label="Factuurdatum" iso="2026-03-15" onIso={() => {}} />
      </div>,
    );
    expect(container.querySelectorAll('[data-immersief="focus"]').length).toBeGreaterThanOrEqual(4);
    expect(container.querySelectorAll("[data-focus-lijn]").length).toBe(4);
    const chevron = container.querySelector("[data-keuze-chevron]");
    expect(chevron).not.toBeNull();
    expect(chevron?.getAttribute("class")).toContain("group-focus-within/keuze:rotate-180");

    // DatumVoluit voorvertoning onder een geldige datum.
    expect(screen.getByText(/15 maart 2026/i)).toBeInTheDocument();

    // Kalender opent als portaal direct onder document.body.
    await userEvent.click(screen.getByRole("button", { name: /Kies datum uit kalender/i }));
    const portaal = document.body.querySelector("[data-datumkiezer-portaal]");
    expect(portaal).not.toBeNull();
    expect(portaal?.parentElement).toBe(document.body);
  });

  it("Keuzelijst gebruikt een benoemde groep, zodat de chevron en focuslijn niet meedraaien met een omringende group (zoals Kaart)", () => {
    const { container } = render(
      <div className="group">
        <Keuzelijst label="Soort" opties={[{ waarde: "a", label: "Optie A" }]} value="a" onChange={() => {}} />
      </div>,
    );
    const chevron = container.querySelector("[data-keuze-chevron]");
    const lijn = container.querySelector("[data-focus-lijn]");
    for (const el of [chevron, lijn]) {
      const klasse = el?.getAttribute("class") ?? "";
      expect(klasse).toContain("group-focus-within/keuze:");
      // De onbenoemde variant matcht elke group-voorouder en lekt.
      expect(klasse).not.toMatch(/(^|\s)group-focus-within:/);
    }
    const wikkel = container.querySelector("select")?.parentElement;
    expect(wikkel?.className).toContain("group/keuze");
    expect(wikkel?.className.split(/\s+/)).not.toContain("group");
  });

  it("Invoerveld en Datumveld tonen de focuslijn alleen bij het eigen veld, niet bij een group-voorouder (R5-3)", () => {
    const { container } = render(
      <div className="group">
        <Invoerveld label="Omschrijving" immersief="3" value="" onChange={() => {}} />
        <Datumveld label="Vervaldatum" immersief="D1" id="vd" waarde="" onWijzig={() => {}} />
      </div>,
    );
    const lijnen = container.querySelectorAll("[data-focus-lijn]");
    for (const el of lijnen) {
      const klasse = el.getAttribute("class") ?? "";
      expect(klasse).toContain("group-focus-within/veld:");
      expect(klasse).not.toMatch(/(^|\s)group-focus-within:/);
      expect(el.parentElement?.className.split(/\s+/)).toContain("group/veld");
    }
  });

  it("Keuzelijst en Zoekkeuze sturen id, aria-describedby, mono, autoFocus, onBlur door en tonen VeldUitlegKnop bij verborgen label", async () => {
    const onBlur = vi.fn();
    render(
      <div>
        <p id="extra-uitleg">Extra context</p>
        <Keuzelijst
          id="eigen-keuze"
          label="Rekening"
          labelZichtbaar={false}
          zoekbaar
          mono
          autoFocus
          aria-describedby="extra-uitleg"
          uitleg={{ kort: "Kies een grootboekrekening." }}
          onBlur={onBlur}
          opties={[
            { waarde: "1300", label: "1300 Debiteuren" },
            { waarde: "8000", label: "8000 Omzet" },
          ]}
          value="1300"
          onChange={() => {}}
        />
        <Zoekkeuze
          id="tweede-zoek"
          label="Relatie"
          labelVerborgen
          uitleg={{ kort: "Kies de klant." }}
          opties={[{ waarde: "k1", label: "Klant 1" }]}
          waarde="k1"
          geenResultaat="Geen resultaten."
          onChange={() => {}}
        />
      </div>,
    );
    const combo = screen.getByRole("combobox", { name: "Rekening" });
    expect(combo).toHaveAttribute("id", "eigen-keuze");
    expect(combo.className).toContain("font-mono");
    expect(combo.getAttribute("aria-describedby")).toContain("extra-uitleg");
    expect(combo).toHaveFocus();
    fireEvent.blur(combo);
    expect(onBlur).toHaveBeenCalled();
    expect(screen.getByRole("button", { name: /Uitleg over Rekening/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Uitleg over Relatie/i })).toBeInTheDocument();
  });

  it("Bedragveld en Getalveld hebben data-immersief, live duizendtallen, pijltjesstappen en rekenmachine-eenheid", async () => {
    function Proef() {
      const [bedrag, setBedrag] = useState("1000");
      const [aantal, setAantal] = useState("5");
      return (
        <div>
          <Bedragveld label="Totaalbedrag" waarde={bedrag} onWijzig={setBedrag} rekenmachine />
          <Getalveld label="Uren" eenheid="uur" stap={1} decimalen={0} waarde={aantal} onWijzig={setAantal} rekenmachine />
        </div>
      );
    }
    const { container } = render(<Proef />);
    // IMMERSIEF-STANDAARD-1: zonder scherm krijgen beide velden hun standaardvariant of familie.
    expect(container.querySelectorAll('[data-immersief="invoerhulp"], [data-immersief="bedragveld·1"]').length).toBe(2);
    const bedragInvoer = screen.getByLabelText("Totaalbedrag") as HTMLInputElement;
    await userEvent.clear(bedragInvoer);
    await userEvent.type(bedragInvoer, "1234567,89");
    expect(bedragInvoer.value).toBe("1.234.567,89");
    fireEvent.keyDown(bedragInvoer, { key: "ArrowUp" });
    expect(bedragInvoer.value).toBe("1.234.568,89");

    const urenInvoer = screen.getByLabelText("Uren") as HTMLInputElement;
    expect(urenInvoer).toHaveAccessibleDescription(/uur/i);
    expect(urenInvoer).toHaveAccessibleDescription(/Rekenmachine beschikbaar/i);
    fireEvent.keyDown(urenInvoer, { key: "ArrowUp" });
    expect(urenInvoer.value).toBe("6");
  });

  it("Knop heeft data-immersief='aanwijzen', verloop en inline SuccesVinkje bij voltooid", () => {
    const { container, rerender } = render(
      <Knop variant="primair" verloop bezig>
        Opslaan
      </Knop>,
    );
    const knop = screen.getByRole("button");
    expect(knop).toHaveAttribute("data-immersief", "knop·D1");
    expect(knop).toHaveAttribute("data-verloop", "");
    rerender(
      <Knop variant="primair" verloop voltooid voltooidLabel="Opgeslagen">
        Opslaan
      </Knop>,
    );
    expect(screen.getByRole("button")).toHaveTextContent("Opgeslagen");
    expect(container.querySelector(".anim-vinkje-pad")).not.toBeNull();
  });

  it("Tabs gebruikt data-immersief='actieve-plek', .anim-tab-indicator en roving tabIndex op link-tabs", () => {
    const { container } = render(
      <Tabs
        label="Secties"
        actief="b"
        onWijzig={() => {}}
        tabs={[
          { id: "a", label: "Eerste", href: "/eerste" },
          { id: "b", label: "Tweede", href: "/tweede" },
        ]}
      />,
    );
    expect(container.querySelector('[data-immersief="tabs·1"]')).not.toBeNull();
    expect(container.querySelector(".anim-tab-indicator")).not.toBeNull();
    expect(screen.getByRole("tab", { name: "Eerste" })).toHaveAttribute("tabindex", "-1");
    expect(screen.getByRole("tab", { name: "Tweede" })).toHaveAttribute("tabindex", "0");
  });

  it("Uitklapper, MeerUitleg en Uitklapkop gebruiken CSS-gridrijen zonder motion-reduce:", async () => {
    const { container } = render(
      <div>
        <Uitklapper titel="Meer opties">Verborgen opties</Uitklapper>
        <MeerUitleg kort="Korte samenvatting." meer="Toelichting op de regeling." />
        <Uitklapkop open={false} paneelId="p-test" onClick={() => {}}>
          Sectie
        </Uitklapkop>
      </div>,
    );
    expect(container.innerHTML).not.toContain("motion-reduce:");
    expect(container.querySelectorAll('[data-immersief="uitklappen"]').length).toBeGreaterThanOrEqual(2);
    await userEvent.click(screen.getByRole("button", { name: "Meer opties" }));
    expect(screen.getByText("Verborgen opties")).toBeVisible();
  });

  it("Paginakop en Melding dragen data-immersief en reageren op scroll en toestand", () => {
    const { container, rerender } = render(
      <div>
        <Paginakop titel="Overzicht" />
        <Melding toon="info" titel="Even geduld" />
      </div>,
    );
    const kop = container.querySelector('[data-immersief="paginakop·D1"]') as HTMLElement;
    expect(kop).not.toBeNull();
    Object.defineProperty(window, "scrollY", { value: 24, configurable: true });
    fireEvent.scroll(window);
    expect(kop).toHaveAttribute("data-verhoogd", "");
    Object.defineProperty(window, "scrollY", { value: 0, configurable: true });

    rerender(
      <div>
        <Paginakop titel="Overzicht" />
        <Melding toon="succes" titel="Gelukt" />
      </div>,
    );
    expect(screen.getByRole("status")).toHaveAttribute("data-immersief", "melding·8");
  });

  it("Tabel en DataTabel ondersteunen kolom-hover, kleefkop met --immersie-glas en selectiesommen", async () => {
    const { container } = render(
      <div>
        <TabelScroller label="Boekingen" maxHoogte="40vh">
          <Tabel caption="Boekingen" kleefkop>
            <thead>
              <TabelRij>
                <TabelKop>Omschrijving</TabelKop>
                <TabelKop bedrag>Bedrag</TabelKop>
              </TabelRij>
            </thead>
            <tbody>
              <TabelRij>
                <TabelCel>Huur</TabelCel>
                <TabelCel variant="bedrag">€ 500,00</TabelCel>
              </TabelRij>
            </tbody>
          </Tabel>
        </TabelScroller>
        <DataTabel
          titel="Facturen"
          selecteerbaar
          kolommen={[
            { id: "nr", label: "Nummer", type: "tekst" },
            { id: "totaal", label: "Totaal", type: "bedrag" },
          ]}
          rijen={[
            { nr: "F-1", totaal: "100.50" },
            { nr: "F-2", totaal: "250.25" },
          ]}
          instellingen={STANDAARD_TABEL}
          onWijzig={() => {}}
        />
      </div>,
    );
    const cel = screen.getByText("€ 500,00").closest("td") as HTMLElement;
    fireEvent.pointerOver(cel);
    expect(cel).toHaveAttribute("data-kolom-hover", "");
    fireEvent.pointerLeave(cel.closest("table") as HTMLElement);
    expect(cel).not.toHaveAttribute("data-kolom-hover");

    const datatabel = container.querySelector('[data-testid="datatabel"]') as HTMLElement;
    expect(datatabel).toHaveAttribute("data-immersief", "aanwijzen");
    await userEvent.click(within(datatabel).getByRole("checkbox", { name: "Alle zichtbare rijen selecteren" }));
    const samenvatting = datatabel.querySelector("[data-selectie-samenvatting]");
    expect(samenvatting).not.toBeNull();
    expect(samenvatting).toHaveTextContent("2 rijen geselecteerd");
    expect(samenvatting).toHaveTextContent("350,75");
  });

  it("Voortgangsbalk, Stapper, Dialoog en Codeveld passen scaleX, voortgangslijn, trigger-oorsprong en groepsfout toe", () => {
    const knop = document.createElement("button");
    knop.getBoundingClientRect = () => ({
      left: 100,
      top: 80,
      width: 120,
      height: 44,
      right: 220,
      bottom: 124,
      x: 100,
      y: 80,
      toJSON: () => ({}),
    });
    document.body.appendChild(knop);
    knop.focus();

    const { container, rerender } = render(
      <div>
        <Voortgangsbalk label="Voortgang" percentage={65} />
        <Stapper label="Stappen" stappen={["Gegevens", "Controle", "Versturen"]} huidig={2} />
        <Codeveld label="Herstelcode" value="" onWaarde={() => {}} groepen={{ aantal: 2, grootte: 4 }} fout="Ongeldige herstelcode" />
      </div>,
    );

    const vulling = container.querySelector("[data-voortgang-vulling]") as HTMLElement;
    expect(vulling.style.transform).toBe("scaleX(0.65)");

    const stapperLijn = container.querySelector("[data-stapper-voortgang]") as HTMLElement;
    expect(stapperLijn.style.transform).toBe("scaleX(0.5)");

    const groep = screen.getByRole("group", { name: "Herstelcode" });
    const fout = screen.getByRole("alert");
    expect(fout).toHaveTextContent("Ongeldige herstelcode");
    expect(groep.getAttribute("aria-describedby")).toContain(fout.id);

    knop.focus();
    rerender(
      <Dialoog open onOpenChange={() => {}} titel="Voorbeeldvenster">
        Inhoud van dialoog
      </Dialoog>,
    );

    const dialoog = screen.getByRole("dialog", { name: "Voorbeeldvenster" });
    expect(dialoog).toHaveAttribute("data-immersief", "dialoog·1");
    expect(dialoog.style.transformOrigin).toContain("calc(50%");

    knop.remove();
  });
});
