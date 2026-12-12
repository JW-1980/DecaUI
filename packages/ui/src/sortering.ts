// Sorteren van tabelrijen (besluit K12-1, UI-T1). Bedragen komen als exacte decimale tekst uit de
// rekenkern en worden hier uitsluitend vergeleken, nooit herberekend: de vergelijking gebruikt
// BigInt op de decimale cijfers, nooit een floating-point getal (I1).

export type SorteerType = "tekst" | "bedrag" | "datum" | "getal";
export type SorteerRichting = "oplopend" | "aflopend";
export type SorteerWaarde = string | number | null | undefined;

const MINTEKENS = /[−–—]/g;

/**
 * Zet een getal, percentage of bedrag om naar teken, cijfers en aantal decimalen. Gebruikt uitsluitend
 * tekenreeks- en BigInt-verwerking zodat ook decimalen, negatieve waarden en percentages exact blijven.
 */
function ontleedDecimaal(
  invoer: string | number,
  { staProcentToe = false, staValutaToe = false }: { staProcentToe?: boolean; staValutaToe?: boolean } = {},
): { negatief: boolean; cijfers: string; decimalen: number } | null {
  let t = String(invoer).replace(MINTEKENS, "-").replace(/[\s\u00a0]/g, "");
  if (staValutaToe) t = t.replace(/€/g, "");
  if (staProcentToe && t.endsWith("%")) t = t.slice(0, -1);
  if (t === "") return null;
  let negatief = false;
  if (t.startsWith("-")) {
    negatief = true;
    t = t.slice(1);
  } else if (t.startsWith("+")) {
    t = t.slice(1);
  }
  const laatsteKomma = t.lastIndexOf(",");
  const laatstePunt = t.lastIndexOf(".");
  if (laatsteKomma !== -1 && laatstePunt !== -1) {
    if (laatsteKomma > laatstePunt) {
      t = t.replace(/\./g, "").replace(",", ".");
    } else {
      t = t.replace(/,/g, "");
    }
  } else if (laatsteKomma !== -1) {
    if ((t.match(/,/g) ?? []).length > 1) {
      t = t.replace(/,/g, "");
    } else {
      t = t.replace(",", ".");
    }
  } else if ((t.match(/\./g) ?? []).length > 1) {
    t = t.replace(/\./g, "");
  }
  if (!/^\d+(\.\d+)?$/.test(t)) return null;
  const [heel, deel = ""] = t.split(".");
  const cijfers = (heel ?? "") + deel;
  return { negatief: negatief && !/^0+$/.test(cijfers), cijfers, decimalen: deel.length };
}

function vergelijkGeparseerd(
  x: { negatief: boolean; cijfers: string; decimalen: number },
  y: { negatief: boolean; cijfers: string; decimalen: number },
): number {
  const schaal = Math.max(x.decimalen, y.decimalen);
  const maak = (o: typeof x) => {
    const waarde = BigInt(o.cijfers) * 10n ** BigInt(schaal - o.decimalen);
    return o.negatief ? -waarde : waarde;
  };
  const va = maak(x);
  const vb = maak(y);
  return va < vb ? -1 : va > vb ? 1 : 0;
}

/**
 * Zet een bedrag om naar teken, cijfers en aantal decimalen. Accepteert de kernnotatie (`1234.50`)
 * en de Nederlandse weergave (`€ 1.234,56`, `−€ 12,00`). `null` als er geen bedrag in staat.
 */
export function ontleedBedrag(invoer: string | number): { negatief: boolean; cijfers: string; decimalen: number } | null {
  return ontleedDecimaal(invoer, { staValutaToe: true });
}

/**
 * Zet een getal of percentage (`-200.00`, `10,25`, `9.25%`, `21%`) om naar teken, cijfers en decimalen.
 */
export function ontleedGetal(invoer: string | number): { negatief: boolean; cijfers: string; decimalen: number } | null {
  return ontleedDecimaal(invoer, { staProcentToe: true, staValutaToe: true });
}

/** Exacte vergelijking van twee bedragen (decimale tekst). Niet-bedragen horen niet hier. */
export function vergelijkBedrag(a: string | number, b: string | number): number {
  const x = ontleedBedrag(a);
  const y = ontleedBedrag(b);
  if (!x || !y) return 0;
  return vergelijkGeparseerd(x, y);
}

/**
 * Zet ISO-datums (`2026-10-16`), ISO-tijdstippen (`2026-10-16T08:00:00Z` → `20261016T080000.000`)
 * en Nederlandse datums (`16-10-2026`, ook met tijd `16-10-2026 08:30`) om naar een chronologische sleutel.
 */
