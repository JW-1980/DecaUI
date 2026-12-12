import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  CheckCheck,
  ChevronRight,
  Clock,
  CornerDownRight,
  HelpCircle,
  Link2,
  MessageSquare,
  MessageSquarePlus,
  Megaphone,
  PencilLine,
  RotateCcw,
  ShieldCheck,
  Trash2,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { formatDatumVanTijdstip } from "../format";
import { Tekstvak } from "./Invoer";
import { Knop } from "./Knop";
import { Melding, Statuslabel, type Toon } from "./Status";
import { FoutToestand, Laden, LegeToestand, Skelet } from "./Toestanden";

/**
 * Reactiedraad (catalogus `reactiedraad`, feature REACTIEDRAAD-1): een gesprek als boom van reacties met
 * type, status, label, verwijderen en een schrijfveld. Het component haalt zelf niets op en bewaart niets:
 * de aanroeper levert de reacties en bepaalt wat plaatsen, melden of oplossen betekent (docs/BRONNENFORUM-FO.md §5).
 * Standaardvariant *Antwoordveld klapt uit* (250 ms, hoogte en doorzichtigheid); accent *Telefoon: draad als
 * volgend scherm* met `volgendScherm` (keuze.json).
 */

/** De eerste vier horen bij het openbare forum (FO §5); `notitie` en `feedback` bij het interne gesprek (FO §8a.2). */
export type ReactieType = "vraag" | "foutmelding" | "betere-bron" | "opmerking" | "notitie" | "feedback";
/** `opgelost` hoort bij het interne gesprek (FO §8a.2); de andere bij het openbare forum. */
export type ReactieStatus = "open" | "beantwoord" | "verwerkt" | "opgelost";

export interface ReactieAuteur {
  naam: string;
  /** Rol of functie, bijvoorbeeld *Medewerker*; staat achter de naam. */
  rol?: string;
  /** Eén letter of twee voor de cirkel naast de naam. */
  initiaal: string;
}

export interface Reactie {
  id: string;
  /** `null` is het begin van een gesprek. Een onbekende ouder telt ook als begin, zodat niets verdwijnt. */
  ouderId: string | null;
  auteur: ReactieAuteur;
  /** Tijdstip; een tekst (RFC 3339 of `2026-11-28`) of een `Date`. */
  op: string | Date;
  tekst: string;
  type: ReactieType;
  status?: ReactieStatus;
  /** Herkomstlabel, bijvoorbeeld *Medewerker Boekhouder AI*; de reactie krijgt dan ook een accentrand. */
  label?: string;
  /** De schrijver heeft de reactie verwijderd: de tekst vervalt, de antwoorden eronder blijven. */
  verwijderd?: boolean;
  /** Deze reactie is door de vrager gemarkeerd als antwoord. */
  isAntwoord?: boolean;
  /** De kijker mag deze reactie wissen (alleen de schrijver); samen met `onWissen` verschijnt *Wissen*. */
  magWissen?: boolean;
}

export interface Bijdrage {
  tekst: string;
  type: ReactieType;
  /** `null` bij een nieuw gesprek. */
  ouderId: string | null;
}

