import { useEffect, useRef, useState, type ReactNode } from "react";
import { vindScrollOuder } from "./Paginakop";
import { FormulierVoetBevestigingContext, Knop } from "./Knop";
import { Stapper, type StapperVariatie } from "./Stapper";
import { Voortgangsbalk } from "./Voortgangsbalk";
import { useWisselAnimatie, WISSEL_FRAMES } from "../animaties/hooks";
import { immersieRolVoor, useImmersieVariant, type ImmersiefOptie } from "../animaties/immersie";
import { useInWizardVenster, WizardVenster, type WizardVensterBreedte } from "./WizardVenster";

export interface WizardVoortgang {
  label: string;
  percentage: number | null;
  waardetekst?: string;
}

export interface WizardConcept {
  onBewaar: () => void;
  label?: string;
  bewaardLabel?: string;
}

export interface WizardProps {
  /** De namen van de stappen, in volgorde. */
  stappen: readonly string[];
  /** De huidige stap, 1-based. */
  huidig: number;
  /** Toegankelijke naam van de stapnavigatie. */
  label: string;
  onKies?: (nummer: number) => void;
  vrijKiesbaar?: boolean;
  afgerond?: readonly number[];
  variatie?: StapperVariatie;
  /** Optionele voortgangsbalk onder de stapper. */
  voortgang?: WizardVoortgang;
  children: ReactNode;
  /** De actiebalk onderaan; gebruik bij voorkeur `FormulierVoet`. Zonder `voet` bouwt de wizard haar eigen balk. */
  voet?: ReactNode;
  /**
   * Laat de laatste stap als submit behandelen: de primaire knop heet dan `voltooienLabel` en roept
   * deze callback aan. Zonder `onVoltooien` blijft de laatste stap een gewone Volgende-stap.
   */
  onVoltooien?: () => void;
  onVolgende?: () => void;
  onVorige?: () => void;
  onAnnuleren?: () => void;
  annulerenLabel?: string;
  vorigeLabel?: string;
  volgendeLabel?: string;
  voltooienLabel?: string;
  /**
   * Validatie per stap: `false` of een fouttekst houdt Volgende uit en toont de tekst. Zo hoeft de
   * voet niet zelf te weten wanneer een stap klaar is.
   */
  stapValidatie?: Readonly<Record<number, boolean | string>>;
  /** Een actie "Concept bewaren" links in de voet. */
  conceptBewaren?: WizardConcept;
  /** Schakelt alle knoppen in de voet uit en zet `aria-busy` op de wizard. */
  bezig?: boolean;
  /**
   * `venster` (standaard): de wizard opent als modaal venster boven een licht vervaagde pagina (verzoek van de
   * operator 25-11-2026, Stitch-ontwerp *zichtbaarheid-01*). `ingebed` zet hem in de pagina; alleen voor een
   * echte uitzondering (bijvoorbeeld een wizard die al in een ander venster staat), met de reden bij de aanroep.
   * Een venster vraagt een uitweg: zonder `onSluiten` en zonder `onAnnuleren` blijft de wizard ingebed.
   */
  weergave?: "venster" | "ingebed";
  /** De titel van het venster; zonder deze prop geldt `label`. */
  titel?: string;
  /** Eigen ondertitel van het venster; standaard "Stap X van N". */
  ondertitel?: ReactNode;
  /** Pictogram in het getinte vlak links in de kop van het venster. */
  icoon?: ReactNode;
  /** Sluitknop en Escape van het venster; zonder deze prop geldt `onAnnuleren`. */
  onSluiten?: () => void;
  /** Breedte van het venster: `normaal` 880 px, `breed` 1120 px, `vol` 1440 px. */
  breedte?: WizardVensterBreedte;
  /** Of Escape het venster sluit; standaard aan. */
  sluitOpEscape?: boolean;
  /** Zet het geheel in een paneel met rand en vlak (alleen bij `ingebed`; standaard aan). */
  alsKaart?: boolean;
  /** Houdt de voet onderaan het venster bij een lange stap (standaard aan). */
  stickyVoet?: boolean;
  className?: string;
}

/**
 * Het omhulsel van een meerstapsformulier: de stapper, een optionele voortgangsbalk, de inhoud van
 * de huidige stap en de actiebalk. De aanroeper houdt de stapstand, de validatie en het formulier;
 * dit component bepaalt alleen de vaste volgorde en plaats, zodat elk meerstapsformulier dezelfde
 * kop en voet heeft.
 */
