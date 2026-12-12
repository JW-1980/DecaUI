import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Settings } from "lucide-react";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import {
  Invoerveld,
  Keuzelijst,
  Keuzerondjegroep,
  Knop,
  Melding,
  Schakelaar,
  Selectievakje,
  Tabel,
  TabelKop,
  TabelScroller,
  Tabs,
  Tekstvak,
  Uitklapkop,
} from "./index";

function stil<T>(fn: () => T): T {
  const fout = vi.spyOn(console, "error").mockImplementation(() => {});
  try {
    return fn();
  } finally {
    fout.mockRestore();
  }
}

describe("Knop: link, alleen-icoon, gedrukt en rij", () => {
  it("link-variant is op een telefoon 44 px hoog, zonder padding of nowrap", () => {
    render(<Knop variant="link">meer</Knop>);
    const k = screen.getByRole("button", { name: "meer" });
    expect(k.className).toContain("hover:underline");
    expect(k.className).toContain("max-sm:min-h-11");
    expect(k.className).toContain("pointer-coarse:min-h-11");
    expect(k.className).toContain("max-sm:min-w-11");
    expect(k.className).toContain("pointer-coarse:min-w-11");
    expect(k.className).not.toMatch(/px-4|whitespace-nowrap/);
  });

  it("bestaande varianten houden hun klassen", () => {
    render(<Knop variant="tekst">Tekst</Knop>);
    expect(screen.getByRole("button").className).toContain("min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-[var(--knop-radius,0.5rem)] px-4");
  });

  it("alleen-icoon is vierkant, heeft een naam en toont geen tekst", () => {
    render(<Knop alleenIcoon icoon={<Settings />} aria-label="Instellingen" variant="secundair" />);
    const k = screen.getByRole("button", { name: "Instellingen" });
    expect(k.className).toContain("size-11");
    expect(k.className).not.toContain("px-4");
  });

  it("alleen-icoon zonder aria-label geeft een fout", () => {
    // @ts-expect-error aria-label is verplicht bij alleenIcoon
    expect(() => stil(() => render(<Knop alleenIcoon icoon={<Settings />} />))).toThrow(/aria-label/);
    expect(() => stil(() => render(<Knop alleenIcoon icoon={<Settings />} aria-label="  " />))).toThrow(/aria-label/);
  });

  it("badge toont een decoratieve telstip, begrenst op 99+ en blijft weg bij 0, null of leeg", () => {
    const { rerender } = render(<Knop alleenIcoon icoon={<Settings />} aria-label="Autopilot: 3 concepten" badge={3} />);
    const k = screen.getByRole("button", { name: "Autopilot: 3 concepten" });
    const stip = k.querySelector("[data-knop-badge]") as HTMLElement;
    expect(stip.textContent).toBe("3");
    expect(stip.getAttribute("aria-hidden")).toBe("true");
    expect(k.className).toContain("relative");
    expect(stip.className).toContain("bg-status-aandacht-tekst");
    rerender(<Knop alleenIcoon icoon={<Settings />} aria-label="Autopilot" badge={150} badgeToon="kritiek" />);
    const groot = screen.getByRole("button").querySelector("[data-knop-badge]") as HTMLElement;
    expect(groot.textContent).toBe("99+");
    expect(groot.className).toContain("bg-status-kritiek-tekst");
    for (const leeg of [0, null, undefined, ""] as const) {
      rerender(<Knop alleenIcoon icoon={<Settings />} aria-label="Autopilot" badge={leeg} />);
      expect(screen.getByRole("button").querySelector("[data-knop-badge]")).toBeNull();
      expect(screen.getByRole("button").className).not.toContain("relative");
    }
  });

  it("gedrukt zet aria-pressed en een actief-stijl; zonder prop geen aria-pressed", async () => {
    function Wissel() {
      const [aan, setAan] = useState(false);
      return (
        <Knop variant="secundair" gedrukt={aan} onClick={() => setAan(!aan)}>
          Filter
        </Knop>
      );
    }
    render(
      <>
        <Wissel />
        <Knop>Gewoon</Knop>
      </>,
    );
    const k = screen.getByRole("button", { name: "Filter" });
    expect(k).toHaveAttribute("aria-pressed", "false");
    expect(k.className).not.toContain("bg-primary ");
    await userEvent.click(k);
    expect(k).toHaveAttribute("aria-pressed", "true");
    expect(k.className).toContain("bg-primary text-on-primary");
    expect(screen.getByRole("button", { name: "Gewoon" })).not.toHaveAttribute("aria-pressed");
  });

  it("rij-variant is volle breedte, links uitgelijnd en mag afbreken", () => {
    render(
      <Knop variant="rij">
        <span>Titel</span>
        <span>Tweede regel</span>
      </Knop>,
    );
    const k = screen.getByRole("button");
    expect(k.className).toMatch(/w-full/);
    expect(k.className).toMatch(/text-left/);
    expect(k.className).not.toContain("whitespace-nowrap");
  });
});

