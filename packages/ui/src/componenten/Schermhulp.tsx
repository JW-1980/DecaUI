import { ChevronDown, Info, TriangleAlert } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent, type RefObject } from "react";

/** Eén veld op het scherm en wat de gebruiker daar invult. */
export interface Schermhulpveld {
  veld: string;
  uitleg: string;
}

/** Eén onderwerp uit de wet- en regelgeving, in gewone taal. */
export interface Schermhulpregel {
  onderwerp: string;
  uitleg: string;
}

/**
 * De inhoud van de helpfunctie bij één scherm (besluit HELP-1). De tekst is gewone taal en bevat
 * nooit een bron: geen webadres, geen artikelnummer, geen documentnaam. De bronnen staan intern in
 * `docs/HELP-BRONNEN.md`. `controleerSchermhulpinhoud` bewaakt dat.
 */
export interface Schermhulpinhoud {
  /** Korte basistekst: één tot drie zinnen. */
  kort: string;
  velden: Schermhulpveld[];
  regels: Schermhulpregel[];
  letOp?: string[];
}

/** Asynchrone lader voor schermhulp zodat deelbundels pas op aanvraag worden opgehaald. */
export interface SchermhulpLader {
  laad: () => Promise<Schermhulpinhoud | undefined>;
  nu?: () => Schermhulpinhoud | undefined;
}

export interface SchermhulpProps {
  inhoud: Schermhulpinhoud | SchermhulpLader;
  /**
   * Sleutel van het scherm (bijvoorbeeld de bestandsnaam zonder `.tsx`). Met een sleutel onthoudt de
   * hulp per scherm of hij open stond; zonder sleutel begint hij altijd dicht.
   */
  onthoudSleutel?: string;
  /** Kopniveau van de tussenkopjes (standaard 2: de paginatitel is h1). */
  niveau?: 2 | 3;
  labelMeer?: string;
  labelMinder?: string;
  kopVelden?: string;
  kopRegels?: string;
  kopLetOp?: string;
  /** Naam van het gebied voor schermlezers. */
  gebiedLabel?: string;
  /** Opent de hulp meteen en scrolt naar dit onderdeel. */
  beginBij?: "velden" | "regels" | "letop";
  className?: string;
}

const OPSLAG_VOORVOEGSEL = "boekhouder.schermhulp.open.";

function leesOnthouden(sleutel: string | undefined): boolean {
  if (!sleutel) return false;
  try {
    return window.localStorage.getItem(OPSLAG_VOORVOEGSEL + sleutel) === "1";
  } catch {
    return false;
  }
}

function schrijfOnthouden(sleutel: string | undefined, open: boolean): void {
  if (!sleutel) return;
  try {
    if (open) window.localStorage.setItem(OPSLAG_VOORVOEGSEL + sleutel, "1");
    else window.localStorage.removeItem(OPSLAG_VOORVOEGSEL + sleutel);
  } catch {
    // Opslag kan ontbreken of geblokkeerd zijn; de hulp werkt dan gewoon zonder te onthouden.
  }
}

interface SchermhulpUitlegProps {
  inhoud: Schermhulpinhoud;
  Kop: "h2" | "h3";
  kopVelden: string;
  kopRegels: string;
  kopLetOp: string;
  veldenRef?: RefObject<HTMLDivElement | null>;
  regelsRef?: RefObject<HTMLDivElement | null>;
  letOpRef?: RefObject<HTMLDivElement | null>;
}

/**
 * De uitleg per veld, de regels en het aandachtsvlak "Let op". Eén opmaak voor `Schermhulp` (web en desktop)
 * en `HulpPaneel` (ook mobiel), zodat dezelfde `Schermhulpinhoud` overal hetzelfde oogt (AUD-ONTWERP-2).
 */
