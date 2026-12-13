import { Search, X } from "lucide-react";
import { forwardRef, useEffect, useId, useImperativeHandle, useRef, type FormEvent, type ReactNode } from "react";
import { immersieRolVoor, useImmersieVariant, type ImmersiefOptie } from "../animaties/immersie";

/**
 * Zoekveld (catalogus `zoekveld`, besluit STITCH-CATALOGUS-2): een `<input type="search">` in een
 * landmark met `role="search"`, met zichtbaar label, wisknop, Escape om te wissen, een optionele
 * sneltoets en het aantal resultaten in een statusregel (`role="status"`). Het kiest zelf niets; voor een
 * keuze uit een vaste lijst bestaat `Zoekkeuze`. Standaardvariant *Aantal als pil in het veld*
 * (keuze.json): het aantal staat ook als pil rechts in het veld en veert kort bij een nieuw aantal; de
 * pil is versiering, de statusregel is de bron voor schermlezers.
 */
export interface ZoekveldProps {
  label: string;
  /** Verberg het label visueel (compacte werkbalk); het blijft de toegankelijke naam. */
  labelZichtbaar?: boolean;
  waarde: string;
  /** Krijgt de tekst direct bij elke toets. */
  onWijzig: (waarde: string) => void;
  /** Het eigenlijke zoeken: na `vertraging` ms zonder toets, direct bij Enter of bij wissen. */
  onZoek?: (waarde: string) => void;
  vertraging?: number;
  bezig?: boolean;
  /** Aantal treffers; `null` of weglaten = geen telling tonen. */
  aantalResultaten?: number | null;
  placeholder?: string;
  /** Eén teken (bijvoorbeeld `/`) dat buiten een invoerveld de focus naar dit veld zet. */
  sneltoets?: string;
  disabled?: boolean;
  /** Zichtbare reden in de statusregel bij `disabled`. */
  reden?: ReactNode;
  /** Toegankelijke naam van het landmark; zonder naam geen eigen naam, zodat het label alleen het veld benoemt. Geef een naam als een pagina meer dan één zoekveld heeft. */
  landmarkLabel?: string;
  /** Zet bij het verschijnen de focus in het veld (bijv. een zoekscherm dat alleen om zoeken draait). */
  autoFocus?: boolean;
  /** Klaar met zoeken: bij Enter (of verzenden van het formulier) en bij het verlaten van het veld; krijgt de tekst. */
  onKlaar?: (waarde: string) => void;
  /** `div` (standaard) of `form`: kies `form` alleen buiten een ander formulier. */
  als?: "div" | "form";
  className?: string;
  /**
   * Immersieve variant (keuze.json): standaard `zoekveld·6` *Aantal als pil in het veld*; `false` toont het aantal
   * alleen in de statusregel, zonder pil en zonder beweging.
   */
  immersief?: ImmersiefOptie;
}

function aantalTekst(n: number, q: string): string {
  if (n === 0) return q.trim() ? `Geen resultaten voor “${q.trim()}”` : "Geen resultaten";
  return n === 1 ? "1 resultaat" : `${n} resultaten`;
}

