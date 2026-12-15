import { useSyncExternalStore } from "react";

const SCHAAL_PROCENT: Readonly<Record<string, number>> = {
  standaard: 100,
  groot: 115,
  groter: 130,
  grootst: 150,
};

let gecachteFontSizePx: number | null = null;
let gecachteTekstgrootte: string | undefined;
let gecachteInlineStyle: string | null = null;
let gecachtePrintLaatste = false;
let gecachtePrintActief: boolean | null = null;

const standaardRaf = typeof window !== "undefined" ? window.requestAnimationFrame : undefined;
const isJsdom = typeof navigator !== "undefined" && /jsdom/i.test(navigator.userAgent);

function verversRootFontSizeCache() {
  gecachteFontSizePx = null;
}

function berekenRootFontSizePx(root: HTMLElement, keuze: string | undefined, printActief: boolean): number {
  const stijl =
    typeof window.getComputedStyle === "function"
      ? Number.parseFloat(window.getComputedStyle(root).fontSize)
      : Number.NaN;
  const schaalProcent = keuze ? SCHAAL_PROCENT[keuze] : undefined;
  if (Number.isFinite(stijl) && stijl > 0) {
    if (
      schaalProcent &&
      schaalProcent !== 100 &&
      !printActief &&
      Math.abs(stijl - 16) < 0.01 &&
      !root.style.fontSize
    ) {
      return (16 * schaalProcent) / 100;
    }
    return stijl;
  }
  return (16 * (schaalProcent ?? 100)) / 100;
}

/**
 * Berekende root-lettergrootte in CSS-pixels. Gebruikt `getComputedStyle` op `:root` en valt in
 * testomgevingen zonder geladen stylesheet (jsdom) terug op `data-tekstgrootte` (100%–150%).
 * De waarde wordt gecachet en alleen opnieuw berekend bij wijziging van `data-tekstgrootte`,
 * inline `style` op `:root` of printmedia.
 */
export function leesRootFontSizePx(): number {
  if (typeof window === "undefined" || typeof document === "undefined") return 16;
  const root = document.documentElement;
  const keuze = root.dataset.tekstgrootte;
  const inlineStyle = root.getAttribute("style");
  const printActief =
    gecachtePrintActief !== null
      ? gecachtePrintActief
      : typeof window.matchMedia === "function" && window.matchMedia("print").matches;
  if (
    gecachteFontSizePx !== null &&
    gecachteTekstgrootte === keuze &&
    gecachteInlineStyle === inlineStyle &&
    gecachtePrintLaatste === printActief
  ) {
    return gecachteFontSizePx;
  }
  const berekend = berekenRootFontSizePx(root, keuze, printActief);
  gecachteFontSizePx = berekend;
  gecachteTekstgrootte = keuze;
  gecachteInlineStyle = inlineStyle;
  gecachtePrintLaatste = printActief;
  return berekend;
}

/** Huidige vensterbreedte uitgedrukt in geschaalde `rem`-eenheden. */
export function leesSchaalBreedteRem(): number {
  if (typeof window === "undefined") return 90;
  const basis = leesRootFontSizePx();
  return window.innerWidth / (basis > 0 ? basis : 16);
}

/** Of de huidige vensterbreedte minstens `minRem` geschaalde `rem` is. */
export function isMinstensSchaalRem(minRem: number): boolean {
  if (typeof window === "undefined") return true;
  return leesSchaalBreedteRem() >= minRem;
}

/** Huidige vensterhoogte uitgedrukt in geschaalde `rem`-eenheden. */
export function leesSchaalHoogteRem(): number {
  if (typeof window === "undefined") return 56;
  const basis = leesRootFontSizePx();
  return window.innerHeight / (basis > 0 ? basis : 16);
}

/** Of de huidige vensterhoogte minstens `minRem` geschaalde `rem` is. */
export function isMinstensSchaalHoogteRem(minRem: number): boolean {
  if (typeof window === "undefined") return true;
  return leesSchaalHoogteRem() >= minRem;
}

const luisteraars = new Set<() => void>();
let opruimen: (() => void) | null = null;

function meld() {
  for (const luisteraar of luisteraars) luisteraar();
}

function gebruikResizeRaf(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.requestAnimationFrame === "function" &&
    (!isJsdom || window.requestAnimationFrame !== standaardRaf)
  );
}

function abonneer(luisteraar: () => void): () => void {
  luisteraars.add(luisteraar);
  if (luisteraars.size === 1 && typeof window !== "undefined") {
    let rafId: number | null = null;
    const bijResize = () => {
      if (gebruikResizeRaf()) {
        if (rafId !== null) return;
        rafId = window.requestAnimationFrame(() => {
          rafId = null;
          meld();
        });
        return;
      }
      meld();
    };
    window.addEventListener("resize", bijResize);
    let waarnemer: MutationObserver | null = null;
    if (typeof MutationObserver !== "undefined" && typeof document !== "undefined") {
      waarnemer = new MutationObserver(() => {
        verversRootFontSizeCache();
        meld();
      });
      waarnemer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-tekstgrootte", "style"],
      });
    }
    const printLijst = typeof window.matchMedia === "function" ? window.matchMedia("print") : null;
    gecachtePrintActief = printLijst ? printLijst.matches : false;
    const bijPrintWissel = () => {
      gecachtePrintActief = printLijst ? printLijst.matches : false;
      verversRootFontSizeCache();
      meld();
    };
    printLijst?.addEventListener?.("change", bijPrintWissel);
    opruimen = () => {
      window.removeEventListener("resize", bijResize);
      if (rafId !== null) {
        window.cancelAnimationFrame?.(rafId);
        rafId = null;
      }
      waarnemer?.disconnect();
      printLijst?.removeEventListener?.("change", bijPrintWissel);
      gecachtePrintActief = null;
      verversRootFontSizeCache();
    };
  }
  return () => {
    luisteraars.delete(luisteraar);
    if (luisteraars.size === 0 && opruimen) {
      opruimen();
      opruimen = null;
    }
  };
}

/**
 * Geeft de huidige vensterbreedte in geschaalde `rem`-eenheden terug en herberekent bij
 * vensterwijziging (`resize`), wijzigingen in `data-tekstgrootte` en een wissel van de printmedia.
 */
export function useSchaalBreedteRem(): number {
  return useSyncExternalStore(abonneer, leesSchaalBreedteRem, () => 90);
}

/**
 * React-hook die toetst of het venster minstens `minRem` geschaalde `rem` breed is
 * (`window.innerWidth / rootFontSizePx >= minRem`). Volgt zowel `resize` als `data-tekstgrootte`.
 */
export function useSchaalMedia(minRem: number): boolean {
  return useSyncExternalStore(
    abonneer,
    () => isMinstensSchaalRem(minRem),
    () => true,
  );
}

/**
 * Geeft de huidige vensterhoogte in geschaalde `rem`-eenheden terug en herberekent bij
 * vensterwijziging (`resize`), wijzigingen in `data-tekstgrootte` en een wissel van de printmedia.
 */
export function useSchaalHoogteRem(): number {
  return useSyncExternalStore(abonneer, leesSchaalHoogteRem, () => 56);
}

/**
 * React-hook die toetst of het venster minstens `minRem` geschaalde `rem` hoog is
 * (`window.innerHeight / rootFontSizePx >= minRem`). Volgt zowel `resize` als `data-tekstgrootte`.
 */
export function useSchaalHoogteMedia(minRem: number): boolean {
  return useSyncExternalStore(
    abonneer,
    () => isMinstensSchaalHoogteRem(minRem),
    () => true,
  );
}
