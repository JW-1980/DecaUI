// Bedraginvoer in Nederlandse notatie (UI-spec §6: `1.234,56`) → de exacte contractvorm van de
// kern (`"1234.56"`). Alleen tekstbewerking: er wordt niets gerekend en nooit een floating-point
// getal gemaakt (I1). Of een bedrag positief moet zijn, beslist de kern (of de aanroeper).

/** Hoogste aantal cijfers vóór de komma: het opslagdomein is DECIMAL(18,4) (ADR-0002). */
export const MAX_GEHELE_CIJFERS = 14;
/** Een boekingsbedrag heeft hooguit twee decimalen (kern: `BEDRAG_DECIMALEN`). */
export const MAX_DECIMALEN = 2;

export type BedragReden = "leeg" | "ongeldig" | "decimalen" | "groepering" | "te_groot";

export type GelezenBedrag = { ok: true; waarde: string; negatief: boolean; nul: boolean } | { ok: false; reden: BedragReden };

/**
 * Leest een getal zoals een gebruiker het typt, met een instelbaar maximum aan decimalen.
 *
 * - Duizendtallen met een punt in groepen van drie (`1.234.567`), decimalen na een komma.
 * - Meer decimalen dan toegestaan is een fout, geen afronding.
 * - Een punt zonder geldige groepering (`12.34`) is een fout: in NL-notatie is de punt geen
 *   decimaalteken, en raden zou een bedrag honderd keer te groot of te klein kunnen maken.
 *   `normaliseerGetalInvoer` doet die omzetting alleen waar zij ondubbelzinnig is.
 * - Optioneel een euroteken vooraan en een minteken (`-` of `−`).
 */
export function leesGetal(invoer: string, maxDecimalen: number): GelezenBedrag {
  let s = invoer.replace(/\u00a0/g, " ").trim();
  if (s.startsWith("€")) s = s.slice(1).trim();
  if (s === "") return { ok: false, reden: "leeg" };
  let negatief = false;
  if (s.startsWith("-") || s.startsWith("\u2212")) {
    negatief = true;
    s = s.slice(1).trim();
  }
  if (!/^[0-9.,]+$/.test(s)) return { ok: false, reden: "ongeldig" };
  const delen = s.split(",");
  if (delen.length > 2) return { ok: false, reden: "ongeldig" };
  const [geheel, fractie = ""] = delen as [string, string?];
  if (geheel === "" || (delen.length === 2 && fractie === "")) return { ok: false, reden: "ongeldig" };
  if (fractie.includes(".")) return { ok: false, reden: "groepering" };
  if (!/^\d+$/.test(fractie) && fractie !== "") return { ok: false, reden: "ongeldig" };
  if (geheel.includes(".") && !/^\d{1,3}(\.\d{3})+$/.test(geheel)) return { ok: false, reden: "groepering" };
  if (fractie.length > maxDecimalen) return { ok: false, reden: "decimalen" };
  const cijfers = geheel.replace(/\./g, "").replace(/^0+(?=\d)/, "");
  if (cijfers.length > MAX_GEHELE_CIJFERS) return { ok: false, reden: "te_groot" };
  const decimalen = fractie.padEnd(maxDecimalen, "0");
  const nul = /^0+$/.test(cijfers) && /^0+$/.test(decimalen);
  const teken = negatief && !nul ? "-" : "";
  return { ok: true, waarde: `${teken}${cijfers}.${decimalen}`, negatief: negatief && !nul, nul };
}

/** Leest een boekingsbedrag: hoogstens twee decimalen (`BEDRAG_DECIMALEN`). */
export function leesBedrag(invoer: string): GelezenBedrag {
  return leesGetal(invoer, MAX_DECIMALEN);
}

/**
 * Zet een punt om naar een komma waar dat ondubbelzinnig een decimaalteken is (UI-spec §6).
 *
 * Geld heeft in dit product hoogstens twee decimalen. Een punt gevolgd door drie cijfers is dus óf
 * een ongeldig bedrag (drie decimalen) óf een duizendtal; de enige geldige lezing is groepering. Een
 * punt gevolgd door één of twee cijfers is nooit een geldige groepering. Er blijft dus geen geval
 * over waarin twee uitkomsten beide geldig zijn. In alle andere gevallen verandert er niets en
 * meldt {@link leesGetal} de fout.
 *
 * De correctie gebeurt op blur, niet bij elke toetsaanslag: anders springt de cursor.
 */
