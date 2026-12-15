import { useCallback, type KeyboardEvent, type RefObject } from "react";

const FOCUSBAAR =
  'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), summary, [tabindex]:not([tabindex="-1"])';

/** Geeft alle zichtbare, met het toetsenbord bereikbare elementen binnen `wortel` terug. */
export function zichtbaarFocusbaar(wortel: HTMLElement): HTMLElement[] {
  return Array.from(wortel.querySelectorAll<HTMLElement>(FOCUSBAAR)).filter((el) => {
    if (el.closest("[hidden]") || el.closest("[inert]")) return false;
    const details = el.closest("details");
    if (details && !details.open && el.tagName !== "SUMMARY" && !el.closest("summary")) return false;
    if (typeof window !== "undefined" && typeof window.getComputedStyle === "function") {
      const stijl = window.getComputedStyle(el);
      if (stijl.display === "none" || stijl.visibility === "hidden") return false;
    }
    return true;
  });
}

/**
 * Houdt Tab en Shift+Tab binnen een geopend uitschuifpaneel of modale lade (`PodiumSchil`,
 * `ZijbalkPaneel` en het smalle `#details-paneel` in `Frame`). Geeft een `onKeyDown`-handler terug
 * die direct op de container kan worden geplaatst.
 */
export function useFocusTrap(
  containerRef: RefObject<HTMLElement | null>,
  actief: boolean,
): (e: KeyboardEvent<HTMLElement>) => void {
  return useCallback(
    (e: KeyboardEvent<HTMLElement>) => {
      if (!actief || e.key !== "Tab" || !containerRef.current) return;
      const lijst = zichtbaarFocusbaar(containerRef.current);
      if (lijst.length === 0) return;
      const eerste = lijst[0];
      const laatste = lijst[lijst.length - 1];
      const actiefEl = document.activeElement;
      if (e.shiftKey) {
        if (actiefEl === eerste || !containerRef.current.contains(actiefEl)) {
          e.preventDefault();
          laatste?.focus();
        }
      } else if (actiefEl === laatste || !containerRef.current.contains(actiefEl)) {
        e.preventDefault();
        eerste?.focus();
      }
    },
    [containerRef, actief],
  );
}

/**
 * Verplaatst de focus naar het vorige of volgende zichtbare focusbare element ten opzichte van
 * `anker`, waarbij elementen binnen `uitsluiting` (zoals een geportaleerde flyout) worden
 * overgeslagen. Valt terug op `anker` als er geen buurelement is.
 */
export function verplaatsFocusVanafAnker(
  anker: HTMLElement | null,
  richting: "vorige" | "volgende",
  uitsluiting?: HTMLElement | null,
): void {
  if (!anker || typeof document === "undefined") return;
  const kandidaten = zichtbaarFocusbaar(document.body).filter(
    (el) => !uitsluiting || !uitsluiting.contains(el),
  );
  const index = kandidaten.indexOf(anker);
  if (index === -1) {
    anker.focus();
    return;
  }
  const doel = richting === "volgende" ? kandidaten[index + 1] : kandidaten[index - 1];
  (doel ?? anker).focus();
}