export function SchermhulpUitleg({
  inhoud,
  Kop,
  kopVelden,
  kopRegels,
  kopLetOp,
  veldenRef,
  regelsRef,
  letOpRef,
}: SchermhulpUitlegProps) {
  return (
    <>
      {inhoud.velden.length > 0 ? (
        <div ref={veldenRef}>
          <Kop className="text-title-md text-on-surface">{kopVelden}</Kop>
          <dl className="mt-2 space-y-3">
            {inhoud.velden.map((v) => (
              <div key={v.veld}>
                <dt className="text-title-md text-on-surface">{v.veld}</dt>
                <dd className="text-body-md text-on-surface-variant">{v.uitleg}</dd>
              </div>
            ))}
          </dl>
        </div>
      ) : null}

      {inhoud.regels.length > 0 ? (
        <div ref={regelsRef}>
          <Kop className="text-title-md text-on-surface">{kopRegels}</Kop>
          <dl className="mt-2 space-y-3">
            {inhoud.regels.map((r) => (
              <div key={r.onderwerp}>
                <dt className="text-title-md text-on-surface">{r.onderwerp}</dt>
                <dd className="text-body-md text-on-surface-variant">{r.uitleg}</dd>
              </div>
            ))}
          </dl>
        </div>
      ) : null}

      {(inhoud.letOp?.length ?? 0) > 0 ? (
        <div ref={letOpRef} className="rounded-md border border-status-aandacht-rand bg-status-aandacht-vlak p-3">
          <Kop className="flex items-center gap-2 text-title-md text-status-aandacht-tekst">
            <TriangleAlert aria-hidden="true" size={16} />
            {kopLetOp}
          </Kop>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-body-md text-on-surface">
            {inhoud.letOp?.map((tekst) => <li key={tekst}>{tekst}</li>)}
          </ul>
        </div>
      ) : null}
    </>
  );
}

function isSchermhulpLader(waarde: Schermhulpinhoud | SchermhulpLader): waarde is SchermhulpLader {
  return "laad" in waarde && typeof waarde.laad === "function";
}

/**
 * Uitklapbare hulp bij een scherm met invoer (UI-spec §5.10). Dicht: de korte tekst en een knop
 * "Meer uitleg". Open: per veld wat u invult, de regels die gelden en eventueel een "Let op".
 * Het uitklapgedeelte is dicht niet gerenderd (alleen de lege, verborgen houder blijft voor `aria-controls`), dus niet bereikbaar met Tab en niet vindbaar in de DOM.
 */
