/**
 * Nederlandse datum invoeren en lezen, zonder `Date` voor de kalenderberekening (geen
 * tijdzone-effecten, ADR-0005). De gebruiker typt `23-11-2026`; het contract houdt `2026-11-23`.
 */

export type DatumReden = "leeg" | "vorm" | "bestaat_niet" | "bereik";

export type GelezenDatum =
  | { ok: true; iso: string }
  | { ok: false; reden: DatumReden };

/** Aantal dagen in een maand, inclusief schrikkeljaren (Gregoriaans). */
export function dagenInMaand(jaar: number, maand: number): number {
  if (maand < 1 || maand > 12) return 0;
  if (maand === 2) {
    const schrikkel = jaar % 4 === 0 && (jaar % 100 !== 0 || jaar % 400 === 0);
    return schrikkel ? 29 : 28;
  }
  return [31, 0, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][maand - 1] ?? 0;
}

function geldig(jaar: number, maand: number, dag: number): boolean {
  return jaar >= 1900 && jaar <= 2200 && maand >= 1 && maand <= 12 && dag >= 1 && dag <= dagenInMaand(jaar, maand);
}

function isoVan(jaar: number, maand: number, dag: number): string {
  return `${String(jaar).padStart(4, "0")}-${String(maand).padStart(2, "0")}-${String(dag).padStart(2, "0")}`;
}

/**
 * Leest een datum in een van de drie vormen die gebruikers typen: `23-11-2026`, `23/11/2026` of
 * `2026-11-23`. Een onmogelijke datum (31-02) is een eigen fout, geen `NaN`.
 */
export function leesDatum(invoer: string): GelezenDatum {
  const s = invoer.replace(/\u00a0/g, " ").trim();
  if (s === "") return { ok: false, reden: "leeg" };
  const nl = /^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})$/.exec(s);
  const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  let jaar: number;
  let maand: number;
  let dag: number;
  if (nl) {
    dag = Number(nl[1]);
    maand = Number(nl[2]);
    jaar = Number(nl[3]);
  } else if (iso) {
    jaar = Number(iso[1]);
    maand = Number(iso[2]);
    dag = Number(iso[3]);
  } else {
    return { ok: false, reden: "vorm" };
  }
  if (!geldig(jaar, maand, dag)) return { ok: false, reden: "bestaat_niet" };
  return { ok: true, iso: isoVan(jaar, maand, dag) };
}

/** ISO-datum (`2026-11-23`) → invoertekst (`23-11-2026`); een onbekende waarde blijft staan. */
export function datumAlsInvoer(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  return m ? `${m[3]}-${m[2]}-${m[1]}` : iso;
}

/**
 * Tijdens het typen: cijfers worden in de vorm `dd-mm-jjjj` gezet. Andere tekens (behalve `-`, `/`
 * en `.`) vervallen. Zo kan de gebruiker ook alleen cijfers intoetsen.
 */
export function maskeerDatumInvoer(invoer: string): string {
  const cijfers = invoer.replace(/\D/g, "").slice(0, 8);
  if (cijfers.length <= 2) return cijfers;
  if (cijfers.length <= 4) return `${cijfers.slice(0, 2)}-${cijfers.slice(2)}`;
  if (cijfers.length === 8) {
    const isoJaar = Number(cijfers.slice(0, 4));
    const isoMaand = Number(cijfers.slice(4, 6));
    const isoDag = Number(cijfers.slice(6, 8));
    if (geldig(isoJaar, isoMaand, isoDag)) {
      return `${cijfers.slice(6, 8)}-${cijfers.slice(4, 6)}-${cijfers.slice(0, 4)}`;
    }
  }
  return `${cijfers.slice(0, 2)}-${cijfers.slice(2, 4)}-${cijfers.slice(4)}`;
}

/** De Nederlandse foutmelding bij een ongeldige datum. */
export function datumFout(reden: DatumReden): string {
  switch (reden) {
    case "leeg":
      return "Vul een datum in.";
    case "bestaat_niet":
      return "Deze datum bestaat niet. Controleer de dag en de maand.";
    default:
      return "Gebruik dd-mm-jjjj, bijvoorbeeld 23-11-2026.";
  }
}

/** Of `iso` binnen `min`/`max` valt (beide ISO en optioneel). */
export function datumBinnenBereik(iso: string, min?: string, max?: string): boolean {
  if (min && iso < min) return false;
  if (max && iso > max) return false;
  return true;
}
