// Nederlandse notatie (UI-spec §6, DESIGN D-5). Bedragen komen als exacte decimale tekst uit de
// kern ("1234.50") en worden nooit via een floating-point getal geformatteerd: Intl.NumberFormat
// accepteert een numerieke string en rekent daar exact mee (ECMA-402, NumberFormat v3).

/** Harde spatie: houdt teken, valuta en getal bij elkaar (D-2). */
export const NBSP = "\u00a0";
/** Echt minteken (U+2212), niet het koppelteken. */
export const MIN = "\u2212";

const DECIMAAL = /^-?\d+(\.\d+)?$/;

/**
 * Eén `Intl.NumberFormat` per combinatie van minimum- en maximumdecimalen. Het bouwen van een
 * formatter is het dure deel; een proefbalans met honderden bedragen bouwde er voorheen per cel een.
 */
const FORMATTERS = new Map<string, Intl.NumberFormat>();

function formatter(
  minimumFractionDigits: number,
  maximumFractionDigits: number,
  locale = "nl-NL",
): Intl.NumberFormat {
  const sleutel = `${locale}:${minimumFractionDigits}:${maximumFractionDigits}`;
  const bestaand = FORMATTERS.get(sleutel);
  if (bestaand) return bestaand;
  const nieuw = new Intl.NumberFormat(locale, {
    minimumFractionDigits,
    maximumFractionDigits,
    useGrouping: true,
  });
  FORMATTERS.set(sleutel, nieuw);
  return nieuw;
}

/** Bepaalt de BCP-47 locale voor een document op basis van regio (`NL`, `BE`, `DE`, `EU`) en taal (`nl`, `fr`, `de`, `en`). */
export function localeVoorRegioEnTaal(regio?: string | null, taal?: string | null): string {
  const r = (regio ?? "NL").toUpperCase();
  const l = (taal ?? "").toLowerCase();
  if (l === "de") return "de-DE";
  if (l === "fr") return r === "BE" ? "fr-BE" : "fr-FR";
  if (l === "en") return "en-GB";
  if (l === "nl") return r === "BE" ? "nl-BE" : "nl-NL";
  if (r === "DE") return "de-DE";
  if (r === "BE") return "nl-BE";
  if (r === "EU") return "en-GB";
  return "nl-NL";
}

function decimalen(waarde: string): number {
  const punt = waarde.indexOf(".");
  return punt < 0 ? 0 : waarde.length - punt - 1;
}

export class OngeldigBedrag extends Error {
  constructor(waarde: string) {
    super(`Ongeldig bedrag uit de kern: '${waarde}'`);
    this.name = "OngeldigBedrag";
  }
}

/**
 * Formatteert een exact bedrag als `€ 1.234,56`. Er wordt nooit afgerond: heeft de waarde meer
 * dan twee decimalen, dan worden ze allemaal getoond.
 *
 * @param teken `"altijd"` voor vergelijkingen (`+ € 4.120,00`), anders alleen een minteken.
 */
export function formatBedrag(waarde: string, teken: "negatief" | "altijd" = "negatief"): string {
  return formatBedragVoorLocale(waarde, "nl-NL", teken);
}

/**
 * Formatteert een exact eurobedrag in de opgegeven BCP-47 locale (standaard `nl-NL`).
 * Er wordt nooit afgerond.
 */
export function formatBedragVoorLocale(
  waarde: string,
  locale = "nl-NL",
  teken: "negatief" | "altijd" = "negatief",
): string {
  const schoon = waarde.trim();
  if (!DECIMAAL.test(schoon)) throw new OngeldigBedrag(waarde);
  const negatief = schoon.startsWith("-");
  const absoluut = negatief ? schoon.slice(1) : schoon;
  const nul = /^0+(\.0+)?$/.test(absoluut);
  const getal = formatter(2, Math.max(2, decimalen(absoluut)), locale).format(
    absoluut as Intl.StringNumericLiteral,
  );
  const symboolNa = locale.startsWith("de") || locale.startsWith("fr");
  const bedrag = symboolNa ? `${getal}${NBSP}€` : `€${NBSP}${getal}`;
  if (negatief && !nul) return `${MIN}${NBSP}${bedrag}`;
  if (teken === "altijd" && !nul) return `+${NBSP}${bedrag}`;
  return bedrag;
}