describe("Uitklapkop", () => {
  it("zet aria-expanded en aria-controls en draait de chevron", async () => {
    function Accordeon() {
      const [open, setOpen] = useState(false);
      return (
        <>
          <Uitklapkop open={open} paneelId="p1" kopNiveau={3} onClick={() => setOpen(!open)}>
            Details
          </Uitklapkop>
          <div id="p1" hidden={!open}>
            Inhoud
          </div>
        </>
      );
    }
    const { container } = render(<Accordeon />);
    const k = screen.getByRole("button", { name: "Details" });
    expect(screen.getByRole("heading", { level: 3 })).toContainElement(k);
    expect(k).toHaveAttribute("aria-expanded", "false");
    expect(k).toHaveAttribute("aria-controls", "p1");
    const chevron = container.querySelector("[data-uitklap-chevron]") as Element;
    expect(chevron.getAttribute("class")).not.toContain("motion-reduce:");
    expect(chevron.getAttribute("class")).toContain("[.animaties-uit_&]:transition-none");
    expect(chevron.getAttribute("class")).not.toContain("rotate-180");
    await userEvent.click(k);
    expect(k).toHaveAttribute("aria-expanded", "true");
    expect(chevron.getAttribute("class")).toContain("rotate-180");
    expect(screen.getByText("Inhoud")).toBeVisible();
  });
});

describe("Selectievakje, Keuzerondjegroep en Schakelaar", () => {
  it("selectievakje koppelt label, hulptekst en fout", async () => {
    const wijzig = vi.fn();
    render(<Selectievakje label="Akkoord" hulptekst="Verplicht" fout="Vink dit aan." onChange={wijzig} />);
    const v = screen.getByRole("checkbox", { name: "Akkoord" });
    expect(v).toHaveAttribute("aria-invalid", "true");
    expect(v).toHaveAccessibleDescription(/Verplicht.*Vink dit aan\./);
    await userEvent.click(screen.getByText("Akkoord"));
    expect(wijzig).toHaveBeenCalledTimes(1);
    expect(v).toBeChecked();
  });

  it("selectievakje zonder fout is niet ongeldig en respecteert een eigen id", () => {
    render(<Selectievakje id="eigen" label="Nieuwsbrief" />);
    const v = screen.getByRole("checkbox", { name: "Nieuwsbrief" });
    expect(v).toHaveAttribute("id", "eigen");
    expect(v).not.toHaveAttribute("aria-invalid");
    expect(v).not.toHaveAttribute("aria-describedby");
  });

  it("schakelaar heeft role=switch en wisselt met de spatiebalk", async () => {
    function Beheerd() {
      const [aan, setAan] = useState(false);
      return <Schakelaar label="Automatisch" aan={aan} onWijzig={setAan} />;
    }
    render(<Beheerd />);
    const s = screen.getByRole("switch", { name: "Automatisch" });
    expect(s).toHaveAttribute("aria-checked", "false");
    s.focus();
    await userEvent.keyboard(" ");
    expect(s).toHaveAttribute("aria-checked", "true");
  });

  it("uitgeschakelde schakelaar wisselt niet", async () => {
    const wijzig = vi.fn();
    render(<Schakelaar label="Vast" aan={false} onWijzig={wijzig} disabled />);
    const s = screen.getByRole("switch", { name: "Vast" });
    await userEvent.click(s);
    expect(wijzig).not.toHaveBeenCalled();
    expect(s).toHaveAttribute("aria-checked", "false");
  });

  it("keuzerondjegroep heeft een legend en meldt de keuze", async () => {
    function Groep() {
      const [w, setW] = useState<string | null>("maand");
      return (
        <Keuzerondjegroep
          label="Tijdvak"
          waarde={w}
          onWijzig={setW}
          fout={w === "jaar" ? "Jaar kan niet." : null}
          opties={[
            { waarde: "maand", label: "Maand" },
            { waarde: "kwartaal", label: "Kwartaal" },
            { waarde: "jaar", label: "Jaar" },
          ]}
        />
      );
    }
    render(<Groep />);
    expect(screen.getByRole("group", { name: "Tijdvak" })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "Maand" })).toBeChecked();
    await userEvent.click(screen.getByRole("radio", { name: "Jaar" }));
    expect(screen.getByRole("radio", { name: "Jaar" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "Maand" })).not.toBeChecked();
    expect(screen.getByRole("alert")).toHaveTextContent("Jaar kan niet.");
  });
});

