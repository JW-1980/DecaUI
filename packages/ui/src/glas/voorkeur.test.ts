import { describe, expect, it, beforeEach } from "vitest";
import {
  GLAS_OPSLAG,
  bewaarGlasAan,
  herlaadGlasVoorkeur,
  leesGlasAan,
  pasGlasToe,
  useGlasAan,
} from "./voorkeur";
import { renderHook, act } from "@testing-library/react";

describe("glasvoorkeur", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute("data-glas");
    herlaadGlasVoorkeur();
  });

  it("staat zonder keuze aan", () => {
    expect(leesGlasAan()).toBe(true);
    expect(renderHook(() => useGlasAan()).result.current).toBe(true);
  });

  it("zet het attribuut op <html> en haalt het weg", () => {
    pasGlasToe(false);
    expect(document.documentElement.getAttribute("data-glas")).toBe("uit");
    pasGlasToe(true);
    expect(document.documentElement.hasAttribute("data-glas")).toBe(false);
  });

  it("bewaart 'uit' en leest dat na een herlaad terug", () => {
    expect(bewaarGlasAan(false)).toBe(true);
    expect(localStorage.getItem(GLAS_OPSLAG)).toBe("uit");
    herlaadGlasVoorkeur();
    expect(leesGlasAan()).toBe(false);
    expect(document.documentElement.getAttribute("data-glas")).toBe("uit");
  });

  it("bewaart 'aan' door de sleutel te wissen, zodat de standaard blijft gelden", () => {
    bewaarGlasAan(false);
    expect(bewaarGlasAan(true)).toBe(true);
    expect(localStorage.getItem(GLAS_OPSLAG)).toBeNull();
    expect(document.documentElement.hasAttribute("data-glas")).toBe(false);
  });

  it("meldt een wijziging aan alle abonnees", () => {
    const { result } = renderHook(() => useGlasAan());
    act(() => {
      bewaarGlasAan(false);
    });
    expect(result.current).toBe(false);
    act(() => {
      bewaarGlasAan(true);
    });
    expect(result.current).toBe(true);
  });

  it("valt bij een beschadigde opslag terug op 'aan'", () => {
    localStorage.setItem(GLAS_OPSLAG, "iets-anders");
    herlaadGlasVoorkeur();
    expect(leesGlasAan()).toBe(true);
  });
});
