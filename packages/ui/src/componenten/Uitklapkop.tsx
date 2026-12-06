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
  children: ReactNode;
}

/**
 * Accordeon-trigger: volle breedte, titel links en een chevron achteraan die meedraait. De
 * draaiing staat uit bij `prefers-reduced-motion` en bij de productinstelling `animaties-uit`.
 */
export const Uitklapkop = forwardRef<HTMLButtonElement, UitklapkopProps>(function Uitklapkop(
  { open, paneelId, meta, kopNiveau, className = "", type = "button", children, ...rest },
  ref,
) {
  const knop = (
    <button
      ref={ref}
      type={type}
      aria-expanded={open}
      aria-controls={paneelId}
      className={`flex min-h-11 w-full items-center justify-between gap-2 rounded-md text-left text-title-md text-on-surface hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-secondary disabled:cursor-not-allowed disabled:text-on-disabled ${className}`}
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
        className={`shrink-0 text-on-surface-variant transition-transform motion-reduce:transition-none [.animaties-uit_&]:transition-none ${open ? "rotate-180" : ""}`}
      />
    </button>
  );
  if (kopNiveau === undefined) return knop;
  const Kop = `h${kopNiveau}` as "h2" | "h3" | "h4";
  return <Kop className="m-0">{knop}</Kop>;
});
