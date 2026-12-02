/**
 * Exacte decimale bedragen voor rapporten en grafieken (I1: nooit een float voor geld).
 *
 * Een bedrag is een tekst zoals de kern hem levert (`"1234.5600"`, `"-12.5"`). Optellen en aftrekken
 * gebeurt als geheel getal in tienduizendsten (`DECIMAL(18,4)`) met `bigint`: dat is exact, er wordt
 * niet afgerond. Delen (een verhouding of percentage) rondt HALF_UP (weg van nul bij precies de helft)
 * af op het gevraagde aantal decimalen, één keer, op de uitkomst. `naarGetal` geeft alleen een
 * weergavewaarde om te tekenen; met die waarde wordt nooit verder gerekend.
 */

const SCHAAL = 4;
const FACTOR = 10n ** BigInt(SCHAAL);

/** Tekst → tienduizendsten; `null` bij een ongeldig bedrag of meer dan vier decimalen. */
export function leesDecimaal(tekst: string | null | undefined): bigint | null {
  if (tekst === null || tekst === undefined) return null;
  const m = /^\s*([+-]?)(\d+)(?:\.(\d{0,4}))?\s*$/.exec(tekst);
  if (!m) return null;
  const fractie = (m[3] ?? "").padEnd(SCHAAL, "0");
  const heel = BigInt(m[2] ?? "0") * FACTOR + BigInt(fractie);
  return m[1] === "-" ? -heel : heel;
}

function absoluut(x: bigint): bigint {
  return x < 0n ? -x : x;
}

/** Tienduizendsten → tekst met vier decimalen (`"-12.5000"`). */
export function schrijfDecimaal(waarde: bigint): string {
  const abs = absoluut(waarde);
  const rest = (abs % FACTOR).toString().padStart(SCHAAL, "0");
  return `${waarde < 0n ? "-" : ""}${abs / FACTOR}.${rest}`;
}

/** De exacte som van bedragen; lege waarden tellen niet mee, een ongeldige waarde is een fout. */
export function somDecimaal(waarden: readonly (string | null | undefined)[]): string {
  let som = 0n;
  for (const w of waarden) {
    if (w === null || w === undefined || w === "") continue;
    const d = leesDecimaal(w);
    if (d === null) throw new Error(`Ongeldig bedrag: ${w}`);
    som += d;
  }
  return schrijfDecimaal(som);
}

/** `a - b`, exact. */
export function verschilDecimaal(a: string, b: string): string {
  return schrijfDecimaal((leesDecimaal(a) ?? 0n) - (leesDecimaal(b) ?? 0n));
}

/**
 * `teller / noemer × vermenigvuldiger`, HALF_UP op `decimalen`.
 * `null` als de noemer nul of ongeldig is: een verhouding zonder noemer bestaat niet.
 */
export function deelDecimaal(teller: string, noemer: string, decimalen = 2, vermenigvuldiger = 1n): string | null {
  const t = leesDecimaal(teller);
  const n = leesDecimaal(noemer);
  if (t === null || n === null || n === 0n) return null;
  const schaal = 10n ** BigInt(decimalen);
  const boven = t * vermenigvuldiger * schaal;
  const negatief = boven < 0n !== n < 0n && boven !== 0n;
  const q = (absoluut(boven) * 2n + absoluut(n)) / (2n * absoluut(n));
  const rest = (q % schaal).toString().padStart(decimalen, "0");
  return `${negatief && q !== 0n ? "-" : ""}${q / schaal}${decimalen > 0 ? `.${rest}` : ""}`;
}

/** Vergelijkt twee bedragen exact: -1, 0 of 1. */
export function vergelijkDecimaal(a: string, b: string): number {
  const x = leesDecimaal(a) ?? 0n;
  const y = leesDecimaal(b) ?? 0n;
  return x < y ? -1 : x > y ? 1 : 0;
}

/** Alleen om te tekenen: een afgeleide weergavewaarde, nooit om mee verder te rekenen. */
export function naarGetal(tekst: string | null | undefined): number | null {
  const d = leesDecimaal(tekst);
  return d === null ? null : Number(d) / Number(FACTOR);
}