export class OngeldigGetal extends Error {
  constructor(waarde: string) {
    super(`Ongeldig getal uit de kern: '${waarde}'`);
    this.name = "OngeldigGetal";
  }
}

export interface GetalOpties {
  minimumFractionDigits?: number;
  maximumFractionDigits?: number;
}

/**
 * Een exact decimaal als Nederlandse tekst (`1.234,5`), zonder valuta. Er wordt nooit afgerond:
 * heeft de waarde meer decimalen dan gevraagd, dan worden ze allemaal getoond (I1, I2).
 */
export function formatGetal(waarde: string, opties: GetalOpties = {}): string {
  const schoon = waarde.trim();
  if (!DECIMAAL.test(schoon)) throw new OngeldigGetal(waarde);
  const negatief = schoon.startsWith("-");
  const absoluut = negatief ? schoon.slice(1) : schoon;
  const nul = /^0+(\.0+)?$/.test(absoluut);
  const eigen = decimalen(absoluut);
  const min = opties.minimumFractionDigits ?? 0;
  const max = Math.max(opties.maximumFractionDigits ?? Math.max(min, eigen), eigen, min);
  const getal = formatter(min, max).format(absoluut as Intl.StringNumericLiteral);
  return negatief && !nul ? `${MIN}${NBSP}${getal}` : getal;
}

/**
 * Een bedrag met de juiste valuta: `EUR` blijft `€ 1.234,56`; een vreemde valuta toont de code
 * (`USD 1.234,56`) en nooit een euroteken (D-5, I10). `positie` zet de code vóór of na het getal;
 * het teken staat altijd vooraan.
 */
export function formatBedragInValuta(
  waarde: string,
  valuta = "EUR",
  teken: "negatief" | "altijd" = "negatief",
  positie: "voor" | "na" = "voor",
): string {
  return formatBedragInValutaVoorLocale(waarde, valuta, "nl-NL", teken, positie);
}

/**
 * Formatteert een bedrag met valuta in de opgegeven BCP-47 locale (standaard `nl-NL`).
 * Voor `EUR` met standaardpositie volgt de symboolpositie de locale (`€ 1.234,56` voor `nl`/`en`, `1.234,56 €` voor `de`/`fr`).
 */
export function formatBedragInValutaVoorLocale(
  waarde: string,
  valuta = "EUR",
  locale = "nl-NL",
  teken: "negatief" | "altijd" = "negatief",
  positie?: "voor" | "na",
): string {
  if (valuta === "EUR" && positie === undefined) {
    return formatBedragVoorLocale(waarde, locale, teken);
  }
  const effectievePositie = positie ?? "voor";
  if (valuta === "EUR" && effectievePositie === "voor" && locale === "nl-NL") {
    return formatBedrag(waarde, teken);
  }
  const schoon = waarde.trim();
  if (!DECIMAAL.test(schoon)) throw new OngeldigBedrag(waarde);
  const negatief = schoon.startsWith("-");
  const absoluut = negatief ? schoon.slice(1) : schoon;
  const nul = /^0+(\.0+)?$/.test(absoluut);
  const getal = formatter(2, Math.max(2, decimalen(absoluut)), locale).format(
    absoluut as Intl.StringNumericLiteral,
  );
  const code = valuta === "EUR" ? "€" : valuta;
  const bedrag = effectievePositie === "voor" ? `${code}${NBSP}${getal}` : `${getal}${NBSP}${code}`;
  if (negatief && !nul) return `${MIN}${NBSP}${bedrag}`;
  if (teken === "altijd" && !nul) return `+${NBSP}${bedrag}`;
  return bedrag;
}

/** Een percentage uit de kern (`1.50`) als `1,5%`; overbodige eindnullen vervallen, nooit afronden. */
export function formatPercentageDecimaal(waarde: string, maximumFractionDigits = 2): string {
  let schoon = waarde.trim();
  if (schoon.includes(".")) schoon = schoon.replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, "");
  return `${formatGetal(schoon, { maximumFractionDigits })}%`;
}

/** ISO-datum `2026-10-16` → `16-10-2026`. Geen Date-object: geen tijdzone-effecten (ADR-0005). */
export function formatDatum(iso: string): string {
  return formatDatumVoorLocale(iso, "nl-NL");
}

/**
 * ISO-datum `YYYY-MM-DD` in de opgegeven BCP-47 locale zonder Date-object (ADR-0005):
 * - `nl-NL`: `DD-MM-YYYY`
 * - `de-*`: `DD.MM.YYYY`
 * - `nl-BE`, `fr-*`, `en-*`: `DD/MM/YYYY`
 */
