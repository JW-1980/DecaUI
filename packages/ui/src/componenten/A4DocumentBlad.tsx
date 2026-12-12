import type { ComponentPropsWithoutRef, CSSProperties, ReactNode } from "react";

export interface A4DocumentBladProps extends Omit<ComponentPropsWithoutRef<"article">, "children"> {
  /**
   * Of het schermvoorbeeld een volledig A4-vel (`min-h-[297mm]`) toont.
   * Op papier wordt `min-height` altijd teruggezet naar `0` om lege vervolgpagina's te voorkomen.
   */
  volledigBlad?: boolean;
  /**
   * Of de schermbreedte wordt begrensd tot A4 (`max-w-[210mm]`).
   * Zet op `false` voor een vloeiend schermvoorbeeld (`w-full`); op papier geldt altijd `print:max-w-none`.
   */
  beperkBreedte?: boolean;
  /** Optionele schermmarge in millimeters (op papier beheert `@page` de marges via `print:p-0`). */
  margeMm?: number | null;
  children: ReactNode;
}

/**
 * Gedeeld A4-documentblad voor facturen, brieven, giftenoverzichten en sjabloonvoorbeelden.
 * Verzorgt de A4-schermweergave (`max-w-[210mm]`, optioneel `min-h-[297mm]` en inline schermmarge)
 * en het gedeelde afdrukcontract (`data-a4-blad`, `print:min-h-0`, `print:max-w-none`, `print:p-0`
 * en reset van schermranden/schaduw) zodat `@page` de enige bron voor afdrukmarges blijft.
 */
export function A4DocumentBlad({
  volledigBlad = true,
  beperkBreedte = true,
  margeMm,
  className = "",
  style,
  children,
  ...rest
}: A4DocumentBladProps) {
  const marge =
    typeof margeMm === "number" && Number.isFinite(margeMm) ? `${margeMm}mm` : undefined;
  const bladStijl: CSSProperties | undefined =
    marge !== undefined || style !== undefined
      ? { ...(marge !== undefined ? { padding: marge } : {}), ...style }
      : undefined;

  const klassen = [
    "mx-auto w-full rounded-lg border border-outline-variant overflow-visible",
    beperkBreedte ? "max-w-[210mm]" : "",
    volledigBlad ? "min-h-[297mm]" : "",
    "print:m-0 print:min-h-0 print:w-full print:max-w-none print:rounded-none print:border-0 print:p-0 print:shadow-none print:overflow-visible",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <article data-a4-blad="" className={klassen} style={bladStijl} {...rest}>
      {children}
    </article>
  );
}