export function datumSleutel(invoer: string): string | null {
  const tekst = invoer.trim();
  const isoAlleen = /^(\d{4})-(\d{2})-(\d{2})$/.exec(tekst);
  if (isoAlleen) return `${isoAlleen[1]}${isoAlleen[2]}${isoAlleen[3]}`;

  const isoTijd = /^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})(?::(\d{2})(?:\.(\d+))?)?(Z|[+-]\d{2}:?\d{2})?$/i.exec(tekst);
  if (isoTijd) {
    const [, j = "", m = "", d = "", u = "00", min = "00", sec = "00", sub = "", zone] = isoTijd;
    const fractie = sub.length > 3 ? sub : sub.padEnd(3, "0");
    if (zone) {
      const genormaliseerdZone = zone === "Z" || zone === "z" ? "Z" : zone.includes(":") ? zone : `${zone.slice(0, 3)}:${zone.slice(3)}`;
      const ms = Date.parse(`${j}-${m}-${d}T${u}:${min}:${sec}.${sub.padEnd(3, "0").slice(0, 3)}${genormaliseerdZone}`);
      if (!Number.isNaN(ms)) {
        const dt = new Date(ms);
        const pad2 = (n: number) => String(n).padStart(2, "0");
        const utcSub = String(dt.getUTCMilliseconds()).padStart(3, "0") + (sub.length > 3 ? sub.slice(3) : "");
        return `${String(dt.getUTCFullYear()).padStart(4, "0")}${pad2(dt.getUTCMonth() + 1)}${pad2(dt.getUTCDate())}T${pad2(dt.getUTCHours())}${pad2(dt.getUTCMinutes())}${pad2(dt.getUTCSeconds())}.${utcSub}`;
      }
    }
    return `${j}${m}${d}T${u}${min}${sec}.${fractie}`;
  }

  const nl = /^(\d{1,2})-(\d{1,2})-(\d{4})(?:[T ](\d{1,2}):(\d{2})(?::(\d{2}))?)?$/.exec(tekst);
  if (nl) {
    const [, d = "", m = "", j = "", u, min, sec] = nl;
    const basis = `${j}${m.padStart(2, "0")}${d.padStart(2, "0")}`;
    if (u !== undefined && min !== undefined) {
      return `${basis}T${u.padStart(2, "0")}${min}${(sec ?? "00").padStart(2, "0")}.000`;
    }
    return basis;
  }
  return null;
}

const collator = new Intl.Collator("nl", { numeric: true, sensitivity: "base" });

function leeg(w: SorteerWaarde): boolean {
  return w === null || w === undefined || (typeof w === "string" && w.trim() === "");
}

/** Vergelijkt twee gevulde waarden van het opgegeven type. Onleesbare waarden vallen terug op tekst. */
export function vergelijkWaarde(a: string | number, b: string | number, type: SorteerType): number {
  if (type === "bedrag") {
    const x = ontleedBedrag(a);
    const y = ontleedBedrag(b);
    if (x && y) return vergelijkGeparseerd(x, y);
  } else if (type === "datum") {
    const x = datumSleutel(String(a));
    const y = datumSleutel(String(b));
    if (x && y) return x < y ? -1 : x > y ? 1 : 0;
  } else if (type === "getal") {
    const x = ontleedGetal(a);
    const y = ontleedGetal(b);
    if (x && y) return vergelijkGeparseerd(x, y);
    const nx = Number(a);
    const ny = Number(b);
    if (Number.isFinite(nx) && Number.isFinite(ny)) return nx < ny ? -1 : nx > ny ? 1 : 0;
  }
  return collator.compare(String(a), String(b));
}

/**
 * Stabiele sortering; lege waarden staan altijd onderaan, ook bij aflopend. Verandert de invoer niet.
 */
export function sorteerRijen<T>(
  rijen: readonly T[],
  waarde: (rij: T) => SorteerWaarde,
  type: SorteerType,
  richting: SorteerRichting,
): T[] {
  const factor = richting === "oplopend" ? 1 : -1;
  return rijen
    .map((rij, index) => ({ rij, index, w: waarde(rij) }))
    .sort((p, q) => {
      const pl = leeg(p.w);
      const ql = leeg(q.w);
      if (pl || ql) return pl && ql ? p.index - q.index : pl ? 1 : -1;
      const c = vergelijkWaarde(p.w as string | number, q.w as string | number, type) * factor;
      return c !== 0 ? c : p.index - q.index;
    })
    .map((x) => x.rij);
}

/** Houdt de rijen over waarvan minstens één tekst de zoekterm bevat (hoofdletter- en accentongevoelig). */
export function filterOpTekst<T>(rijen: readonly T[], term: string, teksten: (rij: T) => ReadonlyArray<string | number | null | undefined>): T[] {
  const norm = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
  const zoek = norm(term.trim());
  if (zoek === "") return [...rijen];
  return rijen.filter((r) => teksten(r).some((t) => t !== null && t !== undefined && norm(String(t)).includes(zoek)));
}
