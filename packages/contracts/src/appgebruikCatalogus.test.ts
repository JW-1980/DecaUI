import { describe, expect, it } from "vitest";
import bron from "../../../data/appgebruik/allowlist.json" with { type: "json" };
import aiBron from "../../../ai/functies.json" with { type: "json" };
import { AI_FUNCTIECODES } from "./ai-centrum";
import { AI_FUNCTIES_NIET_OPGENOMEN, APPGEBRUIK_CATALOGUS } from "./appgebruikCatalogus.generated";

type Item = { sleutel: string; omschrijving: string } & Record<string, string>;
const lijst = (items: Item[], herkomst: string) => items.map((i) => ({ sleutel: i.sleutel, herkomst: i[herkomst], omschrijving: i.omschrijving }));

/**
 * De catalogus van de app-gebruiksstatistiek (STAT-7, docs/APPGEBRUIK-STATISTIEK-FO.md §6.4) heeft één
 * bron: `data/appgebruik/allowlist.json`, met de AI-functies uit `ai/functies.json` (besluit DG-B49).
 * Het TypeScript-bestand wordt daaruit gegenereerd (`node tools/appgebruik/genereer.mjs`); deze test
 * faalt als het niet meer gelijk is.
 */
const nietOpgenomenAi = new Set((bron.bewust_niet_opgenomen_ai_functies as { code: string }[]).map((r) => r.code));
const aiVerwacht = aiBron.functies
  .filter((f) => !nietOpgenomenAi.has(f.code))
  .map((f) => ({ sleutel: f.code.toLowerCase(), herkomst: f.code, omschrijving: f.naam }));
