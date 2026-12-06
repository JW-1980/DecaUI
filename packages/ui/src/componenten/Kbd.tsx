import type { HTMLAttributes, ReactNode } from "react";

export type KbdGrootte = "sm" | "md";
export type KbdVariant = "toets" | "tekst";

export interface KbdProps extends Omit<HTMLAttributes<HTMLElement>, "children"> {
  /** De toets of combinatie, bijvoorbeeld `Ctrl K`. */
  children: ReactNode;
  /** `sm` (standaard, in een regel of knop) of `md` (in een overzicht van sneltoetsen). */
  grootte?: KbdGrootte;
  /** `toets` (standaard): rand en vlak als een toets; `tekst`: alleen de letter, voor een menuregel. */
  variant?: KbdVariant;
}

const grootteStijl: Record<KbdGrootte, string> = {
  sm: "px-1.5 py-0.5 text-label-sm",
  md: "px-2 py-1 text-body-sm",
};

/**
 * Weergave van een toets of sneltoets (besluit operator 30-11-2026, KBD-1). Een semantisch `<kbd>`; decoratieve
 * herhalingen van een sneltoets krijgen `aria-hidden` van de aanroeper.
 */
export function Kbd({ children, grootte = "sm", variant = "toets", className = "", ...rest }: KbdProps) {
  const stijl =
    variant === "tekst"
      ? `font-mono ${grootte === "md" ? "text-body-sm" : "text-label-sm"} text-on-surface-variant`
      : `rounded border border-outline-variant bg-surface-container-low font-mono text-on-surface ${grootteStijl[grootte]}`;
  return (
    <kbd {...rest} className={`${stijl} ${className}`.trim()}>
      {children}
    </kbd>
  );
}
