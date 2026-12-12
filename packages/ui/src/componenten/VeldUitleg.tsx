import { ArrowRight, Info } from "lucide-react";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { Tip } from "../animaties/premium";

/**
 * De uitleg bij één veld of element (HULP-3). De korte tekst staat in een kleine, niet-modale popover
 * naast het label; "Meer uitleg" opent de uitgebreide tekst in het hulppaneel van het scherm. De inhoud
 * komt van de aanroeper: `packages/ui` kent geen schermen. Bronnen horen hier nooit in.
 */
export interface VeldUitlegInhoud {
  /** De korte uitleg: één tot drie zinnen. */
  kort: string;
  /** Opent de uitgebreide uitleg (meestal het hulppaneel op het juiste anker). Zonder deze callback geen knop. */
  onMeer?: () => void;
  /** Stabiel hulpanker, bijvoorbeeld `verkoop/facturen.klant`; komt in `data-hulpanker` voor de dekkingstest. */
  anker?: string;
  /** Naam van het veld voor de popover en de toegankelijke naam, als het label geen platte tekst is. */
  titel?: string;
  /** Tekst van de doorklikknop; standaard "Meer uitleg". */
  meerLabel?: string;
}

export interface VeldUitlegKnopProps {
  /** Het label van het veld; de toegankelijke naam wordt "Uitleg over {label}". */
  label: string;
  uitleg: VeldUitlegInhoud;
  /** Eigen toegankelijke naam; standaard "Uitleg over {label}". */
  ariaLabel?: string;
}

/**
 * Een klein i-icoon naast een label (FO hulpfunctie §4.1). Klikken of Enter opent de korte uitleg;
 * Escape, nogmaals klikken of buiten klikken sluit haar en zet de focus terug op het icoon. Nooit alleen
 * bij aanwijzen: de uitleg werkt met muis, toetsenbord en aanraking.
 *
 * Ontwerp ZES-B9 (`design/verkenning-premium/hulp-herkomst.html`, zonder Stitch): pictogram 16 px in een
 * rond vlak van 28 px, aanraakdoel 44 × 44 px; in rust de derde inkt, bij aanwijzen en open indigo met een
 * licht indigo vlak. De popover is een dekkend zwevend vlak met dunne rand en zachte schaduw (zoals het
 * zoekpaneel), hoek 12 px en een kop met het i-pictogram in indigo.
 */
export function VeldUitlegKnop({ label, uitleg, ariaLabel = `Uitleg over ${label}` }: VeldUitlegKnopProps) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const knop = useRef<HTMLButtonElement>(null);
  const vlak = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function bijToets(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      e.stopPropagation();
      setOpen(false);
      knop.current?.focus();
    }
    function buiten(e: MouseEvent) {
      const doel = e.target as Node;
      if (vlak.current?.contains(doel) || knop.current?.contains(doel)) return;
      setOpen(false);
    }
    document.addEventListener("keydown", bijToets);
    document.addEventListener("mousedown", buiten);
    return () => {
      document.removeEventListener("keydown", bijToets);
      document.removeEventListener("mousedown", buiten);
    };
  }, [open]);

  // Binnen het scherm houden (telefoon): eerst meten, dan zo nodig opzij schuiven (zelfde patroon als Begrip).
  useLayoutEffect(() => {
    const el = vlak.current;
    if (!open || !el) return;
    el.style.left = "0px";
    const marge = 16;
    const r = el.getBoundingClientRect();
    const breedte = document.documentElement.clientWidth || window.innerWidth;
    let schuif = 0;
    if (r.right > breedte - marge) schuif = breedte - marge - r.right;
    if (r.left + schuif < marge) schuif = marge - r.left;
    el.style.left = `${schuif}px`;
  }, [open]);

  return (
    <span className="relative inline-flex" data-hulpanker={uitleg.anker}>
      <Tip tekst={ariaLabel}><button
        ref={knop}
        type="button"
        aria-label={ariaLabel}
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => setOpen((o) => !o)}
        data-open={open ? "" : undefined}
        className="relative inline-flex size-7 shrink-0 items-center justify-center rounded-full border-0 bg-transparent p-0 text-on-surface-variant after:absolute after:-inset-2 after:content-[''] hover:bg-on-surface/[0.06] hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary data-[open]:bg-primary-tint data-[open]:text-on-primary-tint"
      >
        <Info aria-hidden="true" className="size-4" />
      </button></Tip>
      {open ? (
        <div
          ref={vlak}
          id={id}
          data-veld-uitleg=""
          className="absolute left-0 top-full z-40 mt-1.5 block w-72 max-w-[calc(100vw-2rem)] rounded-xl border border-outline-variant bg-surface-container-lowest px-3.5 pb-2.5 pt-3 text-left text-body-sm font-normal normal-case tracking-normal text-on-surface-variant shadow-lg"
        >
          <p className="mb-1 flex items-center gap-2 text-title-sm font-semibold text-on-surface">
            <Info aria-hidden="true" className="size-4 shrink-0 text-primary" />
            {label}
          </p>
          <p>{uitleg.kort}</p>
          {uitleg.onMeer ? (
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                uitleg.onMeer?.();
              }}
              className="-ml-2 mt-1 inline-flex min-h-11 items-center gap-1 rounded-lg border-0 bg-transparent px-2 text-title-sm font-semibold text-on-primary-tint hover:bg-primary-tint focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {uitleg.meerLabel ?? "Meer uitleg"}
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          ) : null}
        </div>
      ) : null}
    </span>
  );
}
