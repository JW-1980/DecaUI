import { CalendarDays, Check, ChevronDown, Search, X } from "lucide-react";
import {
  forwardRef,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { createPortal } from "react-dom";
import { datumAlsInvoer, datumBinnenBereik, datumFout, leesDatum, maskeerDatumInvoer, type GelezenDatum } from "../datum-invoer";
import { Zoekkeuze } from "./Zoekkeuze";
import { Kalender, datumVoluit } from "./Kalender";
import { useDatumTekst } from "./useDatumTekst";
import { metHeleDatums, VeldFout, VeldFoutBadge } from "./VeldFout";
import { Tip } from "../animaties/premium";
import { useImmersieVariant, type ImmersiefOptie } from "../animaties/immersie";
import { VeldUitlegKnop, type VeldUitlegInhoud } from "./VeldUitleg";

/** Compact verkleint de tekst en de padding, maar houdt de 44px-aanraakmaat. */
export type InvoerGrootte = "normaal" | "compact";

interface VeldBasis {
  label: string;
  /** Korte meta rechts naast het label, bijvoorbeeld "Standaard gevuld" of "Optioneel". */
  labelMeta?: ReactNode;
  /** Verberg het label visueel (tabelrij of filterbalk); het blijft voor schermlezers bestaan. */
  labelZichtbaar?: boolean;
  hulptekst?: ReactNode;
  /**
   * Toon de hulptekst ook als er een fout is (standaard `false`, PASSKEY-COMP-2/F27): de foutmelding
   * noemt de oplossing al en de hulptekst zou haar herhalen. Zolang er een fout is, staat de
   * hulptekst niet onder het veld en niet in `aria-describedby`; ze blijft bereikbaar in de
   * uitleg-popover van de foutmelding (*Hulp bij dit veld*), zodat onafhankelijke informatie niet
   * verdwijnt (F-C1). Zet `hulpBijFout` als de hulptekst iets zegt dat de foutmelding niet zegt en
   * onder het veld moet blijven. Zonder fout is de hulptekst er weer.
   */
  hulpBijFout?: boolean;
  /** Nederlandse foutmelding, gekoppeld aan het veld (UI-spec §8). */
  fout?: string | null;
  grootte?: InvoerGrootte;
  /** Een eigen id voor het veld; standaard een gegenereerd id. Hulp- en foutteksten volgen dit id. */
  id?: string;
  /** Vaste-breedteletter voor sleutels, certificaten en codes. */
  mono?: boolean;
  /** Uitleg bij dit veld (HULP-3): een i-icoon naast het label met een korte tekst en "Meer uitleg". */
  uitleg?: VeldUitlegInhoud;
  /** Per-scherm of expliciete opt-in voor immersieve variant (`invoerveld·3`, `keuzelijst·D2`, `datumveld·D1`, `bedragveld·1`). */
  immersief?: ImmersiefOptie;
}

// INVOER-STREEP (besluit operator 09-12-2026): uitgeschakeld krijgt ook een gestreepte rand, gelijk aan Wachtwoordveld.
// D-1: invoerranden gebruiken `outline` (#757684), niet `outline-variant`. Minimaal 44 px hoog
// (`docs/TOEGANKELIJKHEID.md` §2.2), gelijk aan de commandoknop.
const veldstijl =
  "w-full min-h-11 rounded-md border border-outline bg-surface-container-lowest px-3 text-body-lg text-on-surface placeholder:text-placeholder transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-secondary focus-visible:shadow-veld-focus aria-invalid:border-2 aria-invalid:border-error aria-invalid:bg-status-kritiek-vlak disabled:cursor-not-allowed disabled:border-dashed disabled:bg-disabled-vlak disabled:text-on-disabled";
const veldstijlCompact =
  "w-full min-h-11 rounded-md border border-outline bg-surface-container-lowest px-2 text-body-md text-on-surface placeholder:text-placeholder transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-secondary focus-visible:shadow-veld-focus aria-invalid:border-2 aria-invalid:border-error aria-invalid:bg-status-kritiek-vlak disabled:cursor-not-allowed disabled:border-dashed disabled:bg-disabled-vlak disabled:text-on-disabled";

function veldStijl(grootte: InvoerGrootte = "normaal"): string {
  return grootte === "compact" ? veldstijlCompact : veldstijl;
}

// Invoergroep (Tailwind-patroon): één rand om het geheel, een niet-bewerkbaar voor- of achtervoegsel
// als eigen vak met een scheidingsrand, en het invoerveld zonder eigen rand. De rand van de groep
// kleurt rood bij een fout; de focusring staat op de groep, zodat het geheel één bediening lijkt.
// DATUMVELD-HOOGTE-1 (besluit operator 12-12-2026): de groep zelf draagt de veldhoogte `min-h-11` (border-box, rand
// inbegrepen), net als `veldstijl`; de delen erin rekken mee zonder eigen minimum. Zo is een groep (Datumveld,
// Bedragveld, velden met voor- of achtervoegsel) even hoog als Invoerveld en Keuzelijst in plaats van 2 px hoger.
// Geen `overflow-hidden`: dan kan de kalenderknop van Datumveld 1 px over de rand heen reiken en zo een raakvlak van
// 44 px hebben (TOEGANKELIJKHEID §2.2) zonder het veld hoger te maken; de voor- en achtervoegsels volgen de hoek zelf.
// De focusring van de groep hoort bij het invoerveld zelf; een knop in de groep (kalender) toont zijn eigen ring,
// zodat er nooit twee ringen tegelijk staan (ontwerpreview standaardcomponenten 2, punt 6).
const groepStijl = "flex min-h-11 w-full items-stretch rounded-md border bg-surface-container-lowest has-[input:disabled]:border-dashed has-[input:disabled]:bg-disabled-vlak transition-colors duration-150 has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-secondary has-[input:focus-visible]:shadow-veld-focus";
const groepInvoer =
  "min-w-0 flex-1 bg-transparent px-3 text-body-lg text-on-surface placeholder:text-placeholder focus:outline-none disabled:cursor-not-allowed disabled:text-on-disabled";
const groepInvoerCompact =
  "min-w-0 flex-1 bg-transparent px-2 text-body-md text-on-surface placeholder:text-placeholder focus:outline-none disabled:cursor-not-allowed disabled:text-on-disabled";
const groepToevoeging =
  "inline-flex shrink-0 select-none items-center bg-surface-container px-3 text-body-lg text-on-surface-variant";

// Het voor- of achtervoegsel is een `span`, geen uitgeschakeld `input`: een uitgeschakeld veld wordt
// overgeslagen door toetsenbord en schermlezers en voegt een formulierbesturing zonder eigen label toe.
// Visueel leest het vak als een niet-bewerkbaar deel van dezelfde invoergroep.

function Toelichting({
  id,
  hulptekst,
  fout,
  hulpBijFout = false,
}: {
  id: string;
  hulptekst?: ReactNode;
  fout?: string | null;
  hulpBijFout?: boolean;
}) {
  return (
    <>
      {hulptekst && (!fout || hulpBijFout) ? (
        <p id={`${id}-hulp`} className="mt-1 text-body-sm text-on-surface-variant">
          {metHeleDatums(hulptekst)}
        </p>
      ) : null}
      {fout ? <VeldFout id={id} fout={fout} hulp={hulptekst && !hulpBijFout ? hulptekst : undefined} /> : null}
    </>
  );
}

function VeldLabel({
  id,
  label,
  meta,
  fout,
  verborgen,
  uitleg,
}: {
  id: string;
  label: string;
  meta?: ReactNode;
  fout?: string | null;
  verborgen?: boolean;
  uitleg?: VeldUitlegInhoud;
}) {
  const labelElement = (
    <label htmlFor={id} className="whitespace-normal text-label-md leading-snug font-semibold text-on-surface">
      {label}
    </label>
  );
  return (
    <div data-veldlabel="" className={verborgen && !uitleg ? "sr-only" : "mb-1 flex flex-wrap items-baseline justify-between gap-2"}>
      {uitleg ? (
        // R4-2: label en uitlegknop lopen als tekst door, zodat het pictogram direct na het laatste woord staat,
        // ook als het label over twee regels gaat.
        <span className="min-w-0 whitespace-nowrap text-label-md leading-snug">
          <span className={verborgen ? "sr-only" : undefined}>{labelElement}</span>
          {/* R5-1: woordverbinder (U+2060) bindt het pictogram aan het laatste woord; Chromium breekt anders vóór een inline-flex. */}
          {"\u2060"}
          <span className="ml-1 inline-flex h-4 items-center align-middle">
            <VeldUitlegKnop label={label} uitleg={uitleg} />
          </span>
        </span>
      ) : (
        labelElement
      )}
      <span className="flex items-center gap-2">
        {meta ? <span className="text-body-sm text-on-surface-variant">{meta}</span> : null}
        <VeldFoutBadge fout={fout} />
      </span>
    </div>
  );
}

function beschrijving(id: string, hulptekst?: ReactNode, fout?: string | null, eenheidId?: string | null, hulpBijFout = false) {
  const ids = [hulptekst && (!fout || hulpBijFout) ? `${id}-hulp` : null, fout ? `${id}-fout` : null, eenheidId ?? null].filter(Boolean);
  return ids.length ? ids.join(" ") : undefined;
}

export type InvoerveldProps = VeldBasis &
  Omit<InputHTMLAttributes<HTMLInputElement>, "id"> & {
    /** Decoratie vóór de waarde (bijvoorbeeld `€`); nooit onderdeel van de invoerwaarde. */
    voorvoegsel?: ReactNode;
    /** Decoratie na de waarde (bijvoorbeeld `%`); nooit onderdeel van de invoerwaarde. */
    nasuffix?: ReactNode;
    /** Bedieningsknop na de waarde in dezelfde invoergroep (bijvoorbeeld de rekenmachine van `Bedragveld`), los van de eenheidstekst in `nasuffix`. */
    achtervoegselActie?: ReactNode;
    /** Interne component-id voor samengestelde velden (`bedragveld`, `datumveld`) zodat zij hun eigen immersiecode lezen. */
    immersiefComponentId?: string;
    /**
     * Zoekvariant: een zoekpictogram links in het veld en, zodra er tekst staat en `onWissen` is
     * gegeven, een wisknop rechts. Niet te combineren met voor- of nasuffix.
     */
    zoek?: boolean;
    /** Wist het zoekveld; zonder deze callback toont de zoekvariant geen wisknop. */
    onWissen?: () => void;
    /** Toegankelijke naam van de wisknop; standaard "Zoekveld wissen". */
    wisLabel?: string;
  };

/** Tekstveld met label, hulptekst en foutmelding. */
export const Invoerveld = forwardRef<HTMLInputElement, InvoerveldProps>(function Invoerveld(
  {
    label,
    labelMeta,
    labelZichtbaar = true,
    hulptekst,
    hulpBijFout = false,
    fout,
    className = "",
    voorvoegsel,
    nasuffix,
    achtervoegselActie,
    immersiefComponentId,
    immersief,
    grootte = "normaal",
    id: eigenId,
    mono = false,
    zoek = false,
    onWissen,
    wisLabel = "Zoekveld wissen",
    uitleg,
    "aria-describedby": doorgegevenBeschrijving,
    "aria-invalid": doorgegevenOngeldig,
    ...rest
  },
  ref,
) {
  const immersieVariant = useImmersieVariant(immersiefComponentId ?? "invoerveld", immersief);
  const gegenereerd = useId();
  const id = eigenId ?? gegenereerd;
  if (rest.type === "hidden") {
    return <input ref={ref} id={id} {...rest} type="hidden" />;
  }
  const groep = !zoek && Boolean(voorvoegsel || nasuffix || achtervoegselActie);
  const eenheid = [voorvoegsel, nasuffix]
    .filter((deel): deel is string => typeof deel === "string" && deel.trim() !== "")
    .join(" ");
  const eenheidId = eenheid ? `${id}-eenheid` : null;
  const beschrevenDoor = [beschrijving(id, hulptekst, fout, eenheidId, hulpBijFout), doorgegevenBeschrijving]
    .filter(Boolean)
    .join(" ");
  const invoer = (
    <input
      {...(zoek ? { type: "search" } : {})}
      {...rest}
      ref={ref}
      id={id}
      className={`${groep ? (grootte === "compact" ? groepInvoerCompact : groepInvoer) : veldStijl(grootte)}${mono ? " font-mono" : ""}${zoek ? " pl-10! pr-12! [&::-webkit-search-cancel-button]:appearance-none" : ""}`}
      aria-invalid={fout ? true : doorgegevenOngeldig}
      aria-describedby={beschrevenDoor || undefined}
    />
  );
  const zoekInhoud =
    zoek && rest.value !== undefined && String(rest.value) !== "" && onWissen ? (
      <Tip tekst={wisLabel} className="absolute inset-y-0 right-0 inline-flex" uitlijning="einde">
        <button
          type="button"
          aria-label={wisLabel}
          disabled={rest.disabled}
          onClick={onWissen}
          className="inline-flex size-11 items-center justify-center rounded-md text-on-surface-variant hover:bg-surface-container-high focus-visible:outline-2 focus-visible:outline-secondary disabled:cursor-not-allowed"
        >
          <X size={16} aria-hidden="true" />
        </button>
      </Tip>
    ) : null;
  const focusLijn = !fout ? (
    <span
      aria-hidden="true"
      data-focus-lijn=""
      className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-center scale-x-0 rounded-b-md bg-[var(--immersie-accent-2)] transition-transform duration-150 group-focus-within/veld:scale-x-100 [.animaties-uit_&]:transition-none"
    />
  ) : null;
  return (
    <div className={className} data-immersief={immersief === false ? undefined : "focus"}>
      <VeldLabel id={id} label={label} meta={labelMeta} fout={fout} verborgen={!labelZichtbaar} uitleg={uitleg} />
      {groep ? (
        <div data-invoergroep="" data-immersief={immersieVariant} className={`group/veld relative ${groepStijl} ${fout ? "border-2 border-error bg-status-kritiek-vlak" : "border-outline"}`}>
          {voorvoegsel ? (
            <span className={`${groepToevoeging} rounded-l-[inherit] border-r border-outline`} aria-hidden={typeof voorvoegsel === "string" ? true : undefined}>
              {voorvoegsel}
            </span>
          ) : null}
          {invoer}
          {nasuffix ? (
            <span className={`${groepToevoeging} rounded-r-[inherit] border-l border-outline`} aria-hidden={typeof nasuffix === "string" ? true : undefined}>
              {nasuffix}
            </span>
          ) : null}
          {achtervoegselActie}
          {focusLijn}
        </div>
      ) : zoek ? (
        <div data-zoekveld="" data-immersief={immersieVariant} className="group/veld relative">
          <Search size={16} aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-on-surface-variant" />
          {invoer}
          {zoekInhoud}
          {focusLijn}
        </div>
      ) : immersieVariant ? (
        <div data-immersief={immersieVariant} className="group/veld relative w-full">
          {invoer}
          {focusLijn}
        </div>
      ) : (
        <div className="group/veld relative w-full">
          {invoer}
          {focusLijn}
        </div>
      )}
      {eenheidId ? (
        <span id={eenheidId} className="sr-only">
          {eenheid}
        </span>
      ) : null}
      <Toelichting id={id} hulptekst={hulptekst} fout={fout} hulpBijFout={hulpBijFout} />
    </div>
  );
});

export type TekstvakProps = VeldBasis & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id">;

/**
 * Tekstvak van meerdere regels met dezelfde label-, hulp- en foutkoppeling als `Invoerveld`. De
 * minimumhoogte is 44 px, zodat ook dit veld met de vinger te raken is.
 */
export const Tekstvak = forwardRef<HTMLTextAreaElement, TekstvakProps>(function Tekstvak(
  { label, labelMeta, labelZichtbaar = true, hulptekst, hulpBijFout = false, fout, className = "", grootte = "normaal", rows = 4, id: eigenId, mono = false, "aria-describedby": doorgegeven, uitleg, ...rest },
  ref,
) {
  const gegenereerd = useId();
  const id = eigenId ?? gegenereerd;
  return (
    <div className={className} data-immersief="focus">
      <VeldLabel id={id} label={label} meta={labelMeta} fout={fout} verborgen={!labelZichtbaar} uitleg={uitleg} />
      <div className="group/veld relative">
        <textarea
          ref={ref}
          id={id}
          rows={rows}
          aria-invalid={fout ? true : undefined}
          aria-describedby={[beschrijving(id, hulptekst, fout, null, hulpBijFout), doorgegeven].filter(Boolean).join(" ") || undefined}
          className={`block ${veldStijl(grootte)} min-h-11 py-2${mono ? " font-mono" : ""}`}
          {...rest}
        />
        {!fout ? (
          <span
            aria-hidden="true"
            data-focus-lijn=""
            className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-center scale-x-0 rounded-b-md bg-[var(--immersie-accent-2)] transition-transform duration-150 group-focus-within/veld:scale-x-100 [.animaties-uit_&]:transition-none"
          />
        ) : null}
      </div>
      <Toelichting id={id} hulptekst={hulptekst} fout={fout} hulpBijFout={hulpBijFout} />
    </div>
  );
});

export interface DatumveldProps extends Omit<InvoerveldProps, "type" | "inputMode" | "value" | "onChange" | "voorvoegsel" | "nasuffix"> {
  /** Weergavetekst in de vaste Nederlandse notatie (`23-11-2026`). Niet nodig in ISO-modus (`iso`). */
  waarde?: string;
  onWijzig?: (tekst: string) => void;
  /**
   * ISO-modus: de waarde als ISO-datum (`2026-11-23`), `null` of een lege tekst. Het veld houdt de getypte
   * tekst zelf bij (zoals `Datumbereik`); een scherm met een ISO-state heeft geen eigen tekststate nodig.
   */
  iso?: string | null;
  /** ISO-modus: de gelezen datum, of `null` als het veld leeg of ongeldig is. Nooit een ongeldige waarde. */
  onIso?: (iso: string | null) => void;
  /** De gelezen ISO-datum (`2026-11-23`); `null` als de invoer leeg of ongeldig is. */
  onGelezen?: (uitkomst: GelezenDatum) => void;
  /** ISO-grenzen; een datum buiten het bereik is een duidelijke fout. */
  min?: string;
  max?: string;
  /**
   * Knop met een kalender in een dialoog (besluit KEUZE-1-C8: de kalender voor alle datums). Standaard
   * aan; zet hem alleen uit waar een kalender echt nergens op slaat (bijvoorbeeld een geboortedatum
   * decennia terug), en leg dat vast bij het scherm.
   */
  kalender?: boolean;
  /** ISO-datum van vandaag voor de kalender (tests); standaard vandaag in Europe/Amsterdam. */
  vandaag?: string;
}

/**
 * Datumveld met één vaste notatie (`dd-mm-jjjj`). Tijdens het typen worden cijfers gemaskeerd; bij
 * blur wordt de datum gelezen en gevalideerd. Een onmogelijke datum (31-02) is een eigen fout, geen
 * stille correctie. Het contract houdt de ISO-vorm via `onGelezen`. De kalenderknop opent een
 * datumkiezer-dialoog (WAI-ARIA *Date Picker Dialog*): Escape of *Annuleren* sluit zonder wijziging,
 * een gekozen dag vult het veld; de focus gaat terug naar de knop.
 */
export const Datumveld = forwardRef<HTMLInputElement, DatumveldProps>(function Datumveld(
  { waarde: waardeVanBuiten, onWijzig: onWijzigVanBuiten, iso, onIso, onGelezen, min, max, fout, hulptekst, onBlur, kalender = true, vandaag, immersief, className = "", ...rest },
  ref,
) {
  const immersieVariant = useImmersieVariant("datumveld", immersief);
  const isoModus = iso !== undefined;
  const [isoTekst, setIsoTekst] = useDatumTekst(iso ?? "");
  const waarde = isoModus ? isoTekst : (waardeVanBuiten ?? "");
  const onWijzig = (tekst: string) => {
    if (isoModus) {
      setIsoTekst(tekst);
      const g = leesDatum(tekst);
      const nieuw = g.ok ? g.iso : null;
      if (nieuw !== (iso === "" || iso === null ? null : iso)) onIso?.(nieuw);
    }
    onWijzigVanBuiten?.(tekst);
  };
  const [aangeraakt, setAangeraakt] = useState(false);
  const [open, setOpen] = useState(false);
  const [positie, setPositie] = useState<{ top: number; left: number; boven: boolean; pijlRechts: number | null } | null>(null);
  const veldHouder = useRef<HTMLDivElement>(null);
  const knop = useRef<HTMLButtonElement>(null);
  const dialoog = useRef<HTMLDivElement>(null);
  const dialoogId = useId();
  const voorvertoningId = `${dialoogId}-voluit`;
  const gelezen = waarde.trim() === "" ? ({ ok: false, reden: "leeg" } as const) : leesDatum(waarde);
  const bereikFout = gelezen.ok && (min !== undefined || max !== undefined) && !datumBinnenBereik(gelezen.iso, min, max);
  const eigenFout = aangeraakt
    ? !gelezen.ok
      ? gelezen.reden === "leeg" && !rest.required
        ? null
        : datumFout(gelezen.reden)
      : bereikFout
        ? `Kies een datum tussen ${datumAlsInvoer(min ?? "1900-01-01")} en ${datumAlsInvoer(max ?? "2200-12-31")}.`
        : null
    : null;
  const actieveFout = fout ?? eigenFout;
  const datumVoorbeeld = gelezen.ok && !actieveFout && !bereikFout ? datumVoluit(gelezen.iso) : null;
  const lezingKaart = immersief !== false && immersieVariant === "datumveld·D2";
  // Het lezingkaartje komt alleen binnen als het na het eerste tonen verschijnt (catalogus: `.toon` wisselt pas na
  // invoer), zodat een formulier bij openen stil blijft (bewegingsbudget, regel 5).
  // Bijgehouden als state die tijdens het renderen wordt bijgesteld (geen ref lezen tijdens render).
  const heeftLezing = datumVoorbeeld !== null;
  const [lezingSpoor, setLezingSpoor] = useState({ heeft: heeftLezing, nieuw: false });
  if (lezingSpoor.heeft !== heeftLezing) setLezingSpoor({ heeft: heeftLezing, nieuw: heeftLezing });
  const lezingNieuw = lezingKaart && heeftLezing && lezingSpoor.nieuw;

  const sluit = () => {
    setOpen(false);
    knop.current?.focus();
  };
  useLayoutEffect(() => {
    if (!open || typeof window === "undefined") return;
    const werkPositieBij = () => {
      const anker = veldHouder.current ?? knop.current;
      if (!anker) return;
      const r = anker.getBoundingClientRect();
      const breedte = Math.min(352, Math.max(240, window.innerWidth - 32));
      const hoogte = dialoog.current?.offsetHeight ?? 360;
      // `datumveld·D1` zweeft 8 px onder het veld, met een pijltje naar de kalenderknop (diepte/datumveld.mjs r.117 en r.121).
      const tussenruimte = immersieVariant === "datumveld·D1" ? 8 : 4;
      const pastOnder = r.bottom + tussenruimte + hoogte <= window.innerHeight || r.top < hoogte;
      const top = pastOnder ? Math.max(8, r.bottom + tussenruimte) : Math.max(8, r.top - hoogte - tussenruimte);
      const left = Math.max(16, Math.min(r.right - breedte, window.innerWidth - breedte - 16));
      // Afstand van de rechterrand van de kalender tot het midden van de kalenderknop; buiten de kalender geen pijltje.
      const k = knop.current?.getBoundingClientRect();
      const midden = k ? left + breedte - (k.left + k.width / 2) : null;
      const pijlRechts = midden !== null && midden >= 16 && midden <= breedte - 16 ? Math.round(midden) : null;
      setPositie({ top, left, boven: !pastOnder, pijlRechts });
    };
    werkPositieBij();
    window.addEventListener("scroll", werkPositieBij, true);
    window.addEventListener("resize", werkPositieBij);
    return () => {
      window.removeEventListener("scroll", werkPositieBij, true);
      window.removeEventListener("resize", werkPositieBij);
    };
  }, [open, immersieVariant]);
  useEffect(() => {
    if (!open) return;
    const buiten = (e: MouseEvent) => {
      const doel = e.target as Node;
      if (dialoog.current?.contains(doel) || knop.current?.contains(doel)) return;
      setOpen(false);
    };
    document.addEventListener("mousedown", buiten);
    return () => document.removeEventListener("mousedown", buiten);
  }, [open]);

  // Alleen lezen: geen kalenderknop (er valt niets te kiezen), alleen het pictogram.
  const kalenderKnop = kalender && !rest.readOnly ? (
    <button
      ref={knop}
      type="button"
      disabled={rest.disabled || rest.readOnly}
      aria-haspopup="dialog"
      aria-expanded={open}
      aria-controls={open ? dialoogId : undefined}
      aria-label={gelezen.ok ? `Kies datum uit kalender, gekozen: ${datumVoluit(gelezen.iso)}` : "Kies datum uit kalender"}
      onClick={() => setOpen((o) => !o)}
      data-kalenderknop=""
      // Raakvlak 44 px: de knop reikt over de boven- en onderrand van de groep (die zelf 44 px hoog is, rand
      // inbegrepen), zodat het veld niet hoger wordt: 1 px over de gewone rand, 2 px over de foutrand (`border-2`).
      data-over-rand={fout ? "2" : "1"}
      className={`relative -mx-3 ${fout ? "-my-0.5 h-[calc(100%+4px)]" : "-my-px h-[calc(100%+2px)]"} grid min-h-11 w-11 place-items-center rounded-r-[inherit] text-on-surface-variant hover:bg-surface-container-high hover:text-primary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-secondary disabled:cursor-not-allowed`}
    >
      <CalendarDays size={18} aria-hidden="true" />
    </button>
  ) : (
    <CalendarDays size={16} aria-hidden="true" />
  );

  const datumBeschrevenDoor = [datumVoorbeeld ? voorvertoningId : null, rest["aria-describedby"]].filter(Boolean).join(" ") || undefined;

  return (
    <div ref={veldHouder} data-immersief={immersief === false ? undefined : (immersieVariant ?? "invoerhulp")} className={`relative ${className}`}>
      <Invoerveld
        ref={ref}
        {...rest}
        immersiefComponentId="datumveld-binnen"
        immersief={immersief === false ? false : undefined}
        aria-describedby={datumBeschrevenDoor}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        min={min}
        max={max}
        nasuffix={kalenderKnop}
        placeholder={rest.placeholder ?? "dd-mm-jjjj"}
        value={waarde}
        hulptekst={hulptekstOf(hulptekst)}
        // `datumveld·D2` (diepte/datumveld.mjs r.155): de hulptekst blijft ook bij een fout onder het veld staan.
        hulpBijFout={lezingKaart ? (rest.hulpBijFout ?? true) : rest.hulpBijFout}
        fout={actieveFout}
        onChange={(e) => {
          onWijzig(maskeerDatumInvoer(e.target.value));
        }}
        onPaste={(e) => {
          e.preventDefault();
          onWijzig(e.clipboardData.getData("text"));
        }}
        onBlur={(e) => {
          setAangeraakt(true);
          const genormaliseerd = leesDatum(e.target.value);
          if (genormaliseerd.ok) {
            const net = datumAlsInvoer(genormaliseerd.iso);
            if (net !== e.target.value) onWijzig(net);
            onGelezen?.(genormaliseerd);
          } else {
            onGelezen?.(genormaliseerd);
          }
          onBlur?.(e);
        }}
      />
      {lezingKaart ? (
        // `datumveld·D2` (diepte/datumveld.mjs r.94 en r.165–173): lezing en fout delen een vak van minstens 84 px
        // (r.165–167), zodat het blad niet verspringt. De lezing is een kaartje (`role="status"`, r.94) met een vinkje en
        // *Gelezen als* boven de datum; het komt alleen binnen als de lezing na het eerste tonen verschijnt. De fout blijft
        // de bestaande melding van het veld (`role="alert"`, aria-describedby) en ligt met CSS absoluut in dit vak.
        <div data-lezingvak="" className="mt-1.5">
          {datumVoorbeeld && !actieveFout ? (
            <p id={voorvertoningId} role="status" data-datum-voorbeeld="" data-lezingkaart="" data-lezing-nieuw={lezingNieuw ? "" : undefined}>
              <span data-lezing-vink="" aria-hidden="true">
                <Check size={16} strokeWidth={2.4} />
              </span>
              <span className="min-w-0">
                <small>Gelezen als</small>
                <strong>{datumVoorbeeld}</strong>
              </span>
            </p>
          ) : null}
        </div>
      ) : datumVoorbeeld && !lezingKaart ? (
        <p id={voorvertoningId} data-datum-voorbeeld="" className="mt-1 text-body-sm font-medium text-on-surface">
          {datumVoorbeeld}
        </p>
      ) : null}
      {open && typeof document !== "undefined"
        ? createPortal(
            <div
              ref={dialoog}
              id={dialoogId}
              role="dialog"
              aria-modal="true"
              aria-label="Kies een datum"
              data-datumkiezer-portaal=""
              data-datumveld-variant={immersief === false ? undefined : immersieVariant}
              data-plaatsing={positie ? (positie.boven ? "boven" : "onder") : undefined}
              data-pijl={positie?.pijlRechts != null ? "" : undefined}
              data-sluit-escape-zelf=""
              data-immersief="invoerhulp"
              style={
                positie
                  ? ({
                      top: `${positie.top}px`,
                      left: `${positie.left}px`,
                      ...(positie.pijlRechts != null ? { "--kalender-pijl-rechts": `${positie.pijlRechts}px` } : {}),
                    } as CSSProperties)
                  : undefined
              }
              className="anim-tip fixed z-50 w-[min(22rem,calc(100vw-2rem))] rounded-lg border border-outline-variant bg-surface-container-lowest p-3 shadow-lg"
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  e.preventDefault();
                  e.stopPropagation();
                  sluit();
                  return;
                }
                if (e.key !== "Tab") return;
                // Focus blijft in de dialoog (modaal patroon): Tab loopt rond.
                const focusbaar = [...(dialoog.current?.querySelectorAll<HTMLElement>('button:not([disabled]), [tabindex="0"]') ?? [])];
                if (focusbaar.length === 0) return;
                const eerste = focusbaar[0] as HTMLElement;
                const laatste = focusbaar[focusbaar.length - 1] as HTMLElement;
                if (e.shiftKey && document.activeElement === eerste) {
                  e.preventDefault();
                  laatste.focus();
                } else if (!e.shiftKey && document.activeElement === laatste) {
                  e.preventDefault();
                  eerste.focus();
                }
              }}
            >
              <Kalender
                waarde={gelezen.ok ? gelezen.iso : null}
                min={min}
                max={max}
                vandaag={vandaag}
                label={`Kalender voor ${rest.label}`}
                autoFocus
                onKies={(iso) => {
                  setAangeraakt(true);
                  onWijzig(datumAlsInvoer(iso));
                  onGelezen?.({ ok: true, iso });
                  sluit();
                }}
              />
              <div className="mt-2 flex justify-end">
                <button
                  type="button"
                  onClick={sluit}
                  className="min-h-11 rounded-md px-3 text-label-lg text-primary hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-secondary"
                >
                  Annuleren
                </button>
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
});

function hulptekstOf(hulptekst: ReactNode): ReactNode {
  if (hulptekst === false || hulptekst === "") return undefined;
  return hulptekst ?? "Gebruik dd-mm-jjjj, bijvoorbeeld 23-11-2026.";
}

/** Een optie in een keuzelijst; opeenvolgende opties met dezelfde groep staan onder één kop. */
export interface KeuzelijstOptie {
  waarde: string;
  label: string;
  uitgeschakeld?: boolean;
  groep?: string;
}

export type KeuzelijstProps = VeldBasis &
  Omit<SelectHTMLAttributes<HTMLSelectElement>, "id"> & {
    opties: KeuzelijstOptie[];
    /**
     * Zoeken in de lijst. `"automatisch"` kiest Zoekkeuze boven de twaalf opties; `true` altijd;
     * `false` (standaard) houdt de native select, zodat bestaande formulieren niet stil van vorm
     * veranderen. Een scherm kiest de zoekbare variant bewust.
     */
    zoekbaar?: boolean | "automatisch";
    /** Een echte lege optie bovenaan (`value=""`), zonder verzonnen waarde. */
    leegLabel?: string;
  };

type Optie = KeuzelijstOptie;

/** Opeenvolgende opties per groep; een optie zonder groep vormt een eigen blok zonder kop. */
function groepeer(opties: Optie[]): { groep?: string; opties: Optie[] }[] {
  const blokken: { groep?: string; opties: Optie[] }[] = [];
  for (const o of opties) {
    const laatste = blokken[blokken.length - 1];
    if (laatste && laatste.groep !== undefined && laatste.groep === o.groep) laatste.opties.push(o);
    else blokken.push({ groep: o.groep, opties: [o] });
  }
  return blokken;
}

/** Native keuzelijst (toegankelijk en toetsenbordvriendelijk zonder extra code). */
export const Keuzelijst = forwardRef<HTMLSelectElement, KeuzelijstProps>(function Keuzelijst(
  { label, labelMeta, labelZichtbaar = true, hulptekst, hulpBijFout = false, fout, opties, className = "", grootte = "normaal", zoekbaar = false, leegLabel, value, onChange, id: eigenId, mono = false, uitleg, immersief, ...rest },
  ref,
) {
  const immersieVariant = useImmersieVariant("keuzelijst", immersief);
  const gegenereerd = useId();
  const id = eigenId ?? gegenereerd;
  const [interneWaarde, setInterneWaarde] = useState(() => (typeof value === "string" ? value : String(value ?? rest.defaultValue ?? "")));
  const waardeNu = value !== undefined ? (typeof value === "string" ? value : String(value)) : interneWaarde;
  const zoek = zoekbaar === true || (zoekbaar === "automatisch" && opties.length > 12);
  if (zoek) {
    const zoekOpties = [
      ...(leegLabel ? [{ waarde: "", label: leegLabel }] : []),
      ...opties.map((o) => ({
        waarde: o.waarde,
        label: o.groep ? `${o.groep} · ${o.label}` : o.label,
        uitgeschakeld: o.uitgeschakeld,
      })),
    ];
    return (
      <>
        {rest.name ? (
          <input
            type="hidden"
            name={rest.name}
            form={rest.form}
            disabled={rest.disabled}
            value={waardeNu}
          />
        ) : null}
        <Zoekkeuze
          ref={ref as unknown as React.Ref<HTMLInputElement>}
          id={id}
          mono={mono}
          autoFocus={rest.autoFocus}
          label={label}
          labelMeta={labelMeta}
          labelVerborgen={!labelZichtbaar}
          hulptekst={fout && !hulpBijFout ? undefined : hulptekst}
          hulpInFout={fout && !hulpBijFout ? hulptekst : undefined}
          uitleg={uitleg}
          opties={zoekOpties}
          waarde={waardeNu}
          onChange={(waarde) => {
            setInterneWaarde(waarde);
            if (!onChange) return;
            const gebeurtenis = { target: { value: waarde, name: rest.name ?? "" } } as React.ChangeEvent<HTMLSelectElement>;
            onChange(gebeurtenis);
          }}
          onBlur={rest.onBlur ? (e) => rest.onBlur?.(e as unknown as FocusEvent<HTMLSelectElement>) : undefined}
          placeholder={leegLabel}
          fout={fout}
          aria-describedby={rest["aria-describedby"]}
          aria-label={rest["aria-label"]}
          aria-labelledby={rest["aria-labelledby"]}
          aria-invalid={rest["aria-invalid"]}
          aria-errormessage={rest["aria-errormessage"]}
          aria-required={rest["aria-required"]}
          immersief={immersief}
          disabled={rest.disabled}
          required={rest.required}
          grootte={grootte}
          geenResultaat="Geen resultaten."
          className={className}
        />
      </>
    );
  }
  const beschrevenDoor = [beschrijving(id, hulptekst, fout, null, hulpBijFout), rest["aria-describedby"]].filter(Boolean).join(" ");
  // Een lange gekozen optie wordt afgekapt (`truncate`); de volledige tekst staat dan in `title`.
  const gekozenLabel =
    waardeNu === "" && leegLabel ? leegLabel : opties.find((o) => String(o.waarde) === waardeNu)?.label;
  return (
    <div className={className} data-immersief={immersief === false ? undefined : "focus"}>
      <VeldLabel id={id} label={label} meta={labelMeta} fout={fout} verborgen={!labelZichtbaar} uitleg={uitleg} />
      <div className="group/keuze relative">
        <select
          ref={ref}
          id={id}
          data-immersief={immersieVariant}
          className={[veldStijl(grootte), "appearance-none truncate pr-10!", mono ? "font-mono" : ""].filter(Boolean).join(" ")}
          title={gekozenLabel}
          {...rest}
          aria-invalid={fout ? true : rest["aria-invalid"]}
          aria-describedby={beschrevenDoor || undefined}
          value={value}
          onChange={(e) => {
            if (value === undefined) setInterneWaarde(e.target.value);
            onChange?.(e);
          }}
        >
          {leegLabel ? <option value="">{leegLabel}</option> : null}
          {groepeer(opties).map((blok, i) => {
            const items = blok.opties.map((o) => (
              <option key={o.waarde} value={o.waarde} disabled={o.uitgeschakeld}>
                {o.label}
              </option>
            ));
            return blok.groep === undefined ? (
              items
            ) : (
              <optgroup key={`groep-${i}`} label={blok.groep}>
                {items}
              </optgroup>
            );
          })}
        </select>
        <ChevronDown
          size={16}
          aria-hidden="true"
          data-keuze-chevron=""
          className={`pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 ${rest.disabled ? "text-on-disabled" : "text-on-surface-variant"} transition-transform duration-150 group-focus-within/keuze:rotate-180 [.animaties-uit_&]:transition-none`}
        />
        {!fout ? (
          <span
            aria-hidden="true"
            data-focus-lijn=""
            className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-center scale-x-0 rounded-b-md bg-[var(--immersie-accent-2)] transition-transform duration-150 group-focus-within/keuze:scale-x-100 [.animaties-uit_&]:transition-none"
          />
        ) : null}
      </div>
      <Toelichting id={id} hulptekst={hulptekst} fout={fout} hulpBijFout={hulpBijFout} />
    </div>
  );
});

export interface MeervoudigeKeuzelijstProps extends Omit<VeldBasis, "id" | "mono"> {
  opties: KeuzelijstOptie[];
  waarden: readonly string[];
  onWijzig: (waarden: string[]) => void;
  disabled?: boolean;
  className?: string;
  /** Toegankelijke naam van de knop die een chip wegneemt; `{label}` wordt vervangen. */
  verwijderLabel?: string;
  /** Tekst bij de keuzelijst om een optie toe te voegen. */
  toevoegenLabel?: string;
}

/**
 * Meervoudige keuze met chips in plaats van een native multi-select. Elke chip heeft een eigen
 * verwijderknop; een native select voegt een optie toe. Zo blijft de bediening met toetsenbord en
 * schermlezer eenvoudig en is de selectie zichtbaar zonder Ctrl ingedrukt te houden.
 */
export function MeervoudigeKeuzelijst({
  label,
  labelMeta,
  uitleg,
  hulptekst,
  hulpBijFout = false,
  fout,
  grootte = "normaal",
  opties,
  waarden,
  onWijzig,
  disabled = false,
  className = "",
  verwijderLabel = "Verwijder {label}",
  toevoegenLabel = "Optie toevoegen",
}: MeervoudigeKeuzelijstProps) {
  const id = useId();
  const gekozen = opties.filter((o) => waarden.includes(o.waarde));
  const beschikbaar = opties.filter((o) => !waarden.includes(o.waarde) && !o.uitgeschakeld);
  const [toevoegen, setToevoegen] = useState("");
  return (
    <div className={className}>
      <div data-veldlabel="" className="mb-1 flex flex-wrap items-baseline justify-between gap-2">
        <span className="min-w-0 whitespace-nowrap text-label-md leading-snug">
          <span id={`${id}-label`} className="whitespace-normal text-label-md leading-snug font-semibold text-on-surface">
            {label}
          </span>
          {uitleg ? (
            <>
              {/* R5-1: woordverbinder (U+2060) bindt het pictogram aan het laatste woord; Chromium breekt anders vóór een inline-flex. */}
              {"\u2060"}
              <span className="ml-1 inline-flex h-4 items-center align-middle">
                <VeldUitlegKnop label={label} uitleg={uitleg} />
              </span>
            </>
          ) : null}
        </span>
        <span className="flex items-center gap-2">
          {labelMeta ? <span className="text-body-sm text-on-surface-variant">{labelMeta}</span> : null}
          <VeldFoutBadge fout={fout} />
        </span>
      </div>
      <div
        role="group"
        aria-labelledby={`${id}-label`}
        aria-describedby={beschrijving(id, hulptekst, fout, null, hulpBijFout)}
        className={`flex min-h-11 flex-wrap items-center gap-2 rounded-md border bg-surface-container-lowest p-2 transition-colors duration-150 focus-within:outline-2 focus-within:outline-secondary ${
          fout ? "border-2 border-error bg-status-kritiek-vlak" : "border-outline"
        }`}
      >
        {gekozen.length === 0 ? <span className="px-1 text-body-md text-on-surface-variant">Geen keuze.</span> : null}
        {gekozen.map((o) => (
          <span
            key={o.waarde}
            className="inline-flex min-h-9 items-center gap-1 rounded-md border border-outline-variant bg-surface-container-lowest px-2 text-body-md text-on-surface"
          >
            {o.label}
            <button
              type="button"
              disabled={disabled}
              aria-label={verwijderLabel.replace("{label}", o.label)}
              onClick={() => onWijzig(waarden.filter((w) => w !== o.waarde))}
              className="inline-flex size-11 items-center justify-center rounded text-on-surface-variant hover:bg-surface-container-high focus-visible:outline-2 focus-visible:outline-secondary disabled:cursor-not-allowed"
            >
              <X size={14} aria-hidden="true" />
            </button>
          </span>
        ))}
      </div>
      {beschikbaar.length > 0 ? (
        <label className="mt-2 flex flex-wrap items-center gap-2 text-body-sm text-on-surface-variant">
          {toevoegenLabel}
          <select
            value={toevoegen}
            disabled={disabled}
            onChange={(e) => {
              const waarde = e.target.value;
              if (waarde !== "") onWijzig([...waarden, waarde]);
              setToevoegen("");
            }}
            className={veldStijl(grootte)}
          >
            <option value="">Kies een optie</option>
            {beschikbaar.map((o) => (
              <option key={o.waarde} value={o.waarde}>
                {o.groep ? `${o.groep} · ${o.label}` : o.label}
              </option>
            ))}
          </select>
        </label>
      ) : null}
      <Toelichting id={id} hulptekst={hulptekst} fout={fout} hulpBijFout={hulpBijFout} />
    </div>
  );
}
