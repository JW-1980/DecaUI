import * as RadixDialog from "@radix-ui/react-dialog";
import { forwardRef, type ComponentPropsWithoutRef } from "react";

/**
 * Sterkte van de deklaag: `venster` (een gecentreerd venster, `bg-overlay/30`) of `blad` (een blad, lade of paneel dat
 * de pagina grotendeels bedekt, `bg-overlay/45`).
 */
export type DeklaagSterkte = "venster" | "blad";

/** De klassen van de deklaag; één bron voor `Dialoog`, `HulpPaneel` en elk ander modaal vlak (COMPONENT-BEVEILIGING-1). */
export function deklaagKlassen(sterkte: DeklaagSterkte = "venster"): string {
  return `glas-deklaag anim-overlay fixed inset-0 z-40 ${sterkte === "venster" ? "bg-overlay/30" : "bg-overlay/45"}`;
}

export type DeklaagProps = Omit<ComponentPropsWithoutRef<typeof RadixDialog.Overlay>, "className"> & {
  sterkte?: DeklaagSterkte;
  /** Extra klassen, bijvoorbeeld `print:hidden`. */
  className?: string;
};

/**
 * De deklaag achter een modaal venster (besluit COMPONENT-BEVEILIGING-1, 07-12-2026): een vaste laag over de hele pagina
 * in de overlaykleur uit `tokens.css`, met de frostglasregel van `.glas-deklaag` (GLAS-1) en de inloopanimatie
 * `anim-overlay` (uit bij `prefers-reduced-motion`). Staat binnen een Radix-`Dialog.Portal`; de focusval, Escape en het
 * sluiten bij een klik op de laag regelt het venster. De laag zelf is niet focusbaar en draagt geen tekst.
 */
export const Deklaag = forwardRef<HTMLDivElement, DeklaagProps>(function Deklaag(
  { sterkte = "venster", className = "", ...props },
  ref,
) {
  return (
    <RadixDialog.Overlay
      ref={ref}
      data-deklaag={sterkte}
      className={`${deklaagKlassen(sterkte)} ${className}`.trim()}
      {...props}
    />
  );
});
