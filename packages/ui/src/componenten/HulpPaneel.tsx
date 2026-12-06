import * as RadixDialog from "@radix-ui/react-dialog";
import { BookOpen, ChevronDown, ThumbsDown, ThumbsUp, X } from "lucide-react";
import { useEffect, useId, useRef, useState, type RefObject } from "react";
import { Tip } from "../animaties/premium";
import { Knop } from "./Knop";
import { SchermhulpUitleg, type Schermhulpinhoud } from "./Schermhulp";
import { Statuslabel, type Toon } from "./Status";

/** Een andere hulppagina onder "Gerelateerd" (FO hulpfunctie §4.2: hoogstens drie). */
export interface HulpGerelateerd {
  id: string;
  titel: string;
  onOpen: () => void;
}

/**
 * "Was deze uitleg nuttig?" (FO hulpfunctie §7). Het paneel toont de vraag, bij "Nee" de redenen en daarna
 * een bedankje; de aanroeper bewaart de keuze (lokaal, nooit naar een server zonder besluit).
 */
export interface HulpTerugkoppeling {
  vraag: string;
  jaLabel: string;
  neeLabel: string;
  /** Vraag na "Nee", met de keuzes; zonder redenen volgt direct het bedankje. */
  redenVraag: string;
  redenen: readonly { waarde: string; label: string }[];
  bedankt: string;
  /** Wordt één keer per antwoord aangeroepen: bij "Ja" zonder reden, bij "Nee" met de gekozen reden. */
  onGeef: (nuttig: boolean, reden?: string) => void;
}

/** Wat het paneel over de tekst zelf zegt: versie, datum en status (FO hulpfunctie §3.3, §10). */
export interface HulpMeta {
  /** Bijvoorbeeld "Versie 1 · bijgewerkt 30-11-2026". */
  tekst: string;
  /** Bijvoorbeeld "Nog niet gecontroleerd" met toon `aandacht`. */
  status?: { label: string; toon: Toon };
}

export interface HulpPaneelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  titel: string;
  /** De korte uitleg: wat doet dit scherm, wat moet de gebruiker doen. Weglaten als `inhoud` is gegeven. */
  kort?: string;
  /** De uitgebreide uitleg, alinea voor alinea; pas zichtbaar na "Meer uitleg". Weglaten als `inhoud` is gegeven. */
  uitgebreid?: readonly string[];
  /**
   * Dezelfde inhoud als `Schermhulp` (kort, velden, regels, let op): één tekstbron voor web, desktop en
   * mobiel (AUD-ONTWERP-2). Heeft voorrang op `kort` en `uitgebreid`; `zoekbaar` en `beginBijAlinea`
   * gelden dan niet; de bronnen van de inhoud komen niet in de DOM (HULP-5).
   */
  inhoud?: Schermhulpinhoud;
  /** Kopniveau van de tussenkopjes bij `inhoud` (standaard 3: de titel van het paneel is de kop erboven). */
  kopVelden?: string;
  kopRegels?: string;
  kopLetOp?: string;
  sluitLabel?: string;
  meerLabel?: string;
  minderLabel?: string;
  /** Regel onder de titel, bijvoorbeeld "Uitleg over deze pagina". */
  ondertitel?: string;
  /** Element dat de focus terugkrijgt bij sluiten; meestal de knop die het paneel opende. */
  terugNaar?: RefObject<HTMLElement | null>;
  /** Toont een zoekveld dat de lange uitleg filtert. */
  zoekbaar?: boolean;
  zoekLabel?: string;
  geenResultaat?: string;
  /** Opent de lange uitleg meteen en scrolt naar deze alinea (1-gebaseerd). */
  beginBijAlinea?: number;
  /** Versie, datum en status van deze tekst, onder de korte uitleg. */
  meta?: HulpMeta;
  /** Hoogstens drie verwante hulppagina's; meer worden niet getoond. */
  gerelateerd?: readonly HulpGerelateerd[];
  gerelateerdLabel?: string;
  /** De vraag "Was deze uitleg nuttig?"; zonder deze prop geen vraag. */
  terugkoppeling?: HulpTerugkoppeling;
}

/**
 * Contextueel hulppaneel. Een zijpaneel, geen modaal venster: het formulier blijft zichtbaar.
 * De eerste laag is kort; "Meer uitleg" ontsluit de uitgebreide tekst (progressive disclosure).
 * Bronnen en citaten staan bewust niet in dit component of in de inhoud: het paneel heeft er geen prop
 * voor (HULP-5, C-P10). De bronnen staan intern in `docs/hulp-bronnen/` en komen niet in de DOM.
 */