export function Wizard({
  stappen,
  huidig,
  label,
  onKies,
  vrijKiesbaar,
  afgerond,
  variatie = "cards",
  voortgang,
  children,
  voet,
  onVoltooien,
  onVolgende,
  onVorige,
  onAnnuleren,
  annulerenLabel = "Annuleren",
  vorigeLabel = "Vorige",
  volgendeLabel = "Volgende",
  voltooienLabel = "Voltooien",
  stapValidatie,
  conceptBewaren,
  bezig = false,
  alsKaart = true,
  stickyVoet = true,
  className = "",
  weergave = "venster",
  titel,
  ondertitel,
  icoon,
  onSluiten,
  breedte,
  sluitOpEscape,
}: WizardProps) {
  // Stapperovergang (ANIMATIES-FO §7.1 #52): de inhoud rijst zacht bij een andere stap, zonder hermontage.
  const stapRef = useWisselAnimatie<HTMLDivElement, number>(huidig, WISSEL_FRAMES.rijzen);
  const laatste = huidig >= stappen.length;
  const validatie = stapValidatie?.[huidig];
  const geldig = validatie === undefined || validatie === true;
  const fout = typeof validatie === "string" ? validatie : validatie === false ? "Vul deze stap eerst volledig in." : null;
  const eigenVoet =
    onVolgende !== undefined || onVorige !== undefined || onVoltooien !== undefined || onAnnuleren !== undefined || conceptBewaren !== undefined ? (
      <FormulierVoet
        bezig={bezig}
        uitleg={fout}
        sticky={stickyVoet}
        links={
          <>
            {onAnnuleren ? (
              <Knop variant="tekst" onClick={onAnnuleren} disabled={bezig}>
                {annulerenLabel}
              </Knop>
            ) : null}
            {conceptBewaren ? (
              <ConceptKnop concept={conceptBewaren} bezig={bezig} />
            ) : null}
          </>
        }
        rechts={
          <>
            {huidig > 1 && onVorige ? (
              <Knop variant="secundair" pijl="vorige" onClick={onVorige} disabled={bezig}>
                {vorigeLabel}
              </Knop>
            ) : null}
            {laatste && onVoltooien ? (
              <Knop onClick={onVoltooien} disabled={bezig || !geldig} bezig={bezig}>
                {voltooienLabel}
              </Knop>
            ) : onVolgende ? (
              <Knop pijl="volgende" onClick={onVolgende} disabled={bezig || !geldig}>
                {volgendeLabel}
              </Knop>
            ) : null}
          </>
        }
      />
    ) : null;
  const stapper = (
    <>
      <Stapper
        stappen={stappen}
        huidig={huidig}
        label={label}
        onKies={onKies}
        vrijKiesbaar={vrijKiesbaar}
        afgerond={afgerond}
        variatie={variatie}
      />
      {voortgang ? (
        <div className="mt-3">
          <Voortgangsbalk label={voortgang.label} percentage={voortgang.percentage} waardetekst={voortgang.waardetekst} />
        </div>
      ) : null}
    </>
  );
  const sluiten = onSluiten ?? onAnnuleren;
  if (weergave === "venster" && sluiten) {
    return (
      <WizardVenster
        titel={titel ?? label}
        ondertitel={ondertitel}
        huidig={huidig}
        totaal={stappen.length}
        stappen={stappen}
        icoon={icoon}
        onSluiten={sluiten}
        bezig={bezig}
        breedte={breedte}
        sluitOpEscape={sluitOpEscape}
        stapper={stapper}
        voet={voet ?? eigenVoet}
        inhoudClassName={className}
      >
        <div data-wizard="" ref={stapRef}>
          {children}
        </div>
      </WizardVenster>
    );
  }
  return (
    <div
      className={`${alsKaart ? "rounded-xl border border-outline-variant bg-surface-container-lowest p-5" : ""} ${className}`.trim()}
      aria-busy={bezig || undefined}
      data-wizard=""
    >
      {stapper}
      <div className="mt-5" ref={stapRef}>
        {children}
      </div>
      {voet ?? eigenVoet}
    </div>
  );
}

