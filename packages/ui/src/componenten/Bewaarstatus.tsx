import { AlertTriangle, Check, ChevronDown, Loader2, Save } from "lucide-react";
import { useState } from "react";
import { Dialoog } from "./Dialoog";
import { Statusitem } from "./Statusitem";

/** De samengevatte stand van het automatisch bewaren (de ernstigste over alle open formulieren). */
export type Bewaarstand = "laden" | "schonen" | "wacht" | "bezig" | "bewaard" | "fout";

/** Eén bewaard scherm of record in de bewaargeschiedenis van deze sessie. */
export interface Bewaarmoment {
  /** ISO-8601. */
  tijd: string;
  naam: string;
  route: string;
}

/** Alle zichtbare tekst; de app levert ze uit haar i18n (I10), het component verzint geen tekst. */
export interface BewaarstatusTeksten {
  aan: string;
  bezig: string;
  /** *Opgeslagen om {tijd}*. */
  bewaard: (tijd: string) => string;
  fout: string;
  titelAan: string;
  titelFout: string;
  opnieuwProberen: string;
  negeren: string;
  geschiedenisOpen: string;
  geschiedenisOpenKort: string;
  geschiedenisTitel: string;
  geschiedenisOndertitel: string;
  geschiedenisSluiten: string;
  geschiedenisVoet: string;
  geschiedenisLeeg: string;
  geschiedenisLeegHulp: string;
  geschiedenisNu: string;
  geschiedenisBewaard: string;
}

export interface BewaarstatusProps {
  stand: Bewaarstand;
  /** Tijdstip (ISO) van de laatste geslaagde opslag; blijft staan nadat het formulier is verlaten. */
  laatsteBewaard: string | null;
  /** Nieuwste eerst. */
  momenten: readonly Bewaarmoment[];
  /** Herhaalt de mislukte opslag; alleen dan staan *Opnieuw proberen* en *Negeren* in het item. */
  opnieuw?: (() => void) | null;
  /** Legt de mislukte opslag naast zich neer (*Negeren*). */
  onNegeer?: () => void;
  teksten: BewaarstatusTeksten;
}

