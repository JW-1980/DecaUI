// Regioprofielen en handelsregisterregels voor zakelijke brieven en facturen.
//
// HERKOMST: letterlijk overgenomen uit boekhouderv3, `packages/contracts/src/sjablonen.ts`
// (commit 1ebc53c, 3 december 2026), regels 10-263. Alleen dit deel is nodig om een brief te
// kunnen opmaken: de regioprofielen, de registergegevens en de twee opmaakfuncties. De rest van
// `sjablonen.ts` (de sjablooncatalogus van 2,4 MB en haar validatie) hoort niet bij een
// componentenbibliotheek en is niet overgenomen.

export const SJABLOON_REGIOS = ["NL", "BE", "DE", "EU"] as const;
export type SjabloonRegio = (typeof SJABLOON_REGIOS)[number];

export const DOCUMENT_TALEN = ["nl", "fr", "de", "en"] as const;
export type DocumentTaal = (typeof DOCUMENT_TALEN)[number];

export const REGIO_REGISTER_VELDEN = [
  "kboNummer",
  "rprRechtbank",
  "handelsregister",
  "registergericht",
  "geschaeftsfuehrer",
  "steuernummer",
  "euRegistratie",
] as const;
export type RegioRegisterVeld = (typeof REGIO_REGISTER_VELDEN)[number];

/**
 * Buitenlandse en regionale handelsregistergegevens die in profiel- en huisstijl-JSON worden
 * bewaard zonder relationele migraties (`Weergavesoort::Profiel` en `SjabloonLayoutConfig`).
 */
export interface RegioRegisterGegevens {
  /** Belgisch ondernemingsnummer (KBO / BCE), bijv. `0412.345.678`. */
  kboNummer?: string;
  /** Belgisch rechtspersonenregister, bijv. `RPR Antwerpen` of `RPM Bruxelles`. */
  rprRechtbank?: string;
  /** Duits handelsregisternummer, bijv. `HRB 204812 B`. */
  handelsregister?: string;
  /** Duits registergerecht, bijv. `Amtsgericht Charlottenburg`. */
  registergericht?: string;
  /** Duitse bestuurders / Geschäftsführung (§ 35a GmbHG). */
  geschaeftsfuehrer?: string;
  /** Duits fiscaal nummer (`Steuernummer`), bijv. `27/451/08152`. */
  steuernummer?: string;
  /** Nationaal handelsregisternummer voor grensoverschrijdende EU-documenten. */
  euRegistratie?: string;
}

export const MAX_REGIO_REGISTER_LENGTE = 120;

export function isSjabloonRegio(waarde: unknown): waarde is SjabloonRegio {
  return typeof waarde === "string" && (SJABLOON_REGIOS as readonly string[]).includes(waarde);
}

/** Besturingstekens (U+0000 t/m U+001F en U+007F) horen niet in een registerveld. */
function bevatBesturingsteken(tekst: string): boolean {
  for (let i = 0; i < tekst.length; i += 1) {
    const code = tekst.charCodeAt(i);
    if (code <= 0x1f || code === 0x7f) return true;
  }
  return false;
}

export function isDocumentTaal(waarde: unknown): waarde is DocumentTaal {
  return typeof waarde === "string" && (DOCUMENT_TALEN as readonly string[]).includes(waarde);
}

export function standaardDocumentTaalVoorRegio(regio: SjabloonRegio): DocumentTaal {
  switch (regio) {
    case "DE":
      return "de";
    case "EU":
      return "en";
    case "NL":
    case "BE":
    default:
      return "nl";
  }
}

export function regioProfielVoorLand(land: string | null | undefined): SjabloonRegio {
  const code = (land ?? "").trim().toUpperCase();
  if (!code || code === "NL") return "NL";
  if (code === "BE") return "BE";
  if (code === "DE") return "DE";
  return "EU";
}

export function schoonRegioRegisters(ruw: unknown): RegioRegisterGegevens {
  if (typeof ruw !== "object" || ruw === null || Array.isArray(ruw)) return {};
  const bron = ruw as Record<string, unknown>;
  const uit: RegioRegisterGegevens = {};
  for (const veld of REGIO_REGISTER_VELDEN) {
    const waarde = bron[veld];
    if (typeof waarde === "string") {
      const schoon = waarde.trim();
      if (schoon.length > 0 && schoon.length <= MAX_REGIO_REGISTER_LENGTE && !bevatBesturingsteken(schoon)) {
        uit[veld] = schoon;
      }
    }
  }
  return uit;
}

export function heeftRegioRegisters(reg: RegioRegisterGegevens | null | undefined): boolean {
  if (!reg) return false;
  return REGIO_REGISTER_VELDEN.some((veld) => Boolean(reg[veld]?.trim()));
}

export interface RegioRegisterRegel {
  label: string;
  kortLabel: string;
  waarde: string;
}

function zonderDubbelVoorvoegsel(waarde: string, voorvoegsels: readonly string[]): boolean {
  const boven = waarde.trim().toUpperCase();
  return voorvoegsels.some((v) => boven.startsWith(v.toUpperCase()));
}

/**
 * Bouwt gelokaliseerde handelsregisterregels voor op het briefhoofd of in de factuurvoet.
 * Bevat nooit bedragen of btw-berekeningen (I5).
 */