describe("catalogus van de app-gebruiksstatistiek", () => {
  it("is gelijk aan de bron", () => {
    expect(APPGEBRUIK_CATALOGUS.versie).toBe(bron.versie);
    expect(APPGEBRUIK_CATALOGUS.datum).toBe(bron.datum);
    expect(APPGEBRUIK_CATALOGUS.platforms).toEqual(bron.platforms);
    expect(APPGEBRUIK_CATALOGUS.architecturen).toEqual(bron.architecturen);
    expect(APPGEBRUIK_CATALOGUS.gebeurtenissen).toEqual(bron.gebeurtenissen);
    expect(APPGEBRUIK_CATALOGUS.schermen).toEqual(lijst(bron.schermen as Item[], "route"));
    expect(APPGEBRUIK_CATALOGUS.functies).toEqual(lijst(bron.functies as Item[], "commando"));
    // Besluit STAT-8: soorten gebruiker, tijdklassen, UI-acties en de functies die de webinhoud meldt.
    expect(APPGEBRUIK_CATALOGUS.soorten).toEqual(bron.soorten);
    expect(APPGEBRUIK_CATALOGUS.verblijfKlassen).toEqual(
      bron.verblijf_klassen.map((k) => ({ klasse: k.klasse, omschrijving: k.omschrijving, kort: k.kort, middenSeconden: k.midden_seconden })),
    );
    expect(APPGEBRUIK_CATALOGUS.uiActies).toEqual(
      (bron.ui_acties as Item[]).map((i) => ({ sleutel: i.sleutel, herkomst: i.sleutel, omschrijving: i.omschrijving, groep: i.groep })),
    );
    expect(APPGEBRUIK_CATALOGUS.webFuncties).toEqual((bron.functies as (Item & { telpunt: string })[]).filter((f) => f.telpunt === "web").map((f) => f.commando));
    expect(APPGEBRUIK_CATALOGUS.aiFuncties).toEqual(aiVerwacht);
    expect("ai_functies" in bron).toBe(false);
  });

  it("noemt elke AI-functie en alleen sleutels in de vorm van een commandonaam", () => {
    // Elke AI-functie staat in de telling óf bewust niet, nooit beide en nooit geen van beide.
    const geteld = APPGEBRUIK_CATALOGUS.aiFuncties.map((a) => a.herkomst);
    expect(geteld.filter((c) => AI_FUNCTIES_NIET_OPGENOMEN.includes(c))).toEqual([]);
    expect([...geteld, ...AI_FUNCTIES_NIET_OPGENOMEN].sort()).toEqual([...AI_FUNCTIECODES].sort());
    const alle = [...APPGEBRUIK_CATALOGUS.schermen, ...APPGEBRUIK_CATALOGUS.functies, ...APPGEBRUIK_CATALOGUS.aiFuncties, ...APPGEBRUIK_CATALOGUS.uiActies];
    for (const s of alle) expect(s.sleutel).toMatch(/^[a-z][a-z0-9_]{0,59}$/);
    // 147 na het schrappen van het verweesde scherm instellingen/cloudbinding (RELAY-REMOVED-1).
    expect(APPGEBRUIK_CATALOGUS.schermen).toHaveLength(147);
    expect(APPGEBRUIK_CATALOGUS.functies).toHaveLength(78);
    // A232 en A233 zijn bewust niet opgenomen (STAT-7-K); de telling is dus zonder die codes.
    expect(alle).toHaveLength(147 + 78 + AI_FUNCTIECODES.length - AI_FUNCTIES_NIET_OPGENOMEN.length + APPGEBRUIK_CATALOGUS.uiActies.length);
    // DG-B68: elf nieuwere schermen tellen als gewoon scherm mee (openen én verblijf).
    for (const route of ["belasting/indienen", "instellingen/ai-autopilot", "rapportage/rapporten", "rapportage/vpb-voorbereiding", "rapportage/wkr", "salaris/onboarding", "salaris/verlof", "verkoop/contracten", "verkoop/kassa", "verkoop/peppol", "verkoop/valuta"]) {
      expect(APPGEBRUIK_CATALOGUS.schermen.map((s) => s.herkomst)).toContain(route);
    }
    // APPGEBRUIK-ROUTES-2 (15-11-2026): dertien schermen erbij (134 in allowlist versie 11); vier bewust niet.
    for (const route of ["rapportage/budget", "rapportage/kostenplaatsen", "rapportage/consolidatie", "rapportage/kostprijs", "bank/betaalrun", "bank/incasso", "inkoop/margegoederen", "inkoop/invoer", "instellingen/ai-geplande-taken", "instellingen/ai-geheugen", "instellingen/boekhoudbot", "salaris/instellingen", "salaris/afdracht"]) {
      expect(APPGEBRUIK_CATALOGUS.schermen.map((s) => s.herkomst)).toContain(route);
    }
    // Besluit van 25-11-2026 (STAT-7-K, allowlist versie 13): zeven schermen erbij (141).
    for (const route of ["holding/agenda", "holding/spiegeltest", "holding/managementfee", "rapportage/deelnemingen", "verkoop/verhuur", "inkoop/orders/goedkeuren", "instellingen/alle-onderdelen"]) {
      expect(APPGEBRUIK_CATALOGUS.schermen.map((s) => s.herkomst)).toContain(route);
    }
    // Besluit van 26-11-2026 (STAT-7-K, allowlist versie 14): zes schermen erbij (147).
    for (const route of ["assistent", "binnenkomend", "praktijk/bulkoverzichten", "rapportage/export", "verkoop/betalingsregelingen", "verkoop/werkbonnen"]) {
      expect(APPGEBRUIK_CATALOGUS.schermen.map((s) => s.herkomst)).toContain(route);
    }
    for (const route of ["huishoudboekje", "salaris/transitievergoeding", "inkoop/uitlener", "belasting/partner-koppelen"]) {
      expect(APPGEBRUIK_CATALOGUS.schermen.map((s) => s.herkomst)).not.toContain(route);
    }
    // DG-B45: het personeelsregister telt alleen als geopend scherm, nooit als functie.
    expect(APPGEBRUIK_CATALOGUS.schermen.map((s) => s.herkomst)).toContain("salaris/medewerkers");
    expect(APPGEBRUIK_CATALOGUS.functies.map((f) => f.herkomst).filter((h) => /medewerker|personeel|uit_dienst/.test(h))).toEqual([]);
  });
});
