import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  isMinstensSchaalHoogteRem,
  isMinstensSchaalRem,
  leesRootFontSizePx,
  leesSchaalBreedteRem,
  leesSchaalHoogteRem,
  useSchaalHoogteMedia,
  useSchaalMedia,
} from "./schaalMedia";

const oorspronkelijkeBreedte = window.innerWidth;
const oorspronkelijkeHoogte = window.innerHeight;

function zetBreedte(px: number) {
  Object.defineProperty(window, "innerWidth", { configurable: true, writable: true, value: px });
  window.dispatchEvent(new Event("resize"));
}

function zetHoogte(px: number) {
  Object.defineProperty(window, "innerHeight", { configurable: true, writable: true, value: px });
  window.dispatchEvent(new Event("resize"));
}

describe("useSchaalMedia", () => {
  beforeEach(() => {
    document.documentElement.removeAttribute("data-tekstgrootte");
    document.documentElement.style.fontSize = "";
    zetBreedte(1280);
    zetHoogte(800);
  });

  afterEach(() => {
    document.documentElement.removeAttribute("data-tekstgrootte");
    document.documentElement.style.fontSize = "";
    zetBreedte(oorspronkelijkeBreedte);
    zetHoogte(oorspronkelijkeHoogte);
  });

  it("deelt window.innerWidth door de berekende root-lettergrootte", () => {
    expect(leesRootFontSizePx()).toBe(16);
    expect(leesSchaalBreedteRem()).toBe(80);
    expect(isMinstensSchaalRem(80)).toBe(true);

    document.documentElement.style.fontSize = "24px";
    expect(leesRootFontSizePx()).toBe(24);
    expect(leesSchaalBreedteRem()).toBeCloseTo(53.33, 1);
    expect(isMinstensSchaalRem(80)).toBe(false);
    expect(isMinstensSchaalRem(48)).toBe(true);
  });

  it("herbeoordeelt bij resize en data-tekstgrootte-wijzigingen", async () => {
    const { result } = renderHook(() => useSchaalMedia(80));
    expect(result.current).toBe(true);

    await act(async () => {
      document.documentElement.dataset.tekstgrootte = "grootst";
      await Promise.resolve();
    });
    expect(result.current).toBe(false);

    await act(async () => {
      zetBreedte(1920);
    });
    expect(result.current).toBe(true);

    await act(async () => {
      zetBreedte(1440);
    });
    expect(result.current).toBe(false);

    await act(async () => {
      document.documentElement.dataset.tekstgrootte = "standaard";
      await Promise.resolve();
    });
    expect(result.current).toBe(true);
  });

  it("toetst de geschaalde vensterhoogte met useSchaalHoogteMedia", async () => {
    expect(leesSchaalHoogteRem()).toBe(50);
    expect(isMinstensSchaalHoogteRem(40)).toBe(true);

    const { result } = renderHook(() => useSchaalHoogteMedia(40));
    expect(result.current).toBe(true);

    await act(async () => {
      document.documentElement.dataset.tekstgrootte = "grootst";
      await Promise.resolve();
    });
    // 800 / 24 = 33.33rem < 40rem (960px)
    expect(leesSchaalHoogteRem()).toBeCloseTo(33.33, 1);
    expect(result.current).toBe(false);

    await act(async () => {
      zetHoogte(960);
    });
    expect(result.current).toBe(true);

    await act(async () => {
      zetHoogte(600);
    });
    expect(result.current).toBe(false);
  });

  it("cachet de root-lettergrootte en ververst alleen bij wijziging van tekstgrootte of style", () => {
    const stijlSpy = vi.spyOn(window, "getComputedStyle");
    document.documentElement.dataset.tekstgrootte = "groot";
    expect(leesRootFontSizePx()).toBeCloseTo(18.4, 1);
    const naEerste = stijlSpy.mock.calls.length;
    expect(naEerste).toBe(1);

    // Herhaalde metingen zonder wijziging hergebruiken de cache zonder nieuwe getComputedStyle-aanroep.
    expect(leesRootFontSizePx()).toBeCloseTo(18.4, 1);
    expect(leesSchaalBreedteRem()).toBeCloseTo(1280 / 18.4, 1);
    expect(isMinstensSchaalRem(64)).toBe(true);
    expect(stijlSpy).toHaveBeenCalledTimes(naEerste);

    // Wijziging van inline style ververst de cache direct en synchroon.
    document.documentElement.style.fontSize = "20px";
    expect(leesRootFontSizePx()).toBe(20);
    expect(stijlSpy).toHaveBeenCalledTimes(naEerste + 1);

    stijlSpy.mockRestore();
  });

  it("bundelt meerdere resize-events binnen één requestAnimationFrame en ruimt op bij unmount", () => {
    const wachtrij = new Map<number, FrameRequestCallback>();
    let volgendId = 1;
    const rafSpy = vi.fn((cb: FrameRequestCallback) => {
      const id = volgendId++;
      wachtrij.set(id, cb);
      return id;
    });
    const cancelSpy = vi.fn((id: number) => {
      wachtrij.delete(id);
    });
    vi.stubGlobal("requestAnimationFrame", rafSpy);
    vi.stubGlobal("cancelAnimationFrame", cancelSpy);

    try {
      const { result, unmount } = renderHook(() => useSchaalMedia(80));
      expect(result.current).toBe(true);

      act(() => {
        zetBreedte(1200);
        zetBreedte(1100);
        zetBreedte(1000);
      });
      // Drie resize-events plannen slechts één animatieframe; nog niet uitgeleverd vóór het frame.
      expect(rafSpy).toHaveBeenCalledTimes(1);
      expect(result.current).toBe(true);

      act(() => {
        for (const cb of [...wachtrij.values()]) cb(16);
        wachtrij.clear();
      });
      expect(result.current).toBe(false);

      // Een openstaand frame wordt geannuleerd zodra de laatste abonnee unmount.
      act(() => {
        zetBreedte(1400);
      });
      expect(rafSpy).toHaveBeenCalledTimes(2);
      unmount();
      expect(cancelSpy).toHaveBeenCalledTimes(1);
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
