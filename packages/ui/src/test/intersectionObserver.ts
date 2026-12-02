import { vi } from "vitest";

/**
 * Een nagebootste `IntersectionObserver` voor tests van de zichtbaarheidsregel (DG-B34). De test
 * bepaalt zelf wanneer welk deel van een element in beeld is, met `zetInBeeld`.
 */
export interface NepWaarnemer {
  callback: IntersectionObserverCallback;
  opties: IntersectionObserverInit | undefined;
  elementen: Element[];
  losgekoppeld: boolean;
}

export function installeerNepIntersectionObserver() {
  const waarnemers: NepWaarnemer[] = [];
  class NepIntersectionObserver {
    readonly root = null;
    readonly rootMargin = "0px";
    readonly thresholds: number[];
    private readonly w: NepWaarnemer;
    constructor(callback: IntersectionObserverCallback, opties?: IntersectionObserverInit) {
      const drempel = opties?.threshold ?? 0;
      this.thresholds = Array.isArray(drempel) ? drempel : [drempel];
      this.w = { callback, opties, elementen: [], losgekoppeld: false };
      waarnemers.push(this.w);
    }
    observe(element: Element) {
      this.w.elementen.push(element);
    }
    unobserve(element: Element) {
      this.w.elementen = this.w.elementen.filter((e) => e !== element);
    }
    disconnect() {
      this.w.elementen = [];
      this.w.losgekoppeld = true;
    }
    takeRecords(): IntersectionObserverEntry[] {
      return [];
    }
  }
  vi.stubGlobal("IntersectionObserver", NepIntersectionObserver);

  /** Meldt aan elke actieve waarnemer van `element` dat `deel` (0–1) ervan in beeld is. */
  function zetInBeeld(element: Element, deel: number) {
    for (const w of waarnemers) {
      if (w.losgekoppeld || !w.elementen.includes(element)) continue;
      const waarneming = {
        target: element,
        isIntersecting: deel > 0,
        intersectionRatio: deel,
        time: 0,
        boundingClientRect: element.getBoundingClientRect(),
        intersectionRect: element.getBoundingClientRect(),
        rootBounds: null,
      } as IntersectionObserverEntry;
      w.callback([waarneming], {} as IntersectionObserver);
    }
  }
  return { waarnemers, zetInBeeld };
}
