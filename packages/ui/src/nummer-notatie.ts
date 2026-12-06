/**
 * Notatie van identificatienummers en de Nederlandse postcode voor het Maskerveld en het Adresveld.
 *
 * Dit is uitsluitend een voorcontrole van de vorm in de interface. De echte controle blijft bij de
 * rekenkern en bij VIES (op verzoek). Elke regel volgt een onderzocht besluit in
 * `docs/BESLUITEN-FISCAAL.md`, sectie *Voorcontrole van btw-id, omzetbelastingnummer, KvK-nummer en
 * BSN voor het nummerveld (KEUZE-1-C6)*, en gelijk aan de regels in de kern:
 *
 * - btw-id (C6-1, bron Belastingdienst *Alles over uw btw-identificatienummer*, zekerheid HOOG):
 *   `NL` + 9 cijfers + `B` + 2 cijfers; **geen** controlegetal (er is geen officiële bron voor een
 *   controlegetal). Normaliseren als `normaliseer_btw_id` in `crates/boekhoud-core/src/relatie.rs`.
 *   Een ander landvoorvoegsel: alleen de algemene vorm (C6-2: de notatie per lidstaat is ONBEKEND).
 * - KvK-nummer (C6-3, bron KVK *KVK-nummer: goed om te weten*, HOOG): precies 8 cijfers, geen
 *   controlegetal; gelijk aan `controleer_kvk`.
 * - BSN (C6-4, bron RvIG *Logisch Ontwerp BSN 2025.Q4* §II.2.3, HOOG): 8 of 9 cijfers, een
 *   8-cijferig nummer krijgt een voorloopnul, elfproef met gewichten 9..2 en −1, niet alleen nullen;
 *   gelijk aan `normaliseer_bsn` in `crates/boekhoud-core/src/salaris_toegang.rs`.
 * - Postcode: vier cijfers (de eerste geen nul) en twee letters, weergave `1234 AB`; gelijk aan
 *   `controleer_nl_postcode` (besluit AUDIT-ONAF-R6, formaat uit `docs/BEDRIJFSVOERING-FO.md` §2.1).
 */

export type NummerSoort = "btw-id" | "kvk" | "bsn";

export type NummerUitkomst =
  | { ok: true; schoon: string; weergave: string; /** Alleen de algemene vorm gecontroleerd (btw-id buiten NL). */ algemeen?: boolean }
  | { ok: false; reden: "leeg" | "vorm" | "elfproef" };

/** Spaties (ook harde), punten en streepjes weg, hoofdletters. Andere tekens blijven staan. */
export function schoonNummer(soort: NummerSoort, invoer: string): string {
  const zonderScheiding = invoer.replace(/[\s.\-\u00a0]/g, "");
  return soort === "btw-id" ? zonderScheiding.toUpperCase() : zonderScheiding;
}

/** De elfproef van het BSN op negen cijfers (LO-BSN §II.2.3). */
export function elfproefBsn(negenCijfers: string): boolean {
  if (!/^\d{9}$/.test(negenCijfers)) return false;
  const gewichten = [9, 8, 7, 6, 5, 4, 3, 2, -1];
  const som = gewichten.reduce((acc, g, i) => acc + g * Number(negenCijfers[i]), 0);
  return som % 11 === 0;
}

const groepeer = (s: string, grootte: number) => (s.match(new RegExp(`.{1,${grootte}}`, "g")) ?? []).join(" ");

/** Controleert de notatie en geeft het schone nummer (voor opslag) en de weergave. */
export function controleerNummer(soort: NummerSoort, invoer: string): NummerUitkomst {
  const schoon = schoonNummer(soort, invoer);
  if (schoon === "") return { ok: false, reden: "leeg" };
  if (soort === "kvk") {
    return /^\d{8}$/.test(schoon) ? { ok: true, schoon, weergave: groepeer(schoon, 4) } : { ok: false, reden: "vorm" };
  }
  if (soort === "bsn") {
    if (!/^\d{8,9}$/.test(schoon) || /^0+$/.test(schoon)) return { ok: false, reden: "vorm" };
    const negen = schoon.length === 8 ? `0${schoon}` : schoon;
    return elfproefBsn(negen) ? { ok: true, schoon: negen, weergave: groepeer(negen, 3) } : { ok: false, reden: "elfproef" };
  }
  if (schoon.startsWith("NL")) {
    return /^NL\d{9}B\d{2}$/.test(schoon) ? { ok: true, schoon, weergave: schoon } : { ok: false, reden: "vorm" };
  }
  // Ander land: landvoorvoegsel van twee letters en 2 tot 12 letters of cijfers (C6-2, voorlopig).
  return /^[A-Z]{2}[A-Z0-9]{2,12}$/.test(schoon) ? { ok: true, schoon, weergave: schoon, algemeen: true } : { ok: false, reden: "vorm" };
}

/** De Nederlandse notatiemelding per soort. */
export function nummerFout(soort: NummerSoort, reden: "leeg" | "vorm" | "elfproef"): string {
  if (reden === "leeg") {
    return soort === "btw-id" ? "Vul het btw-id in." : soort === "kvk" ? "Vul het KvK-nummer in." : "Vul het BSN in.";
  }
  if (soort === "kvk") return "Een KvK-nummer bestaat uit 8 cijfers.";
  if (soort === "bsn") {
    return reden === "elfproef"
      ? "Dit BSN klopt niet: het voldoet niet aan de elfproef. Controleer de cijfers."
      : "Een BSN bestaat uit 9 cijfers (of 8 cijfers met een voorloopnul).";
  }
  return "Gebruik NL, 9 cijfers, de letter B en 2 cijfers, bijvoorbeeld NL123456789B01. Een btw-id uit een ander land begint met de landcode.";
}

/** Notatie van een Nederlandse postcode: `1234 AB`, of `null` als de vorm niet klopt. */
export function normaliseerPostcode(invoer: string): string | null {
  const s = invoer.replace(/\s/g, "").toUpperCase();
  return /^[1-9]\d{3}[A-Z]{2}$/.test(s) ? `${s.slice(0, 4)} ${s.slice(4)}` : null;
}

export const POSTCODE_FOUT = "Gebruik vier cijfers en twee letters, bijvoorbeeld 1234 AB.";
