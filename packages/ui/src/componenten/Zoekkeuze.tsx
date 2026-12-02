import { X } from "lucide-react";
import { forwardRef, useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { VeldFout, VeldFoutBadge } from "./VeldFout";
import { VeldUitlegKnop, type VeldUitlegInhoud } from "./VeldUitleg";

export interface ZoekkeuzeOptie {
  waarde: string;
  label: string;
  /** Extra zoektekst die niet wordt getoond (bijv. een RGS-code). */
  zoektekst?: string;
  /** Zichtbaar maar niet te kiezen (bijvoorbeeld een vervallen code). */
  uitgeschakeld?: boolean;
  /** De eigen, vrij getypte tekst van de gebruiker (met `onGetypt`): toont het veld, maar is zelf geen suggestie. */
  vrij?: boolean;
}

export interface ZoekkeuzeProps {
  label: string;
  opties: ZoekkeuzeOptie[];
  /** Gekozen waarde; `""` = niets gekozen. */
  waarde: string;
  onChange: (waarde: string) => void;
  placeholder?: string;
  fout?: string | null;
  /** Tekst als niets overeenkomt. */
  geenResultaat: string;
  /** Label visueel verbergen (bijv. in een tabelregel met kolomkop); blijft voor schermlezers. */
  labelVerborgen?: boolean;
  /** Korte meta rechts naast het label. */
  labelMeta?: ReactNode;
  /** Hulptekst onder het veld. */
  hulptekst?: ReactNode;
  /** Uitleg bij dit veld (HULP-3): i-icoon naast het label. */
  uitleg?: VeldUitlegInhoud;
  /** Uitgeschakeld veld. */
  disabled?: boolean;
  /** Verplicht veld. */
  required?: boolean;
  /** Compacte veldmaat; houdt 44 px. */
  grootte?: "normaal" | "compact";
  /** Maximaal aantal getoonde opties. */
  max?: number;
  /** Meervoudige keuze met chips; `waarden` en `onWijzig` zijn dan verplicht. */
  meervoudig?: boolean;
  waarden?: readonly string[];
  onWijzig?: (waarden: string[]) => void;
  /** Meldt elke wijziging van de getypte tekst (voor een veld dat ook een eigen, vrije tekst toelaat). */
  onGetypt?: (tekst: string) => void;
  /** Biedt een actie om de getypte, onbekende waarde aan te maken. */
  maakNieuw?: { label: string; onMaak: (tekst: string) => void };
  /** Waarden die bovenaan onder "Recent" staan. */
  recent?: readonly string[];
  recentLabel?: string;
  /** Toegankelijke naam van de knop die een chip wegneemt; `{label}` wordt vervangen. */
  verwijderLabel?: string;
  className?: string;
}

const veldstijl =
  "w-full min-h-11 rounded-md border border-outline bg-surface-container-low px-3 text-body-lg text-on-surface placeholder:text-on-surface-variant focus-visible:outline-2 focus-visible:outline-secondary aria-invalid:border-2 aria-invalid:border-error aria-invalid:bg-status-kritiek-vlak";

interface WeergaveOptie {
  optie: ZoekkeuzeOptie;
  groep: "recent" | "alle";
}

function maakGefilterd(
  opties: readonly ZoekkeuzeOptie[],
  tekst: string,
  gekozen: ZoekkeuzeOptie | null,
  max: number,
  meervoudig: boolean,
  recentWaarden: ReadonlySet<string>,
): WeergaveOptie[] {
  const zoek = tekst.trim().toLowerCase();
  const suggesties = opties.filter((o) => !o.vrij);
  const alles =
    zoek === "" || (!meervoudig && gekozen && !gekozen.vrij && tekst === gekozen.label)
      ? suggesties
      : suggesties.filter((o) => `${o.label} ${o.zoektekst ?? ""}`.toLowerCase().includes(zoek));
  const bruikbaar = alles.slice(0, max);
  const recentEerst = recentWaarden.size > 0 ? [...bruikbaar].sort((a, b) => Number(recentWaarden.has(b.waarde)) - Number(recentWaarden.has(a.waarde))) : bruikbaar;
  return recentEerst.map((optie) => ({ optie, groep: recentWaarden.has(optie.waarde) ? "recent" : "alle" }));
}

/**
 * Keuzelijst met zoeken (WAI-ARIA 1.2 combobox met listbox): typen filtert op label en zoektekst,
 * pijltjes kiezen, Enter bevestigt, Esc sluit. Alleen een optie uit de lijst kan worden gekozen.
 *
 * Enter (F34, APG "list autocomplete met automatische selectie"): na typen is de eerste treffer
 * gemarkeerd (zichtbaar en via `aria-activedescendant`), en Enter kiest de gemarkeerde optie.
 * Is er niets gemarkeerd of niets gevonden, of de lijst open (focus zonder keuze), dan doet Enter
 * niets en verzendt het omringende formulier niet. Alleen met gesloten lijst en zonder halve
 * zoektekst werkt Enter als in elk tekstveld (formulier verzenden).
 */
export const Zoekkeuze = forwardRef<HTMLInputElement, ZoekkeuzeProps>(function Zoekkeuze({
  label,
  opties,
  waarde,
  onChange,
  placeholder,
  fout,
  geenResultaat,
  labelVerborgen,
  labelMeta,
  hulptekst,
  uitleg,
  disabled = false,
  required = false,
  grootte = "normaal",
  max = 50,
  meervoudig = false,
  waarden = [],
  onWijzig,
  onGetypt,
  maakNieuw,
  recent,
  recentLabel = "Recent",
  verwijderLabel = "Verwijder {label}",
  className = "",
}, ref) {
  const id = useId();
  const lijstId = `${id}-lijst`;
  const gekozen = opties.find((o) => o.waarde === waarde) ?? null;
  // `null`: de gebruiker typt niet; het veld toont de gekozen optie (enkelvoud) of niets (meervoudig).
  const [getypt, setGetypt] = useState<string | null>(null);
  const tekst = getypt ?? (meervoudig ? "" : gekozen?.label ?? "");
  const setTekst = setGetypt;
  const [open, setOpen] = useState(false);
  const [actief, setActief] = useState(0);
  const invoer = useRef<HTMLInputElement>(null);
  const gekozenGeldig = meervoudig
    ? waarden.every((w) => opties.some((o) => o.waarde === w))
    : waarde !== "" && opties.some((o) => o.waarde === waarde);
  const moetBlokkeren = !gekozenGeldig && (getypt !== null || (meervoudig ? waarden.length === 0 : waarde === ""));

  useEffect(() => {
    const veld = invoer.current;
    if (!required || disabled) {
      veld?.setCustomValidity("");
      return;
    }
    const formulier = veld?.form;
    if (!veld || !formulier) return;
    const controleer = (e: Event) => {
      if (!moetBlokkeren) {
        veld.setCustomValidity("");
        return;
      }
      e.preventDefault();
      veld.setCustomValidity(meervoudig ? "Kies minstens één optie uit de lijst." : "Kies een optie uit de lijst.");
      veld.reportValidity();
    };
    formulier.addEventListener("submit", controleer);
    return () => {
      formulier.removeEventListener("submit", controleer);
      veld.setCustomValidity("");
    };
  }, [required, disabled, meervoudig, moetBlokkeren]);

  const gekozenMeervoudig = useMemo(() => opties.filter((o) => waarden.includes(o.waarde)), [opties, waarden]);
  const recentWaarden = useMemo(() => new Set(recent ?? []), [recent]);

  const gefilterd = useMemo<WeergaveOptie[]>(
    () => maakGefilterd(opties, tekst, gekozen, max, meervoudig, recentWaarden),
    [tekst, opties, gekozen, max, meervoudig, recentWaarden],
  );

  function kies(o: ZoekkeuzeOptie) {
    if (o.uitgeschakeld) return;
    if (meervoudig) {
      if (!waarden.includes(o.waarde)) onWijzig?.([...waarden, o.waarde]);
      setTekst(null);
      setOpen(false);
      return;
    }
    onChange(o.waarde);
    setTekst(null);
    setOpen(false);
  }

  /** Positie van de gekozen optie in de gefilterde lijst; `-1` als er niets gekozen is. */
  function gekozenPositie(): number {
    return gefilterd.findIndex(({ optie }) => optie.waarde === waarde);
  }

  function volgendeBruikbare(lijst: readonly WeergaveOptie[], vanaf: number, stap: 1 | -1): number {
    for (let i = vanaf; i >= 0 && i < lijst.length; i += stap) {
      if (!lijst[i]?.optie.uitgeschakeld) return i;
    }
    return -1;
  }

  function toets(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (open) {
        setActief((a) => volgendeBruikbare(gefilterd, Math.min(a + 1, Math.max(0, gefilterd.length - 1)), 1));
      } else {
        setOpen(true);
        setActief(volgendeBruikbare(gefilterd, Math.max(gekozenPositie(), 0), 1));
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActief((a) => volgendeBruikbare(gefilterd, Math.max(a - 1, 0), -1));
    } else if (e.key === "Enter") {
      // Tijdens IME-samenstelling bevestigt Enter de samenstelling, niet het veld.
      if (e.nativeEvent.isComposing) return;
      if (open && toonMaakNieuw && maakNieuw) {
        e.preventDefault();
        maakNieuw.onMaak(tekst.trim());
        setTekst(null);
        setOpen(false);
        return;
      }
      const markering = open ? gefilterd[actief]?.optie : undefined;
      if (markering) {
        e.preventDefault();
        kies(markering);
      } else if (open || getypt !== null) {
        // Nog niets gemarkeerd (of niets gevonden) terwijl er gezocht wordt: Enter doet niets en
        // verzendt het formulier niet (F34). Pas zonder open lijst en zonder halve zoektekst
        // verzendt Enter het formulier zoals in elk tekstveld.
        e.preventDefault();
      }
    } else if (e.key === "Escape") {
      if (open) {
        e.preventDefault();
        e.stopPropagation();
        setOpen(false);
        setTekst(null);
      }
    }
  }

  useEffect(() => {
    if (!open) return;
    const optieEl = document.getElementById(`${id}-optie-${actief}`);
    optieEl?.scrollIntoView?.({ block: "nearest" });
  }, [id, open, actief]);

  const beschrijving = [fout ? `${id}-fout` : null, hulptekst ? `${id}-hulp` : null].filter(Boolean).join(" ") || undefined;
  const actieveOptie = open && gefilterd[actief] ? `${id}-optie-${actief}` : undefined;
  const toonMaakNieuw = maakNieuw && tekst.trim() !== "" && gefilterd.length === 0;

  return (
    <div className={`relative ${className}`}>
      <div className={labelVerborgen ? "sr-only" : "mb-1 flex flex-wrap items-baseline justify-between gap-2"}>
        <span className="inline-flex items-center gap-1">
          <label htmlFor={id} className="text-label-md text-on-surface">
            {label}
          </label>
          {uitleg && !labelVerborgen ? <VeldUitlegKnop label={label} uitleg={uitleg} /> : null}
        </span>
        <span className="flex items-center gap-2">
          {labelMeta && !labelVerborgen ? <span className="text-body-sm text-on-surface-variant">{labelMeta}</span> : null}
          <VeldFoutBadge fout={fout} />
        </span>
      </div>
      {meervoudig && gekozenMeervoudig.length > 0 ? (
        <ul aria-label={`Gekozen ${label}`} className="mb-1 flex flex-wrap gap-1">
          {gekozenMeervoudig.map((o) => (
            <li key={o.waarde} className="inline-flex min-h-9 items-center gap-1 rounded-md border border-outline-variant bg-surface-container-low px-2 text-body-md text-on-surface">
              {o.label}
              <button
                type="button"
                aria-label={verwijderLabel.replace("{label}", o.label)}
                onClick={() => onWijzig?.(waarden.filter((w) => w !== o.waarde))}
                className="inline-flex size-11 items-center justify-center rounded text-on-surface-variant hover:bg-surface-container-high focus-visible:outline-2 focus-visible:outline-secondary"
              >
                <X size={12} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      <input
        ref={(el) => {
          invoer.current = el;
          if (typeof ref === "function") ref(el);
          else if (ref) ref.current = el;
        }}
        id={id}
        type="text"
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={open ? lijstId : undefined}
        aria-autocomplete="list"
        aria-activedescendant={actieveOptie}
        aria-invalid={fout ? true : undefined}
        aria-describedby={beschrijving}
        autoComplete="off"
        className={`${veldstijl} ${grootte === "compact" ? "text-body-md" : ""} disabled:cursor-not-allowed disabled:bg-disabled-vlak disabled:text-on-disabled`}
        placeholder={placeholder}
        value={tekst}
        disabled={disabled}
        required={required}
        onChange={(e) => {
          invoer.current?.setCustomValidity("");
          const nieuweTekst = e.target.value;
          const nieuweLijst = maakGefilterd(opties, nieuweTekst, gekozen, max, meervoudig, recentWaarden);
          setTekst(nieuweTekst);
          setOpen(true);
          setActief(volgendeBruikbare(nieuweLijst, 0, 1));
          if (!meervoudig && waarde) onChange("");
          onGetypt?.(nieuweTekst);
        }}
        onFocus={() => {
          // Bij het openen door focus is alleen een eerder gekozen optie gemarkeerd: Enter mag
          // nooit een optie kiezen die de gebruiker niet heeft aangewezen.
          setOpen(true);
          setActief(meervoudig ? 0 : gekozenPositie());
        }}
        onBlur={() => {
          // Klik op een optie gebeurt met mousedown + preventDefault; dit is een echte blur. Wat
          // half getypt is zonder keuze, vervalt: alleen een optie uit de lijst telt.
          setOpen(false);
          setTekst(null);
        }}
        onKeyDown={toets}
      />
      {open ? (
        <ul
          id={lijstId}
          role="listbox"
          aria-label={label}
          aria-multiselectable={meervoudig || undefined}
          className="absolute z-30 mt-1 w-full min-w-[min(18rem,calc(100vw-2rem))] max-w-[calc(100vw-2rem)] overflow-y-auto rounded-md border border-outline-variant bg-surface-container-lowest py-1 shadow-lg"
        >
          {gefilterd.length === 0 && !toonMaakNieuw ? (
            <li className="px-3 py-2 text-body-md text-on-surface-variant" role="presentation">
              {geenResultaat}
            </li>
          ) : null}
          {gefilterd.map(({ optie: o, groep }, i) => {
            const vorige = gefilterd[i - 1];
            const kop = groep === "recent" && vorige?.groep !== "recent" ? recentLabel : groep === "alle" && recentWaarden.size > 0 && vorige?.groep === "recent" ? "Alle opties" : null;
            return (
              <li key={o.waarde} role="presentation">
                {kop ? <p className="px-3 pb-1 pt-2 text-label-sm font-semibold uppercase tracking-wide text-on-surface-variant">{kop}</p> : null}
                <div
                  id={`${id}-optie-${i}`}
                  role="option"
                  aria-selected={meervoudig ? waarden.includes(o.waarde) : o.waarde === waarde}
                  aria-disabled={o.uitgeschakeld || undefined}
                  className={`px-3 py-2 text-body-md ${
                    o.uitgeschakeld
                      ? "cursor-not-allowed text-on-surface-variant opacity-60"
                      : i === actief
                        ? "cursor-pointer bg-surface-container text-on-surface"
                        : "cursor-pointer text-on-surface"
                  }`}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    if (!o.uitgeschakeld) kies(o);
                  }}
                  onMouseEnter={() => {
                    if (!o.uitgeschakeld) setActief(i);
                  }}
                >
                  {o.label}
                </div>
              </li>
            );
          })}
          {toonMaakNieuw ? (
            <li role="presentation" className="px-2 py-1">
              <button
                type="button"
                role="option"
                aria-selected={false}
                className="flex min-h-11 w-full items-center rounded-md px-2 text-left text-body-md text-primary hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-secondary"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  maakNieuw.onMaak(tekst.trim());
                  setTekst(null);
                  setOpen(false);
                }}
              >
                {maakNieuw.label.replace("{tekst}", tekst.trim())}
              </button>
            </li>
          ) : null}
        </ul>
      ) : null}
      {fout ? <VeldFout id={id} fout={fout} /> : null}
      {hulptekst ? <p id={`${id}-hulp`} className="mt-1 text-body-sm text-on-surface-variant">{hulptekst}</p> : null}
    </div>
  );
});
