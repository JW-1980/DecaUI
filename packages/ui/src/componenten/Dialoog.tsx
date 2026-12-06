import * as RadixDialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { Knop } from "./Knop";
import { Tip } from "../animaties/premium";

const VANAF_MD = "(min-width: 768px)";

/** Of het scherm minstens 768 px breed is. Zonder `matchMedia` (testomgeving) geldt breed. */
function useVanafMd(): boolean {
  const kan = typeof window !== "undefined" && typeof window.matchMedia === "function";
  const [breed, setBreed] = useState(() => (kan ? window.matchMedia(VANAF_MD).matches : true));
  useEffect(() => {
    if (!kan) return;
    const lijst = window.matchMedia(VANAF_MD);
    if (typeof lijst.addEventListener !== "function") return;
    const bij = () => setBreed(lijst.matches);
    lijst.addEventListener("change", bij);
    return () => lijst.removeEventListener("change", bij);
  }, [kan]);
  return breed;
}

export interface DialoogProps {
  open: boolean;
  /** Wordt aangeroepen bij sluiten via Esc, de sluitknop of een klik op de achtergrond. */
  onOpenChange: (open: boolean) => void;
  /**
   * Titel in de kop. Alleen bij `variant="blad"` mag hij weg: dan is er geen kop (ook geen sluitknop) en geeft de
   * inhoud de naam via `aria-labelledby` (of `aria-label`); zonder titel en zonder een van die twee is het een fout.
   */
  titel?: string;
  /** Id van de kop in de inhoud die het venster benoemt (alleen nodig zonder `titel`). */
  "aria-labelledby"?: string;
  /** Naam van het venster als er geen zichtbare kop is (alleen nodig zonder `titel`). */
  "aria-label"?: string;
  ondertitel?: ReactNode;
  children: ReactNode;
  voet?: ReactNode;
  /** Label van de sluitknop. */
  sluitLabel?: string;
  /** Extra knoppen in de kop, links van de sluitknop (bijvoorbeeld *Minimaliseren*). */
  kopActies?: ReactNode;
  /** Zet bij het openen de focus op de titel in plaats van op het eerste bedienbare element. */
  focusOpTitel?: boolean;
  /**
   * Waar de focus heen gaat na het sluiten. Geeft de functie een element (dat in de pagina staat),
   * dan krijgt dat de focus; anders gaat de focus terug naar wie het venster opende.
   */
  focusNaSluiten?: () => HTMLElement | null | undefined;
  /**
   * Formaat van het venster. `normaal` is het bestaande venster van maximaal 56 rem; `groot` vult
   * bijna het hele scherm en is bedoeld voor het meldingscentrum (besluit MC-VENSTER-1, 15-11-2026).
   * Bij `groot` beheert de inhoud zelf het scrollen: de kop en de voet blijven staan.
   */
  formaat?: "normaal" | "groot";
  /**
   * Op een telefoon (kleiner dan 768 px) een blad over de volle breedte aan de onderkant, met een vaste voet waarin
   * de knoppen onder elkaar staan; het inhoudsvlak scrolt binnen het blad. Vanaf 768 px blijft het gewone venster.
   * Met `voetSmal` krijgt de telefoon een eigen volgorde van de knoppen (hoofdactie eerst, zoals de ontwerpen);
   * de volgorde in de code is dan op elk scherm gelijk aan wat te zien is, zodat Tab in leesrichting loopt.
   */
  blad?: boolean;
  /** De voet op een telefoon (kleiner dan 768 px) als `blad` aan staat; zonder deze prop geldt `voet`. */
  voetSmal?: ReactNode;
  /** Element dat bij het openen de focus krijgt (bijvoorbeeld *Annuleren* in een waarschuwing). */
  beginFocus?: RefObject<HTMLElement | null>;
  /** Of Escape het venster sluit; standaard aan. Zet dit uit bij een lang formulier met niet-bewaarde invoer. */
  sluitOpEscape?: boolean;
  /** `zijpaneel` is een niet-modaal paneel aan de rechterkant; `venster` is het gewone modale venster;
   *  `lade` is een modaal blad dat van onderen omhoog schuift (bijvoorbeeld de bewaargeschiedenis);
   *  `blad` is een modaal onderblad (bottom sheet) over de volle breedte op elk scherm, met greep, voor de
   *  mobiele app: titel en voet optioneel, knoppen in de voet onder elkaar (ronde 5, 01-12-2026). */
  variant?: "venster" | "zijpaneel" | "lade" | "blad";
  /** Een pictogram in een getint vlak links in de kop (Stitch-referentieblad). */
  icoon?: ReactNode;
  /** Een klein label naast de titel, bijvoorbeeld "Definitief" of "Stap 1 van 2". */
  label?: string;
  /** De 2px accentlijn onder de kop; standaard aan. */
  accent?: boolean;
}

