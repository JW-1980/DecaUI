import { useId, useState } from "react";
import { formatDatumTijd } from "../format";
import { Actiedialoog } from "./Actiedialoog";
import { herkomstTekst, type HandelingBron } from "./Herkomstlabel";
import { GRENS_ROUTES, handelingTekst, terugdraaiBlokkade, type GrensSoort, type Handeling } from "./Handelingregel";
import { Tekstvak } from "./Invoer";
import { Knop } from "./Knop";
import { Selectievakje } from "./Selectievakje";
import { Melding } from "./Status";

export type Terugdraaibereik =
  | { soort: "handeling" }
  | { soort: "sessie"; label: string }
  | { soort: "bron"; bron: HandelingBron }
  | { soort: "sinds"; datum: string };

export function bereikTitel(bereik: Terugdraaibereik): string {
  switch (bereik.soort) {
    case "handeling":
      return "Handeling terugdraaien";
    case "sessie":
      return `Sessie terugdraaien: ${bereik.label}`;
    case "bron":
      return `Alles van ${herkomstTekst(bereik.bron)} terugdraaien`;
    case "sinds":
      return `Alles sinds ${formatDatumTijd(bereik.datum)} terugdraaien`;
  }
}

export interface TerugdraaiPlan {
  /**
   * Alles wat teruggaat (het bereik plus de aangevinkte afhankelijke handelingen), **in uitvoervolgorde**: een
   * handeling die op een andere voortbouwt gaat altijd vóór die andere; verder aflopend op tijdstip (nieuwste eerst).
   * Elke id komt één keer voor.
   */
  terug: Handeling[];
  /** Handelingen op een grens of onomkeerbaar (besluit operator V5): blokkeren de hele terugdraaiing. */
  geblokkeerd: { handeling: Handeling; reden: string; grens?: GrensSoort }[];
  /** Handelingen in het plan waarop een niet-aangevinkte handeling van buiten het bereik voortbouwt: ook blokkerend. */
  wacht: { handeling: Handeling; door: Handeling[] }[];
  /** Alle nog uitgevoerde handelingen buiten het bereik die voortbouwen op iets in `terug`; mee alleen na aanvinken. */
  afhankelijk: Handeling[];
  /** Aantal unieke handelingen dat de terugdraaiing tegenhoudt (grens, onomkeerbaar of wachtend op een afhankelijke). */
  aantalBlokkades: number;
}

/**
 * Het plan bij een bereik, alles of niets: elke nog uitgevoerde handeling in het bereik gaat terug, tenzij er één een
 * grens raakt of onomkeerbaar is (dat blokkeert de hele terugdraaiing, besluit operator V5). Een handeling buiten het
 * bereik die erop voortbouwt (`hangt_af_van`) blokkeert, tenzij zij in `meegenomen` staat (uitdrukkelijk aangevinkt);
 * dan gaat zij mee en geldt hetzelfde voor haar eigen grenzen en afhankelijke handelingen. Dubbele id's tellen één
 * keer; een cyclus in `hangt_af_van` loopt niet vast.
 */
export function terugdraaiPlan(
  handelingen: readonly Handeling[],
  alleHandelingen: readonly Handeling[],
  meegenomen: ReadonlySet<string> = new Set(),
): TerugdraaiPlan {
  const inPlan = new Map<string, Handeling>();
  for (const h of handelingen) if (h.status === "uitgevoerd" && !inPlan.has(h.id)) inPlan.set(h.id, h);
  const register = new Map<string, Handeling>();
  for (const h of [...alleHandelingen, ...handelingen]) if (!register.has(h.id)) register.set(h.id, h);
  const opvolgersVan = (id: string) => [...register.values()].filter((a) => a.status === "uitgevoerd" && a.id !== id && (a.hangtAfVan ?? []).includes(id));
  const afhankelijk = new Map<string, Handeling>();
  const wacht: TerugdraaiPlan["wacht"] = [];
  // Afhankelijke handelingen buiten het bereik, transitief: een aangevinkte gaat mee en brengt haar eigen opvolgers in beeld.
  const rij = [...inPlan.values()];
  for (let i = 0; i < rij.length; i++) {
    const h = rij[i];
    if (!h) continue;
    const buiten = opvolgersVan(h.id).filter((a) => !inPlan.has(a.id) || afhankelijk.has(a.id));
    const open: Handeling[] = [];
    for (const a of buiten) {
      if (inPlan.has(a.id) && !afhankelijk.has(a.id)) continue;
      afhankelijk.set(a.id, a);
      if (meegenomen.has(a.id)) {
        if (!inPlan.has(a.id)) {
          inPlan.set(a.id, a);
          rij.push(a);
        }
      } else open.push(a);
    }
    if (open.length > 0) wacht.push({ handeling: h, door: open });
  }
  const geblokkeerd: TerugdraaiPlan["geblokkeerd"] = [];
  for (const h of inPlan.values()) {
    const b = terugdraaiBlokkade(h);
    if (b?.soort === "grens") geblokkeerd.push({ handeling: h, reden: GRENS_ROUTES[b.grens.soort].uitleg, grens: b.grens.soort });
    else if (b?.soort === "onomkeerbaar") geblokkeerd.push({ handeling: h, reden: "Deze handeling is onomkeerbaar; verklein de selectie zonder deze handeling." });
  }
  const aantalBlokkades = new Set([...geblokkeerd.map((g) => g.handeling.id), ...wacht.map((w) => w.handeling.id)]).size;
  return { terug: uitvoervolgorde([...inPlan.values()]), geblokkeerd, wacht, afhankelijk: [...afhankelijk.values()], aantalBlokkades };
}

