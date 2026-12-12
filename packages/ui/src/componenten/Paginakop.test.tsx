import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { installeerNepIntersectionObserver } from "../test/intersectionObserver";
import { Paginakop } from "./Paginakop";

function kopWrapper() {
  const kop = screen.getByRole("heading", { level: 1, name: "Back-up en export" }).closest(".sticky, .static");
  expect(kop).not.toBeNull();
  return kop as HTMLElement;
}

describe("Paginakop", () => {
  it("plakt standaard op elke breedte aan de bovenkant", () => {
    render(<Paginakop titel="Back-up en export" intro="Korte intro." />);
    const klassen = kopWrapper().className.split(/\s+/);
    expect(klassen).toContain("sticky");
    expect(klassen).toContain("top-0");
    expect(klassen).not.toContain("static");
  });

  it("plakt met plakkend=vanaf-sm pas vanaf 640px, zodat een telefoonkop niet het halve scherm inneemt", () => {
    render(<Paginakop titel="Back-up en export" intro="Korte intro." plakkend="vanaf-sm" />);
    const klassen = kopWrapper().className.split(/\s+/);
    expect(klassen).toContain("static");
    expect(klassen).toContain("sm:sticky");
    expect(klassen).toContain("sm:top-0");
    expect(klassen).not.toContain("sticky");
  });

  it("houdt titel en hulpknop in één niet-afbrekende groep; alleen de status staat erbuiten en mag afbreken", () => {
    render(
      <Paginakop
        titel="Back-up en export"
        hulp={<button type="button">Hulp</button>}
        status={<span>Statuspil</span>}
      />,
    );
    const titel = screen.getByRole("heading", { level: 1, name: "Back-up en export" });
    const groep = titel.parentElement as HTMLElement;
    expect(groep.className).toContain("flex");
    expect(groep.className).not.toContain("flex-wrap");
    expect(groep).toContainElement(screen.getByRole("button", { name: "Hulp" }));
    expect(groep).not.toContainElement(screen.getByText("Statuspil"));
    // Volgorde in de lees- en tabvolgorde: titel, hulpknop, status.
    const volgorde = [titel, screen.getByRole("button", { name: "Hulp" }), screen.getByText("Statuspil")];
    for (const [vorige, volgende] of volgorde.slice(1).map((el, i) => [volgorde[i], el] as const)) {
      if (vorige === undefined) throw new Error("element ontbreekt");
      expect(vorige.compareDocumentPosition(volgende) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    }
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("observeert met IntersectionObserver een nulhoge wachter op de dichtstbijzijnde scroll-ouder zonder window-scroll-listener", () => {
    const nep = installeerNepIntersectionObserver();
    const addSpy = vi.spyOn(window, "addEventListener");

    const { container } = render(
      <main id="hoofdinhoud">
        <div>
          <Paginakop titel="Facturen" />
        </div>
      </main>,
    );

    const hoofd = container.querySelector("#hoofdinhoud") as HTMLElement;
    const wachter = container.querySelector("[data-paginakop-wachter]") as HTMLElement;
    const kop = container.querySelector("[data-paginakop]") as HTMLElement;

    expect(wachter).not.toBeNull();
    expect(wachter.className).toContain("h-0");
    // Buiten de flow, zodat een flex- of grid-ouder er geen extra `gap` voor rekent (review #3310).
    expect(wachter.className).toContain("absolute");
    expect(wachter.className).toContain("w-0");
    expect(wachter.className).not.toContain("w-full");
    expect(addSpy.mock.calls.some(([type]) => type === "scroll")).toBe(false);
    expect(nep.waarnemers).toHaveLength(1);
    expect(nep.waarnemers[0]?.opties?.root).toBe(hoofd);
    expect(nep.waarnemers[0]?.elementen).toContain(wachter);

    expect(kop).not.toHaveAttribute("data-verhoogd");
    act(() => {
      nep.zetInBeeld(wachter, 0);
    });
    expect(kop).toHaveAttribute("data-verhoogd", "");

    act(() => {
      nep.zetInBeeld(wachter, 1);
    });
    expect(kop).not.toHaveAttribute("data-verhoogd");
  });

  it("valt terug op de scrollpositie als het containing block van de wachter buiten de scroll-ouder ligt (review F7)", () => {
    const nep = installeerNepIntersectionObserver();
    const origineel = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "offsetParent");
    Object.defineProperty(HTMLElement.prototype, "offsetParent", { configurable: true, get: () => document.body });
    try {
      const { container } = render(
        <main id="hoofdinhoud">
          <div>
            <Paginakop titel="Facturen" />
          </div>
        </main>,
      );
      const hoofd = container.querySelector("#hoofdinhoud") as HTMLElement;
      const kop = container.querySelector("[data-paginakop]") as HTMLElement;

      // De wachter zou niet meeschuiven: geen waarnemer, wel de scrollpositie van #hoofdinhoud.
      expect(nep.waarnemers).toHaveLength(0);
      Object.defineProperty(hoofd, "scrollTop", { value: 24, configurable: true });
      fireEvent.scroll(hoofd);
      expect(kop).toHaveAttribute("data-verhoogd", "");
      Object.defineProperty(hoofd, "scrollTop", { value: 0, configurable: true });
      fireEvent.scroll(hoofd);
      expect(kop).not.toHaveAttribute("data-verhoogd");
    } finally {
      if (origineel) Object.defineProperty(HTMLElement.prototype, "offsetParent", origineel);
      else delete (HTMLElement.prototype as { offsetParent?: unknown }).offsetParent;
    }
  });

  it("negeert scrollen in geneste containers in de terugval zonder IntersectionObserver en reageert wel op #hoofdinhoud", () => {
    const { container } = render(
      <main id="hoofdinhoud">
        <div>
          <Paginakop titel="Journaal" />
          <div data-testid="tabel-scroller">
            <p>Tabelinhoud</p>
          </div>
        </div>
      </main>,
    );

    const hoofd = container.querySelector("#hoofdinhoud") as HTMLElement;
    const scroller = screen.getByTestId("tabel-scroller");
    const kop = container.querySelector("[data-paginakop]") as HTMLElement;

    // Scrollen in een geneste tabelscroller raakt Paginakop niet (geen capturing listener op window).
    Object.defineProperty(scroller, "scrollTop", { value: 120, configurable: true });
    fireEvent.scroll(scroller);
    expect(kop).not.toHaveAttribute("data-verhoogd");

    // Scrollen van #hoofdinhoud voorbij 8 px zet data-verhoogd wel aan en bij terugscrollen weer uit.
    Object.defineProperty(hoofd, "scrollTop", { value: 24, configurable: true });
    fireEvent.scroll(hoofd);
    expect(kop).toHaveAttribute("data-verhoogd", "");

    Object.defineProperty(hoofd, "scrollTop", { value: 4, configurable: true });
    fireEvent.scroll(hoofd);
    expect(kop).not.toHaveAttribute("data-verhoogd");
  });
});

describe("FormulierVoet (vast) en scroll-padding (F-E PODIUMNEXT-1)", () => {
  afterEach(() => vi.restoreAllMocks());

  it("zet scroll-padding onderaan op de scrollouder zolang de voet plakt, en ruimt die op", async () => {
    const { FormulierVoet } = await import("./Wizard");
    const echt = window.getComputedStyle.bind(window);
    vi.spyOn(window, "getComputedStyle").mockImplementation((el: Element) => {
      const stijl = echt(el);
      if ((el as HTMLElement).dataset?.formuliervoet !== undefined) return { ...stijl, position: "sticky" } as CSSStyleDeclaration;
      if ((el as HTMLElement).dataset?.ouder !== undefined) return { ...stijl, overflowY: "auto" } as CSSStyleDeclaration;
      return stijl;
    });
    const { container, unmount } = render(
      <div data-ouder="">
        <FormulierVoet sticky rechts={<span>Boeken</span>} />
      </div>,
    );
    const ouder = container.querySelector("[data-ouder]") as HTMLElement;
    expect(ouder.style.scrollPaddingBottom).toBe("8px");
    expect(ouder.style.getPropertyValue("--formulier-voet-hoogte")).toBe("8px");
    unmount();
    expect(ouder.style.scrollPaddingBottom).toBe("");
    expect(ouder.style.getPropertyValue("--formulier-voet-hoogte")).toBe("");
  });

  it("zet geen scroll-padding als de voet niet vast is", async () => {
    const { FormulierVoet } = await import("./Wizard");
    const { container } = render(
      <div data-ouder="" style={{ overflowY: "auto" }}>
        <FormulierVoet rechts={<span>Boeken</span>} />
      </div>,
    );
    expect((container.querySelector("[data-ouder]") as HTMLElement).style.scrollPaddingBottom).toBe("");
  });
});