export interface ReactiedraadProps {
  reacties: readonly Reactie[];
  /** Toegankelijke naam van het gesprek. */
  label?: string;
  /** Toestand *laden*. */
  laden?: boolean;
  /** Toestand *fout*: de uitleg; samen met `onOpnieuw` verschijnt *Opnieuw proberen*. */
  fout?: string | null;
  onOpnieuw?: () => void;
  /** Zonder account: niets schrijven, melden of beantwoorden. Het slot of de standaardmelding vervangt het schrijfveld. */
  alleenLezen?: boolean;
  alleenLezenSlot?: ReactNode;
  onInloggen?: () => void;
  onAccountMaken?: () => void;
  /**
   * Plaatst een bijdrage. Een belofte die weigert (of een fout die wordt gegooid) laat de tekst in het veld staan
   * en toont de fout; slaagt ze, dan sluit het veld. Zonder deze prop is er geen schrijfveld in het component.
   */
  onPlaatsen?: (bijdrage: Bijdrage) => void | Promise<void>;
  onBeantwoorden?: (reactie: Reactie) => void;
  /** Zet het gesprek op opgelost; alleen zichtbaar op het begin van een gesprek dat nog niet verwerkt of opgelost is. */
  onOplossen?: (reactie: Reactie) => void;
  /** Heropent een opgelost gesprek; alleen zichtbaar op het begin van een gesprek met status `opgelost`. */
  onHeropenen?: (reactie: Reactie) => void;
  /**
   * Wist een eigen reactie (grafsteen, FO §8a.4 F5); alleen op een reactie met `magWissen`. Vraagt eerst ter plaatse
   * om bevestiging. Een belofte die weigert, toont de fout bij de reactie.
   */
  onWissen?: (reactie: Reactie) => void | Promise<void>;
  /** De soorten waaruit het schrijfveld kiest, in deze volgorde; de eerste is de standaard. Standaard de vier van het forum. */
  typen?: readonly ReactieType[];
  /**
   * `false`: een antwoord kiest geen eigen soort en toont geen soortpil (het soort hoort bij het gesprek, zoals in het
   * interne gesprek). Standaard `true`.
   */
  typeBijAntwoord?: boolean;
  /** Extra invoer in het schrijfveld van een nieuw gesprek, bijvoorbeeld *Wie ziet dit*. */
  nieuwGesprekExtra?: ReactNode;
  /** Label van het tekstveld van een nieuw gesprek; standaard *Je vraag of opmerking*. */
  nieuwGesprekLabel?: string;
  onMelden?: (reactie: Reactie) => void;
  /** Alleen zichtbaar op een antwoord dat nog niet is gemarkeerd; de aanroeper bepaalt wie dit mag. */
  onMarkeerAlsAntwoord?: (reactie: Reactie) => void;
  /** Wordt aangeroepen bij *Nieuw gesprek*; met `onPlaatsen` klapt daarnaast het schrijfveld uit. */
  onNieuwGesprek?: () => void;
  /** Naam van wie schrijft, boven het schrijfveld. */
  gebruikersnaam?: string;
  /** Waarschuwing of uitleg onder het schrijfveld, bijvoorbeeld *Openbaar op de website*. */
  schrijfHulp?: ReactNode;
  leegTitel?: string;
  leegTekst?: ReactNode;
  /** Volgorde van de gesprekken; antwoorden staan altijd oudste eerst. */
  volgorde?: "oudste-eerst" | "nieuwste-eerst";
  /** Accent voor een telefoon: antwoorden op een antwoord openen als volgend scherm in plaats van een smalle kolom. */
  volgendScherm?: boolean;
  /** Maximale lengte van een bijdrage; standaard 2000. */
  maxLengte?: number;
  className?: string;
}

/** Het aantal niveaus met inspringing; daaronder gaat de draad plat door met *Antwoord op …*. */
export const REACTIEDRAAD_MAX_INSPRINGING = 3;

const TYPEN: Record<ReactieType, { kort: string; lang: string; toon: Toon; icoon: LucideIcon }> = {
  vraag: { kort: "Vraag", lang: "Vraag", toon: "info", icoon: HelpCircle },
  foutmelding: { kort: "Foutmelding", lang: "Foutmelding over de bron", toon: "kritiek", icoon: AlertTriangle },
  "betere-bron": { kort: "Betere bron", lang: "Betere bron", toon: "aandacht", icoon: Link2 },
  opmerking: { kort: "Opmerking", lang: "Opmerking", toon: "neutraal", icoon: MessageSquare },
  notitie: { kort: "Notitie", lang: "Notitie", toon: "neutraal", icoon: PencilLine },
  feedback: { kort: "Feedback", lang: "Feedback", toon: "info", icoon: Megaphone },
};
const TYPE_VOLGORDE: readonly ReactieType[] = ["vraag", "foutmelding", "betere-bron", "opmerking"];

const STATUSSEN: Record<ReactieStatus, { tekst: string; toon: Toon; icoon: LucideIcon }> = {
  open: { tekst: "Open", toon: "neutraal", icoon: Clock },
  beantwoord: { tekst: "Beantwoord", toon: "succes", icoon: CheckCircle2 },
  verwerkt: { tekst: "Verwerkt", toon: "succes", icoon: CheckCheck },
  opgelost: { tekst: "Opgelost", toon: "succes", icoon: CheckCheck },
};

interface Knoop {
  reactie: Reactie;
  kinderen: Knoop[];
}

function tijd(op: string | Date): number {
  const t = op instanceof Date ? op.getTime() : Date.parse(op);
  return Number.isNaN(t) ? 0 : t;
}

/**
 * Bouwt de boom. Een reactie met een onbekende ouder wordt een begin van een gesprek; een kring (A is ouder van
 * B en B van A) wordt doorbroken, zodat geen reactie verdwijnt en de weergave niet oneindig wordt.
 */
