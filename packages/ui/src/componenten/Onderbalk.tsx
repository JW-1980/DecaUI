import type { ReactNode } from "react";

/** Eén bestemming van de onderbalk. */
export interface OnderbalkBestemming {
  /** Stabiele sleutel, bijvoorbeeld de route. */
  sleutel: string;
  /** Zichtbaar label onder het pictogram, bijvoorbeeld "Overzicht". */
  label: string;
  /** Pictogram (decoratief; het label draagt de betekenis). */
  icoon: ReactNode;
  /** Adres van de bestemming. Zonder `href` is het een knop met `onKies` (bijvoorbeeld "Meer"). */
  href?: string;
  /** Klikactie; bij een `href` alleen voor tellen of sluiten, de navigatie blijft de koppeling. */
  onKies?: () => void;
  /** Of dit het huidige scherm is (`aria-current="page"`). */
  actief?: boolean;
  /** De middelste bestemming (Code): met een rand, zonder ander gedrag. */
  nadruk?: boolean;
  /** Bij een knop die een paneel opent: of dat paneel open is (`aria-expanded`). */
  uitgeklapt?: boolean;
  /** Bij een knop die een paneel opent: het id van dat paneel (`aria-controls`). */
  bestuurt?: string;
}

export interface OnderbalkProps {
  /** Toegankelijke naam van het navigatiegebied, bijvoorbeeld "Snelle navigatie". */
  label: string;
  /**
   * Hoogstens vijf plaatsen (PODIUMNEXT-ONDERBALK-1); meer wordt geweigerd. `null` is een lege plaats: zo blijft de
   * middelste bestemming in het midden staan als een andere wegvalt (STIJLGIDS §6).
   */
  bestemmingen: readonly (OnderbalkBestemming | null)[];
  /** Extra klassen op de buitenste `nav`, bijvoorbeeld om de balk vanaf een breedte te verbergen. */
  className?: string;
}

export const ONDERBALK_MAX = 5;

/**
 * Onderbalk (PodiumNext, besluit PODIUMNEXT-ONDERBALK-1, `design/podium-next/STIJLGIDS.md` §6): de navigatie onderaan
 * het scherm voor smalle schermen (tot 1024 px), met hoogstens vijf bestemmingen. Elk doel is minstens 44 × 44 px,
 * draagt pictogram én label, het huidige scherm heeft `aria-current="page"` en een gevuld vlak (kleur is nooit de enige
 * drager). De balk houdt ruimte vrij voor de veilige zone onderaan (`env(safe-area-inset-bottom)`) en de overgang
 * staat stil bij de voorkeur voor minder beweging. Het component kiest zelf geen bestemmingen en rekent niets.
 */
export function Onderbalk({ label, bestemmingen, className = "" }: OnderbalkProps) {
  if (bestemmingen.every((b) => b === null)) return null;
  if (bestemmingen.length > ONDERBALK_MAX) {
    throw new Error(`Onderbalk: hoogstens ${ONDERBALK_MAX} bestemmingen, kreeg ${bestemmingen.length}`);
  }
  const menuOpen = bestemmingen.some((b) => b?.uitgeklapt === true);
  return (
    <nav
      aria-label={label}
      data-onderbalk=""
      className={`h-[calc(var(--spacing-onderbalk,4.25rem)+env(safe-area-inset-bottom))] border-t border-outline-variant bg-surface-container-lowest pb-[env(safe-area-inset-bottom)] print:hidden ${className}`}
    >
      <ul className="mx-auto flex h-full max-w-[40rem] items-center justify-around gap-1 px-2">
        {bestemmingen.map((b, i) =>
          b ? (
            <li key={b.sleutel} className="flex min-w-0 flex-1 justify-center">
              <Doel bestemming={b} inRust={menuOpen && b.uitgeklapt !== true} />
            </li>
          ) : (
            <li key={`leeg-${i}`} aria-hidden="true" data-onderbalk-leeg="" className="flex-1" />
          ),
        )}
      </ul>
    </nav>
  );
}

function Doel({ bestemming: b, inRust = false }: { bestemming: OnderbalkBestemming; inRust?: boolean }) {
  // Actief (of het paneel van deze knop is open): een gevuld vlak. Bij de middelste bestemming een vol primair vlak,
  // zodat het verschil met de rand alleen minstens 3:1 contrast heeft (WCAG 1.4.11) en niet alleen op kleur leunt.
  // Review N1: zolang een paneel (Meer) open is, is alleen die knop gevuld; het huidige scherm houdt wel
  // `aria-current`, maar staat visueel in rust.
  const gevuld = b.uitgeklapt === true || (b.actief === true && !inRust);
  const vlak = gevuld
    ? b.nadruk
      ? "bg-primary text-on-primary"
      : "bg-secondary-container text-on-secondary-container"
    : "text-on-surface-variant group-hover:bg-surface-container-high group-hover:text-on-surface";
  const rand = b.nadruk ? "ring-2 ring-primary ring-offset-1 ring-offset-surface-container-lowest" : "";
  const inhoud = (
    <>
      <span
        aria-hidden="true"
        data-gevuld={gevuld ? "" : undefined}
        className={`flex h-8 w-14 items-center justify-center rounded-full [&_svg]:stroke-[2.25] transition-colors duration-200 motion-reduce:transition-none ${vlak} ${rand}`}
      >
        {b.icoon}
      </span>
      <span className={`max-w-full truncate text-label-md ${gevuld ? "font-bold text-on-surface" : "text-on-surface-variant"}`}>
        {b.label}
      </span>
    </>
  );
  const klasse =
    "group flex min-h-11 min-w-11 w-full flex-col items-center justify-center gap-0.5 rounded-md px-1 py-1 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dashed focus-visible:outline-on-surface";
  if (b.href) {
    return (
      <a
        href={b.href}
        aria-current={b.actief ? "page" : undefined}
        data-nadruk={b.nadruk ? "" : undefined}
        className={klasse}
        onClick={b.onKies}
      >
        {inhoud}
      </a>
    );
  }
  return (
    <button
      type="button"
      onClick={b.onKies}
      aria-expanded={b.uitgeklapt}
      aria-controls={b.bestuurt}
      data-nadruk={b.nadruk ? "" : undefined}
      className={klasse}
    >
      {inhoud}
    </button>
  );
}