export function Schermhulp({
  inhoud: inhoudProp,
  onthoudSleutel,
  niveau = 2,
  labelMeer = "Meer uitleg",
  labelMinder = "Minder uitleg",
  kopVelden = "Wat vult u hier in?",
  kopRegels = "Welke regels gelden?",
  kopLetOp = "Let op",
  gebiedLabel = "Hulp bij dit scherm",
  beginBij,
  className = "",
}: SchermhulpProps) {
  const direct = isSchermhulpLader(inhoudProp) ? inhoudProp.nu?.() : inhoudProp;
  const [geladen, setGeladen] = useState<{
    bron: SchermhulpLader;
    waarde: Schermhulpinhoud;
  } | null>(null);
  const inhoud = direct ?? (geladen?.bron === inhoudProp ? geladen.waarde : undefined);
  const [open, setOpen] = useState(() => leesOnthouden(onthoudSleutel) || beginBij !== undefined);
  const paneelId = useId();
  const knop = useRef<HTMLButtonElement>(null);
  const veldenRef = useRef<HTMLDivElement>(null);
  const regelsRef = useRef<HTMLDivElement>(null);
  const letOpRef = useRef<HTMLDivElement>(null);
  const Kop = niveau === 2 ? "h2" : "h3";

  useEffect(() => {
    if (!isSchermhulpLader(inhoudProp) || inhoudProp.nu?.()) return;
    let actief = true;
    void inhoudProp.laad().then((res) => {
      if (actief && res) setGeladen({ bron: inhoudProp, waarde: res });
    });
    return () => {
      actief = false;
    };
  }, [inhoudProp]);

  const zet = useCallback(
    (nieuw: boolean) => {
      setOpen(nieuw);
      schrijfOnthouden(onthoudSleutel, nieuw);
    },
    [onthoudSleutel],
  );

  useEffect(() => {
    if (!open || !beginBij || !inhoud) return;
    const doel = beginBij === "velden" ? veldenRef.current : beginBij === "regels" ? regelsRef.current : letOpRef.current;
    doel?.scrollIntoView?.({ block: "start" });
    const eerste = doel?.querySelector<HTMLElement>("dt, p, li");
    eerste?.setAttribute("tabindex", "-1");
    eerste?.focus?.({ preventScroll: true });
  }, [open, beginBij, inhoud]);

  function bijToets(e: KeyboardEvent<HTMLElement>) {
    // Escape in het open gedeelte klapt de hulp in en zet de focus terug op de knop.
    if (e.key === "Escape" && open) {
      e.stopPropagation();
      zet(false);
      knop.current?.focus();
    }
  }

  if (!inhoud) return null;

  const heeftVelden = inhoud.velden.length > 0;
  const heeftRegels = inhoud.regels.length > 0;
  const heeftLetOp = (inhoud.letOp?.length ?? 0) > 0;
  const heeftUitleg = heeftVelden || heeftRegels || heeftLetOp;
  // Op de telefoon is de dichte hulp één korte zin (CLAUDE.md §4.14; grafische review PODIUMNEXT-1, journaal op 400 px).
  const eersteZin = /^.*?[.!?](?=\s|$)/.exec(inhoud.kort)?.[0] ?? inhoud.kort;
  const ingekort = heeftUitleg && !open && eersteZin.length < inhoud.kort.trim().length;

  return (
    <section
      aria-label={gebiedLabel}
      onKeyDown={bijToets}
      className={`rounded-lg border border-outline-variant bg-surface-container-low px-4 py-1.5 max-sm:px-3 max-sm:py-1.5 has-[[aria-expanded=true]]:pb-4 print:hidden ${className}`}
    >
      {/* Herstelronde 4 (R4-5): tekst, pictogram en *Meer uitleg* staan op één middellijn; de knop (44 px) bepaalt
          de hoogte, zonder extra lege ruimte eronder. */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span aria-hidden="true" className="shrink-0 text-primary">
          <Info size={18} />
        </span>
        <p className="min-w-0 flex-1 basis-64 text-body-md text-on-surface max-sm:basis-0">
          {ingekort ? (
            <>
              <span className="sm:hidden">{eersteZin}</span>
              <span className="max-sm:hidden">{inhoud.kort}</span>
            </>
          ) : (
            inhoud.kort
          )}
        </p>
        {heeftUitleg ? (
          <button
            ref={knop}
            type="button"
            aria-expanded={open}
            aria-controls={paneelId}
            onClick={() => zet(!open)}
            className="inline-flex min-h-11 items-center gap-1 rounded-md px-2 text-title-md text-primary underline-offset-2 hover:bg-surface-container hover:underline pointer-coarse:min-h-11 max-sm:px-1"
          >
            {open ? labelMinder : labelMeer}
            <ChevronDown
              aria-hidden="true"
              size={16}
              className={`transition-transform duration-150 ${open ? "rotate-180" : ""}`}
            />
          </button>
        ) : null}
      </div>

      {heeftUitleg ? (
        <div id={paneelId} hidden={!open} className="mt-4 space-y-5 border-t border-outline-variant pt-4">
          {open && heeftVelden ? (
            <div ref={veldenRef}>
              <Kop className="text-title-md text-on-surface">{kopVelden}</Kop>
              <dl className="mt-2 space-y-3">
                {inhoud.velden.map((v) => (
                  <div key={v.veld}>
                    <dt className="text-title-md text-on-surface">{v.veld}</dt>
                    <dd className="text-body-md text-on-surface-variant">{v.uitleg}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}

          {open && heeftRegels ? (
            <div ref={regelsRef}>
              <Kop className="text-title-md text-on-surface">{kopRegels}</Kop>
              <dl className="mt-2 space-y-3">
                {inhoud.regels.map((r) => (
                  <div key={r.onderwerp}>
                    <dt className="text-title-md text-on-surface">{r.onderwerp}</dt>
                    <dd className="text-body-md text-on-surface-variant">{r.uitleg}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}

          {open && heeftLetOp ? (
            <div ref={letOpRef} className="rounded-md border border-status-aandacht-rand bg-status-aandacht-vlak p-3">
              <Kop className="flex items-center gap-2 text-title-md text-status-aandacht-tekst">
                <TriangleAlert aria-hidden="true" size={16} />
                {kopLetOp}
              </Kop>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-body-md text-on-surface">
                {inhoud.letOp?.map((tekst) => <li key={tekst}>{tekst}</li>)}
              </ul>
            </div>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