function bouwReactieboom(reacties: readonly Reactie[], volgorde: "oudste-eerst" | "nieuwste-eerst" = "oudste-eerst"): Knoop[] {
  const perId = new Map<string, Reactie>();
  for (const r of reacties) if (!perId.has(r.id)) perId.set(r.id, r);
  const uniek = [...perId.values()];
  const kinderenVan = new Map<string, Reactie[]>();
  const wortels: Reactie[] = [];
  for (const r of uniek) {
    if (r.ouderId !== null && r.ouderId !== r.id && perId.has(r.ouderId)) {
      const lijst = kinderenVan.get(r.ouderId) ?? [];
      lijst.push(r);
      kinderenVan.set(r.ouderId, lijst);
    } else {
      wortels.push(r);
    }
  }
  const bezocht = new Set<string>();
  const bouw = (r: Reactie): Knoop => {
    bezocht.add(r.id);
    const kinderen = (kinderenVan.get(r.id) ?? [])
      .filter((k) => !bezocht.has(k.id))
      .sort((a, b) => tijd(a.op) - tijd(b.op))
      .map(bouw);
    return { reactie: r, kinderen };
  };
  const boom = wortels.sort((a, b) => (volgorde === "oudste-eerst" ? 1 : -1) * (tijd(a.op) - tijd(b.op))).map(bouw);
  // Alles wat nog niet is bereikt zit in een kring: maak er een begin van.
  for (const r of uniek) if (!bezocht.has(r.id)) boom.push(bouw(r));
  return boom;
}

/** Alle nakomelingen in leesvolgorde (diepte eerst), met de reactie waarop ze antwoorden. */
function plat(knoop: Knoop): { knoop: Knoop; ouder: Reactie }[] {
  const uit: { knoop: Knoop; ouder: Reactie }[] = [];
  const loop = (k: Knoop) => {
    for (const kind of k.kinderen) {
      uit.push({ knoop: kind, ouder: k.reactie });
      loop(kind);
    }
  };
  loop(knoop);
  return uit;
}

function datumTekst(op: string | Date): { tekst: string; iso: string } {
  const iso = op instanceof Date ? (Number.isNaN(op.getTime()) ? "" : op.toISOString()) : op;
  return { tekst: iso ? formatDatumVanTijdstip(iso) : "", iso };
}

