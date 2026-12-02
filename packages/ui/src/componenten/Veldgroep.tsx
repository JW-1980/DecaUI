import { forwardRef, useId, type ReactNode } from "react";

export interface VeldgroepProps {
  /** De legenda; verplicht voor een fieldset. */
  legenda: ReactNode;
  /** Legenda alleen voor schermlezers. */
  verborgenLegenda?: boolean;
  /** Korte uitleg onder de legenda; gekoppeld via `aria-describedby`. */
  hulp?: ReactNode;
  /** Fout bij de groep; wordt met `role="alert"` voorgelezen en gekoppeld via `aria-describedby`. */
  fout?: ReactNode;
  /** Aantal kolommen vanaf een brede container; standaard 1. */
  kolommen?: 1 | 2 | 3;
  /** `disabled` op de fieldset: alle velden erin zijn uitgeschakeld. */
  uitgeschakeld?: boolean;
  /** Eigen id; hulp en fout volgen het (`<id>-hulp`, `<id>-fout`). */
  id?: string;
  children: ReactNode;
  className?: string;
  /** Extra beschrijving elders op de pagina (id's), naast hulp en fout. */
  "aria-describedby"?: string;
  /**
   * Tabvolgorde van de fieldset. Met een `ref` is de standaard `-1`: de groep is dan een focusdoel voor
   * `ref.current.focus()` (bijv. na een fout), zonder in de tabvolgorde te staan.
   */
  tabIndex?: number;
}

const kolomklasse: Record<1 | 2 | 3, string> = {
  1: "",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
};

/**
 * Een groep bij elkaar horende velden met een echte `fieldset` en `legend`. Hulp en fout zijn met de
 * groep verbonden (`aria-describedby`); een fout staat direct onder de groep en niet alleen bij het
 * eerste veld. Uitbreiding 30-11-2026: `verborgenLegenda`, `uitgeschakeld`, `id` en de koppeling.
 */
export const Veldgroep = forwardRef<HTMLFieldSetElement, VeldgroepProps>(function Veldgroep({
  legenda,
  verborgenLegenda = false,
  hulp,
  fout,
  kolommen = 1,
  uitgeschakeld = false,
  id: eigenId,
  children,
  className = "",
  "aria-describedby": extraBeschrijving,
  tabIndex,
}: VeldgroepProps, ref) {
  const gegenereerd = useId();
  const id = eigenId ?? gegenereerd;
  const beschreven = [hulp ? `${id}-hulp` : null, fout ? `${id}-fout` : null, extraBeschrijving ?? null].filter(Boolean).join(" ") || undefined;
  return (
    <fieldset
      ref={ref}
      tabIndex={tabIndex ?? (ref ? -1 : undefined)}
      id={id}
      disabled={uitgeschakeld}
      aria-describedby={beschreven}
      aria-invalid={fout ? true : undefined}
      className={`min-w-0 border-0 p-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary ${className}`}
    >
      <legend className={verborgenLegenda ? "sr-only" : "mb-1 text-title-md text-on-surface"}>{legenda}</legend>
      {hulp ? (
        <p id={`${id}-hulp`} className="mb-3 text-body-sm text-on-surface-variant">
          {hulp}
        </p>
      ) : null}
      <div className={`grid gap-4 ${kolomklasse[kolommen]}`}>{children}</div>
      {fout ? (
        <p id={`${id}-fout`} role="alert" className="mt-2 text-body-sm text-status-kritiek-tekst">
          {fout}
        </p>
      ) : null}
    </fieldset>
  );
});