describe("Tabs", () => {
  function Voorbeeld({ variant }: { variant?: "onderstreept" | "pil" }) {
    const [actief, setActief] = useState("a");
    return (
      <Tabs
        label="Onderdelen"
        variant={variant}
        actief={actief}
        onWijzig={setActief}
        tabs={[
          { id: "a", label: "Overzicht", inhoud: <p>Paneel A</p> },
          { id: "b", label: "Details", inhoud: <p>Paneel B</p>, uitgeschakeld: true },
          { id: "c", label: "Historie", inhoud: <p>Paneel C</p> },
          { id: "d", label: "Export", inhoud: <p>Paneel D</p> },
        ]}
      />
    );
  }

  it("rollen, roving tabindex en paneelkoppeling", () => {
    render(<Voorbeeld />);
    expect(screen.getByRole("tablist", { name: "Onderdelen" })).toBeInTheDocument();
    const a = screen.getByRole("tab", { name: "Overzicht" });
    expect(a).toHaveAttribute("aria-selected", "true");
    expect(a).toHaveAttribute("tabindex", "0");
    expect(screen.getByRole("tab", { name: "Historie" })).toHaveAttribute("tabindex", "-1");
    const paneel = screen.getByRole("tabpanel", { name: "Overzicht" });
    expect(a).toHaveAttribute("aria-controls", paneel.id);
    expect(paneel).toHaveTextContent("Paneel A");
    expect(screen.queryByText("Paneel C")).not.toBeInTheDocument();
  });

  it("pijltjes slaan uitgeschakelde tabs over, lopen rond en Home/End springen", async () => {
    render(<Voorbeeld />);
    screen.getByRole("tab", { name: "Overzicht" }).focus();
    await userEvent.keyboard("{ArrowRight}");
    const c = screen.getByRole("tab", { name: "Historie" });
    expect(c).toHaveFocus();
    expect(c).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Paneel C");
    await userEvent.keyboard("{End}");
    expect(screen.getByRole("tab", { name: "Export" })).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "Overzicht" })).toHaveFocus();
    await userEvent.keyboard("{ArrowLeft}");
    expect(screen.getByRole("tab", { name: "Export" })).toHaveFocus();
    await userEvent.keyboard("{Home}");
    expect(screen.getByRole("tab", { name: "Overzicht" })).toHaveAttribute("aria-selected", "true");
    // Andere toetsen veranderen niets.
    await userEvent.keyboard("{ArrowDown}");
    expect(screen.getByRole("tab", { name: "Overzicht" })).toHaveAttribute("aria-selected", "true");
  });

  it("Tab verlaat de tablijst en gaat naar het paneel", async () => {
    render(<Voorbeeld variant="pil" />);
    screen.getByRole("tab", { name: "Overzicht" }).focus();
    await userEvent.tab();
    expect(screen.getByRole("tabpanel")).toHaveFocus();
  });
});

describe("Melding compact", () => {
  it("toont een inline span met id, rol en focus", () => {
    let el: HTMLElement | null = null;
    render(
      <Melding
        toon="kritiek"
        compact
        id="m1"
        tabIndex={-1}
        ref={(e) => {
          el = e;
        }}
        titel="Bedrag ontbreekt."
      />,
    );
    const m = screen.getByRole("alert");
    expect(m.tagName).toBe("SPAN");
    expect(m).toHaveAttribute("id", "m1");
    expect(m).toHaveTextContent("Bedrag ontbreekt.");
    expect(el).toBe(m);
    m.focus();
    expect(m).toHaveFocus();
  });

  it("zonder compact blijft het een blok", () => {
    render(<Melding toon="info" titel="Ter info" />);
    expect(screen.getByRole("status").tagName).toBe("DIV");
  });
});

