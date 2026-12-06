import { useEffect, useRef, type RefObject } from "react";

/** Het deel van het element dat in beeld moet zijn (besluit DG-B34: minstens de helft). */
export const VERTONING_ZICHTBAAR_DEEL = 0.5;
/** Hoe lang dat deel aaneengesloten in beeld moet zijn (besluit DG-B34: 1 seconde). */
export const VERTONING_ZICHTBAAR_MS = 1000;

/**
 * Roept `onVertoond` hoogstens één keer per mount aan, en pas als minstens
 * [`VERTONING_ZICHTBAAR_DEEL`] van het element [`VERTONING_ZICHTBAAR_MS`] aaneengesloten in beeld
 * is (besluit DG-B34, `docs/ADVERTENTIES-DOELGROEPEN-FO.md` §6.5). Gaat het element eerder uit
 * beeld, of wordt het venster verborgen, dan begint de seconde opnieuw.
 *
 * Zonder `IntersectionObserver` (een oude webview of een testomgeving) wordt er niets gemeld: liever
 * een vertoning te weinig dan een afgerekende vertoning die niemand heeft gezien.
 */
export function useZichtbareVertoning(
  ref: RefObject<Element | null>,
  onVertoond: (() => void) | undefined,
): void {
  const callback = useRef(onVertoond);
  useEffect(() => {
    callback.current = onVertoond;
  }, [onVertoond]);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (typeof IntersectionObserver === "undefined") return;

    let gemeld = false;
    let inBeeld = false;
    let timer: ReturnType<typeof setTimeout> | null = null;

    const stop = () => {
      if (timer !== null) {
        clearTimeout(timer);
        timer = null;
      }
    };
    const vensterZichtbaar = () => typeof document === "undefined" || document.visibilityState !== "hidden";
    const start = () => {
      if (gemeld || timer !== null || !inBeeld || !vensterZichtbaar()) return;
      timer = setTimeout(() => {
        timer = null;
        if (gemeld || !inBeeld || !vensterZichtbaar()) return;
        gemeld = true;
        waarnemer.disconnect();
        callback.current?.();
      }, VERTONING_ZICHTBAAR_MS);
    };

    const waarnemer = new IntersectionObserver(
      (waarnemingen) => {
        for (const w of waarnemingen) {
          if (w.target !== element) continue;
          inBeeld = w.isIntersecting && w.intersectionRatio >= VERTONING_ZICHTBAAR_DEEL;
        }
        if (inBeeld) start();
        else stop();
      },
      { threshold: [0, VERTONING_ZICHTBAAR_DEEL] },
    );
    waarnemer.observe(element);

    const opZichtbaarheid = () => {
      if (vensterZichtbaar()) start();
      else stop();
    };
    if (typeof document !== "undefined") document.addEventListener("visibilitychange", opZichtbaarheid);

    return () => {
      stop();
      waarnemer.disconnect();
      if (typeof document !== "undefined") document.removeEventListener("visibilitychange", opZichtbaarheid);
    };
  }, [ref]);
}