export function normaliseerGetalInvoer(invoer: string, maxDecimalen = MAX_DECIMALEN): string {
  let s = invoer.replace(/\u00a0/g, " ").trim();
  s = s.replace(/^€\s*/, "");
  const teken = /^[-−]/.exec(s)?.[0] ?? "";
  const rest = teken ? s.slice(1).trim() : s;
  if (maxDecimalen <= 0 || rest === "" || rest.includes(",") || !rest.includes(".")) return `${teken}${rest}`;
  // Een geldige duizendtalgroepering blijft staan.
  if (/^\d{1,3}(\.\d{3})+$/.test(rest)) return `${teken}${rest}`;
  const m = /^(.*)\.(\d{1,2})$/.exec(rest);
  if (!m) return `${teken}${rest}`;
  const voor = m[1] ?? "";
  const na = m[2] ?? "";
  if (!/^\d+$/.test(voor) && !/^\d{1,3}(\.\d{3})*$/.test(voor)) return `${teken}${rest}`;
  return `${teken}${voor},${na}`;
}

/**
 * Maakt van een geplakt bedrag dezelfde groepsvorm als het veld (`€ 1.234,56`, `1,234.56`,
 * `EUR 1234.56`). De laatste scheiding tussen cijfers is het decimaalteken; de andere scheiding is
 * groepering. Lukt dat niet ondubbelzinnig, dan blijft de tekst staan en meldt `leesGetal` de fout.
 * Er wordt niets geraden en niets afgerond.
 */
