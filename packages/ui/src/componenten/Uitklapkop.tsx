import { ChevronDown } from "lucide-react";
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";

export interface UitklapkopProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "aria-expanded" | "aria-controls"> {
  /** Of het bijbehorende paneel open is; zet `aria-expanded`. */
  open: boolean;
  /** Het `id` van het paneel dat deze kop opent en sluit (`aria-controls`). */
  paneelId: string;
  /** Extra regel naast de titel, bijvoorbeeld een korte uitleg of telling. */
  meta?: ReactNode;
  /** Zet de knop in een kop (`h2`–`h4`) voor de documentstructuur; standaard geen kop. */
  kopNiveau?: 2 | 3 | 4;
  /** Zet `false` om de immersieve markering (`data-immersief`) weg te laten, zoals bij `Uitklapper immersief={false}`. */
  immersief?: boolean;
  children: ReactNode;
}

/**
 * Accordeon-trigger: volle breedte, titel links en een chevron achteraan die meedraait. De
 * draaiing volgt de productinstelling `animaties-uit`.
 */
export const Uitklapkop = forwardRef<HTMLButtonElement, UitklapkopProps>(function Uitklapkop(
  { open, paneelId, meta, kopNiveau, immersief = true, className = "", type = "button", children, ...rest },
  ref,
) {
  const knop = (
    <button
      ref={ref}
      type={type}
      aria-expanded={open}
      aria-controls={paneelId}
      data-immersief={kopNiveau === undefined && immersief ? "uitklappen" : undefined}
      className={`flex min-h-11 w-full items-center justify-between gap-2 rounded-md text-left text-title-md text-on-surface transition-colors duration-150 hover:bg-[var(--immersie-gloed)] focus-visible:outline-2 focus-visible:outline-secondary disabled:cursor-not-allowed disabled:text-on-disabled [.animaties-uit_&]:transition-none ${className}`}
      {...rest}
    >
      <span className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2">
        <span className="min-w-0 [overflow-wrap:anywhere]">{children}</span>
        {meta ? <span className="min-w-0 text-body-sm font-normal text-on-surface-variant">{meta}</span> : null}
      </span>
      <ChevronDown
        size={18}
        aria-hidden="true"
        data-uitklap-chevron=""
        className={`shrink-0 transition-transform duration-150 [.animaties-uit_&]:transition-none ${open ? "rotate-180 text-[var(--immersie-accent-1)]" : "text-on-surface-variant"}`}
      />
    </button>
  );
  if (kopNiveau === undefined) return knop;
  const Kop = `h${kopNiveau}` as "h2" | "h3" | "h4";
  return (
    <Kop className="m-0" data-immersief={immersief ? "uitklappen" : undefined}>
      {knop}
    </Kop>
  );
});