describe("Tabel: rijkop, maxHoogte en caption", () => {
  it("rijkop heeft scope=row en celopmaak", () => {
    render(
      <Tabel caption="Lijst">
        <tbody>
          <tr>
            <TabelKop rijkop>Debiteur</TabelKop>
            <td>1</td>
          </tr>
        </tbody>
      </Tabel>,
    );
    const th = screen.getByRole("rowheader", { name: "Debiteur" });
    expect(th).toHaveAttribute("scope", "row");
    expect(th.className).toContain("font-normal text-on-surface");
    expect(th.className).not.toContain("text-label-md");
  });

  it("maxHoogte begrenst de hoogte en maakt de kop sticky; zonder blijft het gelijk", () => {
    const { rerender } = render(
      <TabelScroller label="Rechten" maxHoogte="60vh">
        <span />
      </TabelScroller>,
    );
    const r = screen.getByRole("region", { name: "Rechten" });
    expect(r.style.maxHeight).toBe("60vh");
    expect(r.className).toContain("overflow-y-auto");
    rerender(
      <TabelScroller label="Rechten">
        <span />
      </TabelScroller>,
    );
    expect(r.style.maxHeight).toBe("");
    expect(r.className).not.toContain("overflow-y-auto");
  });

  it("caption mag weg met aria-label, maar niet zonder naam", () => {
    render(
      <Tabel aria-label="Meekijkstand">
        <tbody />
      </Tabel>,
    );
    const t = screen.getByRole("table", { name: "Meekijkstand" });
    expect(t.querySelector("caption")).toBeNull();
    expect(() =>
      stil(() =>
        render(
          <Tabel>
            <tbody />
          </Tabel>,
        ),
      ),
    ).toThrow(/caption/);
  });
});

describe("Invoervelden: eigen id, mono en zoekvariant", () => {
  it("respecteert een eigen id voor veld, hulp en fout", () => {
    render(<Invoerveld id="sleutel" label="Sleutel" hulptekst="Uit het portaal" fout="Te kort." hulpBijFout mono />);
    const v = screen.getByLabelText("Sleutel");
    expect(v).toHaveAttribute("id", "sleutel");
    expect(v).toHaveAttribute("aria-describedby", "sleutel-hulp sleutel-fout");
    expect(v.className).toContain("font-mono");
  });

  it("Tekstvak en Keuzelijst nemen id en mono over; standaard geen mono", () => {
    render(
      <>
        <Tekstvak id="cert" label="Certificaat" mono />
        <Keuzelijst id="land" label="Land" opties={[{ waarde: "nl", label: "Nederland" }]} />
      </>,
    );
    expect(screen.getByLabelText("Certificaat")).toHaveAttribute("id", "cert");
    expect(screen.getByLabelText("Certificaat").className).toContain("font-mono");
    expect(screen.getByLabelText("Land")).toHaveAttribute("id", "land");
    expect(screen.getByLabelText("Land").className).not.toContain("font-mono");
  });

  it("zoekvariant: type search, wisknop alleen met tekst en onWissen", async () => {
    function Zoek() {
      const [q, setQ] = useState("");
      return <Invoerveld label="Zoeken" zoek value={q} onChange={(e) => setQ(e.target.value)} onWissen={() => setQ("")} />;
    }
    render(<Zoek />);
    const v = screen.getByRole("searchbox", { name: "Zoeken" });
    expect(screen.queryByRole("button", { name: "Zoekveld wissen" })).not.toBeInTheDocument();
    await userEvent.type(v, "huur");
    await userEvent.click(screen.getByRole("button", { name: "Zoekveld wissen" }));
    expect(v).toHaveValue("");
    expect(screen.queryByRole("button", { name: "Zoekveld wissen" })).not.toBeInTheDocument();
  });

  it("zoekvariant zonder onWissen toont geen wisknop", () => {
    render(<Invoerveld label="Zoeken" zoek value="iets" onChange={() => {}} />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});