export function HulpPaneel({
  open,
  onOpenChange,
  titel,
  kort: kortProp,
  uitgebreid = [],
  inhoud,
  kopVelden = "Wat vult u hier in?",
  kopRegels = "Welke regels gelden?",
  kopLetOp = "Let op",
  sluitLabel = "Uitleg sluiten",
  meerLabel = "Meer uitleg",
  minderLabel = "Minder uitleg",
  ondertitel,
  terugNaar,
  zoekbaar = false,
  zoekLabel = "Zoeken in de uitleg",
  geenResultaat = "Geen uitleg gevonden.",
  beginBijAlinea,
  meta,
  gerelateerd = [],
  gerelateerdLabel = "Gerelateerd",
  terugkoppeling,
}: HulpPaneelProps) {
  const kort = inhoud?.kort ?? kortProp ?? "";
  const heeftUitleg = inhoud
    ? inhoud.velden.length > 0 || inhoud.regels.length > 0 || (inhoud.letOp?.length ?? 0) > 0
    : true;
  // De handmatige keuze (Meer/Minder) geldt voor het anker waarbij zij is gemaakt; een nieuw anker
  // (bijvoorbeeld "Meer uitleg" bij een ander veld) opent de lange uitleg dus opnieuw.
  const [handmatig, setHandmatig] = useState<{ meer: boolean; anker: number | undefined } | null>(null);
  const meerHandmatig = handmatig && handmatig.anker === beginBijAlinea ? handmatig.meer : null;
  const setMeerHandmatig = (waarde: boolean | null) =>
    setHandmatig(waarde === null ? null : { meer: waarde, anker: beginBijAlinea });
  const [zoek, setZoek] = useState("");
  const beschrijvingId = useId();
  const zoekId = useId();
  const alineas = useRef<(HTMLParagraphElement | null)[]>([]);
  const beginTimer = useRef<number | null>(null);
  const meer = meerHandmatig ?? (open && beginBijAlinea !== undefined && beginBijAlinea > 0);

  useEffect(() => {
    if (open && beginBijAlinea !== undefined && beginBijAlinea > 0) {
      if (beginTimer.current !== null) window.clearTimeout(beginTimer.current);
      beginTimer.current = window.setTimeout(() => {
        const doel = alineas.current[beginBijAlinea - 1];
        doel?.scrollIntoView?.({ block: "start" });
        doel?.focus?.({ preventScroll: true });
      }, 0);
    }
    return () => {
      if (beginTimer.current !== null) window.clearTimeout(beginTimer.current);
    };
  }, [open, beginBijAlinea]);

  const zichtbaar = uitgebreid
    .map((alinea, index) => ({ alinea, index }))
    .filter(({ alinea }) => zoek.trim() === "" || alinea.toLocaleLowerCase("nl").includes(zoek.trim().toLocaleLowerCase("nl")));

  function wijzigOpen(nieuw: boolean) {
    if (!nieuw) setMeerHandmatig(null);
    onOpenChange(nieuw);
  }

  return (
    <RadixDialog.Root open={open} onOpenChange={wijzigOpen} modal={false}>
      <RadixDialog.Portal>
        <RadixDialog.Content
          className="anim-paneel-rechts fixed inset-y-0 right-0 z-50 flex w-[min(30rem,100vw)] flex-col border-l border-outline-variant bg-surface-container-lowest shadow-2xl print:hidden"
          aria-describedby={beschrijvingId}
          onInteractOutside={(e) => {
            // De hulpknop zelf sluit het paneel (hij is dan een sluitkruis); Radix mag dat niet eerst doen.
            const doel = e.target;
            if (doel instanceof Node && terugNaar?.current?.contains(doel)) e.preventDefault();
          }}
          onCloseAutoFocus={(e) => {
            if (terugNaar?.current) {
              e.preventDefault();
              terugNaar.current.focus();
            }
          }}
        >
          <div className="flex items-start justify-between gap-4 border-b border-outline-variant px-5 py-4">
            <div className="flex items-start gap-3">
              <BookOpen size={20} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <RadixDialog.Title className="text-title-lg text-on-surface">{titel}</RadixDialog.Title>
                {ondertitel ? <p className="mt-0.5 text-body-sm text-on-surface-variant">{ondertitel}</p> : null}
              </div>
            </div>
            <Tip tekst={sluitLabel} className="inline-flex shrink-0" uitlijning="einde"><RadixDialog.Close asChild>
              <Knop
                variant="tekst"
                alleenIcoon
                icoon={<X size={20} aria-hidden="true" />}
                aria-label={sluitLabel}
                className="shrink-0 rounded-md text-on-surface-variant"
              />
            </RadixDialog.Close></Tip>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
            <p id={beschrijvingId} className="text-body-md text-on-surface">
              {kort}
            </p>
            {meta ? (
              <p className="flex flex-wrap items-center gap-2 text-body-sm text-on-surface-variant" data-hulp-meta="">
                <span>{meta.tekst}</span>
                {meta.status ? <Statuslabel toon={meta.status.toon}>{meta.status.label}</Statuslabel> : null}
              </p>
            ) : null}
            {meer && inhoud ? (
              <div className="anim-uitklap" aria-live="polite">
                <div className="min-h-0 space-y-5 overflow-hidden border-t border-outline-variant pt-4">
                  <SchermhulpUitleg inhoud={inhoud} Kop="h3" kopVelden={kopVelden} kopRegels={kopRegels} kopLetOp={kopLetOp} />
                </div>
              </div>
            ) : null}
            {meer && !inhoud ? (
              <div className="anim-uitklap" aria-live="polite">
                <div className="min-h-0 space-y-3 overflow-hidden">
                {zoekbaar ? (
                  <div className="flex flex-col gap-1">
                    <label htmlFor={zoekId} className="text-label-md text-on-surface">
                      {zoekLabel}
                    </label>
                    <input
                      id={zoekId}
                      type="search"
                      value={zoek}
                      onChange={(e) => setZoek(e.target.value)}
                      className="min-h-11 rounded-md border border-outline bg-surface-container-low px-3 text-body-md text-on-surface"
                    />
                  </div>
                ) : null}
                {zichtbaar.length === 0 ? <p className="text-body-md text-on-surface-variant">{geenResultaat}</p> : null}
                {zichtbaar.map(({ alinea, index }) => (
                  <p
                    key={index}
                    ref={(el) => {
                      alineas.current[index] = el;
                    }}
                    tabIndex={-1}
                    className="text-body-md text-on-surface-variant focus:outline-none"
                  >
                    {alinea}
                  </p>
                ))}
                </div>
              </div>
            ) : null}
            {heeftUitleg ? <Knop
              variant="secundair"
              onClick={() => setMeerHandmatig(!meer)}
              aria-expanded={meer}
              className="rounded-md text-primary"
            >
              {meer ? minderLabel : meerLabel}
              <ChevronDown
                aria-hidden="true"
                size={16}
                data-uitklap-chevron=""
                className={`transition-transform duration-150 motion-reduce:transition-none [.animaties-uit_&]:transition-none ${meer ? "rotate-180" : ""}`}
              />
            </Knop> : null}
            {gerelateerd.length > 0 ? (
              <nav aria-label={gerelateerdLabel} className="border-t border-outline-variant pt-4">
                <h3 className="mb-1 text-label-md text-on-surface">{gerelateerdLabel}</h3>
                <ul className="space-y-1">
                  {gerelateerd.slice(0, 3).map((g) => (
                    <li key={g.id}>
                      <Knop variant="link" onClick={g.onOpen}>
                        {g.titel}
                      </Knop>
                    </li>
                  ))}
                </ul>
              </nav>
            ) : null}
          </div>

          <div className="border-t border-outline-variant px-5 py-4">
            {terugkoppeling ? <Terugkoppeling key={titel} {...terugkoppeling} /> : null}
            <RadixDialog.Close asChild>
              <Knop variant="primair" className="rounded-md">
                {sluitLabel}
              </Knop>
            </RadixDialog.Close>
          </div>
        </RadixDialog.Content>
      </RadixDialog.Portal>
    </RadixDialog.Root>
  );
}