/** Afhankelijke handelingen vóór hun basis, verder nieuwste eerst; bestand tegen een cyclus. */
function uitvoervolgorde(plan: Handeling[]): Handeling[] {
  const ids = new Set(plan.map((h) => h.id));
  const opTijd = [...plan].sort((a, b) => (a.tijdstip < b.tijdstip ? 1 : a.tijdstip > b.tijdstip ? -1 : 0));
  const klaar = new Set<string>();
  const bezig = new Set<string>();
  const uit: Handeling[] = [];
  const bezoek = (h: Handeling) => {
    if (klaar.has(h.id) || bezig.has(h.id)) return;
    bezig.add(h.id);
    for (const d of opTijd) if (d.id !== h.id && ids.has(d.id) && (d.hangtAfVan ?? []).includes(h.id)) bezoek(d);
    bezig.delete(h.id);
    klaar.add(h.id);
    uit.push(h);
  };
  for (const h of opTijd) bezoek(h);
  return uit;
}

export const REDEN_MAX = 500;

/** Lengte in tekens zoals een mens ze telt (codepunten, niet UTF-16-eenheden). */
export function redenLengte(reden: string): number {
  return [...reden.trim()].length;
}

/** De foutmelding bij de reden, of null als de reden geldig is (1–500 tekens na bijsnijden). */
export function redenFout(reden: string): string | null {
  const n = redenLengte(reden);
  if (n === 0) return "Vul een reden in.";
  if (n > REDEN_MAX) return `De reden is te lang: hoogstens ${REDEN_MAX} tekens.`;
  return null;
}

export interface TerugdraaiBevestiging {
  /** De verplichte reden, bijgesneden. */
  reden: string;
  /** De uitdrukkelijk aangevinkte afhankelijke handelingen van anderen (ook in `ids`). */
  afhankelijk: string[];
}

export interface TerugdraaidialoogProps {
  open: boolean;
  bereik: Terugdraaibereik;
  /** De handelingen in het bereik. */
  handelingen: readonly Handeling[];
  /** Het hele register (verplicht), om afhankelijke handelingen buiten het bereik te vinden. */
  alleHandelingen: readonly Handeling[];
  /** Draait alles in één keer terug; krijgt alle id's, de reden en de aangevinkte afhankelijke id's. Een promise toont *bezig* en vangt de fout op. */
  onBevestig: (ids: string[], bevestiging: TerugdraaiBevestiging) => unknown;
  onSluit: () => void;
  onKlaar?: () => void;
  onRoute?: (id: string, grens: GrensSoort) => void;
  uitleg?: string;
}

/**
 * Terugdraaidialoog (familie zware handeling): toont vooraf precies wat wordt teruggedraaid en welke handelingen een
 * grens raken, met de route per grens. Afhankelijke handelingen van anderen gaan alleen mee na aanvinken. Alles of
 * niets: met één blokkade, of zonder geldige reden, kan niet worden bevestigd.
 */
