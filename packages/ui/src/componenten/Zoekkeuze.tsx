import { autoUpdate, flip, offset, shift, size, useFloating } from "@floating-ui/react-dom";
import { Check, ChevronDown, X } from "lucide-react";
import {
  forwardRef,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type AriaAttributes,
  type FocusEventHandler,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { useImmersieVariant, type ImmersiefOptie } from "../animaties/immersie";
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

export interface ZoekkeuzeProps extends AriaAttributes {
  id?: string;
  name?: string;
  label: string;
  opties: ZoekkeuzeOptie[];
  /** Gekozen waarde; `""` = niets gekozen. */
  waarde: string;
  onChange: (waarde: string) => void;
  onBlur?: FocusEventHandler<HTMLInputElement>;
  placeholder?: string;
  fout?: string | null;
  "aria-describedby"?: string;
  /** Tekst als niets overeenkomt. */
  geenResultaat: string;
  /** Label visueel verbergen (bijv. in een tabelregel met kolomkop); blijft voor schermlezers. */
  labelVerborgen?: boolean;
  /** Korte meta rechts naast het label. */
  labelMeta?: ReactNode;
  /** Hulptekst onder het veld. */
  hulptekst?: ReactNode;
  /** Hulptekst die bij een fout niet onder het veld staat maar in de uitleg-popover van de foutmelding (F-C1). */
  hulpInFout?: ReactNode;
  /** Uitleg bij dit veld (HULP-3): i-icoon naast het label. */
  uitleg?: VeldUitlegInhoud;
  /** Vaste-breedteletter voor codes en sleutels. */
  mono?: boolean;
  /** Zet direct de focus op het invoerveld. */
  autoFocus?: boolean;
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
  /** Per-scherm of expliciete opt-in voor immersieve keuzelijstvariant. */
  immersief?: ImmersiefOptie;
  className?: string;
}

const veldstijl =
  "w-full min-h-11 rounded-md border border-outline bg-surface-container-low pl-3 pr-9 text-body-lg text-on-surface placeholder:text-placeholder focus-visible:outline-2 focus-visible:outline-secondary aria-invalid:border-2 aria-invalid:border-error aria-invalid:bg-status-kritiek-vlak";

const SELECTIE_FOUT = "Geen optie gekozen. Kies een optie uit de lijst.";

interface GenormaliseerdeOptie {
  /** Uniek intern sleuteltoken, 1-op-1 gekoppeld aan DOM-id en `aria-activedescendant`. */
  sleutel: string;
  optie: ZoekkeuzeOptie;
}

interface WeergaveOptie extends GenormaliseerdeOptie {
  groep: "recent" | "alle";
}

function schoonSleutelDeel(tekst: string): string {
  return tekst
    .trim()
    .replace(/[^a-zA-Z0-9_-]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 48);
}

function maakSleutelToken(waarde: string, label: string): string {
  const waardeDeel = schoonSleutelDeel(waarde);
  const labelDeel = schoonSleutelDeel(label);
  if (waardeDeel && labelDeel && waardeDeel !== labelDeel) {
    return `${waardeDeel}-${labelDeel}`.slice(0, 64).replace(/[_-]+$/g, "") || waardeDeel;
  }
  return waardeDeel || labelDeel || "leeg";
}

function normaliseerOpties(opties: readonly ZoekkeuzeOptie[], basisId: string): GenormaliseerdeOptie[] {
  if (!Array.isArray(opties)) return [];
  const resultaat: GenormaliseerdeOptie[] = [];
  const gebruikteSleutels = new Set<string>();
  for (const ruw of opties) {
    const kandidaat = ruw as Partial<ZoekkeuzeOptie> | null | undefined;
    if (!kandidaat) continue;
    const waarde = typeof kandidaat.waarde === "string" ? kandidaat.waarde : kandidaat.waarde == null ? "" : String(kandidaat.waarde);
    const label = typeof kandidaat.label === "string" ? kandidaat.label : kandidaat.label == null ? waarde : String(kandidaat.label);
    const optie: ZoekkeuzeOptie = {
      ...ruw,
      waarde,
      label,
    };
    const index = resultaat.length;
    const token = maakSleutelToken(waarde, label);
    let sleutel = `${basisId}-${token}-optie-${index}`;
    let duplicaatTeller = 1;
    while (gebruikteSleutels.has(sleutel)) {
      sleutel = `${basisId}-${token}-dup${duplicaatTeller++}-optie-${index}`;
    }
    gebruikteSleutels.add(sleutel);
    resultaat.push({
      sleutel,
      optie,
    });
  }
  return resultaat;
}

function maakSelectieFoutMelding(geenResultaat: string, lijstLeeg: boolean): string {
  if (!lijstLeeg) return "Geen optie gekozen.";
  const basis = geenResultaat.trim();
  if (!basis) return "Geen optie gekozen.";
  const metPunt = /[.!?]$/.test(basis) ? basis : `${basis}.`;
  return `${metPunt} Geen optie gekozen.`;
}

function maakGefilterd(
  opties: readonly GenormaliseerdeOptie[],
  tekst: string,
  gekozen: GenormaliseerdeOptie | null,
  max: number,
  meervoudig: boolean,
  recentWaarden: ReadonlySet<string>,
): WeergaveOptie[] {
  const zoek = tekst.trim().toLowerCase();
  const suggesties = opties.filter(({ optie }) => !optie.vrij);
  const alles =
    zoek === "" || (!meervoudig && gekozen && !gekozen.optie.vrij && tekst === gekozen.optie.label)
      ? suggesties
      : suggesties.filter(({ optie }) => `${optie.label} ${optie.zoektekst ?? ""}`.toLowerCase().includes(zoek));
  const bruikbaar = alles.slice(0, max);
  const recentEerst =
    recentWaarden.size > 0
      ? [...bruikbaar].sort((a, b) => Number(recentWaarden.has(b.optie.waarde)) - Number(recentWaarden.has(a.optie.waarde)))
      : bruikbaar;
  return recentEerst.map((item) => ({ ...item, groep: recentWaarden.has(item.optie.waarde) ? "recent" : "alle" }));
}

function bepaalPortaalDoel(el: HTMLElement): Element {
  return el.closest('[role="dialog"]') ?? el.ownerDocument.body;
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
  id: eigenId,
  label,
  opties,
  waarde,
  onChange,
  onBlur,
  placeholder,
  fout,
  "aria-describedby": doorgegevenBeschrijving,
  geenResultaat,
  labelVerborgen,
  labelMeta,
  hulptekst,
  hulpInFout,
  uitleg,
  mono = false,
  autoFocus = false,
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
  immersief,
  className = "",
  "aria-invalid": doorgegevenOngeldig,
  ...invoerAriaRest
}, ref) {
  // De zoekkeuze volgt haar eigen standaard uit keuze.json (`zoekkeuze·D1` Zwevende lijst met contactschaduw,
  // diepte/zoekkeuze.mjs variant A). De immersieve stijl staat in animaties.css onder `zoekkeuze·D1`.
  const immersieVariant = useImmersieVariant("zoekkeuze", immersief);
  const zwevend = immersieVariant === "zoekkeuze·D1";
  const gegenereerdId = useId();
  const id = eigenId ?? gegenereerdId;
  const lijstId = `${id}-lijst`;
  const selectieStatusId = `${id}-selectie-status`;
  const maakNieuwOptieId = `${id}-maak-nieuw`;
  const genormaliseerd = useMemo(() => normaliseerOpties(opties, id), [opties, id]);
  const [gekozenSleutel, setGekozenSleutel] = useState<string | null>(null);
  const viaSleutel = gekozenSleutel ? (genormaliseerd.find((item) => item.sleutel === gekozenSleutel) ?? null) : null;
  const gekozen =
    viaSleutel && viaSleutel.optie.waarde === waarde
      ? viaSleutel
      : waarde !== ""
        ? (genormaliseerd.find((item) => item.optie.waarde === waarde) ?? null)
        : null;
  // `null`: de gebruiker typt niet; het veld toont de gekozen optie (enkelvoud) of niets (meervoudig).
  const [getypt, setGetypt] = useState<string | null>(null);
  const tekst = getypt ?? (meervoudig ? "" : gekozen?.optie.label ?? "");
  const setTekst = setGetypt;
  const [open, setOpen] = useState(false);
  const [actief, setActief] = useState(0);
  const [selectieMislukt, setSelectieMislukt] = useState(false);
  const [selectieMelding, setSelectieMelding] = useState("");
  const [selectiePoging, setSelectiePoging] = useState(0);
  const [portaalDoel, setPortaalDoel] = useState<Element | null>(null);
  const invoer = useRef<HTMLInputElement>(null);
  const { refs, floatingStyles } = useFloating({
    open,
    placement: "bottom-start",
    whileElementsMounted: autoUpdate,
    middleware: [
      offset(zwevend ? 6 : 4),
      flip(),
      shift({ padding: 8 }),
      size({
        padding: 8,
        apply({ rects, availableHeight, elements }) {
          Object.assign(elements.floating.style, {
            width: `${rects.reference.width}px`,
            ...(availableHeight > 0 && availableHeight < 256 ? { maxHeight: `${Math.floor(availableHeight)}px` } : { maxHeight: "" }),
          });
        },
      }),
    ],
  });
  const gekozenGeldig = meervoudig
    ? waarden.every((w) => genormaliseerd.some(({ optie }) => optie.waarde === w))
    : gekozen !== null;
  const moetBlokkeren = !gekozenGeldig && (getypt !== null || (meervoudig ? waarden.length === 0 : waarde === ""));

  function wisSelectieFout() {
    setSelectieMislukt(false);
    setSelectieMelding("");
  }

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

  const gekozenMeervoudig = useMemo(() => {
    const gezien = new Set<string>();
    return genormaliseerd.filter(({ optie }) => {
      if (optie.waarde === "" || !waarden.includes(optie.waarde) || gezien.has(optie.waarde)) return false;
      gezien.add(optie.waarde);
      return true;
    });
  }, [genormaliseerd, waarden]);
  const recentWaarden = useMemo(() => new Set(recent ?? []), [recent]);

  const gefilterd = useMemo<WeergaveOptie[]>(
    () => maakGefilterd(genormaliseerd, tekst, getypt === null ? gekozen : null, max, meervoudig, recentWaarden),
    [tekst, getypt, genormaliseerd, gekozen, max, meervoudig, recentWaarden],
  );

  function kies(item: GenormaliseerdeOptie) {
    const o = item.optie;
    if (o.uitgeschakeld) return;
    wisSelectieFout();
    if (meervoudig) {
      if (!waarden.includes(o.waarde)) onWijzig?.([...waarden, o.waarde]);
      setTekst(null);
      setOpen(false);
      return;
    }
    const isLeegLabelKeuze = placeholder !== undefined && o.waarde === "" && o.label === placeholder;
    setGekozenSleutel(isLeegLabelKeuze ? null : item.sleutel);
    onChange(o.waarde);
    setTekst(null);
    setOpen(false);
  }

  /** Positie van de bruikbare gekozen optie in de gefilterde lijst; `-1` als er niets bruikbaars gekozen is. */
  function gekozenPositie(): number {
    if (!gekozen || gekozen.optie.uitgeschakeld) return -1;
    return gefilterd.findIndex((item) => item.sleutel === gekozen.sleutel && !item.optie.uitgeschakeld);
  }

  function volgendeBruikbare(lijst: readonly WeergaveOptie[], vanaf: number, stap: 1 | -1): number {
    for (let i = vanaf; i >= 0 && i < lijst.length; i += stap) {
      if (!lijst[i]?.optie.uitgeschakeld) return i;
    }
    return -1;
  }

  function laatsteBruikbare(lijst: readonly WeergaveOptie[]): number {
    return volgendeBruikbare(lijst, lijst.length - 1, -1);
  }

  const toonMaakNieuw = Boolean(maakNieuw && tekst.trim() !== "" && gefilterd.length === 0);
  const heeftOpties = gefilterd.length > 0 || toonMaakNieuw;
  const actiefPortaalDoel = portaalDoel ?? (typeof document !== "undefined" ? document.body : null);
  const lijstZichtbaar = open && heeftOpties && Boolean(actiefPortaalDoel);
  const effectiefActief =
    open && actief >= 0 && actief < gefilterd.length && !gefilterd[actief]?.optie.uitgeschakeld
      ? actief
      : open && actief >= gefilterd.length && gefilterd.length > 0
        ? laatsteBruikbare(gefilterd)
        : -1;
  const actieveOptie = lijstZichtbaar
    ? effectiefActief >= 0
      ? gefilterd[effectiefActief]?.sleutel
      : toonMaakNieuw
        ? maakNieuwOptieId
        : undefined
    : undefined;

  function toets(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (open) {
        const volgende = volgendeBruikbare(gefilterd, Math.max(effectiefActief + 1, 0), 1);
        if (volgende >= 0) setActief(volgende);
      } else {
        setPortaalDoel(bepaalPortaalDoel(e.currentTarget));
        setOpen(true);
        const pos = gekozenPositie();
        setActief(pos >= 0 ? pos : volgendeBruikbare(gefilterd, 0, 1));
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (open) {
        const vorige = effectiefActief < 0 ? laatsteBruikbare(gefilterd) : volgendeBruikbare(gefilterd, effectiefActief - 1, -1);
        if (vorige >= 0) setActief(vorige);
      } else {
        setPortaalDoel(bepaalPortaalDoel(e.currentTarget));
        setOpen(true);
        const pos = gekozenPositie();
        setActief(pos >= 0 ? pos : laatsteBruikbare(gefilterd));
      }
    } else if (e.key === "Enter") {
      // Tijdens IME-samenstelling bevestigt Enter de samenstelling, niet het veld.
      if (e.nativeEvent.isComposing) return;
      if (open && toonMaakNieuw && maakNieuw) {
        e.preventDefault();
        wisSelectieFout();
        maakNieuw.onMaak(tekst.trim());
        setTekst(null);
        setOpen(false);
        return;
      }
      const markering = open && effectiefActief >= 0 ? gefilterd[effectiefActief] : undefined;
      if (markering && !markering.optie.uitgeschakeld) {
        e.preventDefault();
        kies(markering);
      } else if (open || getypt !== null) {
        // Nog niets gemarkeerd (of niets gevonden) terwijl er gezocht wordt: Enter blokkeert
        // verzending (F34) en toont direct zichtbare foutfeedback. Pas zonder open lijst en zonder
        // halve zoektekst verzendt Enter het formulier zoals in elk tekstveld.
        e.preventDefault();
        setSelectieMislukt(true);
        setSelectieMelding(maakSelectieFoutMelding(geenResultaat, gefilterd.length === 0));
        setSelectiePoging((p) => p + 1);
      }
    } else if (e.key === "Escape") {
      if (open) {
        e.preventDefault();
        e.stopPropagation();
        wisSelectieFout();
        setOpen(false);
        setTekst(null);
      }
    }
  }

  useEffect(() => {
    if (!lijstZichtbaar || !actieveOptie) return;
    const optieEl = document.getElementById(actieveOptie);
    optieEl?.scrollIntoView?.({ block: "nearest" });
  }, [lijstZichtbaar, actieveOptie]);

  const effectieveFout = fout || (!disabled && selectieMislukt ? SELECTIE_FOUT : null);
  const beschrijving =
    [
      effectieveFout ? `${id}-fout` : null,
      !disabled && selectieMislukt ? selectieStatusId : null,
      hulptekst ? `${id}-hulp` : null,
      doorgegevenBeschrijving,
    ]
      .filter(Boolean)
      .join(" ") || undefined;
  const liveMeldingTekst = selectieMelding ? (selectiePoging % 2 === 0 ? `${selectieMelding}\u00A0` : selectieMelding) : "";

  return (
    <div className={`relative ${className}`} data-immersief={immersief === false ? undefined : "focus"}>
      <div data-veldlabel="" className={labelVerborgen && !uitleg ? "sr-only" : "mb-1 flex flex-wrap items-baseline justify-between gap-2"}>
        {uitleg ? (
          <span className="min-w-0 whitespace-nowrap text-label-md leading-snug">
            <label htmlFor={id} className={labelVerborgen ? "sr-only" : "whitespace-normal text-label-md leading-snug font-semibold text-on-surface"}>
              {label}
            </label>
            {/* R5-1: woordverbinder (U+2060) bindt het pictogram aan het laatste woord; Chromium breekt anders vóór een inline-flex. */}
            {"\u2060"}
            <span className="ml-1 inline-flex h-4 items-center align-middle">
              <VeldUitlegKnop label={label} uitleg={uitleg} />
            </span>
          </span>
        ) : (
          <label htmlFor={id} className="text-label-md font-semibold text-on-surface">
            {label}
          </label>
        )}
        <span className="flex items-center gap-2">
          {labelMeta && !labelVerborgen ? <span className="text-body-sm text-on-surface-variant">{labelMeta}</span> : null}
          <VeldFoutBadge fout={effectieveFout} />
        </span>
      </div>
      {meervoudig && gekozenMeervoudig.length > 0 ? (
        <ul aria-label={`Gekozen ${label}`} className="mb-1 flex flex-wrap gap-1">
          {gekozenMeervoudig.map(({ sleutel, optie: o }) => (
            <li key={sleutel} className="inline-flex min-h-9 items-center gap-1 rounded-md border border-outline-variant bg-surface-container-low px-2 text-body-md text-on-surface">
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
      <div ref={refs.setReference}>
        <div
          className="group/veld relative"
          data-zoekkeuze-veld={zwevend ? "" : undefined}
          data-open={zwevend && open && !disabled && Boolean(actiefPortaalDoel) ? "" : undefined}
          data-gekozen={zwevend && !meervoudig && gekozen ? "" : undefined}
        >
          <input
            {...invoerAriaRest}
            ref={(el) => {
              invoer.current = el;
              if (el) {
                const doel = bepaalPortaalDoel(el);
                setPortaalDoel((huidig) => (huidig === doel ? huidig : doel));
              }
              if (typeof ref === "function") ref(el);
              else if (ref) ref.current = el;
            }}
            id={id}
            type="text"
            role="combobox"
            data-immersief={immersieVariant}
            aria-expanded={lijstZichtbaar}
            aria-haspopup="listbox"
            aria-controls={lijstZichtbaar ? lijstId : undefined}
            aria-autocomplete="list"
            aria-activedescendant={actieveOptie}
            aria-invalid={effectieveFout ? true : doorgegevenOngeldig}
            aria-describedby={beschrijving}
            aria-required={required || invoerAriaRest["aria-required"]}
            data-sluit-escape-zelf={open ? "" : undefined}
            autoComplete="off"
            spellCheck={false}
            autoFocus={autoFocus}
            className={`${veldstijl} ${!disabled && selectieMislukt ? "border-2 border-error bg-status-kritiek-vlak" : ""}${grootte === "compact" ? " text-body-md" : ""}${mono ? " font-mono" : ""} disabled:cursor-not-allowed disabled:border-dashed disabled:bg-disabled-vlak disabled:text-on-disabled`}
            placeholder={placeholder}
            value={tekst}
            disabled={disabled}
            required={required}
            onChange={(e) => {
              invoer.current?.setCustomValidity("");
              wisSelectieFout();
              const nieuweTekst = e.target.value;
              const nieuweLijst = maakGefilterd(genormaliseerd, nieuweTekst, null, max, meervoudig, recentWaarden);
              setPortaalDoel(bepaalPortaalDoel(e.currentTarget));
              setTekst(nieuweTekst);
              setGekozenSleutel(null);
              setOpen(true);
              setActief(volgendeBruikbare(nieuweLijst, 0, 1));
              if (!meervoudig && waarde) onChange("");
              onGetypt?.(nieuweTekst);
            }}
            onFocus={(e) => {
              // Bij het openen door focus is alleen een eerder gekozen optie gemarkeerd: Enter mag
              // nooit een optie kiezen die de gebruiker niet heeft aangewezen.
              wisSelectieFout();
              setPortaalDoel(bepaalPortaalDoel(e.currentTarget));
              setOpen(true);
              setActief(meervoudig ? volgendeBruikbare(gefilterd, 0, 1) : gekozenPositie());
            }}
            onBlur={(e) => {
              // Klik op een optie gebeurt met mousedown + preventDefault; dit is een echte blur. Wat
              // half getypt is zonder keuze, vervalt: alleen een optie uit de lijst telt.
              wisSelectieFout();
              setOpen(false);
              setTekst(null);
              onBlur?.(e);
            }}
            onKeyDown={toets}
          />
          <ChevronDown
            size={16}
            aria-hidden="true"
            data-keuze-chevron=""
            className={`pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 ${disabled ? "text-on-disabled" : "text-on-surface-variant"} transition-transform duration-150 [.animaties-uit_&]:transition-none ${open ? "rotate-180" : ""}`}
          />
          {!effectieveFout ? (
            <span
              aria-hidden="true"
              data-focus-lijn=""
              className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-center scale-x-0 rounded-b-md bg-[var(--immersie-accent-2)] transition-transform duration-150 group-focus-within/veld:scale-x-100 [.animaties-uit_&]:transition-none"
            />
          ) : null}
          {zwevend ? <span aria-hidden="true" data-zoekkeuze-contact="" /> : null}
        </div>
        {effectieveFout ? <VeldFout id={id} fout={effectieveFout} hulp={hulpInFout} uitlegTabbaar={Boolean(fout)} /> : null}
      </div>
      <div id={selectieStatusId} role="status" aria-live="assertive" aria-atomic="true" className="sr-only">
        {liveMeldingTekst}
      </div>
      {open && actiefPortaalDoel && !heeftOpties
        ? createPortal(
            <div
              ref={refs.setFloating}
              style={floatingStyles}
              data-zoekkeuze-lijst={zwevend ? immersieVariant : undefined}
              onMouseDown={(e) => e.preventDefault()}
              className="z-50 max-h-64 min-w-[min(18rem,calc(100vw-2rem))] max-w-[calc(100vw-2rem)] overflow-y-auto rounded-md border border-outline-variant bg-surface-container-lowest py-1 shadow-lg"
            >
              <p className="px-3 py-2 text-body-md text-on-surface-variant">{geenResultaat}</p>
              {!disabled && getypt !== null && tekst !== "" ? (
                <div className="border-t border-outline-variant px-2 pb-1 pt-1">
                  <button
                    type="button"
                    tabIndex={-1}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                      invoer.current?.setCustomValidity("");
                      wisSelectieFout();
                      const nieuweLijst = maakGefilterd(genormaliseerd, "", null, max, meervoudig, recentWaarden);
                      setTekst("");
                      setGekozenSleutel(null);
                      setOpen(true);
                      setActief(volgendeBruikbare(nieuweLijst, 0, 1));
                      if (!meervoudig && waarde) onChange("");
                      onGetypt?.("");
                      invoer.current?.focus();
                    }}
                    className="flex min-h-11 w-full items-center gap-1.5 rounded-md px-2 text-left text-label-md text-primary hover:bg-surface-container-low"
                  >
                    <X size={14} aria-hidden="true" />
                    <span>Zoektekst wissen</span>
                  </button>
                </div>
              ) : null}
            </div>,
            actiefPortaalDoel,
          )
        : null}
      {open && actiefPortaalDoel && heeftOpties
        ? createPortal(
            <ul
              ref={refs.setFloating}
              id={lijstId}
              role="listbox"
              aria-label={label}
              aria-multiselectable={meervoudig || undefined}
              style={floatingStyles}
              data-zoekkeuze-lijst={zwevend ? immersieVariant : undefined}
              onMouseDown={(e) => e.preventDefault()}
              className="z-50 max-h-64 min-w-[min(18rem,calc(100vw-2rem))] max-w-[calc(100vw-2rem)] overflow-y-auto rounded-md border border-outline-variant bg-surface-container-lowest py-1 shadow-lg"
            >
              {gefilterd.map((item, i) => {
                const { sleutel, optie: o, groep } = item;
                const vorige = gefilterd[i - 1];
                const kop = groep === "recent" && vorige?.groep !== "recent" ? recentLabel : groep === "alle" && recentWaarden.size > 0 && vorige?.groep === "recent" ? "Alle opties" : null;
                return (
                  <li key={sleutel} role="presentation">
                    {kop ? <p className="px-3 pb-1 pt-2 text-label-sm font-semibold uppercase tracking-wide text-on-surface-variant">{kop}</p> : null}
                    <div
                      id={sleutel}
                      role="option"
                      data-actief={i === effectiefActief && !o.uitgeschakeld ? "" : undefined}
                      aria-selected={meervoudig ? o.waarde !== "" && waarden.includes(o.waarde) : gekozen?.sleutel === sleutel}
                      aria-disabled={o.uitgeschakeld || undefined}
                      className={`px-3 py-2 text-body-md ${
                        o.uitgeschakeld
                          ? "cursor-not-allowed text-on-surface-variant opacity-60"
                          : i === effectiefActief
                            ? "cursor-pointer bg-surface-container text-on-surface"
                            : "cursor-pointer text-on-surface"
                      }`}
                      onMouseDown={(e) => {
                        e.preventDefault();
                        if (!o.uitgeschakeld) kies(item);
                      }}
                      onMouseEnter={() => {
                        if (!o.uitgeschakeld) setActief(i);
                      }}
                    >
                      {o.label}
                      {zwevend && (meervoudig ? o.waarde !== "" && waarden.includes(o.waarde) : gekozen?.sleutel === sleutel) ? (
                        <Check size={18} strokeWidth={1.8} aria-hidden="true" data-optie-vink="" />
                      ) : null}
                    </div>
                  </li>
                );
              })}
              {toonMaakNieuw && maakNieuw ? (
                <li role="presentation" className="px-2 py-1">
                  <button
                    id={maakNieuwOptieId}
                    type="button"
                    role="option"
                    aria-selected={false}
                    className="flex min-h-11 w-full items-center rounded-md bg-surface-container-low px-2 text-left text-body-md text-primary hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-secondary"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                      wisSelectieFout();
                      maakNieuw.onMaak(tekst.trim());
                      setTekst(null);
                      setOpen(false);
                    }}
                  >
                    {maakNieuw.label.replace("{tekst}", tekst.trim())}
                  </button>
                </li>
              ) : null}
            </ul>,
            actiefPortaalDoel,
          )
        : null}
      {hulptekst ? <p id={`${id}-hulp`} className="mt-1 text-body-sm text-on-surface-variant">{hulptekst}</p> : null}
    </div>
  );
});