export const Zoekveld = forwardRef<HTMLInputElement, ZoekveldProps>(function Zoekveld(
  {
    label,
    labelZichtbaar = true,
    waarde,
    onWijzig,
    onZoek,
    vertraging = 300,
    bezig = false,
    aantalResultaten = null,
    placeholder,
    sneltoets,
    disabled = false,
    reden,
    landmarkLabel,
    als = "div",
    className = "",
    autoFocus,
    onKlaar,
    immersief,
  },
  ref,
) {
  const immersieVariant = useImmersieVariant("zoekveld", immersief);
  // `zoekveld·6` (tools/componenten/immersief/nieuw/zoekveld.mjs r.165–169): de pil met het aantal en de korte veer bij
  // een nieuw aantal.
  const pilAan = immersieVariant === "zoekveld·6";
  const id = useId();
  const invoer = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => invoer.current as HTMLInputElement);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const zoekRef = useRef(onZoek);
  zoekRef.current = onZoek;

  const stopTimer = () => {
    if (timer.current !== null) clearTimeout(timer.current);
    timer.current = null;
  };
  useEffect(() => stopTimer, []);

  const zoekNu = (tekst: string) => {
    stopTimer();
    zoekRef.current?.(tekst);
  };
  const wijzig = (tekst: string) => {
    onWijzig(tekst);
    if (!zoekRef.current) return;
    stopTimer();
    timer.current = setTimeout(() => {
      timer.current = null;
      zoekRef.current?.(tekst);
    }, vertraging);
  };
  const wis = () => {
    onWijzig("");
    zoekNu("");
    invoer.current?.focus();
  };

  useEffect(() => {
    if (!sneltoets || disabled) return;
    const opToets = (e: KeyboardEvent) => {
      if (e.key !== sneltoets || e.ctrlKey || e.metaKey || e.altKey) return;
      const actief = document.activeElement as HTMLElement | null;
      if (actief && (actief.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(actief.tagName))) return;
      e.preventDefault();
      invoer.current?.focus();
    };
    document.addEventListener("keydown", opToets);
    return () => document.removeEventListener("keydown", opToets);
  }, [sneltoets, disabled]);

  const status = disabled ? (reden ?? "") : bezig ? "Resultaten worden bijgewerkt" : aantalResultaten === null ? "" : aantalTekst(aantalResultaten, waarde);
  const meldt = aantalResultaten !== null || bezig || (disabled && Boolean(reden));
  const Omhulsel = als;
  const opVerzend = als === "form" ? (e: FormEvent) => { e.preventDefault(); zoekNu(waarde); onKlaar?.(waarde); } : undefined;

  return (
    <Omhulsel role="search" aria-label={landmarkLabel} className={`min-w-0 ${className}`} onSubmit={opVerzend} data-immersief={pilAan ? immersieVariant : "invoerhulp"} data-im-rol={pilAan ? immersieRolVoor(immersieVariant) : undefined}>
      <label htmlFor={id} className={labelZichtbaar ? "mb-1 block text-label-md font-semibold text-on-surface" : "sr-only"}>
        {label}
      </label>
      <div
        className={`flex min-h-11 min-w-0 items-center rounded-md border transition-colors duration-150 focus-within:bg-surface-container-lowest focus-within:outline-2 focus-within:outline-secondary ${
          disabled ? "border-outline-variant bg-disabled-vlak text-on-disabled" : "border-outline bg-surface-container-low text-on-surface"
        }`}
      >
        {/* Uitgeschakeld draagt het vergrootglas `on-disabled`, gemeten op `disabled-vlak` (in hoog contrast is
            `on-surface-variant` wit op het witte vlak). */}
        <span aria-hidden="true" className={`grid w-10 shrink-0 place-items-center ${disabled ? "text-on-disabled" : "text-on-surface-variant"}`}>
          <Search size={18} />
        </span>
        <input
          ref={invoer}
          id={id}
          type="search"
          value={waarde}
          placeholder={placeholder}
          autoComplete="off"
          autoFocus={autoFocus}
          enterKeyHint="search"
          onBlur={(e) => onKlaar?.(e.target.value)}
          disabled={disabled}
          aria-describedby={meldt ? `${id}-status` : undefined}
          aria-keyshortcuts={sneltoets}
          onChange={(e) => wijzig(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Escape" && waarde !== "") {
              e.preventDefault();
              e.stopPropagation();
              wis();
            } else if (e.key === "Enter" && als !== "form") {
              e.preventDefault();
              zoekNu(waarde);
              onKlaar?.(waarde);
            }
          }}
          className="min-h-11 min-w-0 flex-1 appearance-none border-0 bg-transparent px-1 text-body-lg text-inherit placeholder:text-placeholder focus:outline-none disabled:cursor-not-allowed disabled:placeholder:text-on-disabled [&::-webkit-search-cancel-button]:hidden"
        />
        {bezig ? <span aria-hidden="true" data-bezig="" className="mr-3 size-4 shrink-0 animate-spin motion-reduce:animate-none rounded-full border-2 border-outline-variant border-t-primary" /> : null}
        {pilAan && aantalResultaten !== null && !disabled && !bezig ? (
          <span
            key={aantalResultaten}
            aria-hidden="true"
            data-pil=""
            className={`anim-zoek-pil mr-2 min-w-[26px] shrink-0 rounded-full border px-2 py-0.5 text-center text-label-sm font-bold tabular-nums ${
              waarde === "" ? "border-outline-variant bg-surface-container text-on-surface-variant" : "border-status-info-rand bg-status-info-vlak text-status-info-tekst"
            }`}
          >
            {aantalResultaten}
          </span>
        ) : null}
        {waarde !== "" && !disabled ? (
          <button
            type="button"
            onClick={wis}
            aria-label="Zoekopdracht wissen"
            className="grid size-11 shrink-0 place-items-center rounded-md text-on-surface-variant hover:bg-surface-container hover:text-primary focus-visible:outline-2 focus-visible:outline-secondary"
          >
            <X size={16} aria-hidden="true" />
          </button>
        ) : null}
        {sneltoets && waarde === "" && !disabled ? (
          <kbd aria-hidden="true" className="mr-2.5 hidden shrink-0 rounded border border-b-2 border-outline-variant bg-surface-container-lowest px-1.5 text-label-sm text-on-surface-variant [@media(hover:hover)]:inline">
            {sneltoets}
          </kbd>
        ) : null}
      </div>
      {/* Alleen een statusregio als het veld iets te melden heeft (telling, bezig of een reden), zodat een
          scherm zonder telling geen lege extra statusregio krijgt. */}
      {meldt ? (
        <p id={`${id}-status`} role="status" aria-live="polite" className="mt-1 min-h-[1.2em] text-body-sm text-on-surface-variant [overflow-wrap:anywhere]">
          {status}
        </p>
      ) : null}
    </Omhulsel>
  );
});