export function normaliseerGeplaktGetal(invoer: string, maxDecimalen = MAX_DECIMALEN): string {
  let s = invoer.replace(/\u00a0/g, " ").trim();
  // Valutasymbool of valutacode vóór of na het getal.
  s = s.replace(/^(?:€|EUR|USD|GBP|CHF)\s*/i, "").replace(/\s*(?:€|EUR|USD|GBP|CHF)$/i, "");
  s = s.replace(/\s+/g, "");
  const teken = /^[-−+]/.exec(s)?.[0] ?? "";
  const rest = teken ? s.slice(1) : s;
  if (rest === "" || !/^[0-9.,]+$/.test(rest)) return invoer;
  const punten = (rest.match(/\./g) ?? []).length;
  const komma = rest.includes(",");
  let geheel: string;
  let fractie: string;
  if (punten > 0 && komma) {
    // Beide scheidingstekens: de laatste is het decimaalteken.
    const laatstePunt = rest.lastIndexOf(".");
    const laatsteKomma = rest.lastIndexOf(",");
    if (laatstePunt > laatsteKomma) {
      geheel = rest.slice(0, laatstePunt).replace(/[,.]/g, "");
      fractie = rest.slice(laatstePunt + 1);
    } else {
      geheel = rest.slice(0, laatsteKomma).replace(/[.,]/g, "");
      fractie = rest.slice(laatsteKomma + 1);
    }
  } else if (komma) {
    const delen = rest.split(",");
    geheel = delen.slice(0, -1).join("").replace(/\./g, "");
    fractie = delen[delen.length - 1] ?? "";
  } else if (punten > 0) {
    if (/^\d{1,3}(\.\d{3})+$/.test(rest)) {
      geheel = rest.replace(/\./g, "");
      fractie = "";
    } else {
      const laatstePunt = rest.lastIndexOf(".");
      geheel = rest.slice(0, laatstePunt).replace(/\./g, "");
      fractie = rest.slice(laatstePunt + 1);
    }
  } else {
    geheel = rest;
    fractie = "";
  }
  if (!/^\d*$/.test(geheel) || !/^\d*$/.test(fractie)) return invoer;
  fractie = fractie.slice(0, maxDecimalen);
  const gegroepeerd = (geheel === "" ? "0" : geheel).replace(/^0+(?=\d)/, "").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${teken === "−" ? "-" : teken}${gegroepeerd}${fractie === "" ? "" : `,${fractie}`}`;
}

/**
 * Groepeert duizendtallen live tijdens het typen (`1234` → `1.234`, `12345,6` → `12.345,6`) en
 * berekent de bijbehorende cursorpositie, zonder dubbelzinnige decimale punten (`12.50` vóór blur)
 * of ongeldige tekens aan te raken.
 */
export function formatteerDuizendtallenLive(
  invoer: string,
  cursor: number | null = null,
  vorigeWaarde = "",
): { tekst: string; cursor: number | null } {
  const ongewijzigd = { tekst: invoer, cursor };
  if (invoer === "" || !/^\s*[-−]?[0-9.,]+$/.test(invoer)) return ongewijzigd;
  const voorloop = /^\s*/.exec(invoer)?.[0] ?? "";
  const naVoorloop = invoer.slice(voorloop.length);
  const teken = /^[-−]/.exec(naVoorloop)?.[0] ?? "";
  const rest = naVoorloop.slice(teken.length);
  if (rest === "" || (rest.match(/,/g) ?? []).length > 1) return ongewijzigd;
  const heeftKomma = rest.includes(",");
  const [geheel = "", fractie = ""] = rest.split(",");
  if (geheel === "" || (heeftKomma && fractie.includes("."))) return ongewijzigd;

  const vorigeRest = vorigeWaarde.trim().replace(/^[-−]\s*/, "");
  const [vorigeGeheel = ""] = vorigeRest.split(",");
  const vorigeWasGegroepeerd = /^\d{1,3}(\.\d{3})+$/.test(vorigeGeheel);
  const puntenNu = (geheel.match(/\./g) ?? []).length;
  const puntenVorig = (vorigeGeheel.match(/\./g) ?? []).length;

  if (puntenNu > 0) {
    // Als de gebruiker net zelf een punt typte (bijv. `12.` of `12.50` vóór blur), laat staan.
    if (puntenNu > puntenVorig && !heeftKomma) return ongewijzigd;
    // Als de vorige waarde géén duizendtalgroepering had en er geen komma staat (bijv. `12.5` → `12.50`), laat staan.
    if (!vorigeWasGegroepeerd && !heeftKomma && !/^\d{1,3}(\.\d{3})+$/.test(geheel)) return ongewijzigd;
  }

  const cijfers = geheel.replace(/\./g, "");
  if (!/^\d+$/.test(cijfers)) return ongewijzigd;
  // Laat voorloopnullen zoals `00` met rust zodat `leesGetal` of verder typen niet verspringt.
  if (cijfers.length > 1 && cijfers.startsWith("0")) return ongewijzigd;
  if (cijfers.length > MAX_GEHELE_CIJFERS) return ongewijzigd;

  const gegroepeerd = cijfers.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const tekst = `${voorloop}${teken}${gegroepeerd}${heeftKomma ? `,${fractie}` : ""}`;
  if (tekst === invoer || cursor === null) return { tekst, cursor };

  // Tel het aantal betekenisvolle tekens (alles behalve duizendtalpunten) vóór de oude cursor.
  const voorCursor = invoer.slice(0, Math.max(0, Math.min(cursor, invoer.length)));
  const betekenisvol = voorCursor.replace(/\./g, "").length;
  let gezien = 0;
  let nieuweCursor = tekst.length;
  for (let i = 0; i < tekst.length; i++) {
    if (gezien >= betekenisvol) {
      nieuweCursor = i;
      break;
    }
    if (tekst[i] !== ".") gezien++;
  }
  return { tekst, cursor: nieuweCursor };
}

/** Contractvorm (`"1234.5"`) → invoertekst in NL-notatie zonder euroteken (`"1.234,50"`). */
export function bedragAlsInvoer(waarde: string): string {
  return getalAlsInvoer(waarde, 2);
}

/**
 * Contractvorm → invoertekst in NL-notatie met een minimum aantal decimalen. Er wordt niets
 * afgekapt: een koers met zes decimalen houdt ze alle zes.
 */
export function getalAlsInvoer(waarde: string, minimumDecimalen = 0): string {
  const m = /^(-?)(\d+)(?:\.(\d+))?$/.exec(waarde.trim());
  if (!m) return waarde;
  const [, teken = "", geheel = "", fractie = ""] = m;
  const gegroepeerd = geheel.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${teken}${gegroepeerd},${fractie.padEnd(minimumDecimalen, "0")}`;
}