export function Terugdraaidialoog({
  open,
  bereik,
  handelingen,
  alleHandelingen,
  onBevestig,
  onSluit,
  onKlaar,
  onRoute,
  uitleg = "Terugdraaien legt nieuwe handelingen vast; er wordt niets verwijderd.",
}: TerugdraaidialoogProps) {
  const id = useId();
  const [meegenomen, setMeegenomen] = useState<ReadonlySet<string>>(new Set());
  const [reden, setReden] = useState("");
  const [redenAangeraakt, setRedenAangeraakt] = useState(false);
  // Elke keer openen begint zonder vinkjes en zonder reden (toestand bijwerken tijdens het renderen, geen effect).
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setMeegenomen(new Set());
      setReden("");
      setRedenAangeraakt(false);
    }
  }
  const plan = terugdraaiPlan(handelingen, alleHandelingen, meegenomen);
  const n = plan.terug.length;
  const m = plan.aantalBlokkades;
  const grensIds = new Set(plan.geblokkeerd.map((g) => g.handeling.id));
  const wachtIds = new Set(plan.wacht.map((w) => w.handeling.id));
  const vrij = plan.terug.filter((h) => !grensIds.has(h.id) && !wachtIds.has(h.id));
  const fout = redenFout(reden);
  const lengte = redenLengte(reden);
  // De fout verschijnt na het verlaten van het veld, en meteen tijdens het typen zodra de reden te lang wordt.
  const toonFout = redenAangeraakt || lengte > REDEN_MAX ? fout : null;
  const wissel = (hid: string, aan: boolean) =>
    setMeegenomen((oud) => {
      const nieuw = new Set(oud);
      if (aan) nieuw.add(hid);
      else nieuw.delete(hid);
      return nieuw;
    });
  return (
    <Actiedialoog
      open={open}
      titel={bereikTitel(bereik)}
      tekst={uitleg}
      bevestigLabel={n === 1 ? "1 handeling terugdraaien" : `${n} handelingen terugdraaien`}
      kanBevestigen={n > 0 && m === 0 && fout === null}
      onBevestig={() =>
        onBevestig(
          plan.terug.map((h) => h.id),
          { reden: reden.trim(), afhankelijk: plan.afhankelijk.filter((a) => meegenomen.has(a.id)).map((a) => a.id) },
        )
      }
      onSluit={onSluit}
      onKlaar={onKlaar}
    >
      {n === 0 ? <p className="text-body-md text-on-surface-variant">Er is in dit bereik niets om terug te draaien.</p> : null}
      {m > 0 ? (
        <Melding toon="aandacht" titel={m === 1 ? "1 handeling houdt het terugdraaien tegen." : `${m} handelingen houden het terugdraaien tegen.`}>
          Terugdraaien gaat alles of niets: er wordt niets teruggedraaid zolang een handeling een grens raakt, onomkeerbaar is of een andere handeling erop voortbouwt.
        </Melding>
      ) : null}
      {plan.geblokkeerd.length > 0 ? (
        <section aria-labelledby={`${id}-grens`}>
          <h3 id={`${id}-grens`} className="text-title-sm text-on-surface">
            Raakt een grens ({grensIds.size})
          </h3>
          <ul className="mt-1 space-y-2">
            {plan.geblokkeerd.map(({ handeling: h, reden: r, grens }) => (
              <li key={h.id} className="rounded-md border border-on-surface/[0.09] p-2 text-body-sm">
                <p className="font-semibold text-on-surface">{handelingTekst(h)}</p>
                <p className="text-on-surface-variant">{herkomstTekst(h.bron)}</p>
                <p className="mt-1 text-on-surface">{r}</p>
                {grens && GRENS_ROUTES[grens].actie && onRoute ? (
                  <Knop variant="secundair" className="mt-1" onClick={() => onRoute(h.id, grens)}>
                    {GRENS_ROUTES[grens].actie}
                  </Knop>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {plan.afhankelijk.length > 0 ? (
        <section aria-labelledby={`${id}-afh`}>
          <h3 id={`${id}-afh`} className="text-title-sm text-on-surface">
            Bouwt hierop voort ({plan.afhankelijk.length})
          </h3>
          <p className="text-body-sm text-on-surface-variant">
            Deze handelingen vallen buiten het bereik en bouwen voort op wat u terugdraait. Zonder vinkje kunt u niet terugdraaien; aangevinkt gaan ze mee.
          </p>
          <ul className="mt-1 space-y-1">
            {plan.afhankelijk.map((a) => (
              <li key={a.id}>
                <Selectievakje
                  label={`${handelingTekst(a)} meenemen`}
                  beschrijving={`${herkomstTekst(a.bron)} · ${formatDatumTijd(a.tijdstip)}`}
                  checked={meegenomen.has(a.id)}
                  onChange={(e) => wissel(a.id, e.currentTarget.checked)}
                />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {vrij.length > 0 ? (
        <section aria-labelledby={`${id}-terug`}>
          <h3 id={`${id}-terug`} className="text-title-sm text-on-surface">
            {m > 0 ? `Zonder blokkade (${vrij.length})` : `Wordt teruggedraaid, in deze volgorde (${n})`}
          </h3>
          <ol className="mt-1 divide-y divide-on-surface/[0.09] text-body-sm">
            {vrij.map((h) => (
              <li key={h.id} className="flex flex-wrap gap-x-3 py-1.5">
                <span className="min-w-0 flex-1 basis-40 text-on-surface">
                  {handelingTekst(h)}
                  {h.terugdraaiklasse === "compenseerbaar" ? <span className="text-on-surface-variant"> (wordt gecompenseerd)</span> : null}
                </span>
                <span className="text-on-surface-variant">{herkomstTekst(h.bron)}</span>
                <time dateTime={h.tijdstip} className="tabular-nums text-on-surface-variant">
                  {formatDatumTijd(h.tijdstip)}
                </time>
              </li>
            ))}
          </ol>
        </section>
      ) : null}
      {n > 0 ? (
        <Tekstvak
          label="Reden"
          labelMeta={`${lengte}/${REDEN_MAX}`}
          hulptekst="Verplicht. De reden komt in het auditlog."
          rows={2}
          value={reden}
          onChange={(e) => setReden(e.currentTarget.value)}
          onBlur={() => setRedenAangeraakt(true)}
          fout={toonFout}
          required
        />
      ) : null}
    </Actiedialoog>
  );
}