function Initiaal({ tekst, accent = false, weg = false }: { tekst: string; accent?: boolean; weg?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex size-8 shrink-0 items-center justify-center rounded-full text-label-md font-semibold ${
        weg ? "bg-surface-container text-on-surface-variant" : accent ? "bg-primary text-on-primary" : "bg-surface-container-high text-on-surface"
      }`}
    >
      {weg ? <Trash2 size={14} /> : tekst.slice(0, 2).toUpperCase()}
    </span>
  );
}

interface SchrijfveldProps {
  id: string;
  titel?: string;
  label: string;
  ouderId: string | null;
  beginType: ReactieType;
  /** De keuzes voor het soort; leeg: geen keuze (het soort hoort bij het gesprek). */
  typen: readonly ReactieType[];
  extra?: ReactNode;
  gebruikersnaam?: string;
  hulp?: ReactNode;
  maxLengte: number;
  onPlaatsen: (bijdrage: Bijdrage) => void | Promise<void>;
  onKlaar: () => void;
  onAnnuleren: () => void;
}

/** Het schrijfveld: soort bijdrage als keuzeknoppen, tekst, Plaatsen. Blijft staan met de tekst bij een fout. */
function Schrijfveld({ id, titel, label, ouderId, beginType, typen, extra, gebruikersnaam, hulp, maxLengte, onPlaatsen, onKlaar, onAnnuleren }: SchrijfveldProps) {
  const [tekst, setTekst] = useState("");
  const [type, setType] = useState<ReactieType>(beginType);
  const [bezig, setBezig] = useState(false);
  const [fout, setFout] = useState<string | null>(null);
  const veld = useRef<HTMLTextAreaElement>(null);
  const levend = useRef(true);

  useEffect(() => {
    levend.current = true;
    veld.current?.focus({ preventScroll: false });
    return () => {
      levend.current = false;
    };
  }, []);

  async function plaats(e: FormEvent) {
    e.preventDefault();
    if (bezig) return;
    const schoon = tekst.trim();
    if (!schoon) {
      setFout("Schrijf eerst een tekst.");
      veld.current?.focus();
      return;
    }
    setBezig(true);
    setFout(null);
    try {
      await onPlaatsen({ tekst: schoon, type, ouderId });
      if (levend.current) {
        setTekst("");
        onKlaar();
      }
    } catch (err) {
      if (levend.current) {
        const reden = err instanceof Error && err.message.trim() ? ` ${err.message.trim()}` : "";
        setFout(`Plaatsen is niet gelukt.${reden} Je tekst staat nog in het veld; probeer het opnieuw.`);
      }
    } finally {
      if (levend.current) setBezig(false);
    }
  }

  function toets(e: KeyboardEvent<HTMLFormElement>) {
    if (e.key === "Escape" && !bezig) {
      e.stopPropagation();
      onAnnuleren();
    }
  }

  return (
    <form
      id={id}
      onSubmit={plaats}
      onKeyDown={toets}
      noValidate
      aria-busy={bezig || undefined}
      className="flex flex-col gap-3 rounded-lg border border-outline-variant bg-surface-container-lowest p-3 sm:p-4"
    >
      {titel ? (
        <p className="text-title-md font-semibold text-on-surface">
          {titel}
          {gebruikersnaam ? (
            <span className="ml-2 text-body-sm font-normal text-on-surface-variant">
              als <strong className="font-semibold text-on-surface">{gebruikersnaam}</strong>
            </span>
          ) : null}
        </p>
      ) : null}
      {typen.length > 0 ? (
      <fieldset className="m-0 min-w-0 border-0 p-0" disabled={bezig}>
        <legend className="mb-1 text-label-md font-semibold text-on-surface-variant">Soort bijdrage</legend>
        <div role="group" aria-label="Soort bijdrage" className="flex flex-wrap gap-2">
          {typen.map((t) => {
            const Icoon = TYPEN[t].icoon;
            return (
              <Knop key={t} variant="secundair" gedrukt={type === t} icoon={<Icoon size={14} aria-hidden="true" />} onClick={() => setType(t)}>
                {TYPEN[t].lang}
              </Knop>
            );
          })}
        </div>
      </fieldset>
      ) : null}
      {extra ? <fieldset className="m-0 min-w-0 border-0 p-0" disabled={bezig}>{extra}</fieldset> : null}
      <Tekstvak
        ref={veld}
        label={label}
        rows={4}
        maxLength={maxLengte}
        value={tekst}
        readOnly={bezig}
        fout={fout}
        hulptekst={
          <>
            {hulp ? <span className="block">{hulp}</span> : null}
            <span className="tabular-nums" aria-hidden="true">
              {tekst.length} / {maxLengte}
            </span>
          </>
        }
        onChange={(e) => {
          setTekst(e.target.value);
          if (fout) setFout(null);
        }}
      />
      <div className="flex flex-wrap items-center justify-end gap-2">
        <Knop variant="tekst" onClick={onAnnuleren} disabled={bezig}>
          Annuleren
        </Knop>
        <Knop type="submit" bezig={bezig}>
          {bezig ? "Plaatsen…" : "Plaatsen"}
        </Knop>
      </div>
      <p className="sr-only" role="status">
        {bezig ? "Je bijdrage wordt geplaatst." : ""}
      </p>
    </form>
  );
}

/** Een blok dat verschijnt met transform en doorzichtigheid (250 ms); `html.animaties-uit` en voorkeur voor minder beweging zetten dat stil. */
function Klap({ children }: { children: ReactNode }) {
  return (
    <div className="origin-top translate-y-0 opacity-100 transition-[transform,opacity] duration-250 ease-out starting:-translate-y-1 starting:opacity-0 motion-reduce:transition-none [.animaties-uit_&]:transition-none">
      <div className="-m-1 min-h-0 overflow-hidden p-1">{children}</div>
    </div>
  );
}

export function Reactiedraad({
  reacties,
  label = "Gesprek",
  laden = false,
  fout = null,
  onOpnieuw,
  alleenLezen = false,
  alleenLezenSlot,
  onInloggen,
  onAccountMaken,
  onPlaatsen,
  onBeantwoorden,
  onOplossen,
  onMelden,
  onMarkeerAlsAntwoord,
  onNieuwGesprek,
  onHeropenen,
  onWissen,
  typen = TYPE_VOLGORDE,
  typeBijAntwoord = true,
  nieuwGesprekExtra,
  nieuwGesprekLabel = "Je vraag of opmerking",
  gebruikersnaam,
  schrijfHulp,
  leegTitel = "Nog geen gesprek over deze bron",
  leegTekst,
  volgorde = "oudste-eerst",
  volgendScherm = false,
  maxLengte = 2000,
  className = "",
}: ReactiedraadProps) {
  const basis = useId();
  const [antwoordOp, setAntwoordOp] = useState<string | null>(null);
  const [nieuwOpen, setNieuwOpen] = useState(false);
  const [schermen, setSchermen] = useState<string[]>([]);
  const [status, setStatus] = useState("");
  const [wisVraag, setWisVraag] = useState<string | null>(null);
  const [wisBezig, setWisBezig] = useState<string | null>(null);
  const [wisFout, setWisFout] = useState<{ id: string; tekst: string } | null>(null);
  const schermKop = useRef<HTMLHeadingElement>(null);

  const boom = useMemo(() => bouwReactieboom(reacties, volgorde), [reacties, volgorde]);
  const perId = useMemo(() => new Map(reacties.map((r) => [r.id, r])), [reacties]);
  const knopen = useMemo(() => {
    const kaart = new Map<string, Knoop>();
    const loop = (k: Knoop) => {
      kaart.set(k.reactie.id, k);
      k.kinderen.forEach(loop);
    };
    boom.forEach(loop);
    return kaart;
  }, [boom]);
  const focusId = schermen.length ? schermen[schermen.length - 1] : undefined;
  const focusKnoop = focusId ? knopen.get(focusId) : undefined;

  useEffect(() => {
    if (focusKnoop) schermKop.current?.focus();
  }, [focusKnoop]);

  const kanSchrijven = !alleenLezen && Boolean(onPlaatsen);
  const kanNieuw = !alleenLezen && Boolean(onPlaatsen || onNieuwGesprek);
  const nieuwId = `${basis}-nieuw`;
  const nieuwKnopId = `${basis}-nieuw-knop`;

  function terugNaar(id: string) {
    window.setTimeout(() => document.getElementById(id)?.focus(), 0);
  }

  function nieuwGesprek() {
    onNieuwGesprek?.();
    if (kanSchrijven) setNieuwOpen(true);
  }

  function sluitScherm() {
    const id = focusId;
    setSchermen((huidig) => huidig.slice(0, -1));
    if (id) terugNaar(`${basis}-verder-${id}`);
  }

  function naam(r: Reactie | undefined): string {
    if (!r) return "een reactie";
    return r.verwijderd ? "een verwijderde reactie" : r.auteur.naam;
  }

  function antwoordveld(r: Reactie): ReactNode {
    if (!onPlaatsen) return null;
    return (
      <div className="mt-2">
        <Klap>
          <Schrijfveld
            id={`${basis}-schrijf-${r.id}`}
            label={`Je antwoord op ${naam(r)}`}
            ouderId={r.id}
            beginType={typeBijAntwoord ? (typen.includes("opmerking") ? "opmerking" : (typen[0] ?? "opmerking")) : (r.type)}
            typen={typeBijAntwoord ? typen : []}
            gebruikersnaam={gebruikersnaam}
            hulp={schrijfHulp}
            maxLengte={maxLengte}
            onPlaatsen={onPlaatsen}
            onKlaar={() => {
              setAntwoordOp(null);
              setStatus("Je antwoord is geplaatst.");
              terugNaar(`${basis}-antw-${r.id}`);
            }}
            onAnnuleren={() => {
              setAntwoordOp(null);
              terugNaar(`${basis}-antw-${r.id}`);
            }}
          />
        </Klap>
      </div>
    );
  }

  function kaart(reactie: Reactie, diepte: number, ouder: Reactie | undefined, vlak: boolean) {
    const kopId = `${basis}-kop-${reactie.id}`;
    const { tekst: datum, iso } = datumTekst(reactie.op);
    const weg = Boolean(reactie.verwijderd);
    const type = TYPEN[reactie.type];
    const TypeIcoon = type.icoon;
    const st = reactie.status ? STATUSSEN[reactie.status] : null;
    const StatusIcoon = st?.icoon;
    const heeftOuder = reactie.ouderId !== null && perId.has(reactie.ouderId);
    const antwoordKnopId = `${basis}-antw-${reactie.id}`;
    const open = antwoordOp === reactie.id;
    const metLabel = Boolean(reactie.label) && !weg;
    const acties: ReactNode[] = [];
    if (!weg && !alleenLezen) {
      if (onBeantwoorden || onPlaatsen) {
        acties.push(
          <Knop
            key="antwoord"
            id={antwoordKnopId}
            variant="tekst"
            icoon={<CornerDownRight size={14} aria-hidden="true" />}
            aria-expanded={onPlaatsen ? open : undefined}
            aria-controls={onPlaatsen && open ? `${basis}-schrijf-${reactie.id}` : undefined}
            onClick={() => {
              onBeantwoorden?.(reactie);
              if (onPlaatsen) setAntwoordOp(open ? null : reactie.id);
            }}
          >
            Beantwoorden<span className="sr-only">: reactie van {reactie.auteur.naam}</span>
          </Knop>,
        );
      }
      if (onMarkeerAlsAntwoord && heeftOuder && !reactie.isAntwoord) {
        acties.push(
          <Knop key="markeer" variant="tekst" icoon={<CheckCircle2 size={14} aria-hidden="true" />} onClick={() => onMarkeerAlsAntwoord(reactie)}>
            Markeren als antwoord <span className="sr-only">van {reactie.auteur.naam}</span>
          </Knop>,
        );
      }
      if (onOplossen && !heeftOuder && reactie.status !== "verwerkt" && reactie.status !== "opgelost") {
        acties.push(
          <Knop key="oplossen" variant="tekst" icoon={<CheckCheck size={14} aria-hidden="true" />} onClick={() => onOplossen(reactie)}>
            Als opgelost markeren<span className="sr-only">: gesprek van {reactie.auteur.naam}</span>
          </Knop>,
        );
      }
      if (onHeropenen && !heeftOuder && reactie.status === "opgelost") {
        acties.push(
          <Knop key="heropenen" variant="tekst" icoon={<RotateCcw size={14} aria-hidden="true" />} onClick={() => onHeropenen(reactie)}>
            Heropenen<span className="sr-only">: gesprek van {reactie.auteur.naam}</span>
          </Knop>,
        );
      }
      if (onWissen && reactie.magWissen && wisVraag !== reactie.id) {
        acties.push(
          <Knop
            key="wissen"
            id={`${basis}-wis-${reactie.id}`}
            variant="tekst"
            className="text-on-surface-variant"
            icoon={<Trash2 size={14} aria-hidden="true" />}
            onClick={() => {
              setWisFout(null);
              setWisVraag(reactie.id);
            }}
          >
            Wissen<span className="sr-only">: je reactie</span>
          </Knop>,
        );
      }
      if (onMelden) {
        acties.push(
          <Knop key="melden" variant="tekst" className="text-on-surface-variant" onClick={() => onMelden(reactie)}>
            Melden<span className="sr-only">: reactie van {reactie.auteur.naam}</span>
          </Knop>,
        );
      }
    }
    return (
      <article
        aria-labelledby={kopId}
        data-reactie-id={reactie.id}
        data-verwijderd={weg || undefined}
        className={`flex min-w-0 gap-3 rounded-lg border p-3 ${
          metLabel ? "border-2 border-primary bg-status-info-vlak" : weg ? "border-dashed border-outline-variant bg-surface-container-low" : "border-outline-variant bg-surface-container-lowest"
        }`}
      >
        <Initiaal tekst={reactie.auteur.initiaal} accent={metLabel} weg={weg} />
        <div className="min-w-0 flex-1">
          <p id={kopId} className="flex flex-wrap items-center gap-x-2 gap-y-1 text-body-sm text-on-surface-variant">
            <span className="sr-only">
              Niveau {diepte + 1}
              {ouder ? `, antwoord op ${naam(ouder)}` : ", begin van een gesprek"}.
            </span>{" "}
            {weg ? null : (
              <>
                <strong className="text-body-md font-semibold text-on-surface">{reactie.auteur.naam}</strong>{" "}
                {reactie.auteur.rol ? <span>{reactie.auteur.rol}</span> : null}{" "}
              </>
            )}
            {iso ? <time dateTime={iso}>{datum}</time> : null}
          </p>
          {weg ? null : (
            <div className="mt-1 flex flex-wrap items-center gap-1.5">
              {!heeftOuder || typeBijAntwoord ? (
                <Statuslabel toon={type.toon} icoon={<TypeIcoon size={12} />}>
                  {type.kort}
                </Statuslabel>
              ) : null}
              {st && StatusIcoon ? (
                <Statuslabel toon={st.toon} icoon={<StatusIcoon size={12} />}>
                  {st.tekst}
                </Statuslabel>
              ) : null}
              {reactie.label ? (
                <Statuslabel toon="info" icoon={<ShieldCheck size={12} />}>
                  {reactie.label}
                </Statuslabel>
              ) : null}
              {reactie.isAntwoord ? (
                <Statuslabel toon="succes" icoon={<CheckCircle2 size={12} />}>
                  Gemarkeerd als antwoord
                </Statuslabel>
              ) : null}
            </div>
          )}
          {vlak && ouder ? (
            <p className="mt-2 flex items-center gap-1 text-body-sm text-on-surface-variant">
              <CornerDownRight size={12} aria-hidden="true" />
              Antwoord op {naam(ouder)}
            </p>
          ) : null}
          {weg ? (
            <p className="mt-1 italic text-on-surface-variant">Verwijderd door de schrijver</p>
          ) : (
            <p className="mt-2 whitespace-pre-wrap text-body-md text-on-surface [overflow-wrap:anywhere]" lang="nl">
              {reactie.tekst}
            </p>
          )}
          {acties.length ? <div className="-mb-1 mt-1 flex flex-wrap items-center gap-x-1">{acties}</div> : null}
          {onWissen && wisVraag === reactie.id ? (
            <div role="group" aria-label="Wissen bevestigen" className="mt-2 flex flex-wrap items-center gap-2 rounded-md border border-status-kritiek-rand bg-status-kritiek-vlak p-2">
              <p className="text-body-sm text-status-kritiek-tekst">De tekst wordt definitief gewist; de antwoorden blijven staan.</p>
              <Knop
                variant="gevaar"
                bezig={wisBezig === reactie.id}
                onClick={async () => {
                  setWisBezig(reactie.id);
                  try {
                    await onWissen(reactie);
                    setWisVraag(null);
                    setStatus("Je reactie is gewist.");
                  } catch (err) {
                    const reden = err instanceof Error && err.message.trim() ? err.message.trim() : "Wissen is niet gelukt.";
                    setWisFout({ id: reactie.id, tekst: reden });
                  } finally {
                    setWisBezig(null);
                  }
                }}
              >
                Definitief wissen
              </Knop>
              <Knop
                variant="tekst"
                disabled={wisBezig === reactie.id}
                onClick={() => {
                  setWisVraag(null);
                  setWisFout(null);
                  terugNaar(`${basis}-wis-${reactie.id}`);
                }}
              >
                Annuleren
              </Knop>
            </div>
          ) : null}
          {wisFout?.id === reactie.id ? (
            <p role="alert" className="mt-1 text-body-sm text-status-kritiek-tekst">
              {wisFout.tekst}
            </p>
          ) : null}
        </div>
      </article>
    );
  }

  function item(knoop: Knoop, diepte: number, ouder?: Reactie): ReactNode {
    const r = knoop.reactie;
    const open = antwoordOp === r.id && kanSchrijven;
    const dieper = knoop.kinderen;
    const naarScherm = volgendScherm && diepte >= 1 && dieper.length > 0;
    const naPlat = diepte >= REACTIEDRAAD_MAX_INSPRINGING;
    const lijstLabel = `Antwoorden op ${naam(r)}`;
    return (
      <li key={r.id} className="min-w-0 list-none">
        {kaart(r, diepte, ouder, false)}
        {open ? antwoordveld(r) : null}
        {dieper.length > 0 && naarScherm ? (
          <div className="mt-1">
            <Knop
              id={`${basis}-verder-${r.id}`}
              variant="tekst"
              onClick={() => setSchermen((huidig) => [...huidig, r.id])}
            >
              {plat(knoop).length === 1 ? "1 antwoord" : `${plat(knoop).length} antwoorden`} lezen
              {" "}<span className="sr-only">op {naam(r)}</span>
              <ChevronRight size={14} aria-hidden="true" />
            </Knop>
          </div>
        ) : dieper.length > 0 && naPlat ? (
          <ul aria-label={lijstLabel} className="mt-2 flex flex-col gap-2 p-0">
            {plat(knoop).map(({ knoop: k, ouder: o }) => (
              <li key={k.reactie.id} className="min-w-0 list-none">
                {kaart(k.reactie, diepte + 1, o, true)}
                {antwoordOp === k.reactie.id && kanSchrijven ? antwoordveld(k.reactie) : null}
              </li>
            ))}
          </ul>
        ) : dieper.length > 0 ? (
          <ul
            aria-label={lijstLabel}
            className="ml-2 mt-2 flex flex-col gap-2 border-l-2 border-outline-variant p-0 pl-3 sm:ml-4 sm:pl-5"
          >
            {dieper.map((k) => (
              item(k, diepte + 1, r)
            ))}
          </ul>
        ) : null}
      </li>
    );
  }

  const bovenbalk = kanNieuw ? (
    <div className="flex justify-end">
      <Knop
        id={nieuwKnopId}
        variant="secundair"
        icoon={<MessageSquarePlus size={16} aria-hidden="true" />}
        aria-expanded={kanSchrijven ? nieuwOpen : undefined}
        aria-controls={kanSchrijven && nieuwOpen ? nieuwId : undefined}
        onClick={nieuwGesprek}
      >
        Nieuw gesprek
      </Knop>
    </div>
  ) : null;

  const nieuwVeld =
    kanSchrijven && nieuwOpen && onPlaatsen ? (
      <Klap>
        <Schrijfveld
          id={nieuwId}
          titel="Nieuw gesprek beginnen"
          label={nieuwGesprekLabel}
          ouderId={null}
          beginType={typen[0] ?? "vraag"}
          typen={typen}
          extra={nieuwGesprekExtra}
          gebruikersnaam={gebruikersnaam}
          hulp={schrijfHulp}
          maxLengte={maxLengte}
          onPlaatsen={onPlaatsen}
          onKlaar={() => {
            setNieuwOpen(false);
            setStatus("Je gesprek is geplaatst.");
            terugNaar(nieuwKnopId);
          }}
          onAnnuleren={() => {
            setNieuwOpen(false);
            terugNaar(nieuwKnopId);
          }}
        />
      </Klap>
    ) : null;

  const callout = alleenLezen
    ? (alleenLezenSlot ?? (
        <Melding
          toon="info"
          titel="Doe mee aan het gesprek"
          rol="status"
          acties={
            onInloggen || onAccountMaken ? (
              <>
                {onInloggen ? <Knop onClick={onInloggen}>Inloggen</Knop> : null}
                {onAccountMaken ? (
                  <Knop variant="secundair" onClick={onAccountMaken}>
                    Account maken
                  </Knop>
                ) : null}
              </>
            ) : undefined
          }
        >
          Met een account kun je een vraag stellen, een fout melden of een betere bron aandragen. Je kunt het gesprek zonder account wel lezen.
        </Melding>
      ))
    : null;

  let inhoud: ReactNode;
  if (laden) {
    inhoud = (
      <Laden label="Het gesprek wordt geladen…" minHoogte={160}>
        <div className="flex flex-col gap-3" aria-hidden="true">
          <Skelet className="h-20" />
          <Skelet className="ml-6 h-16" />
          <Skelet className="h-20" />
        </div>
      </Laden>
    );
  } else if (fout) {
    inhoud = (
      <FoutToestand titel="Het gesprek kon niet worden geladen" onOpnieuw={onOpnieuw}>
        {fout}
      </FoutToestand>
    );
  } else if (boom.length === 0) {
    inhoud = (
      <>
        <LegeToestand
          icoon={<MessageSquarePlus size={22} />}
          titel={leegTitel}
          actie={
            kanNieuw ? (
              <Knop id={nieuwKnopId} icoon={<MessageSquarePlus size={16} aria-hidden="true" />} onClick={nieuwGesprek}>
                Nieuw gesprek
              </Knop>
            ) : undefined
          }
        >
          {leegTekst ?? (alleenLezen ? "Er is nog niets geschreven. Met een account kun je het gesprek beginnen." : "Stel een vraag of meld een fout; anderen kunnen meelezen en antwoorden.")}
        </LegeToestand>
        {nieuwVeld}
      </>
    );
  } else if (focusKnoop && volgendScherm) {
    const r = focusKnoop.reactie;
    inhoud = (
      <div role="region" aria-label={`Antwoorden op ${naam(r)}`} className="anim-reactie-scherm flex flex-col gap-3 motion-reduce:[animation:none]">
        <Knop variant="secundair" icoon={<ArrowLeft size={16} aria-hidden="true" />} onClick={sluitScherm} className="self-start">
          Terug <span className="sr-only">naar het gesprek</span>
        </Knop>
        <h3 ref={schermKop} tabIndex={-1} className="text-title-md font-semibold text-on-surface focus:outline-none">
          Antwoorden op {naam(r)}
        </h3>
        <blockquote className="m-0 border-l-4 border-primary bg-surface-container-low px-3 py-2 text-body-md text-on-surface-variant [overflow-wrap:anywhere]">
          {r.verwijderd ? <em>Verwijderd door de schrijver</em> : <><strong className="text-on-surface">{r.auteur.naam}</strong> · {r.tekst}</>}
        </blockquote>
        <ul aria-label={`Antwoorden op ${naam(r)}`} className="flex flex-col gap-2 p-0">
          {focusKnoop.kinderen.map((k) => (
            item(k, 0, r)
          ))}
        </ul>
      </div>
    );
  } else {
    inhoud = (
      <>
        {bovenbalk}
        {nieuwVeld}
        <ul aria-label="Gesprekken" className="flex flex-col gap-4 p-0">
          {boom.map((k) => (
            item(k, 0)
          ))}
        </ul>
      </>
    );
  }

  return (
    <section aria-label={label} className={`flex min-w-0 flex-col gap-3 ${className}`} data-immersief="uitklappen">
      {inhoud}
      {callout}
      <p className="sr-only" role="status">
        {status}
      </p>
    </section>
  );
}
