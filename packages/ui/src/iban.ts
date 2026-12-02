// IBAN-invoer (ISO 13616): normaliseren, groeperen en controleren. Dit is een voorcontrole voor
// directe feedback bij het typen; de kern (`boekhoud-bank`, `Iban::nieuw`) controleert bij het
// registreren nog eens en blijft leidend.

import { NBSP } from "./format";
import { IBAN_LENGTES } from "./iban-lengtes";

export type IbanReden =
  | "leeg"
  | "lengte" // 5 tot en met 34 tekens
  | "land" // de eerste twee tekens zijn letters
  | "controle" // tekens 3 en 4 zijn cijfers
  | "tekens" // de rest is alfanumeriek
  | "landlengte" // de lengte past niet bij het land (IBAN-register)
  | "controlecijfers"; // modulo 97 klopt niet

export type IbanUitkomst = { geldig: true; iban: string } | { geldig: false; reden: IbanReden };

/** Hoofdletters zonder spaties of andere witruimte. */
export function normaliseerIban(invoer: string): string {
  return invoer.replace(/\s+/g, "").toUpperCase();
}

/** Groepen van vier tekens (`NL91 ABNA 0417 1643 00`); `scheiding` is een gewone spatie in invoervelden. */
export function formatIban(invoer: string, scheiding = " "): string {
  return normaliseerIban(invoer).replace(/(.{4})(?=.)/g, `$1${scheiding}`);
}

/** Voor weergave in tabellen en panelen: groepen die niet midden in een groep afbreken. */
export function formatIbanWeergave(invoer: string): string {
  return formatIban(invoer, NBSP);
}

/** Modulo 97 over de herordende IBAN, cijfer voor cijfer (geen BigInt, geen floats). */
function modulo97Geslaagd(iban: string): boolean {
  const herordend = iban.slice(4) + iban.slice(0, 4);
  let rest = 0;
  for (const teken of herordend) {
    const waarde = teken >= "A" ? teken.charCodeAt(0) - 55 : teken.charCodeAt(0) - 48;
    rest = waarde >= 10 ? (rest * 100 + waarde) % 97 : (rest * 10 + waarde) % 97;
  }
  return rest === 1;
}

export function controleerIban(invoer: string): IbanUitkomst {
  const iban = normaliseerIban(invoer);
  if (iban === "") return { geldig: false, reden: "leeg" };
  if (iban.length < 5 || iban.length > 34) return { geldig: false, reden: "lengte" };
  if (!/^[A-Z]{2}/.test(iban)) return { geldig: false, reden: "land" };
  if (!/^..[0-9]{2}/.test(iban)) return { geldig: false, reden: "controle" };
  if (!/^[A-Z0-9]+$/.test(iban)) return { geldig: false, reden: "tekens" };
  // E-11a: per land een vaste lengte; een land buiten de tabel krijgt geen lengtecontrole.
  const lengte = IBAN_LENGTES[iban.slice(0, 2)];
  if (lengte !== undefined && iban.length !== lengte) return { geldig: false, reden: "landlengte" };
  return modulo97Geslaagd(iban) ? { geldig: true, iban } : { geldig: false, reden: "controlecijfers" };
}
