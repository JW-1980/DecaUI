/**
 * Tijdstip invoeren en lezen in vaste 24-uursnotatie (`uu:mm`), naar analogie van `datum-invoer.ts`.
 * Geen `Date`: een tijdstip zonder datum heeft geen tijdzone. Nooit AM/PM.
 */

export type TijdReden = "leeg" | "vorm" | "bestaat_niet";

export type GelezenTijd = { ok: true; tijd: string; minuten: number } | { ok: false; reden: TijdReden };

const tweeCijfers = (n: number) => String(n).padStart(2, "0");

/** Minuten sinds middernacht → `uu:mm`. Waarden buiten 0..1439 lopen rond over middernacht. */
export function tijdUitMinuten(minuten: number): string {
  const m = ((Math.trunc(minuten) % 1440) + 1440) % 1440;
  return `${tweeCijfers(Math.floor(m / 60))}:${tweeCijfers(m % 60)}`;
}

/**
 * Leest `14:30`, `14.30`, `9:05`, `1430` of `930`. Een uur boven 23 of minuten boven 59 is een eigen
 * fout (`bestaat_niet`), geen stille omrekening. `24:00` bestaat niet; gebruik `00:00`.
 */
export function leesTijd(invoer: string): GelezenTijd {
  const s = invoer.replace(/\u00a0/g, " ").trim();
  if (s === "") return { ok: false, reden: "leeg" };
  const metTeken = /^(\d{1,2})[:.](\d{2})$/.exec(s);
  const cijfers = /^(\d{3,4})$/.exec(s);
  let uur: number;
  let minuut: number;
  if (metTeken) {
    uur = Number(metTeken[1]);
    minuut = Number(metTeken[2]);
  } else if (cijfers) {
    const c = cijfers[1] as string;
    uur = Number(c.slice(0, c.length - 2));
    minuut = Number(c.slice(-2));
  } else {
    return { ok: false, reden: "vorm" };
  }
  if (uur > 23 || minuut > 59) return { ok: false, reden: "bestaat_niet" };
  return { ok: true, tijd: `${tweeCijfers(uur)}:${tweeCijfers(minuut)}`, minuten: uur * 60 + minuut };
}

/** Tijdens het typen: cijfers in de vorm `uu:mm`; een getypte `:` of `.` na één cijfer geeft `9:`. */
export function maskeerTijdInvoer(invoer: string): string {
  const kort = /^(\d)[:.](\d{0,2})/.exec(invoer.trim());
  if (kort) return `${kort[1]}:${kort[2]}`;
  const cijfers = invoer.replace(/\D/g, "").slice(0, 4);
  if (cijfers.length <= 2) return cijfers;
  return `${cijfers.slice(0, 2)}:${cijfers.slice(2)}`;
}

/** De Nederlandse foutmelding bij een ongeldige tijd. */
export function tijdFout(reden: TijdReden): string {
  switch (reden) {
    case "leeg":
      return "Vul een tijd in.";
    case "bestaat_niet":
      return "Deze tijd bestaat niet. Gebruik uren van 00 tot en met 23 en minuten van 00 tot en met 59.";
    default:
      return "Gebruik uu:mm in 24-uursnotatie, bijvoorbeeld 14:30.";
  }
}

/** Of `tijd` (`uu:mm`) binnen `min`/`max` valt (beide `uu:mm` en optioneel, grenzen inbegrepen). */
export function tijdBinnenBereik(tijd: string, min?: string, max?: string): boolean {
  if (min && tijd < min) return false;
  if (max && tijd > max) return false;
  return true;
}