/** De vraag "Was deze uitleg nuttig?" met Ja/Nee, bij "Nee" een reden, en daarna een bedankje. */
function Terugkoppeling({ vraag, jaLabel, neeLabel, redenVraag, redenen, bedankt, onGeef }: HulpTerugkoppeling) {
  const [stand, setStand] = useState<"vraag" | "reden" | "klaar">("vraag");
  const vraagId = useId();
  if (stand === "klaar") {
    return (
      <p role="status" className="mb-3 text-body-sm text-on-surface-variant">
        {bedankt}
      </p>
    );
  }
  if (stand === "reden") {
    return (
      <div role="group" aria-labelledby={vraagId} className="mb-3">
        <p id={vraagId} className="mb-2 text-body-sm text-on-surface">
          {redenVraag}
        </p>
        <div className="flex flex-wrap gap-2">
          {redenen.map((r) => (
            <Knop
              key={r.waarde}
              variant="secundair"
              onClick={() => {
                onGeef(false, r.waarde);
                setStand("klaar");
              }}
            >
              {r.label}
            </Knop>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div role="group" aria-labelledby={vraagId} className="mb-3 flex flex-wrap items-center gap-2">
      <p id={vraagId} className="mr-1 text-body-sm text-on-surface">
        {vraag}
      </p>
      <Knop
        variant="secundair"
        icoon={<ThumbsUp size={16} />}
        onClick={() => {
          onGeef(true);
          setStand("klaar");
        }}
      >
        {jaLabel}
      </Knop>
      <Knop
        variant="secundair"
        icoon={<ThumbsDown size={16} />}
        onClick={() => {
          if (redenen.length === 0) {
            onGeef(false);
            setStand("klaar");
          } else setStand("reden");
        }}
      >
        {neeLabel}
      </Knop>
    </div>
  );
}
