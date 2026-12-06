import { useId, type FormEventHandler, type ReactNode } from "react";
import { FormulierVoet } from "./Wizard";

export interface FormulierwerkvlakProps {
  /** De titel van het formulier ("Gegevens van de relatie"); vormt de naam van het gebied. */
  titel: ReactNode;
  /** Een korte regel onder de titel. Standaard "Velden met * zijn verplicht"; `null` laat de regel weg. */
  omschrijving?: ReactNode | null;
  icoon?: ReactNode;
  /** Kopniveau van de titel; standaard h2. */
  niveau?: 2 | 3;
  /** Bediening rechts in de kopband (bijvoorbeeld een statusbadge). */
  kopActies?: ReactNode;
  /** Met `onSubmit` wordt het werkvlak zelf een `form`, zodat de knoppen in de voet kunnen verzenden. */
  onSubmit?: FormEventHandler<HTMLFormElement>;
  noValidate?: boolean;
  /** Linkerkant van de vaste actiebalk (Annuleren). Zonder `links`, `rechts` en `uitleg` is er geen balk. */
  links?: ReactNode;
  /** Rechterkant van de vaste actiebalk (Opslaan). */
  rechts?: ReactNode;
  /** Een uitleg- of foutregel boven de knoppen in de balk. */
  uitleg?: ReactNode;
  /** Schakelt de knoppen in de balk uit en zet `aria-busy`. */
  bezig?: boolean;
  className?: string;
  children: ReactNode;
}

/**
 * Het werkvlak van een gewoon invoerformulier (zichtbaarheid-02): een wit vlak met rand, een
 * accentbalk links, een getinte kopband en een vaste actiebalk, zodat een formulier zich losmaakt
 * van de pagina zonder in een modaal venster te openen. De inhoud bestaat uit `FormulierSectie`s.
 * Het gebied heet naar de titel; staat er een `onSubmit`, dan is het gebied een `form`.
 */
export function Formulierwerkvlak({
  titel,
  omschrijving = "Velden met * zijn verplicht",
  icoon,
  niveau = 2,
  kopActies,
  onSubmit,
  noValidate = true,
  links,
  rechts,
  uitleg,
  bezig = false,
  className = "",
  children,
}: FormulierwerkvlakProps) {
  const titelId = useId();
  const Kop = niveau === 2 ? "h2" : "h3";
  const heeftVoet = links !== undefined || rechts !== undefined || uitleg !== undefined;
  const klassen = `relative overflow-clip rounded-xl border border-outline-variant bg-surface-container-lowest shadow-werkvlak ${className}`.trim();
  const inhoud = (
    <>
      <span aria-hidden="true" data-werkvlak-accent="" className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-secondary" />
      <div className="flex flex-wrap items-center gap-3 border-b border-outline-variant bg-surface-container-low py-4 pl-6 pr-5 sm:pl-7 sm:pr-6">
        {icoon ? (
          <span
            aria-hidden="true"
            className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-outline-variant bg-surface-container-lowest text-secondary"
          >
            {icoon}
          </span>
        ) : null}
        <div className="min-w-0 flex-1">
          <Kop id={titelId} className="text-title-lg text-on-surface">
            {titel}
          </Kop>
          {omschrijving ? <p className="text-body-sm text-on-surface-variant">{omschrijving}</p> : null}
        </div>
        {kopActies ? <div className="flex flex-wrap items-center gap-2">{kopActies}</div> : null}
      </div>
      <div className="divide-y divide-outline-variant">{children}</div>
      {heeftVoet ? (
        <div className="sticky bottom-0 z-10 border-t border-outline-variant bg-surface-container-lowest py-3 pl-6 pr-5 sm:pl-7 sm:pr-6" data-werkvlak-voet="">
          <FormulierVoet links={links} rechts={rechts} uitleg={uitleg} bezig={bezig} className="mt-0! border-t-0! pt-0!" />
        </div>
      ) : null}
    </>
  );
  return onSubmit ? (
    <form data-formulierwerkvlak="" aria-labelledby={titelId} onSubmit={onSubmit} noValidate={noValidate} className={klassen}>
      {inhoud}
    </form>
  ) : (
    <section data-formulierwerkvlak="" aria-labelledby={titelId} className={klassen}>
      {inhoud}
    </section>
  );
}

export interface FormulierSectieProps {
  titel: ReactNode;
  /** Korte, gedempte uitleg onder de titel (alleen op brede schermen naast de velden). */
  uitleg?: ReactNode;
  /** Aantal kolommen van het veldenraster rechts vanaf `sm`; standaard 2. Een veld over de volle breedte krijgt `sm:col-span-full`. */
  kolommen?: 1 | 2 | 3;
  className?: string;
  children: ReactNode;
}

const KOLOMMEN: Record<1 | 2 | 3, string> = {
  1: "grid-cols-1",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
};

/**
 * Eén sectie in een `Formulierwerkvlak`: links de titel met uitleg (op brede schermen 240 px), rechts de
 * velden; op smalle schermen onder elkaar. De sectie waar de focus in staat krijgt een lichte tint.
 * Het is een groep met als naam de titel.
 */
export function FormulierSectie({ titel, uitleg, kolommen = 2, className = "", children }: FormulierSectieProps) {
  const id = useId();
  return (
    <div
      role="group"
      aria-labelledby={id}
      data-formuliersectie=""
      className={`grid gap-x-8 gap-y-4 py-5 pl-6 pr-5 transition-colors duration-150 focus-within:bg-surface-container-low/60 sm:pl-7 sm:pr-6 md:grid-cols-[15rem_minmax(0,1fr)] ${className}`.trim()}
    >
      <div>
        <h3 id={id} className="text-title-md text-on-surface">
          {titel}
        </h3>
        {uitleg ? <p className="mt-1 text-body-sm text-on-surface-variant">{uitleg}</p> : null}
      </div>
      <div className={`grid min-w-0 content-start gap-4 ${KOLOMMEN[kolommen]}`}>{children}</div>
    </div>
  );
}