export function maakRegioRegisterRegels(opties: {
  regio: SjabloonRegio;
  taal?: DocumentTaal;
  regioRegisters?: RegioRegisterGegevens | null;
}): RegioRegisterRegel[] {
  const { regio, regioRegisters } = opties;
  const taal = opties.taal ?? standaardDocumentTaalVoorRegio(regio);
  if (!regioRegisters) return [];

  const regels: RegioRegisterRegel[] = [];
  const kbo = regioRegisters.kboNummer?.trim();
  const rpr = regioRegisters.rprRechtbank?.trim();
  const hrb = regioRegisters.handelsregister?.trim();
  const gericht = regioRegisters.registergericht?.trim();
  const bestuur = regioRegisters.geschaeftsfuehrer?.trim();
  const stnr = regioRegisters.steuernummer?.trim();
  const euReg = regioRegisters.euRegistratie?.trim();

  if (kbo) {
    const opgemaakt = formatteerKboNummer(kbo);
    const label = taal === "fr" ? "BCE / KBO" : "KBO";
    regels.push({ label, kortLabel: label, waarde: opgemaakt });
  }
  if (rpr) {
    const heeftPrefix = zonderDubbelVoorvoegsel(rpr, ["RPR", "RPM"]);
    const label = taal === "fr" ? "RPM" : "RPR";
    regels.push({
      label,
      kortLabel: heeftPrefix ? "" : label,
      waarde: rpr,
    });
  }
  if (hrb) {
    const heeftPrefix = zonderDubbelVoorvoegsel(hrb, ["HRB", "HRA", "PR", "GNR", "VR"]);
    regels.push({
      label: taal === "en" ? "Commercial register" : "Handelsregister",
      kortLabel: heeftPrefix ? "" : "HRB",
      waarde: hrb,
    });
  }
  if (gericht) {
    regels.push({
      label: taal === "en" ? "Register court" : "Registergericht",
      kortLabel: "",
      waarde: gericht,
    });
  }
  if (bestuur) {
    const label =
      taal === "en"
        ? "Managing director"
        : taal === "fr"
          ? "Gérance"
          : taal === "nl"
            ? "Bestuur"
            : "Geschäftsführung";
    regels.push({ label, kortLabel: label, waarde: bestuur });
  }
  if (stnr) {
    regels.push({
      label: "Steuernummer",
      kortLabel: "St.-Nr.",
      waarde: stnr,
    });
  }
  if (euReg) {
    const label =
      taal === "fr"
        ? "Registre"
        : taal === "de"
          ? "Registernr."
          : taal === "nl"
            ? "Handelsregister"
            : "Reg. No.";
    regels.push({ label, kortLabel: label, waarde: euReg });
  }

  return regels;
}

/**
 * Vormt een wettelijke statutaire registervermelding voor onderaan een zakelijke brief (DIN 5008).
 */
export function maakStatutaireRegisterzin(
  regio: SjabloonRegio,
  taal: DocumentTaal,
  reg: RegioRegisterGegevens | null | undefined,
): string | null {
  if (!reg || !heeftRegioRegisters(reg)) return null;
  const kbo = reg.kboNummer?.trim();
  const rpr = reg.rprRechtbank?.trim();
  const hrb = reg.handelsregister?.trim();
  const gericht = reg.registergericht?.trim();
  const bestuur = reg.geschaeftsfuehrer?.trim();
  const stnr = reg.steuernummer?.trim();
  const euReg = reg.euRegistratie?.trim();

  if (regio === "BE" && (kbo || rpr)) {
    const kboTekst = kbo ? formatteerKboNummer(kbo) : null;
    const rprTekst = rpr
      ? zonderDubbelVoorvoegsel(rpr, ["RPR", "RPM"])
        ? rpr
        : `${taal === "fr" ? "RPM" : "RPR"} ${rpr}`
      : null;
    if (taal === "fr") {
      const delen = [
        kboTekst ? `Personne morale inscrite à la BCE sous le n° ${kboTekst}` : null,
        rprTekst,
      ].filter(Boolean);
      return `${delen.join(" · ")} (Code de droit économique, Livre III, art. III.25)`;
    }
    const delen = [
      kboTekst ? `Ingeschreven in de KBO onder ondernemingsnummer ${kboTekst}` : null,
      rprTekst,
    ].filter(Boolean);
    return `${delen.join(" · ")} (Wetboek van economisch recht, Boek III, art. III.25)`;
  }

  if (regio === "DE" && (hrb || gericht || bestuur || stnr)) {
    const delen = [
      gericht ? `Registergericht: ${gericht}` : null,
      hrb ? (zonderDubbelVoorvoegsel(hrb, ["HRB", "HRA", "PR", "GNR", "VR"]) ? hrb : `Handelsregister: ${hrb}`) : null,
      bestuur ? `${taal === "en" ? "Managing director" : "Geschäftsführung"}: ${bestuur}` : null,
      stnr ? `Steuernummer: ${stnr}` : null,
    ].filter(Boolean);
    return delen.join(" · ");
  }

  if (euReg) {
    if (taal === "fr") return `Immatriculation au registre du commerce : ${euReg}`;
    if (taal === "de") return `Handelsregistereintragung: ${euReg}`;
    if (taal === "nl") return `Inschrijving buitenlands handelsregister: ${euReg}`;
    return `Trade register registration: ${euReg}`;
  }

  return null;
}

/** Formatteert een Belgisch ondernemingsnummer van 10 cijfers als `0xxx.xxx.xxx`. */
export function formatteerKboNummer(waarde: string): string {
  const schoon = waarde.trim();
  const cijfers = schoon.replace(/^BE\s*/i, "").replace(/[\s.-]/g, "");
  if (/^[01]\d{9}$/.test(cijfers)) {
    return `${cijfers.slice(0, 4)}.${cijfers.slice(4, 7)}.${cijfers.slice(7, 10)}`;
  }
  return schoon;
}

/** Valideert regionale handelsregistervelden; geeft Nederlandse foutmeldingen terug (leeg = geldig). */