export function formatDatumVoorLocale(iso: string, locale = "nl-NL"): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) throw new Error(`Ongeldige datum: '${iso}'`);
  const [, jaar, maand, dag] = m;
  if (locale.startsWith("de")) return `${dag}.${maand}.${jaar}`;
  if (locale === "nl-BE" || locale.startsWith("fr") || locale.startsWith("en")) {
    return `${dag}/${maand}/${jaar}`;
  }
  return `${dag}-${maand}-${jaar}`;
}

/**
 * Eén tijdzone voor elk tijdstip dat de gebruiker ziet. Een RFC 3339-waarde is een *ogenblik*; zonder
 * vaste zone zou hetzelfde ogenblik per computer een andere dag kunnen tonen (ADR-0005 gaat over
 * kalenderdatums, niet over tijdstippen).
 */
export const TIJDZONE = "Europe/Amsterdam";

const DATUM_TIJD = new Intl.DateTimeFormat("nl-NL", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZone: TIJDZONE,
});

const DATUM_TIJDZONE = new Intl.DateTimeFormat("nl-NL", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  timeZone: TIJDZONE,
});

const TIJD = new Intl.DateTimeFormat("nl-NL", {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZone: TIJDZONE,
});

const DATUM_TIJD_SECONDEN = new Intl.DateTimeFormat("nl-NL", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
  timeZone: TIJDZONE,
});

/** RFC 3339-tijdstip → `16-10-2026 09:00:00` in de Nederlandse tijd (auditlog). */
export function formatDatumTijdSeconden(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const delen = Object.fromEntries(DATUM_TIJD_SECONDEN.formatToParts(d).map((p) => [p.type, p.value]));
  return `${delen.day}-${delen.month}-${delen.year} ${delen.hour}:${delen.minute}:${delen.second}`;
}

/** RFC 3339-tijdstip → `09:00` in de Nederlandse tijd; onleesbaar blijft zichtbaar. */
export function formatTijd(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return TIJD.format(d);
}

/** RFC 3339-tijdstip → `16-10-2026 09:00` in de Nederlandse tijd; onleesbaar blijft zichtbaar. */
export function formatDatumTijd(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const delen = Object.fromEntries(DATUM_TIJD.formatToParts(d).map((p) => [p.type, p.value]));
  return `${delen.day}-${delen.month}-${delen.year} ${delen.hour}:${delen.minute}`;
}

/** RFC 3339-tijdstip → `16-10-2026` in de Nederlandse tijd; onleesbaar blijft zichtbaar. */
export function formatDatumVanTijdstip(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const delen = Object.fromEntries(DATUM_TIJDZONE.formatToParts(d).map((p) => [p.type, p.value]));
  return `${delen.day}-${delen.month}-${delen.year}`;
}

/** Een geheel aantal in NL-notatie (`1.234`). */
export function formatAantal(aantal: number): string {
  return formatter(0, 0).format(aantal);
}

/** Bytes als `2,4 GB` (decimale gigabytes, zoals Ollama en ADR-0009 ze noemen). */
export function formatGrootte(bytes: number): string {
  const eenheden: [number, string][] = [
    [1e9, "GB"],
    [1e6, "MB"],
    [1e3, "kB"],
  ];
  for (const [deler, eenheid] of eenheden) {
    if (bytes >= deler) {
      const waarde = formatter(1, 1).format(bytes / deler);
      return `${waarde}${NBSP}${eenheid}`;
    }
  }
  return `${formatAantal(bytes)}${NBSP}B`;
}

/** Percentage als `34%`. */
export function formatPercentage(p: number): string {
  return `${formatAantal(p)}%`;
}

/**
 * Groepeert een reeks in blokken van vier tekens, bijvoorbeeld een TOTP-sleutel of een
 * herstelcode (`JBSW Y3DP EHPK 3PXP`). Witruimte in de invoer vervalt en er komt geen scheiding
 * aan het einde. Alleen voor weergave: kopiëren gebeurt zonder scheiding.
 */
export function groepeerPerVier(tekst: string, scheiding = " "): string {
  const schoon = tekst.replace(/\s+/g, "");
  return schoon.replace(/(.{4})(?=.)/g, `$1${scheiding}`);
}
