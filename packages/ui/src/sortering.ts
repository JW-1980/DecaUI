// Sorteren van tabelrijen (besluit K12-1, UI-T1). Bedragen komen als exacte decimale tekst uit de
// rekenkern en worden hier uitsluitend vergeleken, nooit herberekend: de vergelijking gebruikt
// BigInt op de decimale cijfers, nooit een floating-point getal (I1).

export type SorteerType = "tekst" | "bedrag" | "datum" | "getal";
export type SorteerRichting = "oplopend" | "aflopend";
export type SorteerWaarde = string | number | null | undefined;

const MINTEKENS = /[−–—]/g;

/**
 * Zet een bedrag om naar teken, cijfers en aantal decimalen. Accepteert de kernnotatie (`1234.50`)
 * en de Nederlandse weergave (`€ 1.234,56`, `−€ 12,00`). `null` als er geen bedrag in staat.
 */
export function ontleedBedrag(invoer: string | number): { negatief: boolean; cijfers: string; decimalen: number } | null {
  let t = String(invoer).replace(MINTEKENS, "-").replace(/[€\s\u00a0]/g, "");
  if (t === "") return null;
  let negatief = false;
  if (t.startsWith("-")) {
    negatief = true;
    t = t.slice(1);
  } else if (t.startsWith("+")) {
    t = t.slice(1);
  }
  if (t.includes(",")) {
    // Nederlandse notatie: punt is duizendtal, komma is decimaal.
    t = t.replace(/\./g, "").replace(",", ".");
  } else if ((t.match(/\./g) ?? []).length > 1) {
    t = t.replace(/\./g, "");
  }
  if (!/^\d+(\.\d+)?$/.test(t)) return null;
  const [heel, deel = ""] = t.split(".");
  return { negatief, cijfers: heel + deel, decimalen: deel.length };
}

/** Exacte vergelijking van twee bedragen (decimale tekst). Niet-bedragen horen niet hier. */
export function vergelijkBedrag(a: string | number, b: string | number): number {
  const x = ontleedBedrag(a);
  const y = ontleedBedrag(b);
  if (!x || !y) return 0;
  const schaal = Math.max(x.decimalen, y.decimalen);
  const maak = (o: NonNullable<typeof x>) => {
    const waarde = BigInt(o.cijfers) * 10n ** BigInt(schaal - o.decimalen);
    return o.negatief ? -waarde : waarde;
  };
  const va = maak(x);
  const vb = maak(y);
  return va < vb ? -1 : va > vb ? 1 : 0;
}

/** `2026-10-16`, `2026-10-16T08:00:00Z` of `16-10-2026` → `20261016`; anders `null`. */
export function datumSleutel(invoer: string): string | null {
  const iso = /^(\d{4})-(\d{2})-(\d{2})/.exec(invoer.trim());
  if (iso) return `${iso[1]}${iso[2]}${iso[3]}`;
  const nl = /^(\d{1,2})-(\d{1,2})-(\d{4})$/.exec(invoer.trim());
  if (nl) return `${nl[3]}${(nl[2] ?? "").padStart(2, "0")}${(nl[1] ?? "").padStart(2, "0")}`;
  return null;
}

const collator = new Intl.Collator("nl", { numeric: true, sensitivity: "base" });

function leeg(w: SorteerWaarde): boolean {
  return w === null || w === undefined || (typeof w === "string" && w.trim() === "");
}

/** Vergelijkt twee gevulde waarden van het opgegeven type. Onleesbare waarden vallen terug op tekst. */
export function vergelijkWaarde(a: string | number, b: string | number, type: SorteerType): number {
  if (type === "bedrag") {
    if (ontleedBedrag(a) && ontleedBedrag(b)) return vergelijkBedrag(a, b);
  } else if (type === "datum") {
    const x = datumSleutel(String(a));
    const y = datumSleutel(String(b));
    if (x && y) return x < y ? -1 : x > y ? 1 : 0;
  } else if (type === "getal") {
    const x = Number(a);
    const y = Number(b);
    if (Number.isFinite(x) && Number.isFinite(y)) return x < y ? -1 : x > y ? 1 : 0;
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