/**
 * Modaal venster. Radix Dialog levert de focusval (Tab blijft in het venster), Esc om te sluiten,
 * terugzetten van de focus bij sluiten, `role="dialog"`, `aria-modal` en de koppeling van titel en
 * omschrijving (REVIEW: focusvolgorde en focusval waren aan het statische ontwerp niet te zien).
 * Alleen gebruiken waar de UI-spec het toestaat (§11.3: de vastgelegde uitzondering "AI instellen").
 *
 * `variant="zijpaneel"` is bewust **niet-modaal**: er is geen deklaag en de pagina erachter blijft
 * bedienbaar. Tab, de virtuele cursor en een klik buiten het paneel bereiken die pagina; Escape en een
 * klik buiten sluiten het paneel. Gebruik dit alleen voor een hulp- of detailpaneel, nooit voor een
 * bevestiging of een formulier met onbewaarde invoer.
 *
 * Het venster is een frostglasvlak (besluit GLAS-1, 10-11-2026): `.glas-paneel` en `.glas-deklaag`
 * staan in `tokens.css` en vallen terug op een effen vlak bij `data-glas="uit"` (Instellingen → Over →
 * Glas effect), in het thema Hoog contrast, bij `prefers-reduced-transparency` en zonder
 * `backdrop-filter`. De tekst staat altijd op het venster zelf, nooit op de vervaagde pagina erachter.
 */