function ConceptKnop({ concept, bezig }: { concept: WizardConcept; bezig: boolean }) {
  const [bewaard, setBewaard] = useState(false);
  return (
    <Knop
      variant="tekst"
      disabled={bezig}
      onClick={() => {
        concept.onBewaar();
        setBewaard(true);
      }}
    >
      {bewaard ? concept.bewaardLabel ?? "Concept bewaard" : concept.label ?? "Concept bewaren"}
    </Knop>
  );
}

export interface FormulierVoetProps {
  /** Links: Annuleren, Vorige of een secundaire actie. */
  links?: ReactNode;
  /** Rechts: Volgende, Opslaan of de primaire actie. */
  rechts?: ReactNode;
  /** Schakelt alle knoppen in één keer uit en zet `aria-busy`. */
  bezig?: boolean;
  /** Een uitleg- of foutregel links boven de knoppen. */
  uitleg?: ReactNode;
  /** Blijft op lange formulieren onderaan het venster staan. */
  sticky?: boolean;
  /**
   * Immersieve variant; standaard `formuliervoet·2` *Opslaan wordt bevestiging* (keuze.json): een knop in de voet met
   * `voltooid` laat zijn label wegschuiven en de bevestiging op dezelfde plek inschuiven.
   */
  immersief?: ImmersiefOptie;
  className?: string;
}

/** De vaste actiebalk onder een formulier of wizard: links secundair, rechts primair. */
export function FormulierVoet({ links, rechts, bezig = false, uitleg, sticky = false, immersief, className = "" }: FormulierVoetProps) {
  const immersieVariant = useImmersieVariant("formuliervoet", immersief);
  const bevestiging = immersieVariant === "formuliervoet·2";
  // In een wizardvenster geeft de vaste voet van het venster de rand en de plaats.
  const inVenster = useInWizardVenster();
  const voetRef = useRef<HTMLDivElement>(null);
  const vast = sticky && !inVenster;
  // F-E (PODIUMNEXT-1): een vaste voet mag geen veld bedekken. Scroll-padding onderaan gelijk aan de hoogte van de
  // voet, zodat een veld dat in beeld wordt gescrold (focus, foutmelding) boven de voet blijft. Op de telefoon is de
  // voet niet vast (`position: static`) en blijft de padding leeg.
  useEffect(() => {
    const voet = voetRef.current;
    if (!vast || typeof window === "undefined" || !voet) return;
    const ouder = vindScrollOuder(voet) ?? document.documentElement;
    const zet = () => {
      const plakt = getComputedStyle(voet).position === "sticky";
      const hoogte = plakt ? `${Math.ceil(voet.getBoundingClientRect().height) + 8}px` : "";
      ouder.style.scrollPaddingBottom = hoogte;
      // De knop *Naar boven* gaat boven de vaste voet staan, zodat hij geen voetknop bedekt.
      if (hoogte) ouder.style.setProperty("--formulier-voet-hoogte", hoogte);
      else ouder.style.removeProperty("--formulier-voet-hoogte");
    };
    zet();
    const ruimOp = () => {
      ouder.style.scrollPaddingBottom = "";
      ouder.style.removeProperty("--formulier-voet-hoogte");
    };
    if (typeof ResizeObserver === "undefined") return ruimOp;
    const waarnemer = new ResizeObserver(zet);
    waarnemer.observe(voet);
    window.addEventListener("resize", zet);
    return () => {
      waarnemer.disconnect();
      window.removeEventListener("resize", zet);
      ruimOp();
    };
  }, [vast]);
  return (
    <div
      ref={voetRef}
      data-formuliervoet=""
      data-vast={vast ? "" : undefined}
      data-immersief={immersieVariant}
      data-im-rol={immersieRolVoor(immersieVariant)}
      className={`${inVenster ? "" : `mt-5 border-t border-outline-variant pt-4 ${sticky ? "sticky bottom-0 z-10 -mx-1 rounded-t-[var(--pn-r-m,0.5rem)] bg-surface-container-lowest px-4 pb-3" : ""}`} ${className}`.trim()}
      aria-busy={bezig || undefined}
    >
      {uitleg ? <div className="mb-2 text-body-sm text-status-kritiek-tekst">{uitleg}</div> : null}
      <FormulierVoetBevestigingContext.Provider value={bevestiging}>
        <fieldset disabled={bezig} className="contents">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">{links}</div>
            <div className="flex flex-wrap items-center gap-2">{rechts}</div>
          </div>
        </fieldset>
      </FormulierVoetBevestigingContext.Provider>
    </div>
  );
}
