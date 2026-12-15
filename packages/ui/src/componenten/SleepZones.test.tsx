import { act, render, renderHook, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { bewaarAnimatieVoorkeur, standaardAnimatieVoorkeur, useAnimatieVoorkeur } from "../animaties/voorkeur";
import { bezettePlekken, naSlepen, SleepZones, type SleepItem, type SleepZonesTeksten } from "./SleepZones";

const items = (...ids: string[]): SleepItem[] => ids.map((id) => ({ id }));
const teksten: SleepZonesTeksten = {
  boven: "Boven",
  onder: "Onder",
  legePlek: "Leeg",
  ondersteLeeg: "Niets meer",
  greep: "{naam} verslepen",
  instructie: "Spatie",
  opgepakt: "{naam} opgepakt",
  verplaatst: "{naam} boven {doel}",
  neergezet: "{naam} neergezet",
  geannuleerd: "{naam} geannuleerd",
  vol: "Vol",
};

describe("naSlepen (TILES-1)", () => {
  const boven = items("a", "b", "c");
  const onder = items("x", "y");

  it("herordent binnen het bovenste gebied", () => {
    expect(naSlepen(boven, onder, 6, "c", "a")).toEqual(["c", "a", "b"]);
    expect(naSlepen(boven, onder, 6, "a", "c")).toEqual(["b", "c", "a"]);
  });

  it("zet een item van onder op de plek van het doel, of achteraan in de lege zone", () => {
    expect(naSlepen(boven, onder, 6, "x", "b")).toEqual(["a", "x", "b", "c"]);
    expect(naSlepen(boven, onder, 6, "x", "zone:boven")).toEqual(["a", "b", "c", "x"]);
  });

  it("weigert van onder naar boven als alle plekken bezet zijn", () => {
    expect(naSlepen(boven, onder, 3, "x", "a")).toBeNull();
    expect(naSlepen(boven, onder, 3, "x", "zone:boven")).toBeNull();
  });

  it("haalt een item weg als het van boven naar onder gaat", () => {
    expect(naSlepen(boven, onder, 6, "b", "zone:onder")).toEqual(["a", "c"]);
    expect(naSlepen(boven, onder, 6, "b", "y")).toEqual(["a", "c"]);
  });

  it("verandert niets zonder doel, op zichzelf of binnen onder", () => {
    expect(naSlepen(boven, onder, 6, "a", null)).toBeNull();
    expect(naSlepen(boven, onder, 6, "a", "a")).toBeNull();
    expect(naSlepen(boven, onder, 6, "x", "y")).toBeNull();
    expect(naSlepen(boven, onder, 6, "onbekend", "a")).toBeNull();
  });

  it("telt de breedte van een item (widgets) mee", () => {
    const breed: SleepItem[] = [{ id: "w1", breedte: 2 }];
    expect(bezettePlekken([...breed, { id: "w2" }])).toBe(3);
    expect(naSlepen([{ id: "w2" }], breed, 2, "w1", "zone:boven")).toBeNull();
    expect(naSlepen([{ id: "w2" }], breed, 3, "w1", "zone:boven")).toEqual(["w2", "w1"]);
  });
});

describe("SleepZones (TILES-1)", () => {
  const renderZones = (props: Partial<Parameters<typeof SleepZones<SleepItem>>[0]> = {}) => {
    const onWijzig = vi.fn();
    render(
      <SleepZones<SleepItem>
        boven={items("a", "b")}
        onder={items("x")}
        plekken={3}
        onWijzig={onWijzig}
        naam={(i) => `Tile ${i.id}`}
        teksten={teksten}
        renderItem={(item, b) => (
          <span>
            Tile {item.id}
            {b.haalWeg ? <button onClick={b.haalWeg} disabled={b.uitgeschakeld}>min {item.id}</button> : null}
            {b.zone === "onder" ? <button onClick={b.zetBoven} disabled={b.uitgeschakeld || !b.zetBoven}>plus {item.id}</button> : null}
          </span>
        )}
        {...props}
      />,
    );
    return onWijzig;
  };

  it("geeft na min en plus de nieuwe volgorde boven door", async () => {
    const onWijzig = renderZones();
    await userEvent.click(screen.getByRole("button", { name: "min a" }));
    expect(onWijzig).toHaveBeenLastCalledWith(["b"]);
    await userEvent.click(screen.getByRole("button", { name: "plus x" }));
    expect(onWijzig).toHaveBeenLastCalledWith(["a", "b", "x"]);
    // Eén lege plek over (3 plekken, 2 bezet).
    expect(screen.getAllByText("Leeg")).toHaveLength(1);
  });

  it("schakelt plus uit als er geen plek is", () => {
    renderZones({ plekken: 2 });
    expect(screen.getByRole("button", { name: "plus x" })).toBeDisabled();
    expect(screen.getByText("Vol")).toBeInTheDocument();
  });

  it("is zichtbaar maar niet bedienbaar als hij is uitgeschakeld", () => {
    renderZones({ uitgeschakeld: true });
    expect(screen.getByRole("button", { name: "min a" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Tile a verslepen" })).toBeDisabled();
    expect(screen.getByText("Tile a", { exact: false }).closest("[aria-disabled='true']")).not.toBeNull();
  });

  it("werkt als verticale lijst en houdt een vaste caption buiten het slepen (MENU-2)", () => {
    renderZones({ richting: "lijst", plekken: undefined, boven: [{ id: "g", vast: true }, { id: "a" }], onder: [{ id: "x" }] });
    expect(screen.getByTestId("zone-boven").className).toContain("flex-col");
    // Een vaste regel heeft geen sleepgreep; een gewoon scherm wel.
    expect(screen.queryByRole("button", { name: "Tile g verslepen" })).toBeNull();
    expect(screen.getByRole("button", { name: "Tile a verslepen" })).toBeInTheDocument();
    // Een lijst heeft geen lege plekken of "vol"-melding.
    expect(screen.queryByText("Leeg")).toBeNull();
    expect(screen.queryByText("Vol")).toBeNull();
  });
});

describe("animatievoorkeur bij slepen (ANIM-1 t/m ANIM-4)", () => {
  afterEach(() => {
    bewaarAnimatieVoorkeur(standaardAnimatieVoorkeur());
  });
  it("volgt zowel de gedeelde voorkeur als de systeemvoorkeur", () => {
    vi.stubGlobal("matchMedia", () => ({ matches: false, addEventListener() {}, removeEventListener() {} }));
    const { result, unmount } = renderHook(() => useAnimatieVoorkeur());
    expect(result.current).toBe(true);
    act(() => {
      bewaarAnimatieVoorkeur({ ...standaardAnimatieVoorkeur(), aan: false });
    });
    expect(result.current).toBe(false);
    act(() => {
      bewaarAnimatieVoorkeur({ ...standaardAnimatieVoorkeur(), aan: true });
    });
    expect(result.current).toBe(true);
    unmount();

    vi.stubGlobal("matchMedia", () => ({ matches: true, addEventListener() {}, removeEventListener() {} }));
    const { result: metSysteem } = renderHook(() => useAnimatieVoorkeur());
    expect(metSysteem.current).toBe(false);
    vi.unstubAllGlobals();
  });
});

describe("naSlepen met een eigen plaatsingsregel (widgetraster)", () => {
  const boven: SleepItem[] = [{ id: "a", breedte: 2, hoogte: 2 }, { id: "b" }];
  const onder: SleepItem[] = [{ id: "x" }, { id: "y" }];
  // Voorbeeldregel: "y" past nooit, en "b" mag niet vooraan staan.
  const pastBoven = (ids: string[]) => !ids.includes("y") && ids.indexOf("b") !== 0;

  it("laat de regel beslissen en negeert het aantal plekken", () => {
    expect(naSlepen(boven, onder, 0, "x", "zone:boven", pastBoven)).toEqual(["a", "b", "x"]);
    expect(naSlepen(boven, onder, 0, "x", "b", pastBoven)).toEqual(["a", "x", "b"]);
    expect(naSlepen(boven, onder, 0, "y", "zone:boven", pastBoven)).toBeNull();
  });

  it("controleert ook herordenen en weghalen", () => {
    expect(naSlepen(boven, onder, 0, "b", "a", pastBoven)).toBeNull();
    expect(naSlepen(boven, onder, 0, "a", "zone:onder", pastBoven)).toBeNull();
    expect(naSlepen(boven, onder, 0, "b", "zone:onder", pastBoven)).toEqual(["a"]);
  });
});