export function Dialoog({ open, onOpenChange, titel, ondertitel, children, voet, sluitLabel = "Sluiten", kopActies, focusOpTitel = false, focusNaSluiten, formaat = "normaal", beginFocus, blad = false, voetSmal, sluitOpEscape = true, variant = "venster", icoon, label, accent = true, "aria-labelledby": labelledBy, "aria-label": ariaLabel }: DialoogProps) {
  const vanafMd = useVanafMd();
  const onderblad = variant === "blad";
  if (open && !titel && !(onderblad && (labelledBy?.trim() || ariaLabel?.trim()))) {
    throw new Error("Dialoog vraagt een titel; alleen een blad mag zonder titel, met aria-labelledby of aria-label.");
  }
  const smal = (blad && !vanafMd) || onderblad;
  const voetInhoud = smal && voetSmal ? voetSmal : voet;
  const terug = useRef<HTMLElement | null>(null);
  // De opener wordt tijdens het renderen vastgelegd op het moment dat `open` waar wordt: React zet
  // `autoFocus` van kinderen al in de commitfase en Radix' `onOpenAutoFocus` komt pas daarna, dan is
  // `document.activeElement` al het kind en valt de focus bij sluiten naar <body> (WCAG 2.4.3).
  // React-patroon "state aanpassen tijdens het renderen" (geen ref tijdens het renderen).
  const [vorigOpen, setVorigOpen] = useState(false);
  const [opener, setOpener] = useState<HTMLElement | null>(null);
  if (open !== vorigOpen) {
    setVorigOpen(open);
    if (open && typeof document !== "undefined") {
      setOpener(document.activeElement instanceof HTMLElement ? document.activeElement : null);
    }
  }
  useEffect(() => {
    if (open) terug.current = opener;
  }, [open, opener]);
  const titelRef = useRef<HTMLHeadingElement | null>(null);
  const groot = formaat === "groot";
  const zijpaneel = variant === "zijpaneel";
  const lade = variant === "lade";
  return (
    <RadixDialog.Root open={open} onOpenChange={onOpenChange} modal={!zijpaneel}>
      <RadixDialog.Portal>
        {!zijpaneel ? <RadixDialog.Overlay className="glas-deklaag anim-overlay fixed inset-0 z-40 bg-overlay/45" /> : null}
        <RadixDialog.Content
          aria-modal={zijpaneel ? undefined : "true"}
          onEscapeKeyDown={(e) => {
            if (!sluitOpEscape) e.preventDefault();
            else if (document.activeElement?.closest("[data-sluit-escape-zelf]")) e.preventDefault();
          }}
          {...(titel ? {} : labelledBy ? { "aria-labelledby": labelledBy } : { "aria-labelledby": undefined, "aria-label": ariaLabel })}
          data-variant={onderblad ? "blad" : undefined}
          className={
            onderblad
              ? "glas-paneel anim-lade fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[92dvh] w-full max-w-[40rem] flex-col rounded-t-2xl border border-b-0 border-outline-variant pb-[env(safe-area-inset-bottom)] shadow-2xl focus:outline-none"
              : zijpaneel
              ? "anim-paneel-rechts fixed inset-y-0 right-0 z-50 flex w-[min(30rem,100vw)] flex-col border-l border-outline-variant bg-surface-container-lowest shadow-2xl"
              : lade
                ? "glas-paneel anim-lade fixed inset-x-0 bottom-[calc(var(--spacing-statusbalk)+0.5rem)] z-50 mx-auto flex max-h-[min(82dvh,44rem)] w-[min(35rem,calc(100vw-2rem))] flex-col rounded-2xl border border-outline-variant shadow-2xl"
                : `glas-paneel anim-dialoog fixed left-1/2 top-1/2 z-50 flex -translate-x-1/2 -translate-y-1/2 flex-col rounded-xl border border-outline-variant shadow-2xl ${
                    groot
                      ? "h-[calc(100dvh-1rem)] max-h-[calc(100dvh-1rem)] w-[calc(100vw-1rem)] sm:h-[calc(100dvh-3rem)] sm:max-h-[calc(100dvh-3rem)] sm:w-[min(90rem,calc(100vw-3rem))]"
                      : "max-h-[calc(100vh-2rem)] w-[min(56rem,calc(100vw-2rem))]"
                  } ${
                    blad && !groot
                      ? "max-md:inset-x-0 max-md:bottom-0 max-md:left-0 max-md:top-auto max-md:max-h-[92dvh] max-md:w-full max-md:translate-x-0 max-md:translate-y-0 max-md:rounded-b-none max-md:border-x-0 max-md:border-b-0"
                      : ""
                  }`
          }
          {...(ondertitel ? {} : { "aria-describedby": undefined })}
          onOpenAutoFocus={(e) => {
            // Wie het venster opende (ook zonder Radix-Trigger, bijv. automatisch bij het eerste
            // gebruik of vanuit een kaart), krijgt de focus terug bij sluiten; vastgelegd bij het renderen.
            if (beginFocus?.current) {
              e.preventDefault();
              beginFocus.current.focus();
              return;
            }
            if (focusOpTitel && titelRef.current) {
              e.preventDefault();
              titelRef.current.focus();
            }
          }}
          onCloseAutoFocus={(e) => {
            const doel = focusNaSluiten?.();
            if (doel?.isConnected) {
              e.preventDefault();
              doel.focus();
              return;
            }
            if (terug.current?.isConnected) {
              e.preventDefault();
              terug.current.focus();
            }
          }}
        >
          {(smal || lade) && !groot ? (
            <span aria-hidden="true" className="mx-auto mt-2 h-1 w-10 rounded-full bg-outline-variant" data-blad-greep="" />
          ) : null}
          {titel ? (
          <div className="relative flex flex-wrap items-start justify-between gap-4 border-b border-outline-variant px-6 py-4">
            <div className="flex min-w-0 flex-1 basis-48 items-start gap-3">
              {icoon ? (
                <span
                  aria-hidden="true"
                  className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-outline-variant bg-surface-container-low text-primary"
                >
                  {icoon}
                </span>
              ) : null}
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <RadixDialog.Title ref={titelRef} tabIndex={-1} className="text-headline-md text-on-surface focus:outline-none focus-visible:outline-2 focus-visible:outline-secondary">
                    {titel}
                  </RadixDialog.Title>
                  {label ? (
                    <span className="rounded-md border border-outline-variant bg-surface-container-low px-2 py-0.5 text-label-sm font-semibold uppercase tracking-wide text-on-surface-variant">
                      {label}
                    </span>
                  ) : null}
                </div>
                {ondertitel ? (
                  <RadixDialog.Description className="mt-1 text-body-md text-on-surface-variant">
                    {ondertitel}
                  </RadixDialog.Description>
                ) : null}
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-end gap-2">
            {kopActies}
            <Tip tekst={sluitLabel} className="inline-flex shrink-0" uitlijning="einde"><RadixDialog.Close
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-md text-on-surface-variant hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-secondary"
              aria-label={sluitLabel}
            >
              <X size={20} aria-hidden="true" />
            </RadixDialog.Close></Tip>
            </div>
            {accent ? (
              <span
                aria-hidden="true"
                data-dialoog-accent=""
                className="pointer-events-none absolute inset-x-0 -bottom-px h-0.5 bg-gradient-to-r from-primary to-secondary"
              />
            ) : null}
          </div>
          ) : null}
          <div className={groot ? "flex min-h-0 flex-1 flex-col overflow-y-auto px-6 py-5 md:overflow-hidden" : "overflow-y-auto px-6 py-5"}>{children}</div>
          {voetInhoud ? (
            <div
              className={`border-t border-outline-variant px-6 py-4 ${
                smal && !groot ? "flex flex-col items-stretch gap-3" : "flex flex-wrap items-center justify-end gap-3"
              }`}
            >
              {voetInhoud}
            </div>
          ) : null}
        </RadixDialog.Content>
      </RadixDialog.Portal>
    </RadixDialog.Root>
  );
}