const TIJD_MET_SECONDEN = new Intl.DateTimeFormat("nl-NL", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
const TIJD_KORT = new Intl.DateTimeFormat("nl-NL", { hour: "2-digit", minute: "2-digit" });

const KNOP_KLEIN =
  "min-h-6 rounded-sm px-1 underline underline-offset-2 hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary";

/**
 * Het item *automatisch bewaren* in de statusbalk met de lade *Bewaargeschiedenis* (ontwerp §4.3, besluit operator
 * 23-11-2026). Stil zolang het goed gaat (de stand wisselt meerdere keren per seconde); alleen een mislukte opslag is
 * een live-regio en blijft staan tot zij lukt of wordt genegeerd. Standaardvariant *Stand vloeit over* (KEUZE-1):
 * pictogram en tekst vloeien op dezelfde plek over; het draaiende pictogram loopt alleen zolang er wordt bewaard.
 */
export function Bewaarstatus({ stand, laatsteBewaard, momenten, opnieuw = null, onNegeer, teksten }: BewaarstatusProps) {
  const [open, setOpen] = useState(false);
  const tijd = laatsteBewaard ? tijdstip(laatsteBewaard, TIJD_KORT) : null;
  const lade = <BewaargeschiedenisLade open={open} onOpenChange={setOpen} momenten={momenten} teksten={teksten} />;

  if (stand === "fout") {
    return (
      <>
        <Statusitem icoon={<AlertTriangle size={14} />} toon="aandacht" titel={teksten.titelFout} live>
          {teksten.fout}
          {opnieuw ? (
            <>
              {" — "}
              <button type="button" onClick={opnieuw} className={KNOP_KLEIN}>
                {teksten.opnieuwProberen}
              </button>
              {" · "}
              <button type="button" onClick={onNegeer} className={KNOP_KLEIN}>
                {teksten.negeren}
              </button>
            </>
          ) : null}
        </Statusitem>
        {/* Ook bij een mislukte opslag blijft zichtbaar wat er wél is bewaard (ontwerp §4.3). */}
        {momenten.length > 0 ? (
          <Statusitem icoon={<Save size={14} />} titel={teksten.geschiedenisOpen} onClick={() => setOpen(true)} uitgeklapt={open}>
            {teksten.geschiedenisOpenKort}
            <ChevronDown size={12} aria-hidden="true" />
          </Statusitem>
        ) : null}
        {lade}
      </>
    );
  }

  const bezig = stand === "bezig";
  return (
    <>
      <Statusitem
        icoon={bezig ? <Loader2 size={14} className="animate-spin motion-reduce:animate-none" /> : <Save size={14} />}
        titel={teksten.titelAan}
        onClick={() => setOpen(true)}
        uitgeklapt={open}
        stand={bezig ? "bezig" : "rust"}
      >
        {bezig ? teksten.bezig : tijd ? teksten.bewaard(tijd) : teksten.aan}
        <span className="sr-only">{` — ${teksten.geschiedenisOpen}`}</span>
        <ChevronDown size={12} aria-hidden="true" />
      </Statusitem>
      {lade}
    </>
  );
}

function BewaargeschiedenisLade({
  open,
  onOpenChange,
  momenten,
  teksten,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  momenten: readonly Bewaarmoment[];
  teksten: BewaarstatusTeksten;
}) {
  return (
    <Dialoog
      open={open}
      onOpenChange={onOpenChange}
      titel={teksten.geschiedenisTitel}
      ondertitel={teksten.geschiedenisOndertitel}
      variant="lade"
      sluitLabel={teksten.geschiedenisSluiten}
      accent={false}
      voet={momenten.length > 0 ? <p className="w-full text-body-sm text-on-surface-variant">{teksten.geschiedenisVoet}</p> : null}
    >
      {momenten.length === 0 ? (
        <div className="text-body-md text-on-surface-variant">
          <p>{teksten.geschiedenisLeeg}</p>
          <p className="mt-1">{teksten.geschiedenisLeegHulp}</p>
        </div>
      ) : (
        // De lijst kan langer zijn dan de lade; de regio is focusbaar, zodat PageDown en de pijltjes scrollen.
        <div
          role="region"
          aria-label={teksten.geschiedenisTitel}
          tabIndex={0}
          className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
        >
          <ul className="-my-1 divide-y divide-surface-container">
            {momenten.map((moment, index) => {
              const metSeconden = tijdstip(moment.tijd, TIJD_MET_SECONDEN);
              return (
                <li
                  key={`${moment.route}|${moment.naam}`}
                  className={`flex flex-wrap items-center gap-x-3 gap-y-1 py-3 ${index === 0 ? "bg-surface" : ""}`}
                >
                  <time
                    dateTime={moment.tijd}
                    aria-label={teksten.bewaard(metSeconden)}
                    className="font-mono text-body-sm tabular-nums text-on-surface-variant"
                  >
                    {metSeconden}
                  </time>
                  <span className="flex min-w-0 flex-1 items-center gap-2">
                    <span className="truncate text-body-md text-on-surface">{moment.naam}</span>
                    {index === 0 ? (
                      <span className="shrink-0 rounded-md bg-surface-container px-2 py-0.5 text-label-sm text-primary">
                        {teksten.geschiedenisNu}
                      </span>
                    ) : null}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md border border-status-succes-rand bg-status-succes-vlak px-2 py-0.5 text-label-sm text-status-succes-tekst">
                    <Check size={12} aria-hidden="true" />
                    {teksten.geschiedenisBewaard}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </Dialoog>
  );
}

/** Een onleesbaar tijdstip blijft zichtbaar als tekst. */
function tijdstip(iso: string, formaat: Intl.DateTimeFormat): string {
  const datum = new Date(iso);
  return Number.isNaN(datum.getTime()) ? iso : formaat.format(datum);
}