export interface BevestigDialoogOpties {
  /** De vraag zelf. */
  vraag: string;
  /** Label van de bevestigknop. */
  label: string;
  /** Kop van het venster; standaard "Bevestigen". */
  titel?: string;
  /** Label van de annuleerknop; standaard "Annuleren". */
  annuleerLabel?: string;
  /** Een gevaarlijke handeling: de bevestigknop wordt rood. */
  gevaar?: boolean;
  /** Waar de focus na het sluiten heen gaat. */
  focusNaSluiten?: () => HTMLElement | null | undefined;
}

/**
 * Een bevestiging met een promise als uitkomst, in de stijl van de app in plaats van
 * `window.confirm`. De aanroeper rendert `laag` één keer (bijvoorbeeld in de app-schil) en doet:
 * `if (await vraag({ vraag: "...", label: "Verwijderen" })) { ... }`.
 *
 * Een tweede vraag terwijl de eerste openstaat, vervalt veilig (`false`); de eerste blijft staan.
 */
export function useBevestigDialoog(standaard?: { titel?: string; annuleerLabel?: string }): {
  vraag: (opties: BevestigDialoogOpties) => Promise<boolean>;
  laag: ReactNode;
} {
  const [open, setOpen] = useState<(BevestigDialoogOpties & { klaar: (ja: boolean) => void }) | null>(null);
  const openRef = useRef<typeof open>(null);
  useEffect(
    () => () => {
      const actief = openRef.current;
      openRef.current = null;
      actief?.klaar(false);
    },
    [],
  );

  const vraag = useCallback((opties: BevestigDialoogOpties) => {
    if (openRef.current) return Promise.resolve(false);
    return new Promise<boolean>((klaar) => {
      const volgende = { ...opties, klaar };
      openRef.current = volgende;
      setOpen(volgende);
    });
  }, []);

  const sluit = (ja: boolean) => {
    const actief = openRef.current;
    openRef.current = null;
    setOpen(null);
    window.setTimeout(() => actief?.klaar(ja), 0);
  };

  const laag = open ? (
    <Dialoog
      open
      onOpenChange={(nieuw) => {
        if (!nieuw) sluit(false);
      }}
      titel={open.titel ?? standaard?.titel ?? "Bevestigen"}
      ondertitel={open.vraag}
      focusOpTitel
      focusNaSluiten={open.focusNaSluiten}
      children={null}
      voet={
        <>
          <Knop variant="secundair" onClick={() => sluit(false)}>
            {open.annuleerLabel ?? standaard?.annuleerLabel ?? "Annuleren"}
          </Knop>
          <Knop variant={open.gevaar ? "gevaar" : "primair"} onClick={() => sluit(true)}>
            {open.label}
          </Knop>
        </>
      }
    />
  ) : null;
  return { vraag, laag };
}

export interface AfschermlaagProps {
  /** De toegankelijke naam van de laag. */
  titel: string;
  /** Een korte omschrijving voor schermlezers. */
  omschrijving: string;
  children: ReactNode;
}

/**
 * Een ondoorzichtige laag over het hele venster, boven elk ander venster (V262: het
 * afschermscherm van automatisch vergrendelen). Gebouwd op Radix Dialog, zodat ook een open
 * {@link Dialoog} eronder verdwijnt voor focus en schermlezer: de focus blijft in de laag en de
 * rest van de pagina is `aria-hidden`. Esc en klikken naast de inhoud sluiten de laag niet; de
 * laag verdwijnt alleen als de inhoud haar zelf weghaalt (bijvoorbeeld met een knop). Onder een eigen
 * thema houdt de laag vaste, geteste kleuren (`vast-thema` in `tokens.css`, THEMA-1i).
 */
export function Afschermlaag({ titel, omschrijving, children }: AfschermlaagProps) {
  return (
    <RadixDialog.Root open>
      <RadixDialog.Portal>
        <RadixDialog.Overlay className="vast-thema fixed inset-0 z-[60] bg-surface" />
        <RadixDialog.Content
          className="vast-thema fixed inset-0 z-[60] grid place-items-center overflow-y-auto bg-surface p-6 focus:outline-none"
          onEscapeKeyDown={(e) => e.preventDefault()}
          onInteractOutside={(e) => e.preventDefault()}
        >
          <RadixDialog.Title className="sr-only">{titel}</RadixDialog.Title>
          <RadixDialog.Description className="sr-only">{omschrijving}</RadixDialog.Description>
          {children}
        </RadixDialog.Content>
      </RadixDialog.Portal>
    </RadixDialog.Root>
  );
}
